const { User } = require("../models/User");
const { ApiError } = require("../utils/ApiError");
const { ApiResponse } = require("../utils/ApiResponse");
const { asyncHandler } = require("../utils/asyncHandler");

const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select("-password").sort({ createdAt: -1 });
  return res.status(200).json(new ApiResponse(200, users, "Users fetched successfully"));
});

const toggleUserStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const user = await User.findById(id);
  
  if (!user) {
    throw new ApiError(404, "User not found");
  }
  
  if (user._id.toString() === req.user._id.toString()) {
    throw new ApiError(400, "You cannot deactivate your own account");
  }
  
  if (user.role === "super_admin" && req.user.role !== "super_admin") {
    throw new ApiError(403, "You cannot modify a Super Admin");
  }

  user.active = !user.active;
  await user.save();

  const status = user.active ? "activated" : "deactivated";
  return res.status(200).json(new ApiResponse(200, user, `User ${status} successfully`));
});

module.exports = { getAllUsers, toggleUserStatus };
