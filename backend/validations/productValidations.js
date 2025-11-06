const { body } = require("express-validator");

exports.createProductValidation = [
  // simple strings
  body("name").notEmpty().withMessage("Product name is required"),
  body("description").notEmpty().withMessage("Description is required"),
  body("flavor").notEmpty().withMessage("Flavor is required"),

  // boolean (still string here)
  body("isEggless")
    .optional()
    .isIn(["true", "false"])
    .withMessage("isEggless must be true or false"),

  // discount (string but should be convertible to number)
  body("discount")
    .optional()
    .custom((value) => {
      if (isNaN(Number(value))) throw new Error("Discount must be a number");
      return true;
    }),

  // JSON arrays/objects as string
  body("variants")
    .notEmpty()
    .withMessage("Variants are required")
    .custom((value) => {
      try {
        const parsed = JSON.parse(value);
        if (!Array.isArray(parsed) || parsed.length === 0) {
          throw new Error("Variants must be an array with at least one item");
        }
        parsed.forEach((v) => {
          if (!v.size) throw new Error("Variant size is required");
          if (typeof v.price !== "number")
            throw new Error("Variant price must be number");
        });
        return true;
      } catch {
        throw new Error("Invalid JSON format for variants");
      }
    }),

  body("tags")
    .optional()
    .custom((value) => {
      try {
        const parsed = JSON.parse(value);
        if (!Array.isArray(parsed)) throw new Error("Tags must be an array");
        return true;
      } catch {
        throw new Error("Invalid JSON format for tags");
      }
    }),

  body("delivery")
    .notEmpty()
    .withMessage("Delivery details are required")
    .custom((value) => {
      try {
        // accept both JSON string and object
        const parsed = typeof value === "string" ? JSON.parse(value) : value;

        if (typeof parsed !== "object" || Array.isArray(parsed)) {
          throw new Error("Delivery must be an object");
        }

        if (typeof parsed.sameDay !== "boolean") {
          throw new Error("sameDay must be a boolean");
        }

        // ✅ estimatedDays required only when sameDay is false
        if (
          !parsed.sameDay &&
          (parsed.estimatedDays == null || parsed.estimatedDays <= 0)
        ) {
          throw new Error(
            "estimatedDays is required and must be greater than 0 when sameDay is false"
          );
        }

        // ❌ estimatedDays should NOT exist if sameDay is true
        if (parsed.sameDay && parsed.estimatedDays != null) {
          throw new Error(
            "estimatedDays should not be provided when sameDay is true"
          );
        }

        if (parsed.deliveryCharge != null && parsed.deliveryCharge < 0) {
          throw new Error("deliveryCharge cannot be negative");
        }

        return true;
      } catch {
        throw new Error("Invalid JSON format for delivery");
      }
    }),
];

exports.checkImages = (req, res, next) => {
  if (!req.files?.mainImage) {
    return res.status(400).json({ error: "Main image is required" });
  }

  // gallery is optional but if provided, ensure it's array
  if (req.files.galleryImages && !Array.isArray(req.files.galleryImages)) {
    return res
      .status(400)
      .json({ error: "galleryImages must be multiple files" });
  }

  next();
};
