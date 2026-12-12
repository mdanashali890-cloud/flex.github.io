"use client";

import {
  ArrowUp,
  ChevronDown,
  Image as ImageIcon,
  Menu,
  MessageCircle,
  Mic,
  Plus,
  Search,
  Settings,
  Sparkles,
  X,
} from "lucide-react";
import { FormEvent, useState } from "react";

const prompts = [
  {
    icon: "✦",
    title: "Explain a concept",
    text: "Explain quantum computing in simple terms",
  },
  {
    icon: "↗",
    title: "Improve my writing",
    text: "Make this email clearer and more professional",
  },
  {
    icon: "▦",
    title: "Plan a project",
    text: "Create a launch plan for a new mobile app",
  },
  {
    icon: "◫",
    title: "Generate an image",
    text: "Create an image of a futuristic glass city",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [sentPrompt, setSentPrompt] = useState("");
  const [answering, setAnswering] = useState(false);

  function sendMessage(event?: FormEvent) {
    event?.preventDefault();
    const message = prompt.trim();
    if (!message) return;
    setSentPrompt(message);
    setPrompt("");
    setAnswering(true);
    window.setTimeout(() => setAnswering(false), 700);
  }

  return (
    <main className="app-shell">
      <aside className={menuOpen ? "sidebar open" : "sidebar"}>
        <div className="brand-row">
          <a className="brand" href="#" aria-label="FLEX AI home">
            <span className="brand-mark"><Sparkles size={18} strokeWidth={2.4} /></span>
            <span>FLEX <b>AI</b></span>
          </a>
          <button className="icon-button close-menu" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <X size={18} />
          </button>
        </div>

        <button className="new-chat" onClick={() => { setSentPrompt(""); setPrompt(""); }}>
          <span><Plus size={18} /> New chat</span>
          <span className="shortcut">⌘ K</span>
        </button>

        <nav className="nav-list" aria-label="Primary navigation">
          <a className="nav-item active" href="#"><MessageCircle size={17} /> Chats</a>
          <a className="nav-item" href="#"><ImageIcon size={17} /> Image studio</a>
        </nav>

        <div className="history">
          <p>Today</p>
          <button>Design a calm morning routine</button>
          <button>Landing page copy ideas</button>
        </div>

        <div className="sidebar-footer">
          <button className="profile">
            <span className="avatar">JD</span>
            <span className="profile-copy">
              <strong>Jordan Davis</strong>
              <small>Free plan</small>
            </span>
            <Settings size={16} />
          </button>
        </div>
      </aside>

      {menuOpen && <button className="menu-backdrop" aria-label="Close menu" onClick={() => setMenuOpen(false)} />}

      <section className="workspace">
        <header className="topbar">
          <button className="icon-button menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <Menu size={20} />
          </button>
          <button className="model-picker">
            FLEX 3 <ChevronDown size={14} />
          </button>
          <button className="search-button" aria-label="Search chats"><Search size={18} /></button>
        </header>

        <div className={sentPrompt ? "conversation has-message" : "conversation"}>
          {!sentPrompt ? (
            <div className="welcome">
              <div className="sparkle-orb"><Sparkles size={30} strokeWidth={1.7} /></div>
              <h1>How can I help you today?</h1>
              <p>Ask anything, create something, or explore an idea.</p>

              <div className="prompt-grid">
                {prompts.map((item) => (
                  <button
                    key={item.title}
                    className="prompt-card"
                    onClick={() => setPrompt(item.text)}
                  >
                    <span className="prompt-icon">{item.icon}</span>
                    <span>
                      <strong>{item.title}</strong>
                      <small>{item.text}</small>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="message-thread">
              <article className="user-message"><p>{sentPrompt}</p></article>
              <article className="assistant-message">
                <div className="mini-mark"><Sparkles size={15} /></div>
                <div>
                  <strong>FLEX AI</strong>
                  {answering ? (
                    <div className="thinking"><i /><i /><i /></div>
                  ) : (
                    <p>
                      I’m ready to help with that. Share a little more detail—your goal,
                      preferred format, or any constraints—and I’ll shape the result.
                    </p>
                  )}
                </div>
              </article>
            </div>
          )}
        </div>

        <div className="composer-wrap">
          <form className="composer" onSubmit={sendMessage}>
            <textarea
              aria-label="Message FLEX AI"
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Message FLEX AI..."
              rows={1}
            />
            <div className="composer-actions">
              <button type="button" className="attach-button" aria-label="Add attachment"><Plus size={18} /></button>
              <div>
                <button type="button" className="mic-button" aria-label="Use microphone"><Mic size={18} /></button>
                <button type="submit" className="send-button" aria-label="Send message" disabled={!prompt.trim()}>
                  <ArrowUp size={17} strokeWidth={2.5} />
                </button>
              </div>
            </div>
          </form>
          <p className="disclaimer">FLEX AI can make mistakes. Check important information.</p>
        </div>
      </section>
    </main>
  );
}
