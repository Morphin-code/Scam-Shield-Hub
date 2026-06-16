import { Router } from "express";
import { db, contactSubmissionsTable } from "@workspace/db";
import { z } from "zod";

const router = Router();

const ContactBody = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  subject: z.string().min(1),
  message: z.string().min(10),
});

router.post("/contact", async (req, res) => {
  const parsed = ContactBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  await db.insert(contactSubmissionsTable).values({
    name: parsed.data.name,
    email: parsed.data.email,
    subject: parsed.data.subject,
    message: parsed.data.message,
    status: "new",
  });

  res.status(201).json({ success: true, message: "Thank you for reaching out. We will get back to you within 24 hours." });
});

export default router;
