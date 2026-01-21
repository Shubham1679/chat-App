import { useEffect, useRef } from "react";

function formatMessage(text) {
  let formatted = text;
  formatted = formatted.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  formatted = formatted.replace(/\*(.*?)\*/g, "<em>$1</em>");
  formatted = formatted.replace(
    /(https?:\/\/[^\s]+)/g,
    '<a href="$1" target="_blank" class="text-indigo-600 underline">$1</a>'
  );
  return formatted;
}

export default function MessageList({ messages, username }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex-1 px-4 py-3 overflow-y-auto bg-[#f0f2f5]">
      {messages.map((m, i) => {
        const prev = messages[i - 1];
        const isNewGroup = !prev || prev.user !== m.user;
        const isMe = m.user === username;

        // SYSTEM MESSAGE
        if (m.system) {
          return (
            <div
              key={i}
              className="mx-auto my-2 text-xs text-gray-500 italic
                         bg-gray-200/70 px-3 py-1 rounded-full w-fit"
            >
              {m.msg} · {m.time}
            </div>
          );
        }

        return (
          <div
            key={i}
            className={`flex ${isMe ? "justify-end" : "justify-start"} ${
              isNewGroup ? "mt-3" : "mt-1"
            }`}
          >
            <div
              className={`max-w-[70%] px-4 py-2 rounded-2xl text-sm
                shadow-sm animate-fade-in
                ${
                  isMe
                    ? "bg-indigo-600 text-white rounded-br-none"
                    : "bg-white text-gray-800 rounded-bl-none border"
                }
              `}
            >
              {!isMe && isNewGroup && (
                <div className="text-xs font-semibold mb-1 text-gray-600">
                  {m.user}
                </div>
              )}

              <div
                dangerouslySetInnerHTML={{
                  __html: formatMessage(m.msg),
                }}
              />

              <div
                className={`text-[10px] text-right mt-1 ${
                  isMe ? "text-white/70" : "text-gray-400"
                }`}
              >
                {m.time}
              </div>
            </div>
          </div>
        );
      })}

      <div ref={bottomRef} />
    </div>
  );
}
