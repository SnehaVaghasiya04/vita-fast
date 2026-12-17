const { v2: cloudinary } = require("cloudinary");

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
});

async function uploadPackagingImage(filePathOrDataUri, skuSlug) {
    const result = await cloudinary.uploader.upload(filePathOrDataUri, {
        folder: "supplemented/packaging",
        public_id: skuSlug,
        overwrite: true,
        resource_type: "image",
        transformation: [{ quality: "auto", fetch_format: "auto" }],
    });

    return {
        publicId: result.public_id,
        secureUrl: result.secure_url,
    };
}

module.exports = { cloudinary, uploadPackagingImage };
