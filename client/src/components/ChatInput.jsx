import { useState, useRef, useEffect } from "react";
import { Send, Square } from "lucide-react";

export default function ChatInput({ onSend, onStop, loading }) {
  const [text, setText] = useState("");
  const textareaRef = useRef(null);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 144)}px`;
  }, [text]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loading) {
      onStop();
      return;
    }
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!loading) handleSubmit(e);
    }
  };

  return (
    <div className="w-full px-2.5 sm:px-5 lg:px-8 xl:px-12 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 shrink-0">
      <form
        onSubmit={handleSubmit}
        className="max-w-3xl lg:max-w-4xl 2xl:max-w-5xl mx-auto flex items-end gap-1.5 sm:gap-2 p-1.5 sm:p-2 rounded-2xl border border-pink-200/85 dark:border-slate-700/80 bg-white/85 dark:bg-[#191624]/85 backdrop-blur-2xl shadow-lg shadow-slate-950/5 focus-within:border-pink-500 dark:focus-within:border-pink-500 transition-all duration-300"
      >
        <textarea
          ref={textareaRef}
          rows={1}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading}
          placeholder={loading ? "AskSkull is thinking..." : "Message AskSkull..."}
          className="flex-1 min-w-0 max-h-36 resize-none bg-transparent px-2.5 sm:px-3.5 py-2 text-base sm:text-[15px] leading-relaxed text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none disabled:opacity-65"
        />

        {loading ? (
          <button
            type="button"
            onClick={onStop}
            title="Stop generating"
            aria-label="Stop response"
            className="glass-shimmer shrink-0 flex items-center justify-center gap-1.5 h-10 px-3.5 sm:px-4 rounded-xl border border-pink-500/70 bg-pink-500/15 dark:bg-pink-500/20 hover:bg-pink-600 text-pink-700 dark:text-pink-300 hover:text-white text-xs font-semibold shadow-sm shadow-pink-500/20 active:scale-95 transition-all duration-200"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500" />
            </span>
            <Square className="w-3 h-3 fill-current" />
            <span>Stop</span>
          </button>
        ) : (
          <button
            type="submit"
            disabled={!text.trim()}
            title="Send message"
            aria-label="Send message"
            className="glass-shimmer shrink-0 flex items-center justify-center w-10 h-10 rounded-xl bg-pink-600 hover:bg-pink-500 disabled:bg-slate-300 dark:disabled:bg-slate-800 text-white disabled:text-slate-400 dark:disabled:text-slate-600 shadow-sm shadow-pink-600/20 disabled:shadow-none active:scale-95 transition-all duration-200"
          >
            <Send className="w-4 h-4" />
          </button>
        )}
      </form>
    </div>
  );
}