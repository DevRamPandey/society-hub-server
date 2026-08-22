const { Router } = require("express");
const { upload } = require("../middlewares/multer.middleware");
const { uploadOnCloudinary } = require("../config/cloudinary");
const { ApiError } = require("../utils/ApiError");
const { ApiResponse } = require("../utils/ApiResponse");
const { asyncHandler } = require("../utils/asyncHandler");
const fs = require("fs");

const router = Router();

router.route("/").post(
  upload.single("file"),
  asyncHandler(async (req, res) => {
    if (!req.file) {
      throw new ApiError(400, "No file uploaded");
    }

    const localFilePath = req.file.path;
    const cloudinaryResponse = await uploadOnCloudinary(localFilePath);

    if (!cloudinaryResponse) {
      // Clean up local file if upload fails
      if (fs.existsSync(localFilePath)) {
        fs.unlinkSync(localFilePath);
      }
      throw new ApiError(500, "Failed to upload file to Cloudinary");
    }

    return res.status(200).json(
      new ApiResponse(200, { url: cloudinaryResponse.url }, "File uploaded successfully")
    );
  })
);

module.exports = router;
