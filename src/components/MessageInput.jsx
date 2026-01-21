export default function MessageInput({ message, setMessage, onSend }) {
  const isDisabled = !message.trim();

  const handleSend = () => {
    if (isDisabled) return;
    onSend();
  };

  return (
    <div className="p-3 border-t bg-white sticky bottom-0">
      <div
        className="flex items-center gap-3 bg-[#f0f2f5] rounded-full px-4 py-2
                   border focus-within:ring-2 focus-within:ring-indigo-500"
      >
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type a message"
          className="flex-1 bg-transparent outline-none text-sm text-gray-800"
        />

        <button
          onClick={handleSend}
          disabled={isDisabled}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition
            ${
              isDisabled
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95"
            }
          `}
        >
          Send
        </button>
      </div>
    </div>
  );
}
