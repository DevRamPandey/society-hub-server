const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    relationship: { type: String, required: true },
    phone: { type: String, required: true },
    aadhaar: { type: String, required: true },
    flatNumber: { type: String, required: true },
    residentType: {
      type: String,
      enum: ["Owner", "Tenant"],
      required: true,
    },
    // Dynamically reference Owner or Tenant based on residentType
    parentId: { 
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      refPath: "residentType" 
    },
    photo: { type: String }, // Cloudinary URL
    status: {
      type: String,
      enum: ["Active", "Notice Period", "Left", "Blocked"],
      default: "Active",
    },
  },
  { timestamps: true }
);

const Member = mongoose.model("Member", memberSchema);
module.exports = { Member };
