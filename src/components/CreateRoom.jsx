import { useState } from "react";

export default function CreateRoom({ onCreateRoom }) {
  const [roomName, setRoomName] = useState("");

  const handleCreate = () => {
    if (!roomName.trim()) return;
    onCreateRoom(roomName.trim());
    setRoomName("");
  };

  return (
    <div className="mt-6">
      <label className="text-xs text-gray-500 mb-1 block">
        Create new room
      </label>

      <input
        value={roomName}
        onChange={(e) => setRoomName(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleCreate()}
        placeholder="e.g. general, react, cricket"
        className="w-full border px-4 py-2 rounded-lg mb-2 text-sm
                   focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      <button
        onClick={handleCreate}
        disabled={!roomName.trim()}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg
                   transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Create Room
      </button>
    </div>
  );
}
