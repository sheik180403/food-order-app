// middleware/cloudinaryStorage.js
const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinaryConfig");

const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    let folder = "";

    if (file.fieldname === "mainImage") {
      folder = "cakes/mainImages";
    }
    if (file.fieldname === "galleryImages") {
      folder = "cakes/galleryImages";
    }

    return {
      folder,
      allowedFormats: ["jpg", "jpeg", "png", "webp"],
      // transformation: [{ quality: "auto" }, { fetch_format: "auto" }],
      eager: [{ quality: "auto", fetch_format: "auto" }],
    };
  },
});

const upload = multer({ storage });

module.exports = upload;
