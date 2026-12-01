import { Menu, ArrowLeft, Sun, Moon } from "lucide-react";

export default function Navbar({
  sidebarOpen,
  onToggleSidebar,
  theme,
  onToggleTheme,
}) {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between px-4 sm:px-6 h-16 border-b border-pink-200/60 dark:border-slate-800/80 bg-white/75 dark:bg-[#191624]/75 backdrop-blur-xl shadow-sm transition-all duration-300">
      <div className="flex items-center gap-3">
        {/* Single Hamburger <-> Close Arrow Toggle */}
        <button
          onClick={onToggleSidebar}
          aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
          className="flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200/80 dark:border-slate-700/70 bg-white/80 dark:bg-slate-800/75 text-slate-700 dark:text-slate-200 hover:border-pink-500 dark:hover:border-pink-500 hover:text-pink-600 dark:hover:text-pink-400 shadow-sm active:scale-95 transition-all duration-200"
        >
          {sidebarOpen ? (
            <ArrowLeft className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>

        {/* Brand Logo & Title */}
        <div className="flex items-center gap-2.5">
          <img
            src="/skull.jpg"
            alt="AskSkull Logo"
            className="w-9 h-9 rounded-xl object-cover border border-pink-500/40 shadow-sm shadow-pink-500/20"
          />
          <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            AskSkull
          </h1>
        </div>
      </div>

      {/* Glassy Theme Toggle (Light Default / Dark) */}
      <button
        onClick={onToggleTheme}
        aria-label="Toggle theme"
        className="glass-shimmer flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200/80 dark:border-slate-700/80 bg-white/80 dark:bg-slate-800/75 backdrop-blur-md text-xs font-semibold text-slate-700 dark:text-slate-200 shadow-sm hover:border-pink-500 dark:hover:border-pink-500 active:scale-95 transition-all duration-200"
      >
        {theme === "light" ? (
          <>
            <Moon className="w-4 h-4 text-pink-600" />
            <span>Dark</span>
          </>
        ) : (
          <>
            <Sun className="w-4 h-4 text-pink-400" />
            <span>Light</span>
          </>
        )}
      </button>
    </header>
  );
}