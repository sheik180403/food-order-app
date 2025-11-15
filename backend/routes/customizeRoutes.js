const express = require("express");
const router = express.Router();

const CustomizeController = require("../controller/customizeController");
const upload = require("../middleware/cloudinaryStorage");
const { adminAuth } = require("../middleware/auth");

router.post(
  "/addSize",
  upload.single("img"),
  adminAuth,
  CustomizeController.addCustomizeSizes
);

router.post(
  "/addflavor",
  upload.single("img"),
  adminAuth,
  CustomizeController.addCustomizeFlavour
);

router.post(
  "/addPreference",
  upload.single("img"),
  adminAuth,
  CustomizeController.addCustomizePreference
);

router.post(
  "/addDecorations",
  upload.single("img"),
  adminAuth,
  CustomizeController.addCustomizeDecorations
);

router.get("/getCustomize", CustomizeController.getAllCustomizes);

module.exports = router;
