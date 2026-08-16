const mongoose = require("mongoose");

const ownerSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    flatNumber: { type: String, required: true },
    address: { type: String, required: true },
    aadhaar: { type: String, required: true },
    ownershipProof: { type: String }, // Cloudinary URL
    verification: {
      type: String,
      enum: ["Pending", "Verified", "Rejected"],
      default: "Pending",
    },
    status: {
      type: String,
      enum: ["Active", "Notice Period", "Left", "Blocked"],
      default: "Active",
    },
    photo: { type: String }, // Cloudinary URL
  },
  { timestamps: true }
);

const Owner = mongoose.model("Owner", ownerSchema);
module.exports = { Owner };
