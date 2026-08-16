const { Ticket } = require("../models/Ticket");
const { TicketComment } = require("../models/TicketComment");
const { ApiError } = require("../utils/ApiError");
const { ApiResponse } = require("../utils/ApiResponse");
const { asyncHandler } = require("../utils/asyncHandler");

const getAllTickets = asyncHandler(async (req, res) => {
  let query = {};
  if (req.user.role === "owner" || req.user.role === "tenant") {
    query.createdBy = req.user._id;
  }
  const tickets = await Ticket.find(query).sort({ createdAt: -1 });
  return res.status(200).json(new ApiResponse(200, tickets, "Tickets fetched successfully"));
});

const getTicketById = asyncHandler(async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);
  if (!ticket) throw new ApiError(404, "Ticket not found");
  
  if ((req.user.role === "owner" || req.user.role === "tenant") && ticket.createdBy.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "Access denied");
  }

  return res.status(200).json(new ApiResponse(200, ticket, "Ticket fetched"));
});

const createTicket = asyncHandler(async (req, res) => {
  const code = `TKT-${Math.floor(1000 + Math.random() * 9000)}`;
  const ticket = await Ticket.create({
    ...req.body,
    code,
    createdBy: req.user._id,
    createdByName: req.user.name,
    flatNumber: req.user.flatNumber || "Admin"
  });
  return res.status(201).json(new ApiResponse(201, ticket, "Ticket created"));
});

const updateTicketStatus = asyncHandler(async (req, res) => {
  const ticket = await Ticket.findByIdAndUpdate(
    req.params.id, 
    { status: req.body.status }, 
    { new: true }
  );
  if (!ticket) throw new ApiError(404, "Ticket not found");
  return res.status(200).json(new ApiResponse(200, ticket, "Ticket status updated"));
});

const getTicketComments = asyncHandler(async (req, res) => {
  const comments = await TicketComment.find({ ticketId: req.params.id }).sort({ createdAt: 1 });
  return res.status(200).json(new ApiResponse(200, comments, "Comments fetched"));
});

const addTicketComment = asyncHandler(async (req, res) => {
  const comment = await TicketComment.create({
    ticketId: req.params.id,
    author: req.user.name,
    authorRole: req.user.role,
    text: req.body.text
  });
  return res.status(201).json(new ApiResponse(201, comment, "Comment added"));
});

module.exports = { 
  getAllTickets, getTicketById, createTicket, updateTicketStatus,
  getTicketComments, addTicketComment
};
