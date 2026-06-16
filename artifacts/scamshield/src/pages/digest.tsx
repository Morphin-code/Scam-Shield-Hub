import { useGetDigest } from "@workspace/api-client-react";
import { Loader2, ShieldCheck, Mail, Calendar, User, ArrowRight, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Link } from "wouter";

export default function DigestPage() {
  const { data: digest, isLoading } = useGetDigest();

  if (isLoading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!digest) return null;

  return (
    <div className="container mx-auto px-4 md:px-6 py-8 max-w-4xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Weekly Family Digest</h1>
          <div className="flex items-center text-muted-foreground gap-2">
            <Calendar className="w-4 h-4" />
            <span>{new Date(digest.weekStart).toLocaleDateString()} — {new Date(digest.weekEnd).toLocaleDateString()}</span>
          </div>
        </div>
        <Button variant="outline">
          <Mail className="w-4 h-4 mr-2" />
          Email to Family
        </Button>
      </div>

      <Card className="bg-secondary text-secondary-foreground border-none shadow-xl mb-8 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <CardContent className="p-8 md:p-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-secondary-foreground/20">
            <div className="py-4">
              <p className="text-secondary-foreground/70 font-medium uppercase tracking-wider text-sm mb-2">Total Scans</p>
              <p className="text-5xl font-bold">{digest.totalFamilyScans}</p>
            </div>
            <div className="py-4">
              <p className="text-secondary-foreground/70 font-medium uppercase tracking-wider text-sm mb-2">Threats Blocked</p>
              <p className="text-5xl font-bold text-primary">{digest.scamsBlocked}</p>
            </div>
            <div className="py-4">
              <p className="text-secondary-foreground/70 font-medium uppercase tracking-wider text-sm mb-2">Protected Funds</p>
              <p className="text-5xl font-bold text-emerald-400">₹{digest.rupeesProtected.toLocaleString('en-IN')}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <h2 className="text-2xl font-bold mb-4">Family Member Activity</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
        {digest.familyMembers.map((member, i) => (
          <Card key={i} className="overflow-hidden">
            <CardContent className="p-0">
              <div className="flex items-center p-4 border-b">
                <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mr-4">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.phoneNumber}</p>
                </div>
              </div>
              <div className="flex divide-x bg-muted/30">
                <div className="flex-1 p-4 text-center">
                  <p className="text-2xl font-bold">{member.scansThisWeek}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Scans</p>
                </div>
                <div className="flex-1 p-4 text-center">
                  <p className={cn("text-2xl font-bold", member.scamsBlocked > 0 ? "text-destructive" : "")}>
                    {member.scamsBlocked}
                  </p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Blocked</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <h2 className="text-2xl font-bold mb-4">Recent Blocked Scans</h2>
      <div className="space-y-4">
        {digest.recentScams.map((scan) => (
          <div key={scan.id} className="flex gap-4 p-4 rounded-xl border bg-card items-start">
            <div className="mt-1">
              {scan.verdict === 'scam' ? (
                <AlertTriangle className="h-6 w-6 text-destructive" />
              ) : (
                <ShieldCheck className="h-6 w-6 text-primary" />
              )}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <Badge variant="destructive" className="mb-1">{scan.category}</Badge>
                  <p className="text-sm text-muted-foreground">Received by {scan.familyMemberName || 'Unknown'} on {new Date(scan.createdAt).toLocaleDateString()}</p>
                </div>
                {scan.rupeesAtRisk && scan.rupeesAtRisk > 0 && (
                  <span className="font-bold text-destructive">₹{scan.rupeesAtRisk.toLocaleString('en-IN')} Risk</span>
                )}
              </div>
              <p className="text-sm p-3 bg-muted rounded-lg italic text-foreground/80 line-clamp-2">
                "{scan.message}"
              </p>
            </div>
          </div>
        ))}
        {digest.recentScams.length === 0 && (
          <div className="text-center p-8 border border-dashed rounded-xl bg-muted/20">
            <ShieldCheck className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
            <h3 className="font-medium text-lg">No scams detected this week!</h3>
            <p className="text-muted-foreground">Your family's inbox has been clean.</p>
          </div>
        )}
      </div>

      <div className="mt-12 text-center">
         <Link href="/dashboard">
          <Button variant="outline" className="gap-2">
            Go to Dashboard <ArrowRight className="w-4 h-4" />
          </Button>
         </Link>
      </div>
    </div>
  );
}
