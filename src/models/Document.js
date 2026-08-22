const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema(
  {
    type: { type: String, required: true },
    ownerName: { type: String, required: true },
    flatNumber: { type: String, required: true },
    status: { type: String, enum: ["Verified", "Pending", "Rejected"], default: "Pending" },
    fileName: { type: String, required: true },
    url: { type: String, required: true },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

const Document = mongoose.model("Document", documentSchema);
module.exports = { Document };
