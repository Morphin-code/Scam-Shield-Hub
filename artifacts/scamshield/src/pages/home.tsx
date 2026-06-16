import { Link } from "wouter";
import { ArrowRight, ShieldCheck, ShieldAlert, Zap, Lock, Eye, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full py-20 md:py-32 overflow-hidden bg-secondary text-secondary-foreground">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              India's #1 AI Scam Protection
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
              Protect your family from <span className="text-primary">digital fraud.</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl">
              Forward suspicious WhatsApp messages and get an instant AI verdict. Don't let scammers steal your family's life savings.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/scan">
                <Button size="lg" className="h-14 px-8 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground rounded-full w-full sm:w-auto">
                  Scan a Message Now <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/pricing">
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10 rounded-full w-full sm:w-auto">
                  View Protection Plans
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-background border-b">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x border-border">
            <div className="flex flex-col items-center py-4">
              <span className="text-4xl md:text-5xl font-bold text-destructive mb-2">₹1,750 Cr</span>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Lost to UPI Fraud (2023)</span>
            </div>
            <div className="flex flex-col items-center py-4">
              <span className="text-4xl md:text-5xl font-bold text-foreground mb-2">500M+</span>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Indians on WhatsApp</span>
            </div>
            <div className="flex flex-col items-center py-4">
              <span className="text-4xl md:text-5xl font-bold text-primary mb-2">95,000+</span>
              <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Cybercrime Cases Monthly</span>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">How ScamShield Works</h2>
            <p className="text-lg text-muted-foreground">Four simple steps to total peace of mind for you and your family.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { title: "Forward", desc: "Send any suspicious WhatsApp message, SMS, or email to ScamShield.", icon: ArrowRight, color: "text-blue-500" },
              { title: "Analyze", desc: "Our AI scans the text against millions of known fraud patterns in real-time.", icon: Eye, color: "text-purple-500" },
              { title: "Score", desc: "Get an instant 0-100 danger score and clear verdict (Safe/Scam).", icon: Zap, color: "text-primary" },
              { title: "Protect", desc: "If it's a scam, we alert you, explain the trick, and auto-report it to CERT-In.", icon: ShieldCheck, color: "text-emerald-500" },
            ].map((step, i) => (
              <div key={i} className="relative flex flex-col items-center text-center p-6 bg-card rounded-2xl border shadow-sm hover:shadow-md transition-all">
                <div className={`h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-6 ${step.color}`}>
                  <step.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-2">{i + 1}. {step.title}</h3>
                <p className="text-muted-foreground">{step.desc}</p>
                {i < 3 && <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-[2px] bg-border" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent_50%)]" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to secure your family?</h2>
          <p className="text-xl mb-10 text-primary-foreground/90 max-w-2xl mx-auto">
            Set it up once for your parents, and let ScamShield act as their vigilant digital guardian 24/7.
          </p>
          <Link href="/scan">
            <Button size="lg" variant="secondary" className="h-14 px-10 text-lg font-bold rounded-full text-secondary hover:text-secondary hover:bg-secondary/90 shadow-xl">
              Start Scanning Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
