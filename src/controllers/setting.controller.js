const { SystemSetting } = require("../models/SystemSetting");
const { ApiResponse } = require("../utils/ApiResponse");
const { asyncHandler } = require("../utils/asyncHandler");

const getSettings = asyncHandler(async (req, res) => {
  let settings = await SystemSetting.findOne();
  if (!settings) {
    settings = await SystemSetting.create({});
  }
  return res.status(200).json(new ApiResponse(200, settings, "Settings fetched"));
});

const updateSettings = asyncHandler(async (req, res) => {
  let settings = await SystemSetting.findOne();
  if (!settings) {
    settings = await SystemSetting.create({});
  }

  Object.assign(settings, req.body);
  await settings.save();

  return res.status(200).json(new ApiResponse(200, settings, "Settings updated"));
});

module.exports = { getSettings, updateSettings };
