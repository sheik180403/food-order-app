const { validationResult } = require("express-validator");
const Product = require("../models/product");

//add product to DB
exports.addProduct = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const err = new Error("validation failed");
      err.statusCode = 422;
      err.message = "upload failed";
      err.data = errors.array().map((error) => ({
        value: error.value,
        msg: error.msg,
        path: error.path,
      }));
      throw err;
    }

    // console.log(req.files);

    const {
      name,
      category = "Cake",
      description,
      flavor,
      isEggless = false,
      stockStatus = "in-stock",
      discount = 0,
      customizableMessage = false,
    } = req.body;

    const variants = JSON.parse(req.body.variants);
    const tags = req.body.tags ? JSON.parse(req.body.tags) : [];
    const delivery = req.body.delivery ? JSON.parse(req.body.delivery) : {};
    const mainImage = req.files?.mainImage?.[0];
    const galleryImages = req.files?.galleryImages || [];

    const product = new Product({
      name,
      category,
      description,
      flavor,
      isEggless,
      variants,
      stockStatus,
      discount,
      customizableMessage,
      tags,
      delivery,
      mainImage: {
        imageUrl: mainImage.path,
        publicId: mainImage.filename,
      },
      galleryImages: galleryImages.map((img) => ({
        imageUrl: img.path,
        publicId: img.filename,
      })),
    });

    await product.save();

    res.status(201).json({
      message: "upload successfully",
    });
  } catch (error) {
    next(error);
  }
};

//get product with id
exports.getProduct = async (req, res, next) => {
  try {
    const productId = req.params.id;

    const product = await Product.findById(productId);

    if (!product) {
      const err = new Error("Product Not Found");
      err.statusCode = 404;
      throw err;
    }

    res.status(200).json({
      message: "successfull",
      product,
    });
  } catch (error) {
    next(error);
  }
};

//get all product
exports.getAllProduct = async (req, res, next) => {
  try {
    const products = await Product.find();

    res.status(200).json({
      message: "successfull fetched",
      products,
    });
  } catch (error) {
    next(err);
  }
};
