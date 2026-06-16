import { Link } from "wouter";
import { ArrowRight, ShieldCheck, Zap, Eye, Shield, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@workspace/replit-auth-web";

export default function Home() {
  const { login } = useAuth();

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full py-24 md:py-36 overflow-hidden bg-secondary text-secondary-foreground">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-secondary to-secondary/80" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl space-y-7">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              India's #1 AI Scam Protection
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.05]">
              Protect your family from{" "}
              <span className="text-primary">digital fraud.</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
              Forward suspicious WhatsApp messages and get an instant AI verdict. Don't let scammers steal your family's life savings.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link href="/scanner">
                <Button size="lg" className="h-14 px-8 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground rounded-full w-full sm:w-auto shadow-lg hover:shadow-primary/25 transition-all">
                  Scan a Message Now <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/pricing">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10 rounded-full w-full sm:w-auto">
                  View Protection Plans
                </Button>
              </Link>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2">
              {["Free to start", "No app download", "Instant verdict"].map(f => (
                <div key={f} className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <CheckCircle className="w-4 h-4 text-primary" />
                  {f}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-14 bg-background border-b">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 text-center divide-y md:divide-y-0 md:divide-x divide-border">
            <div className="flex flex-col items-center py-6 md:py-4 px-4">
              <span className="text-4xl md:text-5xl font-extrabold text-destructive mb-2">₹1,750 Cr</span>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Lost to UPI Fraud (2023)</span>
            </div>
            <div className="flex flex-col items-center py-6 md:py-4 px-4">
              <span className="text-4xl md:text-5xl font-extrabold text-foreground mb-2">500M+</span>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Indians on WhatsApp</span>
            </div>
            <div className="flex flex-col items-center py-6 md:py-4 px-4">
              <span className="text-4xl md:text-5xl font-extrabold text-primary mb-2">95,000+</span>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Cybercrime Cases Monthly</span>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-4">
              <Zap className="w-3.5 h-3.5" /> Simple. Fast. Reliable.
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">How ScamShield Works</h2>
            <p className="text-lg text-muted-foreground">Four simple steps to total peace of mind for you and your family.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { title: "Forward", desc: "Send any suspicious WhatsApp message, SMS, or email to ScamShield.", icon: ArrowRight, color: "text-blue-500", bg: "bg-blue-50", num: "01" },
              { title: "Analyze", desc: "Our AI scans the text against millions of known fraud patterns in real-time.", icon: Eye, color: "text-violet-500", bg: "bg-violet-50", num: "02" },
              { title: "Score", desc: "Get an instant 0–100 danger score and a clear verdict (Safe/Scam).", icon: Zap, color: "text-primary", bg: "bg-amber-50", num: "03" },
              { title: "Protect", desc: "If it's a scam, we alert you, explain the trick, and auto-report to CERT-In.", icon: ShieldCheck, color: "text-emerald-500", bg: "bg-emerald-50", num: "04" },
            ].map((step, i) => (
              <div key={i} className="relative flex flex-col p-7 bg-card rounded-2xl border border-border shadow-sm hover:shadow-md transition-all group">
                <span className="text-5xl font-black text-muted/30 absolute top-4 right-5 select-none group-hover:text-primary/10 transition-colors">{step.num}</span>
                <div className={`h-14 w-14 rounded-2xl ${step.bg} flex items-center justify-center mb-6 ${step.color}`}>
                  <step.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
                {i < 3 && <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-[2px] bg-border z-10" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for Indian families</h2>
            <p className="text-lg text-muted-foreground">Everything your family needs — nothing they don't.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Shield, title: "Family Shield Tier", desc: "Protect up to 4 family members under a single subscription. Elderly parents just forward — no app needed.", color: "text-amber-500 bg-amber-50" },
              { icon: Zap, title: "Instant AI Verdict", desc: "Get a 0–100 scam score and plain-language explanation in under 10 seconds.", color: "text-violet-500 bg-violet-50" },
              { icon: ShieldCheck, title: "CERT-In Auto-Report", desc: "Scams scoring 95+ are automatically reported to India's national cybersecurity agency.", color: "text-emerald-500 bg-emerald-50" },
              { icon: Eye, title: "6 Scam Categories", desc: "KYC fraud, UPI scams, lottery, phishing, Aadhaar fraud, and investment scams — all covered.", color: "text-blue-500 bg-blue-50" },
              { icon: CheckCircle, title: "Rupee Dashboard", desc: "See exactly how much money ScamShield has protected your family from losing.", color: "text-rose-500 bg-rose-50" },
              { icon: ArrowRight, title: "Zero Friction Setup", desc: "One family member sets up; everyone else just forwards. No installs, no accounts for parents.", color: "text-orange-500 bg-orange-50" },
            ].map((f, i) => (
              <div key={i} className="flex gap-4 p-6 rounded-2xl border border-border hover:shadow-sm transition-shadow">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${f.color}`}>
                  <f.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-base mb-1">{f.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — redesigned with card approach matching the preceding sections */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="relative rounded-3xl overflow-hidden bg-secondary text-secondary-foreground p-10 md:p-16 shadow-xl">
              {/* decorative blobs */}
              <div className="absolute -top-16 -right-16 w-64 h-64 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-primary/10 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                <div className="space-y-5">
                  <div className="inline-flex items-center gap-2 bg-primary/20 text-primary rounded-full px-3 py-1 text-sm font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    Start free — no credit card
                  </div>
                  <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">
                    Ready to secure<br />your family?
                  </h2>
                  <p className="text-secondary-foreground/70 text-lg leading-relaxed max-w-md">
                    Set it up once for your parents, and let ScamShield act as their vigilant digital guardian — 24 hours a day, 7 days a week.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <Link href="/scanner">
                      <Button size="lg" className="h-13 px-7 text-base font-bold rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-primary/30 transition-all w-full sm:w-auto">
                        Start Scanning Free <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </Link>
                    <Link href="/pricing">
                      <Button size="lg" variant="outline" className="h-13 px-7 text-base font-semibold border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10 rounded-full w-full sm:w-auto">
                        See Pricing
                      </Button>
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { stat: "₹2,34,000", label: "Average scam loss prevented", color: "text-primary" },
                    { stat: "Rs.189/mo", label: "Family protection plan", color: "text-emerald-400" },
                    { stat: "< 10 sec", label: "Verdict response time", color: "text-secondary-foreground" },
                    { stat: "94%", label: "Precision on Indian taxonomy", color: "text-secondary-foreground" },
                  ].map((s, i) => (
                    <div key={i} className="bg-secondary-foreground/5 border border-secondary-foreground/10 rounded-2xl p-5">
                      <div className={`text-2xl font-extrabold mb-1 ${s.color}`}>{s.stat}</div>
                      <div className="text-secondary-foreground/60 text-sm">{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
