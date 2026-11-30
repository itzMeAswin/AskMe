import { Menu, Sparkles } from "lucide-react";

export default function Navbar({ onOpenSidebar }) {
  return (
    <header className="flex items-center justify-between px-4 md:px-6 py-3.5 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenSidebar}
          className="md:hidden p-2 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-base md:text-lg font-semibold text-slate-100">
          AskMe AI
        </h1>
      </div>

      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
        <Sparkles className="w-3.5 h-3.5" />
        Online
      </span>
    </header>
  );
}