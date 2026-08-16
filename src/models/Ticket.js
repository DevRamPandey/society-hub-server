const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true }, // e.g., TKT-1234
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true }, // Electrical, Plumbing, etc.
    priority: {
      type: String,
      enum: ["Low", "Medium", "High", "Urgent"],
      default: "Low",
    },
    status: {
      type: String,
      enum: ["Open", "In Progress", "Waiting for Resident", "Resolved", "Closed"],
      default: "Open",
    },
    flatNumber: { type: String, required: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    createdByName: { type: String, required: true },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "Staff" },
    attachment: { type: String }, // Cloudinary URL
  },
  { timestamps: true }
);

const Ticket = mongoose.model("Ticket", ticketSchema);
module.exports = { Ticket };
