const express = require("express");
const router = express.Router();

const productController = require("../controller/productController");
const validations = require("../validations/productValidations");
const upload = require("../middleware/cloudinaryStorage");
const { adminAuth } = require("../middleware/auth");

// @route POST products/addProduct
// @desc add product to the DB
// @access protected
router.post(
  "/addProduct",
  adminAuth,
  validations.createProductValidation,
  upload.fields([
    {
      name: "mainImage",
      maxCount: 1,
    },
    {
      name: "galleryImages",
      maxCount: 5,
    },
  ]),
  validations.checkImages,
  productController.addProduct
);

// @route GET products/getProduct/:id
// @desc fetch single product
// @access protected
router.get("/getProduct/:id", adminAuth, productController.getProduct);

// @route GET products/getAllProducts
// @desc fetch all products
// @access protected
router.get("/getAllProducts", adminAuth, productController.getAllProduct);

// @route PATCH products/updateProduct/:id
// @desc update the product
// @access protected
router.patch(
  "/updateProduct/:id",
  adminAuth,
  upload.fields([
    { name: "mainImage", maxCount: 1 },
    { name: "gallery", maxCount: 5 },
  ]),
  productController.updateProduct
);

// @route DELETE products/deleteProduct/:id
// @desc delete the product
// @access protected
router.delete("/deleteProduct/:id", adminAuth, productController.deleteProduct);

// @route GET products/searchProduct
// @desc search the product
// @access protected
router.get("/searchProduct", adminAuth, productController.searchProduct);

// @route   GET /products/filter
// @desc    Filter by SINGLE category + SINGLE stockStatus + SINGLE size
// @access  Public
router.get("/filter", adminAuth, productController.filterProduct);

// @route   GET /products/stats
// @desc    Product stock and category summary
// @access  Public
router.get("/stats", adminAuth, productController.productStats);

module.exports = router;
