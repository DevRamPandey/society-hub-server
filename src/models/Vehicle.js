const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema(
  {
    number: { type: String, required: true, unique: true, uppercase: true },
    type: {
      type: String,
      enum: ["Car", "Bike", "Scooter", "Other"],
      required: true,
    },
    brand: { type: String, required: true },
    model: { type: String, required: true },
    color: { type: String, required: true },
    flatNumber: { type: String, required: true },
    ownerName: { type: String, required: true },
    residentType: {
      type: String,
      enum: ["Owner", "Tenant"],
      required: true,
    },
    parentId: { 
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      refPath: "residentType" 
    },
    rc: { type: String }, // Cloudinary URL
    image: { type: String }, // Cloudinary URL
    status: {
      type: String,
      enum: ["Active", "Inactive", "Sold", "Removed"],
      default: "Active",
    },
  },
  { timestamps: true }
);

const Vehicle = mongoose.model("Vehicle", vehicleSchema);
module.exports = { Vehicle };
