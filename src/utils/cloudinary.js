import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET

});

const uploadOnCloudinary = async (localFilePath) => {
    try {
        if (!localFilePath) return null;

        //upload the file on cloudinary
        const response = await cloudinary.uploader.upload //uploader.upload is a cloudinary method to upload the file
            (localFilePath, {
                resource_type: "auto" // auto decides whether the file to be uploaded is image , pdf etc
            })

        //file has beem uploaded successfully
        console.log("file is uploaded on cloudinary",response.url); //returns the public url of file on cloudinary
        return response;

    } catch (error) {
        fs.unlinkSync(localFilePath) //remove the locally saved temporary file as tthe upload operqation got failed
        return null; 
    }
}

export {uploadOnCloudinary};