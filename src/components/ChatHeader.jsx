import { HiMiniChatBubbleLeftRight } from "react-icons/hi2";

export default function ChatHeader({ room }) {
  return (
    <div className="px-6 py-4 bg-white border-b sticky top-0 z-10">
      <div className="flex items-center gap-3">
        {/* Icon */}
        <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center">
          <HiMiniChatBubbleLeftRight size={20} />
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0">
          <h2 className="text-lg font-semibold text-gray-800 truncate">
            {room || "Select a room"}
          </h2>
          <p className="text-xs text-gray-500 flex items-center gap-1">
            {room ? (
              <>
                <span className="w-2 h-2 bg-green-500 rounded-full" />
                Online chat room
              </>
            ) : (
              "Choose a room to start chatting"
            )}
          </p>
        </div>
      </div>
    </div> 
  );
}
