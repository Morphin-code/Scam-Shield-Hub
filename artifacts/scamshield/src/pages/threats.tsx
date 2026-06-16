import { useListThreats } from "@workspace/api-client-react";
import { Loader2, MapPin, AlertCircle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function ThreatsPage() {
  const { data: threats, isLoading } = useListThreats();
  const [search, setSearch] = useState("");

  if (isLoading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const filteredThreats = threats?.filter(t => 
    t.city.toLowerCase().includes(search.toLowerCase()) || 
    t.state.toLowerCase().includes(search.toLowerCase()) ||
    t.scamType.toLowerCase().includes(search.toLowerCase())
  ) || [];

  const getRiskColor = (level: string) => {
    switch (level) {
      case "critical": return "bg-red-500 text-white dark:bg-red-600";
      case "high": return "bg-orange-500 text-white dark:bg-orange-600";
      case "medium": return "bg-amber-500 text-white dark:bg-amber-600";
      case "low": return "bg-emerald-500 text-white dark:bg-emerald-600";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Live Threat Map</h1>
          <p className="text-muted-foreground">Real-time intelligence on active scam vectors across India.</p>
        </div>
        <div className="w-full md:w-72">
          <Input 
            placeholder="Search city, state or scam type..." 
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredThreats.map((threat) => (
          <Card key={threat.id} className="group hover:border-primary/50 transition-colors duration-300">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start mb-2">
                <Badge className={cn("uppercase text-[10px] font-bold tracking-wider", getRiskColor(threat.riskLevel))}>
                  {threat.riskLevel} Risk
                </Badge>
                <div className="flex items-center text-xs text-muted-foreground">
                  <Clock className="w-3 h-3 mr-1" />
                  {new Date(threat.lastReported).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
              <CardTitle className="text-lg">{threat.scamType}</CardTitle>
              <CardDescription className="flex items-center mt-1">
                <MapPin className="w-3 h-3 mr-1" />
                {threat.city}, {threat.state}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mt-2 pt-4 border-t border-border/50">
                <span className="text-sm text-muted-foreground">Reports in last 24h</span>
                <span className="font-bold flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1 text-destructive" />
                  {threat.reportCount}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
        {filteredThreats.length === 0 && (
          <div className="col-span-full py-12 text-center text-muted-foreground">
            No active threats match your search criteria.
          </div>
        )}
      </div>
    </div>
  );
}
