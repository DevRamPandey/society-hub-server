const mongoose = require("mongoose");

const chatRoomSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    roomId: { type: String, required: true, unique: true }, // e.g., 'room_owners', 'room_tenants'
    roles: [{ type: String }], // Roles that can access this room (e.g., 'owner', 'tenant', 'admin')
  },
  { timestamps: true }
);

const ChatRoom = mongoose.model("ChatRoom", chatRoomSchema);
module.exports = { ChatRoom };
