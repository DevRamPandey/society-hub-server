const { Message } = require("../models/Message");

const handleChatSockets = (io) => {
  io.on("connection", (socket) => {
    console.log("User connected to chat:", socket.id);

    socket.on("join_room", (roomId) => {
      socket.join(roomId);
      console.log(`Socket ${socket.id} joined room ${roomId}`);
    });

    socket.on("send_message", async (data) => {
      // data: { roomId, authorId, authorName, authorRole, text, mediaUrl, mediaType }
      try {
        const newMessage = await Message.create(data);
        // Broadcast to everyone in the room, including sender
        io.to(data.roomId).emit("receive_message", newMessage);
      } catch (error) {
        console.error("Error saving message:", error);
      }
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
};

module.exports = { handleChatSockets };
