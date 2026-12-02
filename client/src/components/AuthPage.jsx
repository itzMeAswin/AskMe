import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { ShieldCheck, Sparkles, Lock, ArrowLeft } from "lucide-react";

export default function AuthPage({
  theme,
  onGoogleSuccess,
  onContinueGuest,
  authError,
}) {
  const [mode, setMode] = useState("signin");

  return (
    <div className="relative min-h-[100dvh] w-full overflow-y-auto flex items-center justify-center px-3.5 sm:px-6 py-8 bg-slate-50 dark:bg-[#13111c] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="animate-float-slow absolute -top-24 -left-24 h-64 w-64 sm:h-96 sm:w-96 rounded-full bg-pink-500/20 blur-3xl" />
        <div className="animate-float-reverse absolute -bottom-24 -right-24 h-64 w-64 sm:h-96 sm:w-96 rounded-full bg-indigo-500/20 blur-3xl" />
      </div>

      <div className="animate-message-in relative z-10 w-full max-w-md rounded-3xl border border-pink-200/80 dark:border-slate-800/90 bg-white/85 dark:bg-[#191624]/85 backdrop-blur-2xl p-5 sm:p-8 shadow-2xl shadow-pink-500/10 space-y-6">
        <button
          type="button"
          onClick={onContinueGuest}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Workspace</span>
        </button>

        <div className="text-center space-y-2.5">
          <img
            src="/skull.jpg"
            alt="AskSkull"
            className="mx-auto w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-cover border-2 border-pink-500/60 shadow-lg shadow-pink-500/25"
          />
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {mode === "signin" ? "Welcome back to AskSkull" : "Create your AskSkull account"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Sign in with Google to sync your private chat history across sessions.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="grid grid-cols-2 p-1 rounded-2xl bg-slate-100/90 dark:bg-slate-900/80 border border-pink-200/60 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setMode("signin")}
            className={`py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              mode === "signin"
                ? "bg-pink-600 text-white shadow-sm"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => setMode("signup")}
            className={`py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              mode === "signup"
                ? "bg-pink-600 text-white shadow-sm"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            Sign Up
          </button>
        </div>

        {authError && (
          <div className="px-3.5 py-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 text-xs font-medium text-rose-600 dark:text-rose-300 text-center">
            {authError}
          </div>
        )}

        {/* Google OAuth Button */}
        <div className="flex justify-center overflow-hidden">
          <GoogleLogin
            onSuccess={onGoogleSuccess}
            onError={() => {}}
            theme={theme === "dark" ? "filled_black" : "outline"}
            shape="pill"
            size="large"
            text={mode === "signin" ? "signin_with" : "signup_with"}
          />
        </div>

        <div className="relative flex items-center justify-center">
          <div className="border-t border-slate-200 dark:border-slate-800 w-full" />
          <span className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400 bg-white/85 dark:bg-[#191624]/85">
            OR
          </span>
          <div className="border-t border-slate-200 dark:border-slate-800 w-full" />
        </div>

        <button
          type="button"
          onClick={onContinueGuest}
          className="w-full py-2.5 px-4 rounded-xl border border-pink-200/80 dark:border-slate-700/80 bg-white/75 dark:bg-slate-800/70 hover:border-pink-500 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 transition-all"
        >
          Continue as Guest
        </button>

        {/* Trust Badges */}
        <div className="pt-2 border-t border-pink-200/50 dark:border-slate-800/80 grid grid-cols-3 gap-2 text-center">
          <div className="flex flex-col items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-pink-500" />
            <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 dark:text-slate-400">
              OAuth Verified
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Sparkles className="w-4 h-4 text-pink-500" />
            <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Synced Chats
            </span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Lock className="w-4 h-4 text-pink-500" />
            <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Private History
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}