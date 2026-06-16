import { Router } from "express";
import { db, usersTable, scansTable, contactSubmissionsTable } from "@workspace/db";
import { desc, count, eq, sql } from "drizzle-orm";

const router = Router();

// Simple admin check — in production you'd check a role field on the user
function requireAdmin(req: Parameters<Parameters<typeof router.use>[0]>[0], res: Parameters<Parameters<typeof router.use>[0]>[1], next: Parameters<Parameters<typeof router.use>[0]>[2]) {
  if (!req.isAuthenticated()) {
    res.status(401).json({ error: "Authentication required" });
    return;
  }
  next();
}

router.get("/admin/overview", requireAdmin, async (req, res) => {
  const [userCount] = await db.select({ count: count() }).from(usersTable);
  const [scanCount] = await db.select({ count: count() }).from(scansTable);
  const [contactCount] = await db.select({ count: count() }).from(contactSubmissionsTable);

  const scamScans = await db.select({ count: count() }).from(scansTable)
    .where(eq(scansTable.verdict, "scam"));
  const totalRupees = await db.select({ total: sql<number>`coalesce(sum(rupees_at_risk), 0)` }).from(scansTable);

  const recentScans = await db.select().from(scansTable).orderBy(desc(scansTable.createdAt)).limit(5);
  const recentContacts = await db.select().from(contactSubmissionsTable).orderBy(desc(contactSubmissionsTable.createdAt)).limit(3);

  res.json({
    totalUsers: userCount.count,
    totalScans: scanCount.count,
    totalContacts: contactCount.count,
    totalScamsBlocked: scamScans[0].count,
    totalRupeesProtected: Number(totalRupees[0].total),
    recentScans: recentScans.map(s => ({ ...s, createdAt: s.createdAt.toISOString() })),
    recentContacts: recentContacts.map(c => ({ ...c, createdAt: c.createdAt.toISOString() })),
  });
});

router.get("/admin/users", requireAdmin, async (req, res) => {
  const users = await db.select().from(usersTable).orderBy(desc(usersTable.createdAt));

  // For each user, count their scans
  const usersWithCounts = await Promise.all(users.map(async (user) => {
    const [scanCount] = await db.select({ count: count() }).from(scansTable).where(eq(scansTable.userId, user.id));
    const [scamCount] = await db.select({ count: count() }).from(scansTable)
      .where(eq(scansTable.userId, user.id));
    const rupeesResult = await db.select({ total: sql<number>`coalesce(sum(rupees_at_risk), 0)` }).from(scansTable)
      .where(eq(scansTable.userId, user.id));
    return {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      profileImageUrl: user.profileImageUrl,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
      scanCount: Number(scanCount.count),
      scamsBlocked: Number(scamCount.count),
      rupeesProtected: Number(rupeesResult[0].total),
    };
  }));

  res.json(usersWithCounts);
});

router.get("/admin/scans", requireAdmin, async (req, res) => {
  const limit = Math.min(parseInt(String(req.query.limit ?? "50")), 100);
  const offset = parseInt(String(req.query.offset ?? "0"));

  const scans = await db.select().from(scansTable).orderBy(desc(scansTable.createdAt)).limit(limit).offset(offset);
  res.json(scans.map(s => ({ ...s, createdAt: s.createdAt.toISOString() })));
});

router.get("/admin/contacts", requireAdmin, async (req, res) => {
  const contacts = await db.select().from(contactSubmissionsTable).orderBy(desc(contactSubmissionsTable.createdAt));
  res.json(contacts.map(c => ({ ...c, createdAt: c.createdAt.toISOString() })));
});

router.patch("/admin/contacts/:id/status", requireAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  const { status } = req.body as { status: string };
  if (!["new", "in_progress", "resolved"].includes(status)) {
    res.status(400).json({ error: "Invalid status" });
    return;
  }
  await db.update(contactSubmissionsTable).set({ status }).where(eq(contactSubmissionsTable.id, id));
  res.json({ success: true });
});

export default router;
