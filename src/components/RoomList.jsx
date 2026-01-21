import CreateRoom from "./CreateRoom";

export default function RoomList({
  rooms,
  currentRoom,
  onJoinRoom,
  onCreateRoom,
}) {
  return (
    <div className="w-64 bg-white border-r flex flex-col">
      {/* Header */}
      <div className="p-4 border-b">
        <h3 className="text-sm font-semibold text-gray-700">Chat Rooms</h3>
      </div>

      {/* Rooms */}
      <ul className="flex-1 overflow-y-auto px-2 py-3 space-y-1">
        {rooms.map((room) => (
          <li
            key={room}
            onClick={() => onJoinRoom(room)}
            className={`px-3 py-2 rounded-lg cursor-pointer text-sm transition
              ${
                currentRoom === room
                  ? "bg-indigo-100 text-indigo-700 font-medium"
                  : "text-gray-700 hover:bg-gray-100"
              }
            `}
          >
            #{room}
          </li>
        ))}
      </ul>

      {/* Create Room */}
      <div className="p-4 border-t">
        <CreateRoom onCreateRoom={onCreateRoom} />
      </div>
    </div>
  );
}
