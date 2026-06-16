import { useGetStats } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShieldCheck, Flame, MessageSquare, AlertTriangle, Users, BarChart3, Loader2 } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export default function DashboardPage() {
  const { data: stats, isLoading } = useGetStats();

  if (isLoading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!stats) return null;

  const COLORS = ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))', 'hsl(var(--chart-4))', 'hsl(var(--chart-5))'];

  const weeklyData = [
    { name: 'Mon', scans: Math.round(stats.weeklyScans * 0.1) },
    { name: 'Tue', scans: Math.round(stats.weeklyScans * 0.15) },
    { name: 'Wed', scans: Math.round(stats.weeklyScans * 0.12) },
    { name: 'Thu', scans: Math.round(stats.weeklyScans * 0.18) },
    { name: 'Fri', scans: Math.round(stats.weeklyScans * 0.2) },
    { name: 'Sat', scans: Math.round(stats.weeklyScans * 0.15) },
    { name: 'Sun', scans: Math.round(stats.weeklyScans * 0.1) },
  ];

  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight mb-2">Family Dashboard</h1>
        <p className="text-muted-foreground">Monitor protection status across all connected numbers.</p>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card className="bg-emerald-500/10 border-emerald-500/20 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mt-10" />
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-emerald-800 dark:text-emerald-300 mb-1 uppercase tracking-wider">Total Protection</p>
                <h2 className="text-4xl font-bold text-emerald-600 dark:text-emerald-400">
                  ₹{stats.rupeesProtected.toLocaleString("en-IN")}
                </h2>
                <p className="text-sm text-emerald-700 dark:text-emerald-500 mt-2">
                  Potential losses prevented this year
                </p>
              </div>
              <div className="p-3 bg-emerald-500/20 rounded-full">
                <ShieldCheck className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-orange-500/10 border-orange-500/20 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl -mr-10 -mt-10" />
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-orange-800 dark:text-orange-300 mb-1 uppercase tracking-wider">Safety Streak</p>
                <div className="flex items-baseline gap-2">
                  <h2 className="text-4xl font-bold text-orange-600 dark:text-orange-400">
                    {stats.scamStreakDays} Days
                  </h2>
                </div>
                <p className="text-sm text-orange-700 dark:text-orange-500 mt-2">
                  Without falling victim to a scam
                </p>
              </div>
              <div className="p-3 bg-orange-500/20 rounded-full">
                <Flame className="w-8 h-8 text-orange-600 dark:text-orange-400" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Scans", value: stats.totalScans, icon: MessageSquare, color: "text-blue-500" },
          { label: "Scams Blocked", value: stats.scamsBlocked, icon: AlertTriangle, color: "text-destructive" },
          { label: "Safe Messages", value: stats.safeMessages, icon: ShieldCheck, color: "text-emerald-500" },
          { label: "Family Numbers", value: stats.familyNumbers, icon: Users, color: "text-primary" },
        ].map((stat, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div>
                <h3 className="text-2xl font-bold">{stat.value.toLocaleString()}</h3>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Scam Categories</CardTitle>
            <CardDescription>Breakdown of threats targeting your family</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.scamsByCategory}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="count"
                    nameKey="category"
                  >
                    {stats.scamsByCategory.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {stats.scamsByCategory.map((cat, i) => (
                <div key={i} className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                  <span className="truncate">{cat.category}</span>
                  <span className="ml-auto font-medium text-muted-foreground">{cat.count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Activity</CardTitle>
            <CardDescription>Message scan volume over the last 7 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  />
                  <Tooltip
                    cursor={{ fill: 'hsl(var(--muted)/0.5)' }}
                    contentStyle={{ borderRadius: '8px', border: '1px solid hsl(var(--border))' }}
                  />
                  <Bar dataKey="scans" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
