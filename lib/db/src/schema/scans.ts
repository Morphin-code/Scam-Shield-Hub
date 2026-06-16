import { pgTable, serial, text, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const scansTable = pgTable("scans", {
  id: serial("id").primaryKey(),
  userId: text("user_id"),
  message: text("message").notNull(),
  phoneNumber: text("phone_number"),
  familyMemberName: text("family_member_name"),
  scamScore: integer("scam_score").notNull(),
  verdict: text("verdict").notNull(),
  category: text("category").notNull(),
  explanation: text("explanation"),
  isReportedToCertIn: boolean("is_reported_to_cert_in").notNull().default(false),
  rupeesAtRisk: integer("rupees_at_risk"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertScanSchema = createInsertSchema(scansTable).omit({ id: true, createdAt: true });
export type InsertScan = z.infer<typeof insertScanSchema>;
export type Scan = typeof scansTable.$inferSelect;
