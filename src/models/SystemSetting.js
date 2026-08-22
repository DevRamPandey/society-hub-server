const mongoose = require("mongoose");

const systemSettingSchema = new mongoose.Schema(
  {
    societyName: { type: String, default: "Anupam Apartment" },
    address: { type: String, default: "Jaipur, Rajasthan" },
    contactEmail: { type: String, default: "" },
    contactPhone: { type: String, default: "" },
    emergencyContact: { type: String, default: "100" },
    passwordMinLength: { type: String, default: "8" },
    sessionTimeout: { type: String, default: "30" },
    emailNotifs: { type: Boolean, default: true },
    smsNotifs: { type: Boolean, default: true },
    pushNotifs: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const SystemSetting = mongoose.model("SystemSetting", systemSettingSchema);
module.exports = { SystemSetting };
