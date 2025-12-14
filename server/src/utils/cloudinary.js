import { v2 as cloudinary } from 'cloudinary'
import fs from 'fs'

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_SECRET_KEY
})

const uploadOnCloudinary = async (localFilePath) => {
    try {
        if (!localFilePath) return null;

        // upload to cloudinary
        const response = await cloudinary.uploader.upload(localFilePath, {
            resource_type: "auto",
            folder: "Project/BlogProject"
        })

        // remove file from local uploads folder
        fs.unlinkSync(localFilePath)
        return response?.secure_url || response?.url || null;
    } catch (error) {

        // remove file from local uploads folder
        fs.unlink(localFilePath)
        return null;
    }
}

const deleteFromCloudinary = async (imageUrl) => {
    try {

        if (!imageUrl) return null;

        const urlParts = imageUrl.split("/");
        const fileNameWithExt = urlParts[urlParts.length - 1]; // xyz123.jpg
        const fileName = fileNameWithExt.split(".")[0]; // xyz123

        // get folder path → Project/BlogProject
        const folderPathStart = urlParts.indexOf("upload") + 2; // index of folder after version
        const folderParts = urlParts.slice(folderPathStart, urlParts.length - 1);

        const folderPath = folderParts.join("/"); // Project/BlogProject

        const publicId = `${folderPath}/${fileName}`; // Project/BlogProject/xyz123

        const response = await cloudinary.uploader.destroy(publicId);
        return response;

    } catch (error) {
        console.log("Cloudinary delete error:", error.message);
        return null;
    }
}

export { uploadOnCloudinary, deleteFromCloudinary }
