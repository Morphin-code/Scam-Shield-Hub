import { Router } from "express";
import { db } from "@workspace/db";
import { scansTable } from "@workspace/db";
import { desc, gte } from "drizzle-orm";

const router = Router();

router.get("/digest", async (req, res) => {
  const now = new Date();
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - now.getDay());
  weekStart.setHours(0, 0, 0, 0);

  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);

  const weekScans = await db.select().from(scansTable)
    .where(gte(scansTable.createdAt, weekStart))
    .orderBy(desc(scansTable.createdAt));

  const scamsBlocked = weekScans.filter(s => s.verdict === "scam").length;
  const rupeesProtected = weekScans.reduce((sum, s) => sum + (s.rupeesAtRisk ?? 0), 0);

  const categoryMap: Record<string, number> = {};
  for (const scan of weekScans.filter(s => s.verdict !== "safe")) {
    categoryMap[scan.category] = (categoryMap[scan.category] ?? 0) + 1;
  }
  const topScamType = Object.entries(categoryMap).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "None";

  const phoneMap: Record<string, { name: string; scansThisWeek: number; scamsBlocked: number }> = {};
  for (const scan of weekScans) {
    const key = scan.phoneNumber ?? "Unknown";
    if (!phoneMap[key]) {
      phoneMap[key] = { name: scan.familyMemberName ?? "Family Member", scansThisWeek: 0, scamsBlocked: 0 };
    }
    phoneMap[key].scansThisWeek++;
    if (scan.verdict === "scam") phoneMap[key].scamsBlocked++;
  }

  const familyMembers = Object.entries(phoneMap).map(([phoneNumber, v]) => ({ phoneNumber, ...v }));

  const recentScams = weekScans
    .filter(s => s.verdict === "scam")
    .slice(0, 5)
    .map(s => ({ ...s, createdAt: s.createdAt.toISOString() }));

  res.json({
    weekStart: weekStart.toISOString().split("T")[0],
    weekEnd: weekEnd.toISOString().split("T")[0],
    totalFamilyScans: weekScans.length,
    scamsBlocked,
    rupeesProtected,
    topScamType,
    familyMembers,
    recentScams,
  });
});

export default router;
