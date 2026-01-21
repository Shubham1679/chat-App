import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
});

// DATA
const users = {}; // username -> socket.id
let rooms = ["General"];

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // JOIN CHAT (ONLY ONE)
  socket.on("join", (username) => {
    const cleanName = username?.trim().toLowerCase();

    if (!cleanName || users[cleanName]) {
      socket.emit("joinError", "Username already taken");
      return;
    }

    users[cleanName] = socket.id;
    socket.username = cleanName;

    socket.emit("joinSuccess");
    socket.emit("rooms", rooms);
  });

  // CREATE ROOM
  socket.on("createRoom", (room) => {
    if (!room || rooms.includes(room)) return;

    rooms.push(room);
    io.emit("rooms", rooms);
  });

  // JOIN ROOM
  socket.on("joinRoom", (room) => {
    if (!room) return;

    socket.join(room);
    socket.currentRoom = room;

    socket.to(room).emit("message", {
      system: true,
      msg: `${socket.username} joined the room`,
      time: new Date().toLocaleTimeString(),
    });
  });

  // SEND MESSAGE
  socket.on("message", (data) => {
    if (!data?.msg || typeof data.msg !== "string") return;

    const cleanMsg = data.msg
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .trim();

    if (!cleanMsg || cleanMsg.length > 500) return;

    io.to(data.room).emit("message", {
      user: socket.username,
      msg: cleanMsg,
      time: new Date().toLocaleTimeString(),
    });
  });

  // DISCONNECT
  socket.on("disconnect", () => {
    if (socket.username && users[socket.username]) {
      delete users[socket.username];
    }

    console.log("User disconnected:", socket.id);
  });
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
