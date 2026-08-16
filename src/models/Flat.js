const mongoose = require("mongoose");

const flatSchema = new mongoose.Schema(
  {
    number: { type: String, required: true, unique: true },
    building: { type: String, required: true },
    floor: { type: Number, required: true },
    type: { type: String, required: true }, // e.g., 2BHK, 3BHK
    area: { type: Number, required: true }, // in sqft
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "Owner" },
    tenantId: { type: mongoose.Schema.Types.ObjectId, ref: "Tenant" },
    status: {
      type: String,
      enum: ["Owner Occupied", "Rented", "Vacant", "Under Maintenance"],
      default: "Vacant",
    },
  },
  { timestamps: true }
);

const Flat = mongoose.model("Flat", flatSchema);
module.exports = { Flat };
