import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import categories from "../data/categories";
import "../styles/blocks/chatbot.css";

const categoryNames = categories.map((category) => category.name);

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

const knowledgeBase = [
  {
    keywords: ["цена", "стоимость", "сколько стоит", "дешево", "дорого"],
    answer:
      "Цены указаны прямо в карточках товаров, а итог по корзине пересчитывается автоматически. Если хотите, могу помочь подобрать товар по бюджету.",
  },
  {
    keywords: ["доставка", "доставку", "доставить", "как работает доставка"],
    answer:
      "Доставка осуществляется по городу, и условия уточняются при оформлении заказа. Обычно срок доставки зависит от выбранного товара и района.",
  },
  {
    keywords: ["оплата", "платить", "картой", "какие способы оплаты"],
    answer:
      "Оплата доступна онлайн, картой при оформлении и при получении заказа. Выбирайте удобный способ на этапе оформления.",
  },
  {
    keywords: ["срок", "сроки", "когда прийдет", "когда придет", "когда"],
    answer:
      "Обычно сборка и отправка заказа занимают 1–3 рабочих дня, затем товар доставляется в зависимости от вашего региона.",
  },
  {
    keywords: [
      "консультация",
      "подсказать",
      "выбор",
      "что выбрать",
      "подобрать",
    ],
    answer:
      "Я могу помочь подобрать оборудование под ваши цели: для дома, силовых тренировок, кардио, йоги или кроссфита. Напишите, что вы хотите тренировать.",
  },
  {
    keywords: ["привет", "hello", "hi", "здравствуйте"],
    answer:
      "Здравствуйте! Я помогу с выбором товаров, расскажу про доставку, оплату и сроки заказа.",
  },
  {
    keywords: ["пока", "до свидания", "bye"],
    answer: "До свидания! Будем рады помочь с покупкой ещё раз.",
  },
];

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
