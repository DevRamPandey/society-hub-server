const mongoose = require("mongoose");

const ticketCommentSchema = new mongoose.Schema(
  {
    ticketId: { type: mongoose.Schema.Types.ObjectId, ref: "Ticket", required: true },
    author: { type: String, required: true },
    authorRole: { type: String, required: true },
    text: { type: String, required: true },
  },
  { timestamps: true }
);

const TicketComment = mongoose.model("TicketComment", ticketCommentSchema);
module.exports = { TicketComment };
