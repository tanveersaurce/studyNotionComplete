const cloudinary = require('cloudinary').v2

exports.uploadImageToCloudinary = async(File, folder, innerHeight, quality)=>{
    const options = {folder};
    if(height){
        options.height = height;
    }
    if(quality){
        options.qulity = quality;
    }
    options.resource_type = "auto";

    return await cloudinary.uploader.upload(File.tempFilePath, options);
}