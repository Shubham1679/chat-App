import { useEffect, useState } from "react";
import socket from "./socket";

import Login from "./components/Login";
import RoomList from "./components/RoomList";
import ChatHeader from "./components/ChatHeader";
import MessageList from "./components/MessageList";
import MessageInput from "./components/MessageInput";

export default function App() {
  const [username, setUsername] = useState("");
  const [joined, setJoined] = useState(false);
  const [rooms, setRooms] = useState([]);
  const [currentRoom, setCurrentRoom] = useState("");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const handleJoinSuccess = () => {
      setJoined(true);
      setError("");
    };

    const handleJoinError = (msg) => {
      setError(msg);
    };

    const handleRooms = (rooms) => {
      setRooms(rooms);
    };

    const handleMessage = (data) => {
      setMessages((prev) => [...prev, data]);
    };

    socket.on("joinSuccess", handleJoinSuccess);
    socket.on("joinError", handleJoinError);
    socket.on("rooms", handleRooms);
    socket.on("message", handleMessage);

    return () => {
      socket.off("joinSuccess", handleJoinSuccess);
      socket.off("joinError", handleJoinError);
      socket.off("rooms", handleRooms);
      socket.off("message", handleMessage);
    };
  }, []);

  const joinChat = () => {
    if (!username.trim()) return;
    socket.emit("join", username.trim());
  };

  const joinRoom = (room) => {
    setCurrentRoom(room);
    setMessages([]);
    socket.emit("joinRoom", room);
  };

  const sendMessage = () => {
    if (!message.trim() || !currentRoom) return;

    const cleanMessage = message
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .trim();

    if (!cleanMessage) return;

    socket.emit("message", {
      room: currentRoom,
      msg: cleanMessage,
    });

    setMessage("");
  };

  const createRoom = (roomName) => {
    socket.emit("createRoom", roomName.trim());
  };

  if (!joined) {
    return (
      <Login
        username={username}
        setUsername={setUsername}
        onJoin={joinChat}
        error={error}
      />
    );
  }
  return (
    <div className="h-screen flex bg-[#1f1f1f]">
      <RoomList
        rooms={rooms}
        currentRoom={currentRoom}
        onJoinRoom={joinRoom}
        onCreateRoom={createRoom}
      />

      <main className="flex-1 flex flex-col bg-[#1f1f1f]">
        <ChatHeader room={currentRoom} />

        {currentRoom ? (
          <>
            <MessageList messages={messages} username={username} />
            <MessageInput
              message={message}
              setMessage={setMessage}
              onSend={sendMessage}
            />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-[#a3a3a3] text-sm">
            Select a room to start chatting
          </div>
        )}
      </main>
    </div>
  );
}
