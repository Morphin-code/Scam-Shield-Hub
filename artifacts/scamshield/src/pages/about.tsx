import { Shield, Target, Zap, Users, Database, TrendingUp, Award, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const TEAM = [
  {
    name: "Yash Tripathi",
    role: "Founder & Chief Executive Officer",
    bio: "Yash Tripathi is a third-year BMS student at IIM Sirmaur with a strong interest in entrepreneurship, business development, and innovation. As the Founder of Team Cyanide, he leads the organization's vision, strategy, and growth initiatives — bringing together technology, business, and execution to build impactful solutions.",
    initials: "YT",
    color: "from-amber-400 to-orange-400",
  },
  {
    name: "Rehan Dutt",
    role: "Co-Founder & Strategy Lead",
    bio: "Rehan Dutt is a third-year BMS student at IIM Sirmaur with interests in finance, technology, and business strategy. He currently works as a Financial Due Diligence Intern at EY, supporting market research, transaction analysis, and business evaluation. His passion lies in how capital, technology, and innovation shape businesses and create long-term value.",
    initials: "RD",
    color: "from-blue-400 to-cyan-400",
  },
  {
    name: "Dev",
    role: "Co-Founder & Lead Developer",
    bio: "Dev is pursuing a B.Tech in Chemical Engineering at IIT BHU. Despite his engineering specialization, he possesses exceptional software development skills and plays a key role in the company's technical execution. With a strong problem-solving mindset, he leads the development of scalable and efficient technology solutions.",
    initials: "DV",
    color: "from-violet-400 to-purple-400",
  },
  {
    name: "Tupur Mishra",
    role: "Marketing & Executive Head",
    bio: "Tupur Mishra is a third-year BMS student at IIM Sirmaur. She leads the company's marketing, communications, and executive operations. Known for her strong presentation skills, research capabilities, and strategic thinking, she plays a critical role in brand development, market positioning, and organizational execution.",
    initials: "TM",
    color: "from-rose-400 to-pink-400",
  },
];

const TIMELINE = [
  { year: "2023", label: "Founded", desc: "Team Cyanide formed after witnessing a family member lose savings to a WhatsApp KYC scam." },
  { year: "Early 2024", label: "Beta Launch", desc: "1,000+ messages scanned. 94% precision on Indian scam taxonomy validated against known fraud cases." },
  { year: "Mid 2024", label: "Family Shield", desc: "Zero-friction family tier launched. Child enrolls 4 numbers; elderly parents forward without any setup." },
  { year: "Late 2024", label: "CERT-In Pipeline", desc: "Auto-reporting agreement with CERT-In for scores above 95. Government becomes a stakeholder, not a blocker." },
  { year: "2025", label: "B2B Expansion", desc: "Corporate Shield, Bank Alert API, and Telecom SDK launched. Conservative path to Rs.70L+ MRR." },
];

const FAQS = [
  {
    q: "How does ScamShield analyze messages?",
    a: "ScamShield uses an India-trained AI model built on open-source 8B/16B parameter LLMs, fine-tuned on over 1,000 real Indian scam messages. It analyzes text across 6 scam categories — KYC Fraud, UPI Scams, Lottery Scams, Phishing, Aadhaar Fraud, and Investment Fraud — returning a 0–100 scam probability score in under 10 seconds.",
  },
  {
    q: "Do I need to download an app?",
    a: "No. ScamShield is completely zero-friction. A family member (typically a child) sets up the service once. After that, elderly parents or non-tech users simply forward suspicious messages — no app download, no login, no complicated setup required.",
  },
  {
    q: "What is the Family Shield tier?",
    a: "Family Shield (Rs.189/month) protects up to 4 phone numbers under a single subscription. One person pays and sets up; all protected members just forward suspicious messages. It includes unlimited scans, a family dashboard, weekly digest emails, and Hindi/English verdicts. It's the only plan of its kind in India.",
  },
  {
    q: "What happens when a scam scores above 95?",
    a: "Any message that scores 95 or above is automatically reported to CERT-In (India's national cybersecurity agency) through our intelligence pipeline. This aggregated data helps the government track emerging fraud patterns and take enforcement action — turning every ScamShield user into a contributor to India's national cyber defense.",
  },
  {
    q: "How is ScamShield different from Truecaller?",
    a: "Truecaller detects call and SMS spam using a global data model. It does not support WhatsApp forward-to-verify, has no family protection tier, and is not trained on India-specific scam taxonomy. ScamShield was built ground-up for Indian fraud patterns — KYC alerts, Aadhaar impersonation, UPI phishing — in the languages and formats real Indian scammers use.",
  },
  {
    q: "Is my message data private?",
    a: "Message content is analyzed securely and used to improve our scam detection models. No personally identifiable information (PII) is sold to third parties. Enterprise B2B customers can request data processing agreements. We are committed to DPDP Act compliance as India's data protection framework evolves.",
  },
  {
    q: "What does the Rupee Protection Dashboard show?",
    a: "The Rupee Protection Dashboard shows the estimated financial value ScamShield has protected your family from — calculated based on the average loss from each scam type your family encountered. It's designed to make the ROI of your subscription visceral: Rs.189/month versus a potential Rs.2,34,000 loss from a single scam.",
  },
  {
    q: "Do you offer B2B and enterprise plans?",
    a: "Yes. ScamShield offers a Corporate Shield (Rs.149/seat/month, minimum 20 seats), a Bank Alert API (Rs.4/query for real-time fraud enrichment), a Telecom SDK (Rs.0.50/subscriber/month, white-label ready for Jio and Airtel), and an NBFC/Fintech tier (Rs.2/query for loan app and investment fraud detection). Contact us for enterprise demos.",
  },
  {
    q: "What is your data moat?",
    a: "Our moat compounds with every scan. We have 1,000+ real Indian scam messages in beta, 94% precision on our proprietary taxonomy, and an ongoing CERT-In intelligence pipeline. At 10 million scans, this dataset becomes practically un-replicable — no competitor can buy or reconstruct it.",
  },
  {
    q: "How do I cancel my subscription?",
    a: "You can cancel anytime from your dashboard settings. There are no cancellation fees for monthly plans. Annual plans (Family Annual, Corporate Annual) are non-refundable but you retain access for the full billing period.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="border border-border rounded-xl overflow-hidden"
      onClick={() => setOpen(!open)}
    >
      <button className="w-full flex justify-between items-start gap-4 p-5 text-left hover:bg-muted/30 transition-colors">
        <span className="font-semibold text-base leading-snug">{q}</span>
        {open ? (
          <ChevronUp className="w-5 h-5 shrink-0 text-primary mt-0.5" />
        ) : (
          <ChevronDown className="w-5 h-5 shrink-0 text-muted-foreground mt-0.5" />
        )}
      </button>
      {open && (
        <div className="px-5 pb-5 text-muted-foreground text-sm leading-relaxed border-t border-border/50 pt-4">
          {a}
        </div>
      )}
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="container mx-auto px-4 md:px-6 py-20 max-w-5xl text-center">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">
          <Shield className="w-4 h-4" />
          InnovaHack Chapter 1 — Cybersecurity + Startup Innovation Track
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
          Built to protect every<br />
          <span className="text-primary">Indian family</span> online.
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
          India loses Rs.1,750 crore to UPI fraud every year. 500 million Indians are on WhatsApp daily.
          Elderly and first-time internet users have no real-time tool to verify suspicious messages —
          until now.
        </p>
      </section>

      {/* Mission */}
      <section className="bg-secondary/30 py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Target, title: "Our Mission", desc: "Make AI-powered scam protection accessible to every Indian family — not just the tech-savvy. Zero friction. Zero installs. Child sets it up, parent just forwards." },
              { icon: Zap, title: "Our Edge", desc: "India-trained scam taxonomy built from 1,000+ real fraud messages. 94% precision. KYC, Aadhaar, UPI-specific detection. Truecaller uses global data. We own the Indian taxonomy." },
              { icon: Database, title: "Our Moat", desc: "Proprietary data compounds with every scan. CERT-In pipeline makes government a stakeholder. At 10 million scans, the dataset becomes practically un-replicable." },
            ].map((item, i) => (
              <div key={i} className="bg-background rounded-2xl p-8 border border-border">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="container mx-auto px-4 md:px-6 py-20 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
              A Rs.1,750 crore problem hiding in plain sight
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              India's 500M+ WhatsApp users receive fake KYC alerts, lottery scams, and UPI phishing
              links daily. Elderly users and first-time internet users — the fastest growing segment —
              have no tool to verify suspicious messages before clicking or paying.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Existing solutions are reactive. MHA 1930 is a post-facto helpline with a 6–18 month
              government procurement cycle. Truecaller covers calls, not WhatsApp. No real-time,
              zero-friction solution existed for this segment.
            </p>
            <p className="text-foreground font-medium">
              ScamShield is the first product built specifically for this gap.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {[
              { value: "Rs.1,750 Cr", label: "Lost to UPI fraud FY2024", color: "text-destructive" },
              { value: "500M+", label: "Indians on WhatsApp daily", color: "text-primary" },
              { value: "95,000+", label: "Cybercrime cases FY2024", color: "text-orange-500" },
              { value: "94%", label: "Precision on Indian scam taxonomy (beta)", color: "text-emerald-500" },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-4 p-5 rounded-xl border border-border bg-card">
                <span className={cn("text-2xl font-extrabold", stat.color)}>{stat.value}</span>
                <span className="text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-secondary/30 py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Team Cyanide</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A multidisciplinary team of business strategists, developers, and marketers — united by a shared belief that every Indian family deserves digital safety.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TEAM.map((member, i) => (
              <div key={i} className="bg-background rounded-2xl p-6 border border-border flex gap-5 hover:shadow-md transition-shadow">
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${member.color} text-white flex items-center justify-center text-lg font-bold shrink-0 shadow-sm`}>
                  {member.initials}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{member.name}</h3>
                  <p className="text-primary text-sm font-medium mb-2">{member.role}</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="container mx-auto px-4 md:px-6 py-20 max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Our journey</h2>
        <div className="relative">
          <div className="absolute left-[18px] top-2 bottom-2 w-0.5 bg-border md:left-1/2 md:-ml-px" />
          <div className="space-y-10">
            {TIMELINE.map((item, i) => (
              <div key={i} className={cn("relative flex gap-6 md:gap-0", i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse")}>
                <div className="flex-shrink-0 w-9 h-9 rounded-full bg-primary flex items-center justify-center z-10 md:absolute md:left-1/2 md:-ml-4">
                  <TrendingUp className="w-4 h-4 text-primary-foreground" />
                </div>
                <div className={cn("flex-1 bg-card border border-border rounded-xl p-5 md:w-5/12 md:flex-none", i % 2 === 0 ? "md:mr-auto md:pr-10" : "md:ml-auto md:pl-10")}>
                  <span className="text-xs text-primary font-bold uppercase tracking-wider">{item.year}</span>
                  <h3 className="font-bold text-base mt-1 mb-1">{item.label}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitive Advantage */}
      <section className="bg-secondary/30 py-20">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Why ScamShield wins</h2>
          <div className="overflow-x-auto">
            <table className="w-full border border-border rounded-xl overflow-hidden text-sm">
              <thead>
                <tr className="bg-muted/50">
                  <th className="text-left px-4 py-3 font-semibold">Feature</th>
                  <th className="px-4 py-3 font-semibold text-center">ScamShield</th>
                  <th className="px-4 py-3 font-semibold text-center text-muted-foreground">Truecaller</th>
                  <th className="px-4 py-3 font-semibold text-center text-muted-foreground">MHA 1930</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  ["WhatsApp forward-to-verify", true, false, false],
                  ["Real-time verdict (<10s)", true, false, false],
                  ["Family protection tier", true, false, false],
                  ["India-first scam taxonomy", true, false, false],
                  ["Zero friction for elderly users", true, false, false],
                  ["CERT-In auto-reporting", true, false, false],
                  ["Hindi/English verdicts", true, false, false],
                  ["Call/SMS spam detection", false, true, false],
                ].map(([feature, ss, tc, mha], i) => (
                  <tr key={i} className="bg-background hover:bg-muted/20 transition-colors">
                    <td className="px-4 py-3 text-muted-foreground">{feature as string}</td>
                    <td className="px-4 py-3 text-center">{ss ? <span className="text-emerald-500 font-bold">Yes</span> : <span className="text-muted-foreground/40">—</span>}</td>
                    <td className="px-4 py-3 text-center">{tc ? <span className="text-emerald-500 font-bold">Yes</span> : <span className="text-muted-foreground/40">—</span>}</td>
                    <td className="px-4 py-3 text-center">{mha ? <span className="text-emerald-500 font-bold">Yes</span> : <span className="text-muted-foreground/40">—</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container mx-auto px-4 md:px-6 py-20 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently asked questions</h2>
          <p className="text-muted-foreground">Everything you need to know about ScamShield.</p>
        </div>
        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <FAQItem key={i} q={faq.q} a={faq.a} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 md:px-6 pb-20 max-w-3xl text-center">
        <div className="bg-secondary/50 rounded-3xl p-12 border border-border">
          <Award className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Protect your family today</h2>
          <p className="text-muted-foreground mb-8">
            Rs.189/month vs. Rs.2,34,000 average scam loss. The math speaks for itself.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/scanner">
              <Button size="lg" className="h-12 px-8">Scan a Message Free</Button>
            </Link>
            <Link href="/pricing">
              <Button size="lg" variant="outline" className="h-12 px-8">View Protection Plans</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
