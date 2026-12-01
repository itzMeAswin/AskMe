import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  User,
  Copy,
  Check,
  Code2,
  Lightbulb,
  Compass,
  Terminal,
} from "lucide-react";

const QUICK_PROMPTS = [
  {
    icon: Lightbulb,
    title: "Explain a concept",
    prompt: "Explain how JWT authentication works in a MERN stack app simply.",
  },
  {
    icon: Code2,
    title: "Write clean code",
    prompt: "Write a clean React custom hook for debouncing search input.",
  },
  {
    icon: Compass,
    title: "Brainstorm ideas",
    prompt: "Give me 5 unique full-stack project ideas for my portfolio.",
  },
];

function CodeBlock({ className, children }) {
  const [copied, setCopied] = useState(false);
  const match = /language-(\w+)/.exec(className || "");
  const language = match ? match[1] : "code";
  const codeText = String(children).replace(/\n$/, "");

  const copyCode = () => {
    navigator.clipboard.writeText(codeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="my-3.5 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/80 bg-[#161320] text-slate-100 shadow-sm">
      <div className="flex items-center justify-between px-3.5 py-2 bg-[#1f1b2e] border-b border-slate-700/80 text-xs text-slate-300">
        <span className="flex items-center gap-1.5 font-mono uppercase tracking-wider text-[11px] text-pink-400">
          <Terminal className="w-3.5 h-3.5" />
          {language}
        </span>
        <button
          onClick={copyCode}
          className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-300 hover:text-pink-400 transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-pink-400" />
              <span className="text-pink-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy code</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-3.5 overflow-x-auto text-xs sm:text-[13px] font-mono leading-relaxed">
        <code>{codeText}</code>
      </pre>
    </div>
  );
}

export default function ChatWindow({ messages, loading, onQuickPrompt }) {
  const bottomRef = useRef(null);
  const [copiedIndex, setCopiedIndex] = useState(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1800);
  };

  if (messages.length === 0 && !loading) {
    return (
      <div className="flex-1 overflow-y-auto flex flex-col items-center justify-center px-4 py-10">
        <div className="animate-message-in max-w-2xl w-full text-center space-y-6">
          <img
            src="/skull.jpg"
            alt="AskSkull"
            className="mx-auto w-20 h-20 rounded-2xl object-cover border-2 border-pink-500/50 shadow-xl shadow-pink-500/25"
          />

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              How can AskSkull help you today?
            </h2>
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
              Ask questions, debug code, or brainstorm ideas with AskSkull AI.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2 text-left">
            {QUICK_PROMPTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  onClick={() => onQuickPrompt(item.prompt)}
                  className="glass-shimmer group p-4 rounded-2xl border border-pink-200/70 dark:border-slate-800/90 bg-white/75 dark:bg-[#191624]/70 backdrop-blur-xl shadow-sm hover:shadow-lg hover:shadow-pink-500/15 hover:border-pink-500/70 dark:hover:border-pink-500/60 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-8 h-8 rounded-lg bg-pink-500/10 dark:bg-pink-500/15 text-pink-600 dark:text-pink-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-4 h-4" />
                  </div>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-1">
                    {item.title}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                    {item.prompt}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
      <div className="max-w-3xl mx-auto space-y-6">
        {messages.map((msg, idx) => {
          const isUser = msg.role === "user";
          return (
            <div
              key={idx}
              className={`animate-message-in flex items-start gap-3.5 ${
                isUser ? "justify-end" : "justify-start"
              }`}
            >
              {!isUser && (
                <img
                  src="/skull.jpg"
                  alt="AskSkull"
                  className="shrink-0 w-9 h-9 rounded-xl object-cover border border-pink-500/40 shadow-sm shadow-pink-500/15 mt-0.5"
                />
              )}

              <div
                className={`rounded-2xl transition-all duration-200 ${
                  isUser
                    ? "max-w-[82%] sm:max-w-[72%] px-4 py-3 text-sm leading-relaxed bg-pink-600 text-white shadow-md shadow-pink-600/20 rounded-tr-sm"
                    : "flex-1 min-w-0 max-w-[88%] sm:max-w-[84%] px-5 py-4 text-sm leading-7 border border-pink-200/70 dark:border-slate-800/90 bg-white/80 dark:bg-[#191624]/75 backdrop-blur-xl text-slate-800 dark:text-slate-100 shadow-sm rounded-tl-sm"
                }`}
              >
                {isUser ? (
                  <p className="whitespace-pre-wrap break-words">{msg.text}</p>
                ) : (
                  <div className="space-y-3 break-words">
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        h1: ({ children }) => (
                          <h1 className="text-lg font-bold text-slate-900 dark:text-white border-b border-pink-200/70 dark:border-slate-800 pb-1.5 mt-4 first:mt-0">
                            {children}
                          </h1>
                        ),
                        h2: ({ children }) => (
                          <h2 className="text-base font-bold text-slate-900 dark:text-white border-b border-pink-200/60 dark:border-slate-800/80 pb-1 mt-4 first:mt-0">
                            {children}
                          </h2>
                        ),
                        h3: ({ children }) => (
                          <h3 className="text-[15px] font-semibold text-pink-600 dark:text-pink-400 mt-3.5 first:mt-0">
                            {children}
                          </h3>
                        ),
                        p: ({ children }) => (
                          <p className="text-slate-700 dark:text-slate-200 leading-7">
                            {children}
                          </p>
                        ),
                        ul: ({ children }) => (
                          <ul className="list-disc pl-5 space-y-1.5 text-slate-700 dark:text-slate-200 marker:text-pink-500">
                            {children}
                          </ul>
                        ),
                        ol: ({ children }) => (
                          <ol className="list-decimal pl-5 space-y-1.5 text-slate-700 dark:text-slate-200 marker:text-pink-500 marker:font-semibold">
                            {children}
                          </ol>
                        ),
                        li: ({ children }) => (
                          <li className="leading-relaxed pl-1">{children}</li>
                        ),
                        strong: ({ children }) => (
                          <strong className="font-semibold text-slate-900 dark:text-white">
                            {children}
                          </strong>
                        ),
                        blockquote: ({ children }) => (
                          <blockquote className="border-l-4 border-pink-500 bg-pink-500/5 dark:bg-pink-500/10 px-3.5 py-2 rounded-r-xl text-slate-700 dark:text-slate-300 italic">
                            {children}
                          </blockquote>
                        ),
                        hr: () => (
                          <hr className="border-pink-200/70 dark:border-slate-800 my-3" />
                        ),
                        table: ({ children }) => (
                          <div className="my-3 overflow-x-auto rounded-xl border border-pink-200/70 dark:border-slate-800">
                            <table className="w-full text-left text-xs sm:text-sm border-collapse">
                              {children}
                            </table>
                          </div>
                        ),
                        thead: ({ children }) => (
                          <thead className="bg-pink-50/90 dark:bg-slate-800/90 text-slate-800 dark:text-slate-100 font-semibold">
                            {children}
                          </thead>
                        ),
                        th: ({ children }) => (
                          <th className="px-3.5 py-2.5 border-b border-pink-200/70 dark:border-slate-700">
                            {children}
                          </th>
                        ),
                        td: ({ children }) => (
                          <td className="px-3.5 py-2 border-b border-slate-200/60 dark:border-slate-800/60">
                            {children}
                          </td>
                        ),
                        code({ inline, className, children, ...props }) {
                          const isBlock =
                            !inline &&
                            (className || String(children).includes("\n"));
                          if (isBlock) {
                            return (
                              <CodeBlock className={className}>
                                {children}
                              </CodeBlock>
                            );
                          }
                          return (
                            <code
                              className="px-1.5 py-0.5 rounded-md bg-pink-500/10 dark:bg-pink-500/15 text-pink-700 dark:text-pink-300 font-mono text-xs border border-pink-500/20"
                              {...props}
                            >
                              {children}
                            </code>
                          );
                        },
                      }}
                    >
                      {msg.text}
                    </ReactMarkdown>

                    <div className="pt-2 border-t border-pink-200/50 dark:border-slate-800/70 flex items-center justify-between">
                      <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                        AskSkull AI
                      </span>
                      <button
                        onClick={() => handleCopy(msg.text, idx)}
                        className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400 hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                      >
                        {copiedIndex === idx ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-pink-500" />
                            <span className="text-pink-600 dark:text-pink-400">
                              Copied response
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy response</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {isUser && (
                <div className="shrink-0 w-9 h-9 rounded-xl bg-pink-600 flex items-center justify-center text-white shadow-sm shadow-pink-600/20 mt-0.5">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          );
        })}

        {loading && (
          <div className="animate-message-in flex items-start gap-3.5">
            <img
              src="/skull.jpg"
              alt="AskSkull"
              className="shrink-0 w-9 h-9 rounded-xl object-cover border border-pink-500/40 shadow-sm"
            />
            <div className="px-4 py-3.5 rounded-2xl rounded-tl-sm border border-pink-200/70 dark:border-slate-800/90 bg-white/80 dark:bg-[#191624]/75 backdrop-blur-xl shadow-sm flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-pink-500 animate-bounce [animation-delay:-0.3s]" />
              <span className="w-2 h-2 rounded-full bg-pink-400 animate-bounce [animation-delay:-0.15s]" />
              <span className="w-2 h-2 rounded-full bg-pink-500 animate-bounce" />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}