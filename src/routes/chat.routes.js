const express = require("express");
const { ChatRoom } = require("../models/ChatRoom");
const { Message } = require("../models/Message");

const router = express.Router();

// Get all chat rooms
router.get("/rooms", async (req, res) => {
  try {
    const rooms = await ChatRoom.find({});
    res.status(200).json({ success: true, data: rooms });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get messages for a specific room
router.get("/rooms/:roomId/messages", async (req, res) => {
  try {
    const { roomId } = req.params;
    const messages = await Message.find({ roomId }).sort({ createdAt: 1 });
    res.status(200).json({ success: true, data: messages });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
