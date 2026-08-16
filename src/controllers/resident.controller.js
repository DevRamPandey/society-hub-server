const { Owner } = require("../models/Owner");
const { Tenant } = require("../models/Tenant");
const { Member } = require("../models/Member");
const { ApiError } = require("../utils/ApiError");
const { ApiResponse } = require("../utils/ApiResponse");
const { asyncHandler } = require("../utils/asyncHandler");

// Owners
const getAllOwners = asyncHandler(async (req, res) => {
  const owners = await Owner.find().sort({ createdAt: -1 });
  return res.status(200).json(new ApiResponse(200, owners, "Owners fetched"));
});

const createOwner = asyncHandler(async (req, res) => {
  const owner = await Owner.create(req.body);
  return res.status(201).json(new ApiResponse(201, owner, "Owner created"));
});

// Tenants
const getAllTenants = asyncHandler(async (req, res) => {
  const tenants = await Tenant.find().sort({ createdAt: -1 });
  return res.status(200).json(new ApiResponse(200, tenants, "Tenants fetched"));
});

const createTenant = asyncHandler(async (req, res) => {
  const tenant = await Tenant.create({ ...req.body, registeredBy: req.user._id });
  return res.status(201).json(new ApiResponse(201, tenant, "Tenant created"));
});

// Members
const getAllMembers = asyncHandler(async (req, res) => {
  const members = await Member.find().sort({ createdAt: -1 });
  return res.status(200).json(new ApiResponse(200, members, "Members fetched"));
});

const createMember = asyncHandler(async (req, res) => {
  const member = await Member.create(req.body);
  return res.status(201).json(new ApiResponse(201, member, "Member created"));
});

module.exports = {
  getAllOwners, createOwner,
  getAllTenants, createTenant,
  getAllMembers, createMember
};
