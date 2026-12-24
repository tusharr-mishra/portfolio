import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send } from "lucide-react";
import { CHATBOT_QUICK_PROMPTS } from "../config/site.js";
import { generatePortfolioAnswer } from "../utils/chatbot.js";

const INITIAL_MESSAGE = Object.freeze({
  role: "bot",
  text: "Hello — ask me anything about Tushar Mishra's projects, research, skills, education, or contact details.",
});

export default function PortfolioChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const send = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { role: "user", text: trimmed },
      { role: "bot", text: generatePortfolioAnswer(trimmed) },
    ]);
    setInput("");
  };

  return (
    <div className="chatbot-anchor">
      {open && (
        <div className="chatbot-window" role="dialog" aria-label="Portfolio Assistant">
          <div className="chatbot-head">
            <div>
              <strong>Portfolio Assistant</strong>
              <span>Instant info from Tushar’s profile</span>
            </div>
            <button
              type="button"
              className="icon-btn chatbot-close"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
            >
              <X size={16} />
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.role}`}>
                {m.text}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="chat-chips">
            {CHATBOT_QUICK_PROMPTS.map((prompt) => (
              <button key={prompt} type="button" onClick={() => send(prompt)}>
                {prompt}
              </button>
            ))}
          </div>

          <form
            className="chatbot-form"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills..."
              aria-label="Ask portfolio assistant"
            />
            <button type="submit" aria-label="Send message">
              <Send size={15} />
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="chatbot-fab"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat assistant" : "Open chat assistant"}
      >
        {open ? <X size={20} /> : <MessageSquare size={20} />}
      </button>
    </div>
  );
}
