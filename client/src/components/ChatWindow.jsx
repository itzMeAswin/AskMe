import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  User,
  Copy,
  Check,
  Terminal,
  Zap,
  ShieldCheck,
  Code2,
  Sparkles,
} from "lucide-react";

const APP_FEATURES = [
  {
    icon: Zap,
    badge: "Multi-Model Engine",
    title: "Instant AI Intelligence",
    description:
      "Powered by Gemini with automatic fallback routing for fast, uninterrupted answers anytime.",
  },
  {
    icon: Code2,
    badge: "Developer Ready",
    title: "Structured Code & Markdown",
    description:
      "Syntax-highlighted code blocks, clean tables, and one-click copy built for daily workflows.",
  },
  {
    icon: ShieldCheck,
    badge: "OAuth & JWT Sync",
    title: "Private Cloud History",
    description:
      "Sign in with Google to securely sync and manage your personal conversations across devices.",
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
    <div className="my-3 w-full max-w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/80 bg-[#161320] text-slate-100 shadow-sm">
      <div className="flex items-center justify-between px-3 sm:px-4 py-2 bg-[#1f1b2e] border-b border-slate-700/80 text-xs text-slate-300">
        <span className="flex items-center gap-1.5 font-mono uppercase tracking-wider text-[11px] text-pink-400">
          <Terminal className="w-3.5 h-3.5 shrink-0" />
          {language}
        </span>
        <button
          type="button"
          onClick={copyCode}
          className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-300 hover:text-pink-400 transition-colors py-0.5 px-1.5 rounded-md"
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
      <pre className="p-3 sm:p-4 overflow-x-auto text-xs sm:text-[13px] font-mono leading-relaxed">
        <code>{codeText}</code>
      </pre>
    </div>
  );
}

export default function ChatWindow({ messages, loading, user }) {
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
      <div className="flex-1 overflow-y-auto flex flex-col items-center justify-start sm:justify-center px-3.5 sm:px-6 lg:px-10 pt-[calc(4.75rem+env(safe-area-inset-top))] sm:pt-24 lg:pt-28 pb-6 sm:pb-10">
        <div className="animate-message-in max-w-5xl w-full text-center space-y-6 sm:space-y-8 my-auto">
          {/* Brand Hero */}
          <div className="space-y-3 sm:space-y-4">
            <div className="relative inline-block">
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-pink-500/40 via-fuchsia-500/20 to-indigo-500/40 blur-lg" />
              <img
                src="/skull.jpg"
                alt="AskSkull"
                className="relative mx-auto w-14 h-14 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-2xl object-cover border-2 border-pink-500/60 shadow-xl shadow-pink-500/25"
              />
            </div>

            <div className="space-y-1.5 sm:space-y-2.5 px-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-pink-300/70 dark:border-pink-500/30 bg-pink-500/10 dark:bg-pink-500/15 text-[10px] sm:text-[11px] font-semibold tracking-wide uppercase text-pink-600 dark:text-pink-300">
                <span>AskSkull AI Workspace</span>
              </div>

              <h2 className="text-[clamp(1.25rem,3vw,2.15rem)] font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                {user
                  ? `How can AskSkull help you, ${user.name.split(" ")[0]}?`
                  : "How can AskSkull help you today?"}
              </h2>

              <p className="text-xs sm:text-sm lg:text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
                Your fast, dark-glass AI companion for coding, writing, research, and instant answers across every device.
              </p>
            </div>
          </div>

          {/* Universally Responsive App Promotion Grid (1 col mobile -> 2 col tablet -> 3 col desktop) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5 text-left">
            {APP_FEATURES.map((feature, idx) => {
              const Icon = feature.icon;
              const isLastOnTablet = idx === APP_FEATURES.length - 1;
              return (
                <div
                  key={idx}
                  className={`glass-shimmer group relative rounded-2xl border border-pink-200/75 dark:border-slate-800/90 bg-white/75 dark:bg-[#191624]/70 hover:bg-white/95 dark:hover:bg-[#211c30]/85 backdrop-blur-2xl p-4 sm:p-5 lg:p-6 shadow-sm hover:shadow-xl hover:shadow-pink-500/20 hover:border-pink-500/70 dark:hover:border-pink-500/60 hover:-translate-y-1.5 transition-all duration-300 select-none ${
                    isLastOnTablet ? "sm:col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <div className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-pink-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="flex items-center justify-between gap-2 mb-3 sm:mb-3.5">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-pink-500/15 to-indigo-500/15 dark:from-pink-500/20 dark:to-indigo-500/20 border border-pink-500/25 text-pink-600 dark:text-pink-400 flex items-center justify-center group-hover:scale-110 group-hover:border-pink-500/60 group-hover:shadow-md group-hover:shadow-pink-500/20 transition-all duration-300">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wide bg-pink-500/10 dark:bg-pink-500/15 text-pink-600 dark:text-pink-300 border border-pink-500/20">
                      {feature.badge}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white mb-1.5 group-hover:text-pink-600 dark:group-hover:text-pink-300 transition-colors">
                    {feature.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-2.5 sm:px-5 lg:px-8 xl:px-12 pt-[calc(4.5rem+env(safe-area-inset-top))] sm:pt-20 lg:pt-24 pb-4 sm:pb-6">
      <div className="max-w-3xl lg:max-w-4xl 2xl:max-w-5xl mx-auto space-y-4 sm:space-y-6">
        {messages.map((msg, idx) => {
          const isUser = msg.role === "user";
          return (
            <div
              key={idx}
              className={`animate-message-in flex items-start gap-2 sm:gap-3.5 ${
                isUser ? "justify-end" : "justify-start"
              }`}
            >
              {!isUser && (
                <img
                  src="/skull.jpg"
                  alt="AskSkull"
                  className="shrink-0 w-7 h-7 sm:w-9 sm:h-9 rounded-xl object-cover border border-pink-500/40 shadow-sm shadow-pink-500/15 mt-5"
                />
              )}

              <div
                className={`flex flex-col min-w-0 ${
                  isUser
                    ? "items-end max-w-[86%] sm:max-w-[76%] lg:max-w-[68%]"
                    : "items-start flex-1 max-w-[90%] sm:max-w-[85%] lg:max-w-[82%]"
                }`}
              >
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1 px-1 truncate max-w-full">
                  {isUser ? user?.name || "You" : "AskSkull"}
                </span>

                <div
                  className={`w-full rounded-2xl transition-all duration-200 ${
                    isUser
                      ? "px-3.5 sm:px-4 py-2.5 sm:py-3 text-[13.5px] sm:text-[15px] leading-relaxed bg-pink-600 text-white shadow-md shadow-pink-600/20 rounded-tr-sm"
                      : "px-3.5 sm:px-5 py-3 sm:py-4 text-[13.5px] sm:text-[15px] leading-6 sm:leading-7 border border-pink-200/70 dark:border-slate-800/90 bg-white/80 dark:bg-[#191624]/75 backdrop-blur-xl text-slate-800 dark:text-slate-100 shadow-sm rounded-tl-sm"
                  }`}
                >
                  {isUser ? (
                    <p className="whitespace-pre-wrap break-words">{msg.text}</p>
                  ) : (
                    <div className="space-y-3 break-words overflow-hidden">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                          h1: ({ children }) => (
                            <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white border-b border-pink-200/70 dark:border-slate-800 pb-1.5 mt-4 first:mt-0">
                              {children}
                            </h1>
                          ),
                          h2: ({ children }) => (
                            <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white border-b border-pink-200/60 dark:border-slate-800/80 pb-1 mt-4 first:mt-0">
                              {children}
                            </h2>
                          ),
                          h3: ({ children }) => (
                            <h3 className="text-sm sm:text-[15px] font-semibold text-pink-600 dark:text-pink-400 mt-3.5 first:mt-0">
                              {children}
                            </h3>
                          ),
                          p: ({ children }) => (
                            <p className="text-slate-700 dark:text-slate-200 leading-6 sm:leading-7">
                              {children}
                            </p>
                          ),
                          ul: ({ children }) => (
                            <ul className="list-disc pl-4 sm:pl-5 space-y-1.5 text-slate-700 dark:text-slate-200 marker:text-pink-500">
                              {children}
                            </ul>
                          ),
                          ol: ({ children }) => (
                            <ol className="list-decimal pl-4 sm:pl-5 space-y-1.5 text-slate-700 dark:text-slate-200 marker:text-pink-500 marker:font-semibold">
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
                            <blockquote className="border-l-4 border-pink-500 bg-pink-500/5 dark:bg-pink-500/10 px-3 sm:px-3.5 py-2 rounded-r-xl text-slate-700 dark:text-slate-300 italic">
                              {children}
                            </blockquote>
                          ),
                          hr: () => (
                            <hr className="border-pink-200/70 dark:border-slate-800 my-3" />
                          ),
                          table: ({ children }) => (
                            <div className="my-3 w-full max-w-full overflow-x-auto rounded-xl border border-pink-200/70 dark:border-slate-800">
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
                            <th className="px-3 sm:px-3.5 py-2 sm:py-2.5 border-b border-pink-200/70 dark:border-slate-700 whitespace-nowrap">
                              {children}
                            </th>
                          ),
                          td: ({ children }) => (
                            <td className="px-3 sm:px-3.5 py-2 border-b border-slate-200/60 dark:border-slate-800/60">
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
                                className="px-1.5 py-0.5 rounded-md bg-pink-500/10 dark:bg-pink-500/15 text-pink-700 dark:text-pink-300 font-mono text-xs border border-pink-500/20 break-all"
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

                      <div className="pt-2 border-t border-pink-200/50 dark:border-slate-800/70 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                          AskSkull AI
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(msg.text, idx)}
                          className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400 hover:text-pink-600 dark:hover:text-pink-400 transition-colors py-1 px-1.5 rounded-lg"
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
              </div>

              {isUser &&
                (user?.picture ? (
                  <img
                    src={user.picture}
                    alt={user.name}
                    referrerPolicy="no-referrer"
                    className="shrink-0 w-7 h-7 sm:w-9 sm:h-9 rounded-xl object-cover border border-pink-500/50 shadow-sm shadow-pink-600/20 mt-5"
                  />
                ) : (
                  <div className="shrink-0 w-7 h-7 sm:w-9 sm:h-9 rounded-xl bg-pink-600 flex items-center justify-center text-white shadow-sm shadow-pink-600/20 mt-5">
                    <User className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                ))}
            </div>
          );
        })}

        {loading && (
          <div className="animate-message-in flex items-start gap-2 sm:gap-3.5">
            <div className="relative shrink-0 mt-5">
              <span className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-pink-500 via-fuchsia-500 to-indigo-500 opacity-75 blur-sm animate-pulse" />
              <img
                src="/skull.jpg"
                alt="AskSkull thinking"
                className="relative w-7 h-7 sm:w-9 sm:h-9 rounded-xl object-cover border border-pink-400/80 shadow-md shadow-pink-500/30"
              />
            </div>

            <div className="flex flex-col items-start max-w-[86%] sm:max-w-md w-full">
              <span className="text-[11px] font-semibold text-pink-600 dark:text-pink-400 mb-1 px-1 flex items-center gap-1">
                <Sparkles className="w-3 h-3 animate-spin [animation-duration:3s]" />
                <span>AskSkull</span>
              </span>

              <div className="glass-shimmer w-full px-4 py-3.5 rounded-2xl rounded-tl-sm border border-pink-300/75 dark:border-pink-500/30 bg-white/85 dark:bg-[#191624]/85 backdrop-blur-2xl shadow-lg shadow-pink-500/10 space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-end gap-1 h-4">
                    <span className="w-1 h-2 rounded-full bg-pink-500 animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1 h-3.5 rounded-full bg-fuchsia-500 animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1 h-4 rounded-full bg-indigo-500 animate-bounce" />
                    <span className="w-1 h-2.5 rounded-full bg-pink-400 animate-bounce [animation-delay:-0.2s]" />
                  </div>
                  <span className="text-xs font-medium bg-gradient-to-r from-pink-600 via-fuchsia-500 to-indigo-500 dark:from-pink-400 dark:via-fuchsia-300 dark:to-indigo-400 bg-clip-text text-transparent animate-pulse">
                    AskSkull is thinking...
                  </span>
                </div>

                <div className="space-y-2 animate-pulse">
                  <div className="h-2 w-11/12 rounded-full bg-gradient-to-r from-pink-500/20 via-indigo-500/20 to-pink-500/10" />
                  <div className="h-2 w-3/4 rounded-full bg-gradient-to-r from-indigo-500/20 via-pink-500/20 to-transparent" />
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  );
}