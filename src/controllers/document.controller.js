const { Document } = require("../models/Document");
const { ApiError } = require("../utils/ApiError");
const { ApiResponse } = require("../utils/ApiResponse");
const { asyncHandler } = require("../utils/asyncHandler");

const getDocuments = asyncHandler(async (req, res) => {
  const documents = await Document.find().sort({ createdAt: -1 });
  return res.status(200).json(new ApiResponse(200, documents, "Documents fetched successfully"));
});

const createDocument = asyncHandler(async (req, res) => {
  const { type, ownerName, flatNumber, fileName, url } = req.body;
  
  if (!type || !ownerName || !flatNumber || !fileName || !url) {
    throw new ApiError(400, "All fields are required");
  }

  const document = await Document.create({
    type,
    ownerName,
    flatNumber,
    fileName,
    url,
    uploadedBy: req.user._id,
  });

  return res.status(201).json(new ApiResponse(201, document, "Document uploaded successfully"));
});

const updateDocumentStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!["Verified", "Pending", "Rejected"].includes(status)) {
    throw new ApiError(400, "Invalid status");
  }

  const document = await Document.findByIdAndUpdate(
    id,
    { status },
    { new: true }
  );

  if (!document) {
    throw new ApiError(404, "Document not found");
  }

  return res.status(200).json(new ApiResponse(200, document, "Document status updated"));
});

module.exports = { getDocuments, createDocument, updateDocumentStatus };
