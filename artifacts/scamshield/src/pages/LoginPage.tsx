import { useState } from "react";
import { Shield, Eye, EyeOff } from "lucide-react";
import { useAuth } from "@workspace/replit-auth-web";
import { Link } from "wouter";

export default function LoginPage() {
  const { login } = useAuth();
  const [mode, setMode] = useState<"signup" | "signin">("signup");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-stretch bg-gray-50">
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-[45%] bg-[#F59E0B] relative overflow-hidden flex-col justify-between p-12">
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/10 rounded-full" />
        <div className="absolute bottom-20 right-10 w-56 h-56 bg-white/10 rounded-full" />
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-white/5 rounded-full" />

        <Link href="/" className="flex items-center gap-2.5 text-white font-bold text-xl z-10">
          <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          ScamShield
        </Link>

        <div className="z-10 space-y-6">
          <h2 className="text-4xl font-extrabold text-white leading-tight">
            Protect every<br />Indian family<br />online.
          </h2>
          <p className="text-white/80 text-lg leading-relaxed max-w-xs">
            Join thousands of families using AI-powered scam detection to stay safe from digital fraud.
          </p>
          <div className="flex flex-col gap-3">
            {[
              "Instant AI scam verdict in under 10 seconds",
              "Protect up to 4 family members",
              "Auto-report to CERT-In",
            ].map((f) => (
              <div key={f} className="flex items-center gap-3 text-white/90 text-sm">
                <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 12 12" className="w-3 h-3 fill-white">
                    <path d="M10 3L5 8.5 2 5.5" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                {f}
              </div>
            ))}
          </div>
        </div>

        <div className="z-10 text-white/50 text-sm">
          © 2026 ScamShield India
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-[400px] space-y-8">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center justify-center gap-2.5 text-amber-500 font-bold text-xl mb-8">
            <Shield className="w-6 h-6" />
            ScamShield
          </div>

          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {mode === "signup" ? "Sign up" : "Sign in"}
            </h1>
            <p className="text-gray-500 text-sm">
              {mode === "signup"
                ? "Create your ScamShield account"
                : "Welcome back — sign in to continue"}
            </p>
          </div>

          {/* Visual-only form — auth is handled by Replit OAuth */}
          <div className="space-y-4">
            {mode === "signup" && (
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700 block">Name</label>
                <input
                  type="text"
                  placeholder="Your full name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition text-sm"
                  readOnly
                  onFocus={(e) => e.target.blur()}
                  onClick={() => login()}
                />
              </div>
            )}

            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700 block">Email</label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition text-sm pr-10"
                  readOnly
                  onFocus={(e) => e.target.blur()}
                  onClick={() => login()}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700 block">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition text-sm pr-10"
                  readOnly
                  onFocus={(e) => e.target.blur()}
                  onClick={() => login()}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              onClick={() => login()}
              className="w-full py-3.5 bg-[#1a73e8] hover:bg-[#1557b0] text-white font-semibold rounded-xl transition-colors text-sm shadow-sm"
            >
              {mode === "signup" ? "Sign Up" : "Sign In"}
            </button>

            <p className="text-center text-sm text-gray-500">
              {mode === "signup" ? (
                <>
                  Already have an account?{" "}
                  <button
                    onClick={() => setMode("signin")}
                    className="text-[#1a73e8] font-semibold hover:underline"
                  >
                    Log In
                  </button>
                </>
              ) : (
                <>
                  Don't have an account?{" "}
                  <button
                    onClick={() => setMode("signup")}
                    className="text-[#1a73e8] font-semibold hover:underline"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </p>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-xs text-gray-400 font-medium">or</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            <button
              onClick={() => login()}
              className="w-full py-3 border border-gray-200 hover:bg-gray-50 text-gray-700 font-medium rounded-xl transition-colors text-sm flex items-center justify-center gap-3 bg-white shadow-sm"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Sign up with Google
            </button>
          </div>

          <p className="text-center text-xs text-gray-400 leading-relaxed">
            By signing up, you agree to our{" "}
            <a href="#" className="text-gray-500 hover:text-gray-700 underline">Terms of Service</a>{" "}
            and{" "}
            <a href="#" className="text-gray-500 hover:text-gray-700 underline">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
