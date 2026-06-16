import { useState } from "react";
import { Mail, Phone, MapPin, Linkedin, Twitter, Shield, Building2, Send, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const CONTACT_CHANNELS = [
  {
    icon: Mail,
    label: "General Enquiries",
    value: "hello@scamshield.in",
    href: "mailto:hello@scamshield.in",
    desc: "Product questions, partnerships, press",
  },
  {
    icon: Building2,
    label: "Enterprise & B2B Sales",
    value: "enterprise@scamshield.in",
    href: "mailto:enterprise@scamshield.in",
    desc: "Corporate Shield, Bank API, Telecom SDK",
  },
  {
    icon: Phone,
    label: "Support Helpline",
    value: "+91 80 4567 8900",
    href: "tel:+918045678900",
    desc: "Mon–Sat, 9am–7pm IST",
  },
  {
    icon: MapPin,
    label: "Headquarters",
    value: "Koramangala, Bengaluru",
    href: "#",
    desc: "Karnataka 560034, India",
  },
];

const SOCIAL = [
  { icon: Twitter, label: "Twitter / X", href: "https://twitter.com/scamshield_in", handle: "@scamshield_in" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/company/scamshield", handle: "ScamShield" },
];

const SUBJECTS = [
  "General Question",
  "Family Shield Enquiry",
  "Corporate / B2B Sales",
  "Press & Media",
  "CERT-In Partnership",
  "Bug Report",
  "Other",
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: SUBJECTS[0], message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
        credentials: "include",
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setErrorMsg(data?.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setErrorMsg("Network error. Please check your connection.");
      setStatus("error");
    }
  };

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="container mx-auto px-4 md:px-6 py-16 max-w-5xl text-center">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-5">
          <Shield className="w-4 h-4" />
          We respond within 24 hours
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Connect with us</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Whether you're protecting your family, integrating our API, or investigating a scam — we're here to help.
        </p>
      </section>

      <section className="container mx-auto px-4 md:px-6 pb-20 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left — Contact info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-xl font-bold mb-5">Get in touch</h2>
              <div className="space-y-4">
                {CONTACT_CHANNELS.map((ch, i) => (
                  <a
                    key={i}
                    href={ch.href}
                    className={cn(
                      "flex gap-4 p-4 rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-muted/20 transition-all group",
                      ch.href === "#" && "pointer-events-none"
                    )}
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      <ch.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider font-medium">{ch.label}</p>
                      <p className="font-semibold text-sm">{ch.value}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{ch.desc}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-4">Follow us</h2>
              <div className="flex gap-3">
                {SOCIAL.map((s, i) => (
                  <a
                    key={i}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-card hover:border-primary/50 hover:bg-muted/20 transition-all text-sm font-medium group"
                  >
                    <s.icon className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    <span>{s.handle}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-secondary/50 rounded-2xl p-6 border border-border">
              <h3 className="font-bold mb-2">Report a scam directly</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Use our AI scanner to check any suspicious message instantly — no form required.
              </p>
              <a href="/scan">
                <Button variant="outline" size="sm" className="gap-2 w-full">
                  <Shield className="w-4 h-4" />
                  Open Scanner
                </Button>
              </a>
            </div>
          </div>

          {/* Right — Form */}
          <div className="lg:col-span-3">
            <div className="bg-card border border-border rounded-2xl p-8">
              {status === "success" ? (
                <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center">
                    <CheckCircle className="w-9 h-9 text-emerald-500" />
                  </div>
                  <h2 className="text-2xl font-bold">Message sent</h2>
                  <p className="text-muted-foreground max-w-sm">
                    Thank you for reaching out. Our team will get back to you within 24 hours.
                  </p>
                  <Button variant="outline" onClick={() => { setStatus("idle"); setForm({ name: "", email: "", subject: SUBJECTS[0], message: "" }); }}>
                    Send another message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="text-xl font-bold mb-6">Send us a message</h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Your name</label>
                      <Input
                        required
                        placeholder="Rahul Sharma"
                        value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Email address</label>
                      <Input
                        required
                        type="email"
                        placeholder="rahul@example.com"
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1.5">Subject</label>
                    <select
                      className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      value={form.subject}
                      onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                    >
                      {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1.5">Message</label>
                    <textarea
                      required
                      minLength={10}
                      rows={6}
                      placeholder="Tell us how we can help you..."
                      className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-destructive text-sm">{errorMsg}</p>
                  )}

                  <Button type="submit" className="w-full h-12 text-base gap-2" disabled={status === "loading"}>
                    {status === "loading" ? (
                      <>Sending...</>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    We typically reply within 24 hours on working days.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
