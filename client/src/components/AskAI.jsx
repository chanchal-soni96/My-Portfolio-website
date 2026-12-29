
import { useState, useEffect, useRef } from "react";

const AskAI = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi! I'm Chanchal's AI assistant. Ask me anything about his skills, projects, education, or experience.",
    },
  ]);
  const [loading, setLoading] = useState(false);

  // Auto-scroll reference
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, loading]);

  const sendMessage = async (e) => {
    e.preventDefault();

    const userQuestion = question.trim();

    if (!userQuestion || loading) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: userQuestion },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_RAG_API_URL || "http://localhost:8000"}/api/v1/chat/`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            question: userQuestion,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || "Unable to get a response. Please try again."
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.answer,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            error.message || "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-9999 font-sans">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 flex h-125 w-87.5 max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#171717] shadow-2xl sm:w-95">

          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#202020] p-4">
            <div>
              <h3 className="font-semibold text-white">
                Ask AI
              </h3>

              <p className="mt-1 flex items-center gap-2 text-xs text-gray-400">
                <span className="h-2 w-2 rounded-full bg-green-500"></span>
                Chanchal's Portfolio Assistant
              </p>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="rounded-lg px-3 py-1 text-xl text-gray-400 transition hover:bg-white/10 hover:text-white"
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">

            {messages.map((message, index) => (
              <div
                key={index}
                className={`max-w-[85%] whitespace-pre-wrap wrap-break-word rounded-2xl px-4 py-3 text-sm leading-6 ${
                  message.role === "user"
                    ? "self-end rounded-br-sm bg-white text-black"
                    : "self-start rounded-bl-sm bg-[#292929] text-gray-100"
                }`}
              >
                {message.content}
              </div>
            ))}

            {/* Loading Indicator */}
            {loading && (
              <div className="self-start rounded-2xl bg-[#292929] px-4 py-3 text-sm text-gray-400">
                Thinking...
              </div>
            )}

            {/* Auto-scroll target */}
            <div ref={messagesEndRef} />

          </div>

          {/* Input */}
          <form
            onSubmit={sendMessage}
            className="flex items-center gap-2 border-t border-white/10 p-3"
          >
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask something about Chanchal..."
              disabled={loading}
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#252525] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-white/30"
            />

            <button
              type="submit"
              disabled={loading || !question.trim()}
              className="rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Send
            </button>
          </form>
        </div>
      )}

      {/* Floating Ask AI Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="ml-auto flex items-center gap-3 rounded-2xl bg-[#f5f5f2] px-5 py-4 text-sm font-semibold text-black shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-white"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>

        {isOpen ? "Close AI" : "Ask AI"}
      </button>
    </div>
  );
};

export default AskAI;