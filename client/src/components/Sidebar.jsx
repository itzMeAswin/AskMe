import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  Plus,
  MessageSquare,
  Trash2,
  X,
  LogOut,
  ShieldCheck,
} from "lucide-react";

export default function Sidebar({
  chats,
  activeChatId,
  onSelectChat,
  onNewChat,
  onDeleteChat,
  isOpen,
  onClose,
  user,
  onLogout,
}) {
  const [chatToDelete, setChatToDelete] = useState(null);

  useEffect(() => {
    if (!chatToDelete) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setChatToDelete(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [chatToDelete]);

  const handleConfirmDelete = () => {
    if (!chatToDelete) return;
    const targetId = chatToDelete._id;
    setChatToDelete(null);
    onDeleteChat(targetId);
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-30 bg-slate-950/50 backdrop-blur-xs lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 flex flex-col w-72 shrink-0 border-r border-pink-200/75 dark:border-slate-800/90 bg-white/85 dark:bg-[#191624]/90 backdrop-blur-2xl transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:hidden"
        }`}
      >
        {/* Top Brand + New Chat */}
        <div className="p-3.5 sm:p-4 border-b border-pink-200/60 dark:border-slate-800/80 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src="/skull.jpg"
                alt="AskSkull"
                className="w-8 h-8 rounded-xl object-cover border border-pink-500/50 shadow-sm shadow-pink-500/20"
              />
              <span className="font-bold text-base tracking-tight text-slate-900 dark:text-white">
                AskSkull
              </span>
            </div>

            <button
              onClick={onClose}
              aria-label="Close sidebar"
              className="p-1.5 rounded-xl text-slate-400 hover:text-pink-600 dark:hover:text-pink-400 hover:bg-pink-500/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={onNewChat}
            className="glass-shimmer w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-pink-600 hover:bg-pink-500 text-white text-xs sm:text-sm font-semibold shadow-md shadow-pink-600/20 active:scale-[0.98] transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>New Chat</span>
          </button>
        </div>

        {/* Chat History List */}
        <div className="flex-1 overflow-y-auto px-2.5 py-3 space-y-1">
          {!user ? (
            <div className="px-3 py-6 text-center space-y-1.5">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                Guest Session
              </p>
              <p className="text-[11px] text-slate-400 dark:text-slate-500 leading-relaxed">
                Sign in with Google to save and sync your private chat history.
              </p>
            </div>
          ) : chats.length === 0 ? (
            <div className="px-3 py-6 text-center">
              <p className="text-xs text-slate-400 dark:text-slate-500">
                No saved chats yet. Start a conversation!
              </p>
            </div>
          ) : (
            chats.map((chat) => {
              const isActive = chat._id === activeChatId;
              return (
                <div
                  key={chat._id}
                  onClick={() => onSelectChat(chat._id)}
                  className={`group flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl cursor-pointer text-xs sm:text-[13px] transition-all ${
                    isActive
                      ? "bg-pink-500/15 dark:bg-pink-500/20 text-pink-700 dark:text-pink-300 font-semibold border border-pink-500/30"
                      : "text-slate-700 dark:text-slate-300 hover:bg-pink-500/10 dark:hover:bg-slate-800/70"
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <MessageSquare className="w-3.5 h-3.5 shrink-0 text-pink-500" />
                    <span className="truncate">{chat.title}</span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setChatToDelete(chat);
                    }}
                    title="Delete chat"
                    aria-label="Delete chat"
                    className="opacity-80 sm:opacity-0 sm:group-hover:opacity-100 p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/15 transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* User Profile & Privacy Footer */}
        <div className="p-3 sm:p-3.5 border-t border-pink-200/60 dark:border-slate-800/80 space-y-2.5">
          {user && (
            <div className="flex items-center justify-between gap-2 px-2 py-1.5 rounded-xl bg-pink-500/5 dark:bg-slate-800/60 border border-pink-200/60 dark:border-slate-700/70">
              <div className="flex items-center gap-2 min-w-0">
                {user.picture && (
                  <img
                    src={user.picture}
                    alt={user.name}
                    referrerPolicy="no-referrer"
                    className="w-7 h-7 rounded-lg object-cover border border-pink-500/40 shrink-0"
                  />
                )}
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                    {user.name}
                  </p>
                  <p className="text-[10px] text-slate-400 truncate">
                    {user.email}
                  </p>
                </div>
              </div>

              <button
                onClick={onLogout}
                title="Sign out"
                aria-label="Sign out"
                className="p-1.5 rounded-lg text-slate-400 hover:text-pink-600 dark:hover:text-pink-400 hover:bg-pink-500/10 transition-colors shrink-0"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="flex items-center justify-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-pink-500 shrink-0" />
            <span>Private chats synced via Google OAuth</span>
          </div>
        </div>
      </aside>

      {/* Delete Confirmation Popup Modal */}
      {chatToDelete &&
        createPortal(
          <div
            onClick={() => setChatToDelete(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-chat-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-6 bg-slate-950/60 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="animate-message-in relative w-full max-w-sm rounded-3xl border border-pink-200/85 dark:border-slate-800/90 bg-white/95 dark:bg-[#191624]/95 backdrop-blur-2xl p-5 sm:p-7 shadow-2xl shadow-pink-500/20 text-center space-y-5"
            >
              <button
                type="button"
                onClick={() => setChatToDelete(null)}
                aria-label="Close confirmation"
                className="absolute top-4 right-4 p-1.5 rounded-xl text-slate-400 hover:text-pink-600 dark:hover:text-pink-400 hover:bg-pink-500/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mx-auto w-12 h-12 rounded-2xl bg-pink-500/10 dark:bg-pink-500/15 border border-pink-500/30 flex items-center justify-center text-pink-600 dark:text-pink-400 shadow-md shadow-pink-500/15">
                <Trash2 className="w-5 h-5" />
              </div>

              <div className="space-y-1.5">
                <h3
                  id="delete-chat-modal-title"
                  className="text-base sm:text-lg font-bold text-slate-900 dark:text-white"
                >
                  Delete this chat?
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  Are you sure you want to delete{" "}
                  <span className="font-semibold text-slate-800 dark:text-slate-100">
                    “{chatToDelete.title}”
                  </span>
                  ? This cannot be undone.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setChatToDelete(null)}
                  className="w-full py-2.5 px-4 rounded-xl border border-slate-200/90 dark:border-slate-700/80 bg-white/80 dark:bg-slate-800/75 hover:border-pink-500/60 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmDelete}
                  className="glass-shimmer w-full py-2.5 px-4 rounded-xl bg-pink-600 hover:bg-pink-500 text-white text-xs sm:text-sm font-semibold shadow-md shadow-pink-600/25 active:scale-[0.98] transition-all"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}