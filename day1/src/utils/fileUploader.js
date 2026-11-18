import { v2 as cloudinary } from "cloudinary";

// uploads multiple files in cloudinary and returns the result
const uploadFiles = async (files) => {
  const uploadedFiles = [];

  for (const file of files) {
    const result = await new Promise((resolve, reject) => {
      // upload file to cloudinary
      cloudinary.uploader
        .upload_stream(
          {
            folder: "mern",
            resource_type: "auto",
          },
          (error, data) => {
            if (error) {
              return reject(error);
            }

            return resolve(data);
          },
        )
        .end(file.buffer);
    });

    uploadedFiles.push(result);
  }

  return uploadedFiles;
};

export default uploadFiles;

//! Explain :    https://chatgpt.com/share/6ae1d451-398c-83ee-8b33-9ee5934f4e8a
