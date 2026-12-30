const cloudinary = require("cloudinary").v2;
const multer = require("multer");
const ExpressError = require("./utils/ExpressError.js");

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET,
});

const upload = multer({
    storage: multer.memoryStorage(),
});

const uploadToCloudinary = (file) => {
    if (!process.env.CLOUD_NAME || !process.env.CLOUD_API_KEY || !process.env.CLOUD_API_SECRET) {
        throw new ExpressError(500, "Cloudinary credentials are not configured in .env.");
    }

    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder: "wanderlust_DEV",
                allowed_formats: ["png", "jpg", "jpeg", "webp"],
            },
            (error, result) => {
                if (error) {
                    return reject(error);
                }
                resolve({
                    url: result.secure_url,
                    filename: result.public_id,
                });
            }
        );
        stream.end(file.buffer);
    });
};

module.exports = {
    cloudinary,
    upload,
    uploadToCloudinary,
};
