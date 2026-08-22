const mongoose = require("mongoose");

const tenantSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    dob: { type: Date },
    gender: { type: String },
    currentAddress: { type: String },
    permanentAddress: { type: String },
    flatNumber: { type: String, required: true },
    floor: { type: String },
    building: { type: String },
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "Owner" },
    ownerName: { type: String },
    ownerPhone: { type: String },
    rentAmount: { type: Number, required: true },
    deposit: { type: Number },
    moveInDate: { type: Date, required: true },
    moveOutDate: { type: Date },
    moveOutReason: { type: String },
    moveOutRemarks: { type: String },
    meterReading: { type: String },
    agreementNumber: { type: String },
    agreementStart: { type: Date },
    agreementEnd: { type: Date },
    aadhaar: { type: String, required: true },
    status: {
      type: String,
      enum: ["Active", "Notice Period", "Left", "Blocked"],
      default: "Active",
    },
    photo: { type: String }, // Cloudinary URL
    rentAgreement: { type: String }, // Cloudinary URL
    registeredBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

const Tenant = mongoose.model("Tenant", tenantSchema);
module.exports = { Tenant };
