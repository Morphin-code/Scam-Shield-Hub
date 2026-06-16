import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Shield, AlertTriangle, ShieldCheck, ShieldAlert, Loader2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useCreateScan, useListScans } from "@workspace/api-client-react";
import type { Scan } from "@workspace/api-client-react/src/generated/api.schemas";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const scanFormSchema = z.object({
  message: z.string().min(10, "Message must be at least 10 characters to analyze."),
  phoneNumber: z.string().optional(),
  familyMemberName: z.string().optional(),
});

type ScanFormValues = z.infer<typeof scanFormSchema>;

export default function ScanPage() {
  const [activeScan, setActiveScan] = useState<Scan | null>(null);
  
  const createScan = useCreateScan();
  const { data: recentScans, isLoading: isLoadingHistory, refetch } = useListScans();

  const form = useForm<ScanFormValues>({
    resolver: zodResolver(scanFormSchema),
    defaultValues: {
      message: "",
      phoneNumber: "",
      familyMemberName: "",
    },
  });

  function onSubmit(data: ScanFormValues) {
    createScan.mutate({ data }, {
      onSuccess: (result) => {
        setActiveScan(result);
        refetch();
        form.reset();
      }
    });
  }

  const getScoreColor = (score: number) => {
    if (score < 30) return "text-emerald-500";
    if (score < 70) return "text-primary";
    return "text-destructive";
  };

  const getVerdictIcon = (verdict: string) => {
    switch (verdict) {
      case "safe": return <ShieldCheck className="w-16 h-16 text-emerald-500" />;
      case "suspicious": return <AlertTriangle className="w-16 h-16 text-primary" />;
      case "scam": return <ShieldAlert className="w-16 h-16 text-destructive" />;
      default: return <Shield className="w-16 h-16 text-muted-foreground" />;
    }
  };

  const getBadgeVariant = (verdict: string) => {
    switch (verdict) {
      case "safe": return "secondary"; // Will custom style
      case "suspicious": return "default";
      case "scam": return "destructive";
      default: return "outline";
    }
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-8 md:py-12 max-w-6xl">
      <div className="mb-8 md:mb-12">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4">Message Scanner</h1>
        <p className="text-lg text-muted-foreground">Paste any suspicious message to get an instant AI security verdict.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Scanner Form */}
        <div className="space-y-6">
          <Card className="border-border shadow-md">
            <CardHeader>
              <CardTitle>Scan a Message</CardTitle>
              <CardDescription>We will analyze the text for known scam vectors.</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Suspicious Message</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Paste WhatsApp message, SMS, or email here..." 
                            className="min-h-[150px] resize-none text-base"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="phoneNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Sender Phone (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="+91..." {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="familyMemberName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Targeted Family Member (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g. Dad, Mom" {...field} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  </div>
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full text-lg h-14"
                    disabled={createScan.isPending}
                  >
                    {createScan.isPending ? (
                      <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Analyzing...</>
                    ) : (
                      <><Shield className="mr-2 h-5 w-5" /> Check for Scam</>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        {/* Results Area */}
        <div className="space-y-6">
          {activeScan ? (
            <Card className="border-border shadow-lg animate-in slide-in-from-right-8 fade-in duration-500 overflow-hidden relative">
              <div className={cn(
                "absolute top-0 left-0 w-2 h-full",
                activeScan.verdict === "safe" ? "bg-emerald-500" : 
                activeScan.verdict === "suspicious" ? "bg-primary" : "bg-destructive"
              )} />
              <CardHeader className="pl-8 pb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl mb-2">Verdict</CardTitle>
                    <Badge variant={getBadgeVariant(activeScan.verdict)} className={cn(
                      "text-sm px-3 py-1 uppercase tracking-widest",
                      activeScan.verdict === "safe" && "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-100"
                    )}>
                      {activeScan.verdict}
                    </Badge>
                  </div>
                  {getVerdictIcon(activeScan.verdict)}
                </div>
              </CardHeader>
              <CardContent className="pl-8 space-y-6">
                <div className="flex items-center gap-6">
                  <div className="relative w-24 h-24 flex items-center justify-center rounded-full bg-muted/50">
                    <svg className="absolute inset-0 w-full h-full -rotate-90">
                      <circle cx="48" cy="48" r="40" className="stroke-muted fill-none stroke-[8]" />
                      <circle 
                        cx="48" 
                        cy="48" 
                        r="40" 
                        className={cn("fill-none stroke-[8] transition-all duration-1000 ease-out", getScoreColor(activeScan.scamScore))}
                        strokeDasharray="251.2"
                        strokeDashoffset={251.2 - (251.2 * activeScan.scamScore) / 100}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="text-center">
                      <div className={cn("text-2xl font-bold", getScoreColor(activeScan.scamScore))}>{activeScan.scamScore}</div>
                      <div className="text-[10px] uppercase font-bold text-muted-foreground">Score</div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg mb-1">Category: {activeScan.category}</h4>
                    {activeScan.rupeesAtRisk && activeScan.rupeesAtRisk > 0 && (
                      <p className="text-destructive font-semibold">
                        Estimated Risk: ₹{activeScan.rupeesAtRisk.toLocaleString("en-IN")}
                      </p>
                    )}
                  </div>
                </div>

                {activeScan.explanation && (
                  <div className="bg-muted p-4 rounded-lg text-sm leading-relaxed border border-border">
                    <strong className="block mb-2">Why it was flagged:</strong>
                    {activeScan.explanation}
                  </div>
                )}

                {activeScan.isReportedToCertIn && (
                  <div className="flex items-center gap-2 text-sm text-primary font-medium bg-primary/10 p-3 rounded-lg border border-primary/20">
                    <ShieldCheck className="h-5 w-5" />
                    Auto-reported to CERT-In for immediate action.
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <Card className="border-border shadow-sm h-full flex flex-col items-center justify-center text-center p-12 bg-muted/30">
              <Shield className="h-16 w-16 text-muted-foreground/30 mb-4" />
              <h3 className="text-xl font-semibold mb-2">Awaiting Message</h3>
              <p className="text-muted-foreground max-w-sm">
                Submit a message on the left to receive a real-time AI security analysis.
              </p>
            </Card>
          )}
        </div>
      </div>
      
      {/* History */}
      {recentScans && recentScans.length > 0 && (
        <div className="mt-16 border-t pt-12">
          <h2 className="text-2xl font-bold mb-6">Recent Scans</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentScans.slice(0, 6).map((scan) => (
              <Card key={scan.id} className="text-sm cursor-pointer hover:border-primary/50 transition-colors" onClick={() => setActiveScan(scan)}>
                <CardHeader className="p-4 pb-2">
                  <div className="flex justify-between items-center mb-2">
                    <Badge variant={getBadgeVariant(scan.verdict)} className="text-[10px] px-2 py-0">
                      {scan.verdict}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{new Date(scan.createdAt).toLocaleDateString()}</span>
                  </div>
                  <CardTitle className="text-base truncate">{scan.category}</CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <p className="text-muted-foreground line-clamp-2">{scan.message}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
