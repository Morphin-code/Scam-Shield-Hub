import { useListPricing } from "@workspace/api-client-react";
import { Loader2, Check, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function PricingPage() {
  const { data: plans, isLoading } = useListPricing();

  if (isLoading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const consumerPlans = plans?.filter(p => p.tier === "consumer") || [];
  const b2bPlans = plans?.filter(p => p.tier === "b2b") || [];

  return (
    <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Protection plans for every family</h1>
        <p className="text-xl text-muted-foreground">
          Invest in your family's digital safety. Prevent losing lakhs to a single scam message.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
        {consumerPlans.map((plan) => (
          <Card 
            key={plan.id} 
            className={cn(
              "relative flex flex-col h-full",
              plan.isPopular ? "border-primary shadow-xl scale-105 z-10" : "border-border"
            )}
          >
            {plan.isPopular && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Badge className="bg-primary text-primary-foreground font-bold px-3 py-1 uppercase tracking-wider">
                  Most Popular
                </Badge>
              </div>
            )}
            <CardHeader className="text-center pb-8 pt-8">
              <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
              <div className="mb-2">
                {plan.price === 0 ? (
                  <span className="text-5xl font-extrabold">Free</span>
                ) : (
                  <>
                    <span className="text-5xl font-extrabold">₹{plan.price}</span>
                    <span className="text-muted-foreground">/{plan.billingCycle === 'yearly' ? 'yr' : 'mo'}</span>
                  </>
                )}
              </div>
              <CardDescription>{plan.priceNote || "Great for getting started"}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-4">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <Check className="h-5 w-5 text-primary shrink-0 mr-3 mt-0.5" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="pt-6 pb-8">
              <Button 
                className="w-full h-12 text-lg" 
                variant={plan.isPopular ? "default" : "outline"}
              >
                {plan.price === 0 ? "Start Free" : "Subscribe Now"}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {b2bPlans.length > 0 && (
        <div className="max-w-4xl mx-auto bg-secondary text-secondary-foreground rounded-3xl p-8 md:p-12 text-center">
          <Shield className="w-12 h-12 mx-auto mb-6 text-primary" />
          <h2 className="text-3xl font-bold mb-4">Need Enterprise Protection?</h2>
          <p className="text-lg text-secondary-foreground/80 mb-8 max-w-2xl mx-auto">
            ScamShield API for Banks, Telcos, and Enterprise platforms to protect thousands of users at scale.
          </p>
          <Button size="lg" className="h-14 px-8 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground">
            Contact Enterprise Sales
          </Button>
        </div>
      )}
    </div>
  );
}
