import { useState, useEffect, useRef, useCallback } from "react";
import { googleLogout } from "@react-oauth/google";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";
import AuthPage from "./components/AuthPage";
import SignOutModal from "./components/SignOutModal";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

function getAuthHeaders(includeJson = true) {
  const headers = {};
  if (includeJson) headers["Content-Type"] = "application/json";
  try {
    const token = localStorage.getItem("askskull-token");
    if (token) headers["Authorization"] = `Bearer ${token}`;
  } catch {}
  return headers;
}

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : false
  );
  const [theme, setTheme] = useState("light");
  const [showAuthPage, setShowAuthPage] = useState(false);
  const [showSignOutModal, setShowSignOutModal] = useState(false);
  const [authError, setAuthError] = useState("");
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("askskull-user");
      const token = localStorage.getItem("askskull-token");
      return saved && token ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const abortControllerRef = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  // Adapt sidebar automatically when crossing mobile/tablet <-> desktop breakpoints
  useEffect(() => {
    let lastIsDesktop = window.innerWidth >= 1024;
    const handleResize = () => {
      const isDesktop = window.innerWidth >= 1024;
      if (isDesktop !== lastIsDesktop) {
        setSidebarOpen(isDesktop);
        lastIsDesktop = isDesktop;
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const clearSession = useCallback(() => {
    googleLogout();
    setUser(null);
    localStorage.removeItem("askskull-user");
    localStorage.removeItem("askskull-token");
    setActiveChatId(null);
    setMessages([]);
    setChats([]);
  }, []);

  useEffect(() => {
    if (user?.id) {
      fetch(`${API_URL}/chats`, { headers: getAuthHeaders(false) })
        .then((res) => {
          if (res.status === 401) {
            clearSession();
            return [];
          }
          return res.json();
        })
        .then((data) => {
          if (Array.isArray(data)) setChats(data);
        })
        .catch(() => {});
    } else {
      setChats([]);
    }
  }, [user, clearSession]);

  const handleGoogleSuccess = async (credentialResponse) => {
    setAuthError("");
    try {
      const res = await fetch(`${API_URL}/auth/google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credential: credentialResponse.credential }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Authentication failed");

      localStorage.setItem("askskull-token", data.token);
      localStorage.setItem("askskull-user", JSON.stringify(data.user));
      setUser(data.user);
      setActiveChatId(null);
      setMessages([]);
      setShowAuthPage(false);
    } catch (err) {
      setAuthError(err.message || "Google sign-in failed. Check your Client ID.");
    }
  };

  const requestLogout = () => {
    setShowSignOutModal(true);
  };

  const confirmLogout = () => {
    clearSession();
    setShowSignOutModal(false);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const toggleSidebar = () => {
    setSidebarOpen((prev) => !prev);
  };

  const handleNewChat = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setLoading(false);
    setActiveChatId(null);
    setMessages([]);
    if (window.innerWidth < 1024) setSidebarOpen(false);
  };

  const handleDeleteChat = async (id) => {
    setChats((prev) => prev.filter((c) => c._id !== id));
    if (activeChatId === id) handleNewChat();
    if (user?.id) {
      await fetch(`${API_URL}/chats/${id}`, {
        method: "DELETE",
        headers: getAuthHeaders(false),
      });
    }
  };

  const handleStop = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setLoading(false);
    setMessages((prev) => [
      ...prev,
      { role: "model", text: "_Response stopped._" },
    ]);
  };

  const handleSend = async (promptText) => {
    if (loading) return;

    const updatedMessages = [...messages, { role: "user", text: promptText }];
    setMessages(updatedMessages);
    setLoading(true);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const res = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: getAuthHeaders(true),
        signal: controller.signal,
        body: JSON.stringify({
          chatId: activeChatId,
          messages: updatedMessages,
        }),
      });

      if (res.status === 401 && user) {
        clearSession();
        return;
      }

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Server error");

      setMessages([...updatedMessages, { role: "model", text: data.reply }]);

      if (user?.id) {
        if (!activeChatId && data.chat) {
          setActiveChatId(data.chat._id);
          setChats((prev) => [data.chat, ...prev]);
        } else if (data.chat) {
          setChats((prev) =>
            prev.map((c) => (c._id === data.chat._id ? data.chat : c))
          );
        }
      }
    } catch (err) {
      if (err.name === "AbortError") {
        return;
      }
      setMessages([
        ...updatedMessages,
        { role: "model", text: "⚠️ Could not reach AskSkull server." },
      ]);
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
        setLoading(false);
      }
    }
  };

  if (showAuthPage) {
    return (
      <AuthPage
        theme={theme}
        onGoogleSuccess={handleGoogleSuccess}
        onContinueGuest={() => {
          setAuthError("");
          setShowAuthPage(false);
        }}
        authError={authError}
      />
    );
  }

  return (
    <div className="relative flex h-[100dvh] w-full overflow-hidden bg-slate-50 dark:bg-[#13111c] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Responsive Ambient Gradient Orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="animate-float-slow absolute -top-24 -left-24 h-56 w-56 sm:h-80 sm:w-80 lg:h-[26rem] lg:w-[26rem] xl:h-[32rem] xl:w-[32rem] rounded-full bg-pink-500/15 dark:bg-pink-500/15 blur-3xl" />
        <div className="animate-float-reverse absolute bottom-0 right-0 h-64 w-64 sm:h-96 sm:w-96 lg:h-[28rem] lg:w-[28rem] xl:h-[34rem] xl:w-[34rem] rounded-full bg-indigo-500/15 dark:bg-indigo-500/15 blur-3xl" />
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
        user={user}
        onLogout={requestLogout}
      />

      <div className="relative z-10 flex-1 flex flex-col min-w-0 h-full">
        <Navbar
          sidebarOpen={sidebarOpen}
          onToggleSidebar={toggleSidebar}
          theme={theme}
          onToggleTheme={toggleTheme}
          user={user}
          onOpenAuth={() => {
            setAuthError("");
            setShowAuthPage(true);
          }}
          onLogout={requestLogout}
        />
        <ChatWindow messages={messages} loading={loading} user={user} />
        <ChatInput onSend={handleSend} onStop={handleStop} loading={loading} />
      </div>

      <SignOutModal
        isOpen={showSignOutModal}
        user={user}
        onConfirm={confirmLogout}
        onCancel={() => setShowSignOutModal(false)}
      />
    </div>
  );
}