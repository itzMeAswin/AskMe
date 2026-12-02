import { useEffect } from "react";
import { LogOut, X } from "lucide-react";

export default function SignOutModal({ isOpen, user, onConfirm, onCancel }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onCancel}
      role="dialog"
      aria-modal="true"
      aria-labelledby="signout-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/50 backdrop-blur-md transition-opacity duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-message-in relative w-full max-w-sm rounded-3xl border border-pink-200/85 dark:border-slate-800/90 bg-white/90 dark:bg-[#191624]/95 backdrop-blur-2xl p-6 sm:p-7 shadow-2xl shadow-pink-500/15 text-slate-900 dark:text-slate-100"
      >
        {/* Top-right Close Icon */}
        <button
          onClick={onCancel}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-1.5 rounded-xl text-slate-400 hover:text-pink-600 dark:hover:text-pink-400 hover:bg-pink-500/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Icon & User Badge */}
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="relative">
            <div className="w-14 h-14 rounded-2xl bg-pink-500/10 dark:bg-pink-500/15 border border-pink-500/30 flex items-center justify-center text-pink-600 dark:text-pink-400 shadow-inner">
              <LogOut className="w-6 h-6" />
            </div>
            {user?.picture && (
              <img
                src={user.picture}
                alt={user.name}
                referrerPolicy="no-referrer"
                className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-lg object-cover border-2 border-white dark:border-[#191624] shadow-sm"
              />
            )}
          </div>

          <div className="space-y-1.5 pt-1">
            <h3
              id="signout-modal-title"
              className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white"
            >
              Sign out of AskSkull?
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {user?.email ? (
                <>
                  You are currently signed in as{" "}
                  <span className="font-semibold text-slate-700 dark:text-slate-200">
                    {user.email}
                  </span>
                  . Your saved chats will remain safely linked to your Google account.
                </>
              ) : (
                "Are you sure you want to sign out of your current session?"
              )}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="w-full py-2.5 px-4 rounded-xl border border-slate-200/90 dark:border-slate-700/80 bg-white/80 dark:bg-slate-800/75 hover:border-pink-500/60 dark:hover:border-pink-500/60 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 active:scale-[0.98] transition-all duration-200"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="glass-shimmer w-full py-2.5 px-4 rounded-xl bg-pink-600 hover:bg-pink-500 text-white text-xs sm:text-sm font-semibold shadow-md shadow-pink-600/25 active:scale-[0.98] transition-all duration-200"
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}