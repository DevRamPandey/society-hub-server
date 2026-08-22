const { Notification } = require("../models/Notification");
const { ApiError } = require("../utils/ApiError");
const { ApiResponse } = require("../utils/ApiResponse");
const { asyncHandler } = require("../utils/asyncHandler");

const getMyNotifications = asyncHandler(async (req, res) => {
  const notifications = await Notification.find({
    forRoles: { $in: [req.user.role] }
  }).sort({ createdAt: -1 });

  // Map to include read status for current user
  const formatted = notifications.map((n) => {
    const isRead = n.readBy.some((id) => id.toString() === req.user._id.toString());
    return {
      _id: n._id,
      id: n._id, // Add string id for frontend compatibility
      title: n.title,
      body: n.body,
      category: n.category,
      forRoles: n.forRoles,
      read: isRead,
      createdAt: n.createdAt,
    };
  });

  return res.status(200).json(new ApiResponse(200, formatted, "Notifications fetched"));
});

const markAsRead = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const notification = await Notification.findById(id);
  
  if (!notification) {
    throw new ApiError(404, "Notification not found");
  }

  if (!notification.readBy.includes(req.user._id)) {
    notification.readBy.push(req.user._id);
    await notification.save();
  }

  return res.status(200).json(new ApiResponse(200, {}, "Notification marked as read"));
});

const markAllAsRead = asyncHandler(async (req, res) => {
  const notifications = await Notification.find({
    forRoles: { $in: [req.user.role] },
    readBy: { $ne: req.user._id }
  });

  for (const n of notifications) {
    n.readBy.push(req.user._id);
    await n.save();
  }

  return res.status(200).json(new ApiResponse(200, {}, "All notifications marked as read"));
});

module.exports = { getMyNotifications, markAsRead, markAllAsRead };
