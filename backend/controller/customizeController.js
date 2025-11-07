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
    const { flavor, price } = req.body;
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
    const { preference, price } = req.body;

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
      price,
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
    const { decoration, price } = req.body;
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
