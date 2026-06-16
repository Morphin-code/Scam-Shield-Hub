import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const threatsTable = pgTable("threats", {
  id: serial("id").primaryKey(),
  city: text("city").notNull(),
  state: text("state").notNull(),
  scamType: text("scam_type").notNull(),
  reportCount: integer("report_count").notNull().default(1),
  lastReported: timestamp("last_reported").notNull().defaultNow(),
  riskLevel: text("risk_level").notNull(),
});

export const insertThreatSchema = createInsertSchema(threatsTable).omit({ id: true });
export type InsertThreat = z.infer<typeof insertThreatSchema>;
export type Threat = typeof threatsTable.$inferSelect;
