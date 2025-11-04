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
    const page = parseInt(req.query.page) || 1;
    const limit = 8;
    const skip = (page - 1) * limit;
    const products = await Product.find()
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Product.countDocuments();

    res.status(200).json({
      message: "successfull fetched",
      products,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalItem: total,
    });
  } catch (error) {
    next(error);
  }
};

//update the product
exports.updateProduct = async (req, res, next) => {
  try {
    const productId = req.params.id;
    const product = await Product.findById(productId);

    if (!product) {
      const error = new Error("Product not found");
      error.statusCode = 404;
      throw error;
    }

    // Normal text fields (update only if provided)
    const updatableFields = [
      "name",
      "category",
      "description",
      "flavor",
      "isEggless",
      "stockStatus",
      "discount",
      "customizableMessage",
    ];

    updatableFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        product[field] = req.body[field];
      }
    });

    // JSON fields (parsed only if sent)
    if (req.body.variants) {
      product.variants = JSON.parse(req.body.variants);
    }
    if (req.body.tags) {
      product.tags = JSON.parse(req.body.tags);
    }
    if (req.body.delivery) {
      product.delivery = JSON.parse(req.body.delivery);
    }

    // Image handling (only update if new file is provided)
    if (req.files?.mainImage?.length > 0) {
      const newMainImg = req.files.mainImage[0];
      product.mainImage = {
        imageUrl: newMainImg.path,
        publicId: newMainImg.filename,
      };
    }

    if (req.files?.galleryImages?.length > 0) {
      product.galleryImages = req.files.galleryImages.map((img) => ({
        imageUrl: img.path,
        publicId: img.filename,
      }));
    }

    await product.save();

    res.status(200).json({
      message: "Product updated successfully",
      product,
    });
  } catch (err) {
    if (!err.statusCode) err.statusCode = 500;
    next(err);
  }
};

//delete the product
exports.deleteProduct = async (req, res, next) => {
  try {
    const productId = req.params.id;

    const product = await Product.deleteOne({ _id: productId });
    console.log(product);

    if (product.deletedCount == 0) {
      const err = new Error("Product not found");
      err.statusCode = 404;
      throw err;
    }

    res.status(200).json({
      message: "Product deleted succesfully",
    });
  } catch (error) {
    next(error);
  }
};

//search the product
exports.searchProduct = async (req, res, next) => {
  try {
    const search = req.query.name || ""; // frontend will use ?q=
    if (!search) {
      const err = new Error("Search query (name) is required");
      err.statusCode = 404;
      throw err;
      // return res.status(400).json({ message: " });
    }

    const results = await Product.find({
      name: { $regex: search, $options: "i" }, // case-insensitive search
    });

    res.json({
      message: "succesfully fetched",
      count: results.length,
      results,
    });
  } catch (err) {
    next(err);
  }
};

// filter and get products
exports.filterProduct = async (req, res, next) => {
  try {
    const { category, stockStatus, size, page = 1 } = req.query;

    const limit = 8;
    const skip = (page - 1) * limit;

    let filter = {};

    if (category) {
      filter.category = category;
    }

    if (stockStatus) {
      filter.stockStatus = stockStatus;
    }

    if (size) {
      filter["variants.size"] = size;
    }

    const results = await Product.find(filter).skip(skip).limit(limit);
    const totalCount = await Product.countDocuments(filter);

    res.json({
      message: "successfully fetched",
      totalCount,
      page: Number(page),
      totalPages: Math.ceil(totalCount / limit),
      results,
    });
  } catch (err) {
    next(err);
  }
};

// get the products stats
// @route   GET /products/stats
// @desc    Product stock and category summary
// @access  Public
exports.productStats = async (req, res, next) => {
  try {
    const totalProducts = await Product.countDocuments();

    const inStockCount = await Product.countDocuments({
      stockStatus: "in-stock",
    });
    const outOfStockCount = await Product.countDocuments({
      stockStatus: "out-of-stock",
    });
    const preOrderCount = await Product.countDocuments({
      stockStatus: "pre-order",
    });

    const categories = await Product.distinct("category");
    const totalCategories = categories.length;

    res.json({
      message: "stats fetched successfull",
      data: {
        totalProducts,
        inStockCount,
        outOfStockCount,
        preOrderCount,
        categories: totalCategories,
      },
    });
  } catch (err) {
    next(err);
  }
};
