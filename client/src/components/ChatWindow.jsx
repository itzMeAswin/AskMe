import { useEffect, useRef } from "react";
import { Bot, Loader2 } from "lucide-react";
import MessageBubble from "./MessageBubble";

export default function ChatWindow({ messages, loading, onQuickPrompt }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const starters = [
    "Explain MERN stack architecture simply",
    "Write a clean Java palindrome program",
    "Give me 3 startup project ideas",
  ];

  return (
    <main className="flex-1 overflow-y-auto px-4 md:px-6 py-6 space-y-6">
      {messages.length === 0 ? (
        <div className="h-full flex flex-col items-center justify-center text-center max-w-lg mx-auto">
          <div className="p-4 bg-emerald-600/10 border border-emerald-500/20 rounded-2xl mb-4">
            <Bot className="w-10 h-10 text-emerald-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">
            Welcome to AskMe
          </h2>
          <p className="text-sm text-slate-400 mb-6">
            Ask anything—from debugging code to brainstorming ideas.
          </p>
          <div className="grid gap-2.5 w-full">
            {starters.map((prompt, i) => (
              <button
                key={i}
                onClick={() => onQuickPrompt(prompt)}
                className="text-left text-sm px-4 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 transition cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      ) : (
        messages.map((msg, idx) => (
          <MessageBubble key={idx} role={msg.role} text={msg.text} />
        ))
      )}

      {loading && (
        <div className="max-w-3xl mx-auto flex items-center gap-2.5 text-sm text-slate-400">
          <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
          AskMe is thinking...
        </div>
      )}
      <div ref={bottomRef} />
    </main>
  );
}