const { Staff } = require("../models/Staff");
const { ApiError } = require("../utils/ApiError");
const { ApiResponse } = require("../utils/ApiResponse");
const { asyncHandler } = require("../utils/asyncHandler");

const getAllStaff = asyncHandler(async (req, res) => {
  const staff = await Staff.find().sort({ createdAt: -1 });
  return res.status(200).json(new ApiResponse(200, staff, "Staff fetched successfully"));
});

const createStaff = asyncHandler(async (req, res) => {
  const staff = await Staff.create(req.body);
  return res.status(201).json(new ApiResponse(201, staff, "Staff member created"));
});

const updateStaffStatus = asyncHandler(async (req, res) => {
  const staff = await Staff.findByIdAndUpdate(
    req.params.id, 
    { status: req.body.status, lastActive: Date.now() }, 
    { new: true }
  );
  if (!staff) throw new ApiError(404, "Staff not found");
  return res.status(200).json(new ApiResponse(200, staff, "Staff status updated"));
});

module.exports = { getAllStaff, createStaff, updateStaffStatus };
