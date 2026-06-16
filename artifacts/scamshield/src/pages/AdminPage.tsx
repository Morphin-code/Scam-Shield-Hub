import { useState, useEffect } from "react";
import { useAuth } from "@workspace/replit-auth-web";
import {
  Shield, Users, ScanLine, MessageSquare, TrendingUp, ChevronDown, ChevronUp,
  AlertTriangle, CheckCircle, Clock, Mail, Phone, Activity, Lock
} from "lucide-react";

type OverviewData = {
  totalUsers: number;
  totalScans: number;
  totalContacts: number;
  totalScamsBlocked: number;
  totalRupeesProtected: number;
  recentScans: ScanRow[];
  recentContacts: ContactRow[];
};

type UserRow = {
  id: string;
  email: string | null;
  firstName: string | null;
  lastName: string | null;
  profileImageUrl: string | null;
  createdAt: string;
  scanCount: number;
  scamsBlocked: number;
  rupeesProtected: number;
};

type ScanRow = {
  id: number;
  userId: string | null;
  message: string;
  phoneNumber: string | null;
  familyMemberName: string | null;
  scamScore: number;
  verdict: string;
  category: string;
  isReportedToCertIn: boolean;
  rupeesAtRisk: number | null;
  createdAt: string;
};

type ContactRow = {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: string;
  createdAt: string;
};

function VerdictBadge({ verdict }: { verdict: string }) {
  if (verdict === "scam") return <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-700">Scam</span>;
  if (verdict === "suspicious") return <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">Suspicious</span>;
  return <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-green-100 text-green-700">Safe</span>;
}

function StatusBadge({ status, onUpdate }: { status: string; onUpdate: (s: string) => void }) {
  const [open, setOpen] = useState(false);
  const colors: Record<string, string> = {
    new: "bg-blue-100 text-blue-700",
    in_progress: "bg-amber-100 text-amber-700",
    resolved: "bg-green-100 text-green-700",
  };
  return (
    <div className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className={`px-2 py-0.5 rounded-full text-xs font-semibold cursor-pointer flex items-center gap-1 ${colors[status] ?? "bg-gray-100 text-gray-600"}`}
      >
        {status.replace("_", " ")} <ChevronDown className="w-3 h-3" />
      </button>
      {open && (
        <div className="absolute z-10 mt-1 bg-white border border-gray-100 rounded-xl shadow-lg text-xs overflow-hidden">
          {["new", "in_progress", "resolved"].map(s => (
            <button key={s} className="block w-full text-left px-4 py-2 hover:bg-amber-50 transition-colors"
              onClick={() => { onUpdate(s); setOpen(false); }}>
              {s.replace("_", " ")}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

type Tab = "overview" | "users" | "scans" | "contacts";

export function AdminPage() {
  const { isAuthenticated } = useAuth();
  const [tab, setTab] = useState<Tab>("overview");
  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [users, setUsers] = useState<UserRow[]>([]);
  const [scans, setScans] = useState<ScanRow[]>([]);
  const [contacts, setContacts] = useState<ContactRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [expandedScan, setExpandedScan] = useState<number | null>(null);
  const [expandedContact, setExpandedContact] = useState<number | null>(null);

  async function fetchTab(t: Tab) {
    setLoading(true);
    try {
      if (t === "overview" && !overview) {
        const r = await fetch("/api/admin/overview");
        if (r.ok) setOverview(await r.json());
      }
      if (t === "users" && users.length === 0) {
        const r = await fetch("/api/admin/users");
        if (r.ok) setUsers(await r.json());
      }
      if (t === "scans" && scans.length === 0) {
        const r = await fetch("/api/admin/scans?limit=100");
        if (r.ok) setScans(await r.json());
      }
      if (t === "contacts" && contacts.length === 0) {
        const r = await fetch("/api/admin/contacts");
        if (r.ok) setContacts(await r.json());
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { if (isAuthenticated) fetchTab(tab); }, [tab, isAuthenticated]);

  async function updateContactStatus(id: number, status: string) {
    await fetch(`/api/admin/contacts/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setContacts(prev => prev.map(c => c.id === id ? { ...c, status } : c));
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 text-center px-4">
        <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center">
          <Lock className="w-8 h-8 text-amber-500" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Operations Portal</h2>
          <p className="text-gray-500 max-w-sm">Sign in to access the ScamShield operations portal.</p>
        </div>
        <a href="/api/login" className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-xl transition-colors">
          Log in
        </a>
      </div>
    );
  }

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: "overview", label: "Overview", icon: <Activity className="w-4 h-4" /> },
    { key: "users", label: "Users", icon: <Users className="w-4 h-4" /> },
    { key: "scans", label: "All Scans", icon: <ScanLine className="w-4 h-4" /> },
    { key: "contacts", label: "Contact Inbox", icon: <MessageSquare className="w-4 h-4" /> },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
          <Shield className="w-5 h-5 text-amber-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Operations Portal</h1>
          <p className="text-sm text-gray-500">ScamShield internal dashboard</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit">
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              tab === t.key ? "bg-white shadow-sm text-amber-600" : "text-gray-500 hover:text-gray-800"
            }`}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <div className="w-4 h-4 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
          Loading…
        </div>
      )}

      {/* Overview */}
      {tab === "overview" && overview && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { label: "Total Users", value: overview.totalUsers, icon: <Users className="w-4 h-4" />, color: "text-blue-600" },
              { label: "Total Scans", value: overview.totalScans, icon: <ScanLine className="w-4 h-4" />, color: "text-gray-700" },
              { label: "Scams Blocked", value: overview.totalScamsBlocked, icon: <AlertTriangle className="w-4 h-4" />, color: "text-red-600" },
              { label: "Contact Forms", value: overview.totalContacts, icon: <Mail className="w-4 h-4" />, color: "text-purple-600" },
              { label: "Rupees Protected", value: `₹${Number(overview.totalRupeesProtected).toLocaleString("en-IN")}`, icon: <TrendingUp className="w-4 h-4" />, color: "text-green-600" },
            ].map(card => (
              <div key={card.label} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
                <div className={`${card.color} mb-2`}>{card.icon}</div>
                <div className={`text-2xl font-bold ${card.color}`}>{card.value}</div>
                <div className="text-xs text-gray-400 mt-1">{card.label}</div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-50 font-semibold text-gray-800 text-sm">Recent Scans</div>
              <ul className="divide-y divide-gray-50">
                {overview.recentScans.map(s => (
                  <li key={s.id} className="px-5 py-3 flex items-center gap-3">
                    <VerdictBadge verdict={s.verdict} />
                    <span className="text-xs text-gray-500 flex-1 truncate">{s.message}</span>
                    <span className="text-xs text-gray-400 flex-shrink-0">{new Date(s.createdAt).toLocaleDateString("en-IN")}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-50 font-semibold text-gray-800 text-sm">Recent Contact Forms</div>
              <ul className="divide-y divide-gray-50">
                {overview.recentContacts.length === 0 ? (
                  <li className="px-5 py-8 text-center text-sm text-gray-400">No contact submissions yet</li>
                ) : overview.recentContacts.map(c => (
                  <li key={c.id} className="px-5 py-3">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs font-medium text-gray-700">{c.name}</span>
                      <span className="text-xs text-gray-400">{c.email}</span>
                    </div>
                    <p className="text-xs text-gray-500 truncate">{c.subject}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Users */}
      {tab === "users" && (
        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Registered Users</h2>
            <span className="text-sm text-gray-400">{users.length} total</span>
          </div>
          {users.length === 0 && !loading ? (
            <div className="py-16 text-center text-gray-400 text-sm">No users yet — be the first to log in!</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
                    <th className="px-6 py-3 text-left">User</th>
                    <th className="px-6 py-3 text-left">Email</th>
                    <th className="px-6 py-3 text-right">Scans</th>
                    <th className="px-6 py-3 text-right">Scams Found</th>
                    <th className="px-6 py-3 text-right">₹ Protected</th>
                    <th className="px-6 py-3 text-left">Joined</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {users.map(u => (
                    <tr key={u.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {u.profileImageUrl ? (
                            <img src={u.profileImageUrl} className="w-8 h-8 rounded-full object-cover" alt="" />
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 font-bold text-xs">
                              {(u.firstName?.[0] ?? u.email?.[0] ?? "?").toUpperCase()}
                            </div>
                          )}
                          <span className="font-medium text-gray-800">
                            {[u.firstName, u.lastName].filter(Boolean).join(" ") || "—"}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-500">{u.email ?? "—"}</td>
                      <td className="px-6 py-4 text-right font-semibold text-gray-800">{u.scanCount}</td>
                      <td className="px-6 py-4 text-right font-semibold text-red-600">{u.scamsBlocked}</td>
                      <td className="px-6 py-4 text-right font-semibold text-green-600">₹{u.rupeesProtected.toLocaleString("en-IN")}</td>
                      <td className="px-6 py-4 text-gray-400 text-xs">{new Date(u.createdAt).toLocaleDateString("en-IN")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Scans */}
      {tab === "scans" && (
        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">All Scans</h2>
            <span className="text-sm text-gray-400">{scans.length} records</span>
          </div>
          <ul className="divide-y divide-gray-50">
            {scans.map(s => (
              <li key={s.id}>
                <button
                  className="w-full text-left px-6 py-4 hover:bg-gray-50/50 transition-colors"
                  onClick={() => setExpandedScan(expandedScan === s.id ? null : s.id)}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0
                      ${s.verdict === "scam" ? "bg-red-100 text-red-600" : s.verdict === "suspicious" ? "bg-amber-100 text-amber-600" : "bg-green-100 text-green-600"}`}>
                      {s.scamScore}
                    </div>
                    <VerdictBadge verdict={s.verdict} />
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{s.category}</span>
                    <span className="text-sm text-gray-600 flex-1 truncate">{s.message}</span>
                    {s.userId && <span className="text-xs text-blue-500 bg-blue-50 px-2 py-0.5 rounded-full flex-shrink-0">user scan</span>}
                    <span className="text-xs text-gray-400 flex-shrink-0 hidden sm:block">{new Date(s.createdAt).toLocaleDateString("en-IN")}</span>
                    {expandedScan === s.id ? <ChevronUp className="w-4 h-4 text-gray-400 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />}
                  </div>
                </button>
                {expandedScan === s.id && (
                  <div className="px-6 pb-4 bg-gray-50/50 text-sm space-y-2 border-t border-gray-100">
                    <div className="pt-3 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      <div><span className="text-gray-400">Scan ID</span><div className="font-mono font-bold text-gray-700">#{s.id}</div></div>
                      <div><span className="text-gray-400">User ID</span><div className="font-mono text-gray-600 truncate">{s.userId ?? "anonymous"}</div></div>
                      {s.phoneNumber && <div><span className="text-gray-400">Phone</span><div className="text-gray-700">{s.phoneNumber}</div></div>}
                      {s.familyMemberName && <div><span className="text-gray-400">For</span><div className="text-gray-700">{s.familyMemberName}</div></div>}
                      {s.rupeesAtRisk && <div><span className="text-gray-400">Rupees at risk</span><div className="text-red-600 font-semibold">₹{s.rupeesAtRisk.toLocaleString("en-IN")}</div></div>}
                      {s.isReportedToCertIn && <div><span className="text-gray-400">CERT-In</span><div className="text-purple-600 font-semibold">Reported</div></div>}
                    </div>
                    <p className="text-gray-700 bg-white border border-gray-100 rounded-xl p-3 text-xs leading-relaxed">{s.message}</p>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Contacts */}
      {tab === "contacts" && (
        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">Contact Form Submissions</h2>
            <span className="text-sm text-gray-400">{contacts.length} submissions</span>
          </div>
          {contacts.length === 0 && !loading ? (
            <div className="py-16 text-center text-gray-400 text-sm">No contact submissions yet</div>
          ) : (
            <ul className="divide-y divide-gray-50">
              {contacts.map(c => (
                <li key={c.id}>
                  <button
                    className="w-full text-left px-6 py-4 hover:bg-gray-50/50 transition-colors"
                    onClick={() => setExpandedContact(expandedContact === c.id ? null : c.id)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 text-xs font-bold flex-shrink-0">
                        {c.name[0].toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-medium text-gray-800 text-sm">{c.name}</span>
                          <span className="text-xs text-gray-400">{c.email}</span>
                          <StatusBadge status={c.status} onUpdate={(s) => updateContactStatus(c.id, s)} />
                        </div>
                        <p className="text-xs text-gray-500 mt-0.5 truncate">{c.subject}</p>
                      </div>
                      <span className="text-xs text-gray-400 flex-shrink-0 hidden sm:block">{new Date(c.createdAt).toLocaleDateString("en-IN")}</span>
                      {expandedContact === c.id ? <ChevronUp className="w-4 h-4 text-gray-400 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />}
                    </div>
                  </button>
                  {expandedContact === c.id && (
                    <div className="px-6 pb-4 bg-gray-50/50 border-t border-gray-100">
                      <div className="pt-3 grid grid-cols-2 gap-3 text-xs mb-3">
                        <div><span className="text-gray-400">From</span><div className="text-gray-700 font-medium">{c.name}</div></div>
                        <div><span className="text-gray-400">Email</span><div className="text-gray-700">{c.email}</div></div>
                        <div><span className="text-gray-400">Subject</span><div className="text-gray-700">{c.subject}</div></div>
                        <div><span className="text-gray-400">Received</span><div className="text-gray-700">{new Date(c.createdAt).toLocaleString("en-IN")}</div></div>
                      </div>
                      <p className="text-sm text-gray-700 bg-white border border-gray-100 rounded-xl p-3 leading-relaxed">{c.message}</p>
                      <div className="mt-3 flex gap-2">
                        {["new", "in_progress", "resolved"].map(s => (
                          <button
                            key={s}
                            onClick={() => updateContactStatus(c.id, s)}
                            className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-colors ${
                              c.status === s ? "bg-amber-500 text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                            }`}
                          >
                            {s.replace("_", " ")}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
