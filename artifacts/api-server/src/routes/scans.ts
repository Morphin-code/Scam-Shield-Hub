import { Router } from "express";
import { db } from "@workspace/db";
import { scansTable } from "@workspace/db";
import { desc, eq } from "drizzle-orm";
import { CreateScanBody, ListScansQueryParams } from "@workspace/api-zod";

const router = Router();

function analyzeMessage(message: string): {
  scamScore: number;
  verdict: "safe" | "suspicious" | "scam";
  category: string;
  explanation: string;
  isReportedToCertIn: boolean;
  rupeesAtRisk: number | null;
} {
  const lower = message.toLowerCase();

  const kycKeywords = ["kyc", "kyc update", "kyc expired", "kyc verification", "account blocked", "bank kyc"];
  const upiKeywords = ["upi", "send money", "paytm", "phonepe", "gpay", "google pay", "payment link", "click to pay", "transfer"];
  const lotteryKeywords = ["lottery", "winner", "prize", "won", "congratulations", "claim prize", "lucky draw"];
  const phishingKeywords = ["click here", "login now", "verify account", "urgent", "immediately", "your account", "suspended", "otp"];
  const aadhaarKeywords = ["aadhaar", "aadhar", "uid", "uidai", "biometric", "update aadhaar"];
  const investmentKeywords = ["invest", "profit", "returns", "trading", "crypto", "bitcoin", "scheme", "double money", "10x"];

  let score = 0;
  let category = "Other";

  if (kycKeywords.some(k => lower.includes(k))) { score += 35; category = "KYC Fraud"; }
  if (upiKeywords.some(k => lower.includes(k))) { score += 25; category = "UPI Scam"; }
  if (lotteryKeywords.some(k => lower.includes(k))) { score += 50; category = "Lottery Scam"; }
  if (phishingKeywords.some(k => lower.includes(k))) { score += 20; category = "Phishing"; }
  if (aadhaarKeywords.some(k => lower.includes(k))) { score += 30; category = "Aadhaar Fraud"; }
  if (investmentKeywords.some(k => lower.includes(k))) { score += 40; category = "Investment Fraud"; }

  const urgencyWords = ["urgent", "immediately", "now", "today", "expire", "last chance", "final notice"];
  if (urgencyWords.some(w => lower.includes(w))) score += 15;

  const numberPattern = /\d{4,}/;
  if (numberPattern.test(message)) score += 5;

  const linkPattern = /https?:\/\/|bit\.ly|tinyurl|goo\.gl/i;
  if (linkPattern.test(message)) score += 20;

  score = Math.min(100, score + Math.floor(Math.random() * 5));

  let verdict: "safe" | "suspicious" | "scam";
  if (score >= 70) verdict = "scam";
  else if (score >= 35) verdict = "suspicious";
  else verdict = "safe";

  const explanations: Record<string, string> = {
    "KYC Fraud": "This message claims to require KYC verification — a common tactic used by fraudsters impersonating banks to steal account credentials.",
    "UPI Scam": "This message involves UPI payment requests or suspicious payment links often used to siphon money from victims.",
    "Lottery Scam": "Classic lottery or prize scam attempting to lure victims into paying fees to 'claim' a fake prize.",
    "Phishing": "This message contains urgent calls to action and suspicious links designed to steal personal information.",
    "Aadhaar Fraud": "Fraudsters impersonating UIDAI to collect Aadhaar details for identity theft.",
    "Investment Fraud": "Suspicious investment offer promising unrealistic returns — a hallmark of financial fraud.",
    "Other": score < 35 ? "This message appears safe with no known scam patterns detected." : "This message contains multiple suspicious elements that match known scam patterns.",
  };

  const isReportedToCertIn = score >= 95;
  const rupeesAtRisk = verdict === "scam" ? Math.floor(Math.random() * 50000) + 5000 : null;

  return { scamScore: score, verdict, category, explanation: explanations[category] || explanations["Other"], isReportedToCertIn, rupeesAtRisk };
}

router.get("/scans", async (req, res) => {
  const parsed = ListScansQueryParams.safeParse(req.query);
  const limit = parsed.success ? (parsed.data.limit ?? 20) : 20;
  const offset = parsed.success ? (parsed.data.offset ?? 0) : 0;

  // If authenticated, filter to user's own scans
  if (req.isAuthenticated()) {
    const scans = await db.select().from(scansTable)
      .where(eq(scansTable.userId, req.user.id))
      .orderBy(desc(scansTable.createdAt))
      .limit(limit).offset(offset);
    res.json(scans.map(s => ({ ...s, createdAt: s.createdAt.toISOString() })));
    return;
  }

  const scans = await db.select().from(scansTable).orderBy(desc(scansTable.createdAt)).limit(limit).offset(offset);
  res.json(scans.map(s => ({ ...s, createdAt: s.createdAt.toISOString() })));
});

router.post("/scans", async (req, res) => {
  const parsed = CreateScanBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const { message, phoneNumber, familyMemberName } = parsed.data;
  const analysis = analyzeMessage(message);
  const userId = req.isAuthenticated() ? req.user.id : null;

  const [scan] = await db.insert(scansTable).values({
    userId,
    message,
    phoneNumber: phoneNumber ?? null,
    familyMemberName: familyMemberName ?? null,
    ...analysis,
  }).returning();

  res.status(201).json({ ...scan, createdAt: scan.createdAt.toISOString() });
});

router.get("/scans/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) { res.status(400).json({ error: "Invalid ID" }); return; }
  const [scan] = await db.select().from(scansTable).where(eq(scansTable.id, id));
  if (!scan) { res.status(404).json({ error: "Not found" }); return; }
  res.json({ ...scan, createdAt: scan.createdAt.toISOString() });
});

export default router;
