import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { categoryNames, knowledgeBase } from "../data/chatbotKnowledge";
import "../styles/blocks/chatbot.css";

function clearChatCloseTimer(closeTimer) {
  clearTimeout(closeTimer.current);
  closeTimer.current = null;
}

function scheduleChatClose(closeTimer, setIsOpen, setIsClosing) {
  clearChatCloseTimer(closeTimer);
  setIsClosing(true);
  closeTimer.current = setTimeout(() => {
    setIsOpen(false);
    setIsClosing(false);
    closeTimer.current = null;
  }, 220);
}

function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "Здравствуйте! Чем могу помочь с покупкой?",
    },
  ]);
  const [input, setInput] = useState("");
  const nextMessageId = useRef(2);
  const closeTimer = useRef(null);
  const messagesRef = useRef(null);
  const chatbotRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const messagesElement = messagesRef.current;

    if (messagesElement) {
      messagesElement.scrollTo({
        top: messagesElement.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  useEffect(() => {
    return () => clearChatCloseTimer(closeTimer);
  }, []);

  useEffect(() => {
    if (!isOpen || isClosing) {
      return;
    }

    function handlePointerDown(event) {
      if (!chatbotRef.current?.contains(event.target)) {
        scheduleChatClose(closeTimer, setIsOpen, setIsClosing);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        scheduleChatClose(closeTimer, setIsOpen, setIsClosing);
        toggleRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, isClosing]);

  const quickReplies = useMemo(
    () => [
      "Как работает доставка?",
      "Какие способы оплаты?",
      "Нужна консультация по выбору?",
    ],
    [],
  );

  function detectCategory(text) {
    const normalized = text.toLowerCase();

    for (const category of categoryNames) {
      if (normalized.includes(category.toLowerCase())) {
        return category;
      }
    }

    return null;
  }

  function getBotReply(userText) {
    const normalized = userText.toLowerCase();
    const detectedCategory = detectCategory(userText);

    if (detectedCategory) {
      const path = `/catalog/${encodeURIComponent(detectedCategory)}`;

      return (
        <Link to={path} className="chatbot__result chatbot__result--category">
          Перейти в каталог: {detectedCategory}
        </Link>
      );
    }

    const matched = knowledgeBase.find(({ keywords }) =>
      keywords.some((keyword) => normalized.includes(keyword)),
    );

    if (matched) {
      return matched.answer;
    }

    const searchText = encodeURIComponent(userText.trim());

    return (
      <Link
        to={`/catalog?search=${searchText}`}
        className="chatbot__result chatbot__result--search"
      >
        Перейти в поиск: {userText}
      </Link>
    );
  }

  function handleSend(nextText = input) {
    const trimmed = String(nextText).trim();

    if (!trimmed) {
      return;
    }

    const userMessage = {
      id: nextMessageId.current++,
      sender: "user",
      text: trimmed,
    };

    const botReply = getBotReply(trimmed);

    const botMessage = {
      id: nextMessageId.current++,
      sender: "bot",
      text: botReply,
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setInput("");
  }

  function toggleChat() {
    if (isOpen && !isClosing) {
      scheduleChatClose(closeTimer, setIsOpen, setIsClosing);
      return;
    }

    clearChatCloseTimer(closeTimer);
    setIsOpen(true);
    setIsClosing(false);
  }

  return (
    <div className="chatbot" ref={chatbotRef}>
      {isOpen && (
        <div
          id="chatbot-panel"
          className={`chatbot__panel ${isClosing ? "chatbot__panel--closing" : ""}`}
        >
          <div className="chatbot__header">
            <span className="chatbot__title">FitStore Assistant</span>
            <button
              type="button"
              onClick={() => {
                scheduleChatClose(closeTimer, setIsOpen, setIsClosing);
                toggleRef.current?.focus();
              }}
              className="chatbot__close"
              aria-label="Закрыть чат"
            >
              ✕
            </button>
          </div>

          <div className="chatbot__messages" ref={messagesRef}>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`chatbot__message chatbot__message--${message.sender}`}
              >
                {typeof message.text === "string" ? message.text : message.text}
              </div>
            ))}
          </div>

          <div className="chatbot__quick-replies">
            {quickReplies.map((reply) => (
              <button
                key={reply}
                type="button"
                onClick={() => handleSend(reply)}
                className="chatbot__quick-reply"
              >
                {reply}
              </button>
            ))}
          </div>

          <div className="chatbot__composer">
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  handleSend(input);
                }
              }}
              placeholder="Напишите сообщение..."
              className="chatbot__input"
            />
            <button
              type="button"
              onClick={handleSend}
              className="chatbot__send"
              disabled={!input.trim()}
            >
              Отправить
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={toggleChat}
        className="chatbot__toggle"
        aria-label={isOpen ? "Закрыть чат" : "Открыть чат"}
        aria-expanded={isOpen}
        aria-controls="chatbot-panel"
        ref={toggleRef}
      >
        💬
      </button>
    </div>
  );
}

export default ChatBot;
