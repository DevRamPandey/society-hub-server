const { Flat } = require("../models/Flat");
const { ApiError } = require("../utils/ApiError");
const { ApiResponse } = require("../utils/ApiResponse");
const { asyncHandler } = require("../utils/asyncHandler");

const getAllFlats = asyncHandler(async (req, res) => {
  const flats = await Flat.find().sort({ building: 1, number: 1 });
  return res.status(200).json(new ApiResponse(200, flats, "Flats fetched successfully"));
});

const getFlatById = asyncHandler(async (req, res) => {
  const flat = await Flat.findById(req.params.id);
  if (!flat) throw new ApiError(404, "Flat not found");
  return res.status(200).json(new ApiResponse(200, flat, "Flat fetched successfully"));
});

const createFlat = asyncHandler(async (req, res) => {
  const { number, building, floor, type, area } = req.body;
  if (!number || !building || !floor || !type || !area) {
    throw new ApiError(400, "All required fields must be provided");
  }
  
  const existed = await Flat.findOne({ number });
  if (existed) throw new ApiError(409, "Flat number already exists");

  const flat = await Flat.create({ number, building, floor, type, area });
  return res.status(201).json(new ApiResponse(201, flat, "Flat created successfully"));
});

const updateFlatStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const flat = await Flat.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  );
  if (!flat) throw new ApiError(404, "Flat not found");
  return res.status(200).json(new ApiResponse(200, flat, "Flat status updated"));
});

module.exports = { getAllFlats, getFlatById, createFlat, updateFlatStatus };
