import { Plus, MessageSquare, Trash2, Bot, X } from "lucide-react";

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
    <aside
      className={`fixed inset-y-0 left-0 z-40 w-72 bg-slate-900 border-r border-slate-800 flex flex-col transition-transform duration-300 md:static md:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-emerald-600 rounded-xl">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-wide text-white">
            AskMe
          </span>
        </div>
        <button
          onClick={onClose}
          className="md:hidden text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* New Chat Button */}
      <div className="p-4">
        <button
          onClick={onNewChat}
          className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-2.5 px-4 rounded-xl transition cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          New Chat
        </button>
      </div>

      {/* Saved Conversations */}
      <div className="flex-1 overflow-y-auto px-3 space-y-1">
        <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Recent Chats
        </p>
        {chats.map((chat) => (
          <div
            key={chat._id}
            onClick={() => onSelectChat(chat._id)}
            className={`group flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer text-sm transition ${
              activeChatId === chat._id
                ? "bg-slate-800 text-white font-medium"
                : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
            }`}
          >
            <div className="flex items-center gap-2.5 truncate">
              <MessageSquare className="w-4 h-4 shrink-0 text-emerald-400" />
              <span className="truncate">{chat.title || "New Conversation"}</span>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDeleteChat(chat._id);
              }}
              className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-400 transition"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-slate-800 text-xs text-slate-500 text-center">
        Powered by MERN &amp; Gemini
      </div>
    </aside>
  );
}