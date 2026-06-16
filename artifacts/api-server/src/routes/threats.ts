import { Router } from "express";
import { db } from "@workspace/db";
import { threatsTable } from "@workspace/db";
import { desc } from "drizzle-orm";

const router = Router();

router.get("/threats", async (req, res) => {
  const threats = await db.select().from(threatsTable).orderBy(desc(threatsTable.reportCount));
  res.json(threats.map(t => ({ ...t, lastReported: t.lastReported.toISOString() })));
});

export default router;
