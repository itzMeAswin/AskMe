import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/chats`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setChats(data);
      })
      .catch(() => {});
  }, []);

  const handleNewChat = () => {
    setActiveChatId(null);
    setMessages([]);
    setSidebarOpen(false);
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
        { role: "model", text: "⚠️ Could not reach AskMe server." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden">
      <Sidebar
        chats={chats}
        activeChatId={activeChatId}
        onSelectChat={(id) => {
          const found = chats.find((c) => c._id === id);
          if (found) {
            setActiveChatId(found._id);
            setMessages(found.messages);
          }
          setSidebarOpen(false);
        }}
        onNewChat={handleNewChat}
        onDeleteChat={handleDeleteChat}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar onOpenSidebar={() => setSidebarOpen(true)} />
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