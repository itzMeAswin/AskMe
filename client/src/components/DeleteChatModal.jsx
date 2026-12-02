import { useEffect } from "react";
import { Trash2, X } from "lucide-react";

export default function DeleteChatModal({
  isOpen,
  chatTitle,
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onCancel}
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-chat-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-6 bg-slate-950/55 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-message-in relative w-full max-w-sm rounded-3xl border border-pink-200/85 dark:border-slate-800/90 bg-white/90 dark:bg-[#191624]/95 backdrop-blur-2xl p-5 sm:p-7 shadow-2xl shadow-pink-500/15 text-center space-y-5"
      >
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-1.5 rounded-xl text-slate-400 hover:text-pink-600 dark:hover:text-pink-400 hover:bg-pink-500/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mx-auto w-12 h-12 rounded-2xl bg-pink-500/10 dark:bg-pink-500/15 border border-pink-500/30 flex items-center justify-center text-pink-600 dark:text-pink-400 shadow-md shadow-pink-500/15">
          <Trash2 className="w-5 h-5" />
        </div>

        <div className="space-y-1.5">
          <h3
            id="delete-chat-title"
            className="text-base sm:text-lg font-bold text-slate-900 dark:text-white"
          >
            Delete this conversation?
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            {chatTitle ? (
              <>
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  “{chatTitle}”
                </span>{" "}
                will be permanently removed from your history.
              </>
            ) : (
              "This conversation will be permanently removed from your history."
            )}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={onCancel}
            className="w-full py-2.5 px-4 rounded-xl border border-slate-200/90 dark:border-slate-700/80 bg-white/80 dark:bg-slate-800/75 hover:border-pink-500/60 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="glass-shimmer w-full py-2.5 px-4 rounded-xl bg-pink-600 hover:bg-pink-500 text-white text-xs sm:text-sm font-semibold shadow-md shadow-pink-600/25 active:scale-[0.98] transition-all"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}