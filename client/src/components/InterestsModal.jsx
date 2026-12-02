import { useState, useEffect } from "react";
import { Sparkles, X, Plus } from "lucide-react";

const POPULAR_TAGS = [
  "Full-Stack Dev",
  "React & Node",
  "Python & AI",
  "IoT & Embedded",
  "UI/UX Design",
  "Creative Writing",
  "Video Editing",
  "Exam Prep",
  "Startup Ideas",
];

export default function InterestsModal({
  isOpen,
  user,
  initialRole = "",
  initialInterests = [],
  onSave,
  onClose,
}) {
  const [role, setRole] = useState(initialRole);
  const [interests, setInterests] = useState(initialInterests);
  const [tagInput, setTagInput] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setRole(initialRole || "");
    setInterests(Array.isArray(initialInterests) ? initialInterests : []);
    setTagInput("");
  }, [initialRole, initialInterests, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const addTag = (raw) => {
    const clean = raw.trim();
    if (!clean) return;
    if (
      !interests.some((t) => t.toLowerCase() === clean.toLowerCase()) &&
      interests.length < 12
    ) {
      setInterests((prev) => [...prev, clean]);
    }
    setTagInput("");
  };

  const removeTag = (tag) => {
    setInterests((prev) => prev.filter((t) => t !== tag));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      // Include any pending text typed in the input box even if "+ Add" wasn't clicked
      const finalInterests = [...interests];
      const pending = tagInput.trim();
      if (
        pending &&
        !finalInterests.some((t) => t.toLowerCase() === pending.toLowerCase()) &&
        finalInterests.length < 12
      ) {
        finalInterests.push(pending);
      }

      await onSave({ role, interests: finalInterests });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3.5 sm:p-6 bg-slate-950/50 backdrop-blur-md"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="animate-message-in relative w-full max-w-md rounded-3xl border border-pink-200/85 dark:border-slate-800/90 bg-white/90 dark:bg-[#191624]/95 backdrop-blur-2xl p-5 sm:p-7 shadow-2xl shadow-pink-500/15 text-slate-900 dark:text-slate-100"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-1.5 rounded-xl text-slate-400 hover:text-pink-600 dark:hover:text-pink-400 hover:bg-pink-500/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-10 h-10 rounded-xl bg-pink-500/10 dark:bg-pink-500/15 border border-pink-500/30 flex items-center justify-center text-pink-600 dark:text-pink-400">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              Your Interests &amp; Focus
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {user
                ? `Synced to ${user.name.split(" ")[0]}'s AskSkull profile`
                : "Personalize your AskSkull suggestions"}
            </p>
          </div>
        </div>

        <div className="space-y-1.5 mb-4">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Your Role or Goal
          </label>
          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="e.g., CS Engineering Student, MERN Developer, Writer"
            className="w-full px-3.5 py-2.5 rounded-xl border border-pink-200/80 dark:border-slate-700/80 bg-white/80 dark:bg-slate-800/75 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-pink-500"
          />
        </div>

        <div className="space-y-1.5 mb-3">
          <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
            Interests &amp; Skills ({interests.length}/12)
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addTag(tagInput);
                }
              }}
              placeholder="Type an interest and press Add..."
              className="flex-1 min-w-0 px-3.5 py-2 rounded-xl border border-pink-200/80 dark:border-slate-700/80 bg-white/80 dark:bg-slate-800/75 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-pink-500"
            />
            <button
              type="button"
              onClick={() => addTag(tagInput)}
              className="shrink-0 px-3 py-2 rounded-xl bg-pink-600 hover:bg-pink-500 text-white text-xs font-semibold flex items-center gap-1 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </div>
        </div>

        {interests.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3.5">
            {interests.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-pink-500/15 text-pink-700 dark:text-pink-300 border border-pink-500/30 text-xs font-medium"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="hover:text-rose-500"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        <div className="mb-5">
          <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500 mb-1.5">
            Quick add:
          </p>
          <div className="flex flex-wrap gap-1.5">
            {POPULAR_TAGS.filter(
              (t) => !interests.some((i) => i.toLowerCase() === t.toLowerCase())
            ).map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => addTag(tag)}
                className="px-2.5 py-1 rounded-lg border border-slate-200/80 dark:border-slate-700/80 bg-slate-50/80 dark:bg-slate-800/60 hover:border-pink-500 text-[11px] text-slate-600 dark:text-slate-300 transition-colors"
              >
                + {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl border border-slate-200/90 dark:border-slate-700/80 bg-white/80 dark:bg-slate-800/75 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 hover:border-pink-500/60 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="glass-shimmer w-full py-2.5 px-4 rounded-xl bg-pink-600 hover:bg-pink-500 text-white text-xs sm:text-sm font-semibold shadow-md shadow-pink-600/25 disabled:opacity-60 transition-all"
          >
            {saving ? "Generating..." : "Generate Prompts"}
          </button>
        </div>
      </form>
    </div>
  );
}