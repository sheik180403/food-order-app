const express = require("express");
const router = express.Router();

const CustomizeController = require("../controller/customizeController");
const upload = require("../middleware/cloudinaryStorage");

router.post(
  "/addSize",
  upload.single("img"),
  CustomizeController.addCustomizeSizes
);

router.post(
  "/addflavor",
  upload.single("img"),
  CustomizeController.addCustomizeFlavour
);

router.post(
  "/addPreference",
  upload.single("img"),
  CustomizeController.addCustomizePreference
);

router.post(
  "/addDecorations",
  upload.single("img"),
  CustomizeController.addCustomizeDecorations
);

router.get("/getCustomize", CustomizeController.getAllCustomizes);

module.exports = router;
