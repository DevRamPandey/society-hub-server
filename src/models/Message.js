const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    roomId: { type: String, required: true }, // References ChatRoom.roomId
    authorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    authorName: { type: String, required: true },
    authorRole: { type: String, required: true },
    text: { type: String },
    mediaUrl: { type: String }, // Cloudinary URL for audio/video/image
    mediaType: { type: String }, // 'image', 'audio', 'video', 'document'
  },
  { timestamps: true }
);

const Message = mongoose.model("Message", messageSchema);
module.exports = { Message };
