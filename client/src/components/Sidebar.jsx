import { Plus, MessageSquare, Trash2 } from "lucide-react";

export default function Sidebar({
  chats,
  activeChatId,
  onSelectChat,
  onNewChat,
  onDeleteChat,
  isOpen,
  onClose,
}) {
  return (
    <>
      {/* Mobile Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-30 bg-slate-950/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Glassy Collapsible Sidebar */}
      <aside
        className={`fixed lg:relative inset-y-0 left-0 z-40 flex flex-col border-r border-pink-200/60 dark:border-slate-800/80 bg-white/80 dark:bg-[#191624]/85 backdrop-blur-2xl shadow-xl lg:shadow-none transition-all duration-300 ease-out overflow-hidden ${
          isOpen
            ? "w-72 translate-x-0 opacity-100"
            : "w-72 -translate-x-full lg:w-0 lg:translate-x-0 lg:opacity-0 lg:border-r-0"
        }`}
      >
        <div className="w-72 flex flex-col h-full">
          {/* Top Brand */}
          <div className="flex items-center gap-2.5 px-4 h-16 border-b border-pink-200/50 dark:border-slate-800/80">
            <img
              src="/skull.jpg"
              alt="AskSkull Logo"
              className="w-9 h-9 rounded-xl object-cover border border-pink-500/40 shadow-sm shadow-pink-500/20"
            />
            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              AskSkull
            </span>
          </div>

          {/* New Chat CTA */}
          <div className="p-3.5">
            <button
              onClick={onNewChat}
              className="glass-shimmer w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-medium text-sm shadow-md shadow-pink-600/25 active:scale-[0.98] transition-all duration-200"
            >
              <Plus className="w-4 h-4" />
              <span>New Chat</span>
            </button>
          </div>

          {/* Chat History List */}
          <div className="flex-1 overflow-y-auto px-3 space-y-1">
            <p className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Recent Chats
            </p>

            {chats.length === 0 ? (
              <p className="px-2.5 py-6 text-xs text-center text-slate-400 dark:text-slate-500">
                No saved conversations yet
              </p>
            ) : (
              chats.map((chat) => {
                const isActive = chat._id === activeChatId;
                return (
                  <div
                    key={chat._id}
                    onClick={() => onSelectChat(chat._id)}
                    className={`group flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl cursor-pointer text-sm transition-all duration-200 ${
                      isActive
                        ? "bg-pink-500/15 dark:bg-pink-500/20 text-pink-900 dark:text-pink-200 font-medium border border-pink-500/35 shadow-sm"
                        : "text-slate-600 dark:text-slate-300 hover:bg-white/75 dark:hover:bg-slate-800/60 border border-transparent"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <MessageSquare
                        className={`w-4 h-4 shrink-0 ${
                          isActive
                            ? "text-pink-600 dark:text-pink-400"
                            : "text-slate-400 dark:text-slate-500"
                        }`}
                      />
                      <span className="truncate">{chat.title}</span>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteChat(chat._id);
                      }}
                      aria-label="Delete chat"
                      className="opacity-0 group-hover:opacity-100 p-1 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-all duration-200"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer */}
          <div className="p-3.5 border-t border-pink-200/50 dark:border-slate-800/80 text-[11px] text-center text-slate-400 dark:text-slate-500">
            Powered by MERN &amp; Gemini
          </div>
        </div>
      </aside>
    </>
  );
}