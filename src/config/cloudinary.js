const { v2: cloudinary } = require("cloudinary");
const fs = require("fs");

cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET 
});

const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath) return null;
    
    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto"
    });
    
    // File uploaded successfully
    fs.unlinkSync(localFilePath); // remove locally saved temp file
    return response;
  } catch (error) {
    fs.unlinkSync(localFilePath); // remove locally saved temp file on failure
    return null;
  }
};

module.exports = { uploadOnCloudinary };
