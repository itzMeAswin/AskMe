import { useState } from "react";
import { Send } from "lucide-react";

export default function ChatInput({ onSend, disabled }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="px-4 sm:px-6 pb-4 pt-2">
      <form
        onSubmit={handleSubmit}
        className="max-w-3xl mx-auto flex items-end gap-2 p-2 rounded-2xl border border-pink-200/85 dark:border-slate-700/80 bg-white/80 dark:bg-[#191624]/80 backdrop-blur-2xl shadow-lg shadow-slate-950/5 focus-within:border-pink-500 dark:focus-within:border-pink-500 transition-all duration-300"
      >
        <textarea
          rows={1}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder="Message AskSkull..."
          className="flex-1 max-h-36 resize-none bg-transparent px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none disabled:opacity-60"
        />

        <button
          type="submit"
          disabled={disabled || !text.trim()}
          aria-label="Send message"
          className="glass-shimmer shrink-0 flex items-center justify-center w-10 h-10 rounded-xl bg-pink-600 hover:bg-pink-500 disabled:bg-slate-300 dark:disabled:bg-slate-800 text-white disabled:text-slate-400 dark:disabled:text-slate-600 shadow-sm shadow-pink-600/20 disabled:shadow-none active:scale-95 transition-all duration-200"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}