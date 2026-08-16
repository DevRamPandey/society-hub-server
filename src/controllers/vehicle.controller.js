const { Vehicle } = require("../models/Vehicle");
const { ApiError } = require("../utils/ApiError");
const { ApiResponse } = require("../utils/ApiResponse");
const { asyncHandler } = require("../utils/asyncHandler");

const getAllVehicles = asyncHandler(async (req, res) => {
  const vehicles = await Vehicle.find().sort({ createdAt: -1 });
  return res.status(200).json(new ApiResponse(200, vehicles, "Vehicles fetched successfully"));
});

const getVehicleById = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findById(req.params.id);
  if (!vehicle) throw new ApiError(404, "Vehicle not found");
  return res.status(200).json(new ApiResponse(200, vehicle, "Vehicle fetched"));
});

const createVehicle = asyncHandler(async (req, res) => {
  const existed = await Vehicle.findOne({ number: req.body.number?.toUpperCase() });
  if (existed) throw new ApiError(409, "Vehicle with this number already exists");

  const vehicle = await Vehicle.create(req.body);
  return res.status(201).json(new ApiResponse(201, vehicle, "Vehicle added successfully"));
});

const updateVehicleStatus = asyncHandler(async (req, res) => {
  const vehicle = await Vehicle.findByIdAndUpdate(
    req.params.id, 
    { status: req.body.status }, 
    { new: true }
  );
  if (!vehicle) throw new ApiError(404, "Vehicle not found");
  return res.status(200).json(new ApiResponse(200, vehicle, "Vehicle status updated"));
});

module.exports = { getAllVehicles, getVehicleById, createVehicle, updateVehicleStatus };
