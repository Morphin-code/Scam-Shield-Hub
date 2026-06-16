import { useAuth } from "@workspace/replit-auth-web";
import { useListScans } from "@workspace/api-client-react";
import { Shield, AlertTriangle, CheckCircle, Clock, Phone, User, ChevronRight } from "lucide-react";
import { Link } from "wouter";

function VerdictBadge({ verdict }: { verdict: string }) {
  if (verdict === "scam") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-700">
        <AlertTriangle className="w-3 h-3" /> Scam
      </span>
    );
  }
  if (verdict === "suspicious") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">
        <AlertTriangle className="w-3 h-3" /> Suspicious
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-700">
      <CheckCircle className="w-3 h-3" /> Safe
    </span>
  );
}

function ScoreBar({ score }: { score: number }) {
  const color = score >= 70 ? "bg-red-500" : score >= 35 ? "bg-amber-500" : "bg-green-500";
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${score}%` }} />
      </div>
      <span className="text-xs font-bold text-gray-600 w-8 text-right">{score}</span>
    </div>
  );
}

export function HistoryPage() {
  const { user, isAuthenticated } = useAuth();
  const { data: scans, isLoading } = useListScans({ limit: 50 });

  if (!isAuthenticated) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 text-center px-4">
        <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center">
          <Shield className="w-8 h-8 text-amber-500" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Sign in to view your scan history</h2>
          <p className="text-gray-500 max-w-sm">Your personal scam scan history is saved when you're logged in. Sign in to see all messages you've checked.</p>
        </div>
        <a
          href="/api/login"
          className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-xl transition-colors"
        >
          Log in with Replit
        </a>
      </div>
    );
  }

  const stats = {
    total: scans?.length ?? 0,
    scams: scans?.filter(s => s.verdict === "scam").length ?? 0,
    safe: scans?.filter(s => s.verdict === "safe").length ?? 0,
    rupeesProtected: scans?.reduce((sum, s) => sum + (s.rupeesAtRisk ?? 0), 0) ?? 0,
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Scan History</h1>
          <p className="text-gray-500 mt-1">
            Messages scanned by{" "}
            <span className="font-medium text-gray-700">
              {user?.firstName ? `${user.firstName} ${user.lastName ?? ""}`.trim() : user?.email ?? "you"}
            </span>
          </p>
        </div>
        <Link
          to="/scanner"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-xl transition-colors text-sm"
        >
          <Shield className="w-4 h-4" /> Scan a new message
        </Link>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Scans", value: stats.total, color: "text-gray-900" },
          { label: "Scams Found", value: stats.scams, color: "text-red-600" },
          { label: "Safe Messages", value: stats.safe, color: "text-green-600" },
          { label: "Rupees Protected", value: `₹${stats.rupeesProtected.toLocaleString("en-IN")}`, color: "text-amber-600" },
        ].map((card) => (
          <div key={card.label} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm">
            <div className={`text-2xl font-bold ${card.color}`}>{card.value}</div>
            <div className="text-xs text-gray-500 mt-1">{card.label}</div>
          </div>
        ))}
      </div>

      {/* Scan list */}
      <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-50">
          <h2 className="font-semibold text-gray-900">All scans</h2>
        </div>

        {isLoading ? (
          <div className="py-16 flex flex-col items-center gap-3 text-gray-400">
            <div className="w-8 h-8 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
            <span className="text-sm">Loading your scans…</span>
          </div>
        ) : !scans || scans.length === 0 ? (
          <div className="py-16 flex flex-col items-center gap-3 text-gray-400">
            <Clock className="w-10 h-10" />
            <p className="text-sm font-medium">No scans yet</p>
            <p className="text-xs text-gray-400">Scan your first message to see it here</p>
          </div>
        ) : (
          <ul className="divide-y divide-gray-50">
            {scans.map((scan) => (
              <li key={scan.id} className="px-6 py-4 hover:bg-gray-50/50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className={`mt-0.5 w-9 h-9 flex-shrink-0 rounded-full flex items-center justify-center text-sm font-bold
                    ${scan.verdict === "scam" ? "bg-red-100 text-red-600" : scan.verdict === "suspicious" ? "bg-amber-100 text-amber-600" : "bg-green-100 text-green-600"}`}>
                    {scan.scamScore}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <VerdictBadge verdict={scan.verdict} />
                      <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{scan.category}</span>
                      {scan.isReportedToCertIn && (
                        <span className="text-xs text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">CERT-In reported</span>
                      )}
                    </div>

                    <p className="text-sm text-gray-700 line-clamp-2 mb-2">{scan.message}</p>

                    <ScoreBar score={scan.scamScore} />

                    <div className="flex flex-wrap items-center gap-4 mt-2 text-xs text-gray-400">
                      {scan.phoneNumber && (
                        <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{scan.phoneNumber}</span>
                      )}
                      {scan.familyMemberName && (
                        <span className="flex items-center gap-1"><User className="w-3 h-3" />{scan.familyMemberName}</span>
                      )}
                      {scan.rupeesAtRisk && (
                        <span className="text-red-500 font-medium">₹{scan.rupeesAtRisk.toLocaleString("en-IN")} at risk</span>
                      )}
                      <span><Clock className="w-3 h-3 inline mr-0.5" />{new Date(scan.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</span>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
