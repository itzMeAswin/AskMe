import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  useEffect(() => {
    fetch(`${API_URL}/chats`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setChats(data);
      })
      .catch(() => {});
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  const handleNewChat = () => {
    setActiveChatId(null);
    setMessages([]);
    if (window.innerWidth < 1024) setSidebarOpen(false);
  };

  const handleDeleteChat = async (id) => {
    setChats((prev) => prev.filter((c) => c._id !== id));
    if (activeChatId === id) handleNewChat();
    await fetch(`${API_URL}/chats/${id}`, { method: "DELETE" });
  };

  const handleSend = async (promptText) => {
    const updatedMessages = [...messages, { role: "user", text: promptText }];
    setMessages(updatedMessages);
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chatId: activeChatId,
          messages: updatedMessages,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Server error");

      setMessages([...updatedMessages, { role: "model", text: data.reply }]);

      if (!activeChatId && data.chat) {
        setActiveChatId(data.chat._id);
        setChats((prev) => [data.chat, ...prev]);
      } else if (data.chat) {
        setChats((prev) =>
          prev.map((c) => (c._id === data.chat._id ? data.chat : c))
        );
      }
    } catch (err) {
      setMessages([
        ...updatedMessages,
        { role: "model", text: "⚠️ Could not reach AskSkull server." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex h-screen overflow-hidden bg-slate-50 dark:bg-[#13111c] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Ambient Glassy Orbs (Logo Neon Pink & Indigo) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="animate-float-slow absolute -top-24 -left-24 h-96 w-96 rounded-full bg-pink-500/15 dark:bg-pink-500/15 blur-3xl" />
        <div className="animate-float-reverse absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-indigo-500/15 dark:bg-indigo-500/15 blur-3xl" />
      </div>

      <Sidebar
        chats={chats}
        activeChatId={activeChatId}
        onSelectChat={(id) => {
          const found = chats.find((c) => c._id === id);
          if (found) {
            setActiveChatId(found._id);
            setMessages(found.messages);
          }
          if (window.innerWidth < 1024) setSidebarOpen(false);
        }}
        onNewChat={handleNewChat}
        onDeleteChat={handleDeleteChat}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="relative z-10 flex-1 flex flex-col min-w-0">
        <Navbar
          sidebarOpen={sidebarOpen}
          onToggleSidebar={toggleSidebar}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
        <ChatWindow
          messages={messages}
          loading={loading}
          onQuickPrompt={handleSend}
        />
        <ChatInput onSend={handleSend} disabled={loading} />
      </div>
    </div>
  );
}