import { Bot, User, Copy, Check } from "lucide-react";
import { useState } from "react";

export default function MessageBubble({ role, text }) {
  const [copied, setCopied] = useState(false);
  const isUser = role === "user";

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className={`flex items-start gap-3.5 max-w-3xl mx-auto ${
        isUser ? "flex-row-reverse" : ""
      }`}
    >
      {/* Avatar */}
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
          isUser
            ? "bg-emerald-600 text-white"
            : "bg-slate-800 text-emerald-400 border border-slate-700"
        }`}
      >
        {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
      </div>

      {/* Bubble */}
      <div
        className={`group relative px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap shadow-sm ${
          isUser
            ? "bg-emerald-600 text-white rounded-tr-sm"
            : "bg-slate-900 text-slate-100 border border-slate-800 rounded-tl-sm"
        }`}
      >
        {text}

        {!isUser && (
          <button
            onClick={handleCopy}
            title="Copy response"
            className="mt-2 flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300 transition"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" /> Copy
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}