const mongoose = require("mongoose");

const staffSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    role: {
      type: String,
      enum: ["guard", "supervisor", "broker"],
      required: true,
    },
    shift: { type: String },
    location: { type: String },
    status: {
      type: String,
      enum: ["Active", "On Duty", "Off Duty", "Inactive"],
      default: "Active",
    },
    lastActive: { type: Date, default: Date.now },
    photo: { type: String }, // Cloudinary URL
  },
  { timestamps: true }
);

const Staff = mongoose.model("Staff", staffSchema);
module.exports = { Staff };
