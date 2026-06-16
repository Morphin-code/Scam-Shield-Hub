import { Router } from "express";
import { db } from "@workspace/db";
import { scansTable } from "@workspace/db";
import { sql, count, sum, max } from "drizzle-orm";

const router = Router();

router.get("/stats", async (req, res) => {
  const allScans = await db.select().from(scansTable);

  const totalScans = allScans.length;
  const scamsBlocked = allScans.filter(s => s.verdict === "scam").length;
  const safeMessages = allScans.filter(s => s.verdict === "safe").length;
  const rupeesProtected = allScans.reduce((sum, s) => sum + (s.rupeesAtRisk ?? 0), 0);

  const oneWeekAgo = new Date();
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
  const weeklyScans = allScans.filter(s => new Date(s.createdAt) > oneWeekAgo).length;

  const phones = new Set(allScans.filter(s => s.phoneNumber).map(s => s.phoneNumber));
  const familyNumbers = Math.max(phones.size, 1);

  const lastScam = allScans.filter(s => s.verdict === "scam").sort((a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )[0];

  let scamStreakDays = 0;
  if (lastScam) {
    const daysSince = Math.floor((Date.now() - new Date(lastScam.createdAt).getTime()) / (1000 * 60 * 60 * 24));
    scamStreakDays = daysSince;
  } else {
    scamStreakDays = totalScans > 0 ? 30 : 0;
  }

  const categoryMap: Record<string, number> = {};
  for (const scan of allScans.filter(s => s.verdict !== "safe")) {
    categoryMap[scan.category] = (categoryMap[scan.category] ?? 0) + 1;
  }
  const scamsByCategory = Object.entries(categoryMap).map(([category, count]) => ({ category, count }));

  res.json({
    totalScans,
    scamsBlocked,
    safeMessages,
    rupeesProtected,
    scamStreakDays,
    familyNumbers,
    weeklyScans,
    scamsByCategory,
  });
});

export default router;
