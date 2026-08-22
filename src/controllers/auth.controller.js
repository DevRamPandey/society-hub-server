const mongoose = require("mongoose");
const { User } = require("../models/User");
const { Tenant } = require("../models/Tenant");
const { Owner } = require("../models/Owner");
const { Member } = require("../models/Member");
const { Vehicle } = require("../models/Vehicle");
const { ApiError } = require("../utils/ApiError");
const { ApiResponse } = require("../utils/ApiResponse");
const { asyncHandler } = require("../utils/asyncHandler");

const registerUser = asyncHandler(async (req, res) => {
  const { 
    name, email, password, phone, role, photo, 
    aadhaar, aadhaarImage, flatNumber, rentAmount, moveInDate, rentAgreement,
    members = [], vehicles = [] 
  } = req.body;

  if ([name, email, password, phone].some((field) => field?.trim() === "")) {
    throw new ApiError(400, "All primary fields are required");
  }

  const existedUser = await User.findOne({ email });
  if (existedUser) {
    throw new ApiError(409, "User with this email already exists");
  }

  // Use Mongoose Session for Transaction
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const user = new User({
      name, email, password, phone,
      role: role || "tenant",
      active: false,
      photo,
      aadhaar,
      flatNumber
    });
    await user.save({ session });

    let residentId = null;
    let residentType = role === "owner" ? "Owner" : "Tenant";

    if (role === "owner") {
      const owner = new Owner({
        userId: user._id,
        name, phone, email, flatNumber,
        address: `Flat ${flatNumber}, Anupam Apartment`,
        aadhaar, photo,
        ownershipProof: aadhaarImage, // Defaulting to aadhaarImage if ownership proof not explicitly uploaded
        status: "Active",
        verification: "Pending"
      });
      await owner.save({ session });
      residentId = owner._id;
    } else {
      const tenant = new Tenant({
        userId: user._id,
        name, phone, email, flatNumber,
        aadhaar, photo,
        rentAmount: rentAmount || 0,
        moveInDate: moveInDate || new Date(),
        rentAgreement,
        status: "Active"
      });
      await tenant.save({ session });
      residentId = tenant._id;
    }

    if (members.length > 0) {
      const memberDocs = members.map(m => ({
        ...m,
        flatNumber,
        residentType,
        parentId: residentId
      }));
      await Member.insertMany(memberDocs, { session });
    }

    if (vehicles.length > 0) {
      const vehicleDocs = vehicles.map(v => ({
        ...v,
        flatNumber,
        residentType,
        parentId: residentId
      }));
      await Vehicle.insertMany(vehicleDocs, { session });
    }

    await session.commitTransaction();
    session.endSession();

    const createdUser = await User.findById(user._id).select("-password");
    
    return res.status(201).json(
      new ApiResponse(201, createdUser, "Registration successful. Please wait for admin approval.")
    );
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw new ApiError(500, error.message || "Registration failed. Transaction rolled back.");
  }
});

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Email and password are required");
  }

  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(404, "User does not exist");
  }

  const isPasswordValid = await user.isPasswordCorrect(password);
  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid credentials");
  }

  if (!user.active) {
    throw new ApiError(403, "Your account is pending admin approval or deactivated.");
  }

  const accessToken = user.generateAccessToken();
  const loggedInUser = await User.findById(user._id).select("-password");

  const options = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
  };

  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .json(new ApiResponse(200, { user: loggedInUser, accessToken }, "User logged in successfully"));
});

const logoutUser = asyncHandler(async (req, res) => {
  const options = { httpOnly: true, secure: process.env.NODE_ENV === "production" };
  return res
    .status(200)
    .clearCookie("accessToken", options)
    .json(new ApiResponse(200, {}, "User logged out"));
});

const getCurrentUser = asyncHandler(async (req, res) => {
  return res.status(200).json(new ApiResponse(200, req.user, "Current user fetched successfully"));
});

module.exports = { registerUser, loginUser, logoutUser, getCurrentUser };
