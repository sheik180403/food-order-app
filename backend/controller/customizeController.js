const Customize = require("../models/customize");

exports.addCustomizeSizes = async (req, res, next) => {
  try {
    const { size, price, description } = req.body;
    const file = req.file;

    let customizeDoc = await Customize.findOne();

    if (!customizeDoc) {
      customizeDoc = new Customize({
        sizes: [],
        flavors: [],
        preferences: [],
        decorations: [],
      });
    }

    customizeDoc.sizes.push({
      size,
      price,
      description,
      img: {
        imageUrl: file.path,
        publicId: file.filename,
      },
    });

    await customizeDoc.save();
    res.json({
      message: "successfully added",
    });
  } catch (error) {
    next(error);
  }
};

exports.addCustomizeFlavour = async (req, res, next) => {
  try {
    const { flavor, price, description } = req.body;
    const file = req.file;

    let customizeDoc = await Customize.findOne();

    if (!customizeDoc) {
      customizeDoc = new Customize({
        sizes: [],
        flavors: [],
        preferences: [],
        decorations: [],
      });
    }

    customizeDoc.flavors.push({
      flavor,
      description,
      price,
      img: {
        imageUrl: file.path,
        publicId: file.filename,
      },
    });

    await customizeDoc.save();
    res.json({
      message: "successfully added",
    });
  } catch (error) {
    next(error);
  }
};

exports.addCustomizePreference = async (req, res, next) => {
  try {
    const { preference, price, description } = req.body;
    const file = req.file;

    let customizeDoc = await Customize.findOne();

    if (!customizeDoc) {
      customizeDoc = new Customize({
        sizes: [],
        flavors: [],
        preferences: [],
        decorations: [],
      });
    }

    customizeDoc.preferences.push({
      preference,
      description,
      price,
      img: {
        imageUrl: file.path,
        publicId: file.filename,
      },
    });

    await customizeDoc.save();
    res.json({
      message: "successfully added",
    });
  } catch (error) {
    next(error);
  }
};

exports.addCustomizeDecorations = async (req, res, next) => {
  try {
    const { decoration, price, description } = req.body;
    const file = req.file;

    let customizeDoc = await Customize.findOne();

    if (!customizeDoc) {
      customizeDoc = new Customize({
        sizes: [],
        flavors: [],
        preferences: [],
        decorations: [],
      });
    }

    customizeDoc.decorations.push({
      decoration,
      description,
      price,
      img: {
        imageUrl: file.path,
        publicId: file.filename,
      },
    });

    await customizeDoc.save();
    res.json({
      message: "successfully added",
    });
  } catch (error) {
    next(error);
  }
};

exports.getAllCustomizes = async (req, res, next) => {
  try {
    const customizes = await Customize.find(); // fetch all documents

    if (!customizes || customizes.length === 0) {
      return res.status(404).json({ message: "No customize data found" });
    }

    res.status(200).json({
      customizes, // returns an array of all documents
    });
  } catch (error) {
    console.error("Error fetching customizes:", error);
    res.status(500).json({ message: "Server error" });
  }
};
