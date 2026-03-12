const { body, param } = require("express-validator");

const authRegister = [
  body("email").isEmail().normalizeEmail().withMessage("valid email required"),
  body("password")
    .isLength({ min: 8 })
    .withMessage("password must be at least 8 characters"),
];

const authLogin = [
  body("email").isEmail().normalizeEmail().withMessage("valid email required"),
  body("password").notEmpty().withMessage("password required"),
];

const transactionCreate = [
  body("type").isIn(["income", "expense"]).withMessage("type must be income or expense"),
  body("amountCents").isInt({ min: 0 }).withMessage("amountCents must be a non-negative integer"),
  body("currency").isLength({ min: 1, max: 8 }).withMessage("currency required"),
  body("quantity").optional().isInt({ min: 0 }),
  body("description").optional().isString(),
  body("categoryId").optional().isInt(),
];

const transactionUpdate = [
  param("id").isInt().withMessage("invalid transaction id"),
  body("type").optional().isIn(["income", "expense"]),
  body("amountCents").optional().isInt({ min: 0 }),
  body("currency").optional().isLength({ min: 1, max: 8 }),
  body("quantity").optional().isInt({ min: 0 }),
  body("description").optional().isString(),
  body("categoryId").optional().isInt(),
];

const transactionIdParam = [param("id").isInt().withMessage("invalid transaction id")];

module.exports = {
  authRegister,
  authLogin,
  transactionCreate,
  transactionUpdate,
  transactionIdParam,
};
