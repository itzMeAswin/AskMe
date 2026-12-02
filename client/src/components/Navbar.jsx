import { PanelLeft, Sun, Moon, LogIn, LogOut } from "lucide-react";

export default function Navbar({
  sidebarOpen,
  onToggleSidebar,
  theme,
  onToggleTheme,
  user,
  onOpenAuth,
  onLogout,
}) {
  return (
    <header className="sticky top-0 z-20 shrink-0 w-full pt-[env(safe-area-inset-top)] border-b border-pink-200/70 dark:border-slate-800/80 bg-white/75 dark:bg-[#191624]/75 backdrop-blur-2xl">
      <div className="mx-auto w-full max-w-7xl px-2.5 sm:px-5 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2">
        {/* Left: Sidebar Toggle + Brand */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
            title={sidebarOpen ? "Hide sidebar" : "Show sidebar"}
            className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-pink-200/80 dark:border-slate-700/80 bg-white/80 dark:bg-slate-800/75 hover:border-pink-500 text-slate-700 dark:text-slate-200 hover:text-pink-600 dark:hover:text-pink-400 flex items-center justify-center shadow-xs active:scale-95 transition-all"
          >
            <PanelLeft className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
          </button>

          <div className="flex items-center gap-2 min-w-0">
            <img
              src="/skull.jpg"
              alt="AskSkull"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl object-cover border border-pink-500/50 shadow-xs shrink-0"
            />
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-bold text-sm sm:text-base lg:text-lg tracking-tight text-slate-900 dark:text-white truncate">
                AskSkull
              </span>
              <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-pink-500/10 dark:bg-pink-500/15 text-pink-600 dark:text-pink-300 border border-pink-500/25">
                AI
              </span>
            </div>
          </div>
        </div>

        {/* Right: Theme Toggle + Auth Action */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-pink-200/80 dark:border-slate-700/80 bg-white/80 dark:bg-slate-800/75 hover:border-pink-500 text-slate-700 dark:text-slate-200 hover:text-pink-600 dark:hover:text-pink-400 flex items-center justify-center shadow-xs active:scale-95 transition-all"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-600" />
            )}
          </button>

          {user ? (
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="hidden sm:flex items-center gap-2 px-2.5 py-1.5 rounded-xl border border-pink-200/75 dark:border-slate-700/80 bg-white/75 dark:bg-slate-800/70">
                {user.picture && (
                  <img
                    src={user.picture}
                    alt={user.name}
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-lg object-cover border border-pink-500/40"
                  />
                )}
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 max-w-[120px] truncate">
                  {user.name.split(" ")[0]}
                </span>
              </div>

              <button
                type="button"
                onClick={onLogout}
                title="Sign out"
                className="h-9 sm:h-10 px-2.5 sm:px-3.5 rounded-xl border border-pink-200/80 dark:border-slate-700/80 bg-white/80 dark:bg-slate-800/75 hover:border-pink-500 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-pink-600 dark:hover:text-pink-400 flex items-center gap-1.5 active:scale-95 transition-all"
              >
                <LogOut className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden xs:inline sm:inline">Sign Out</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="glass-shimmer h-9 sm:h-10 px-3 sm:px-4 rounded-xl bg-pink-600 hover:bg-pink-500 text-white text-xs sm:text-sm font-semibold shadow-sm shadow-pink-600/25 flex items-center gap-1.5 active:scale-95 transition-all"
            >
              <LogIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Sign In</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}