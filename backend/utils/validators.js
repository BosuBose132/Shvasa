const { body, param, query, validationResult } = require("express-validator");
const { ANXIETY_TYPE_KEYS, FEEDBACK_OPTIONS, METHOD_KEYS } = require("./constants");

const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (errors.isEmpty()) {
    return next();
  }

  return res.status(400).json({
    message: "Validation failed.",
    errors: errors.array().map((error) => ({
      field: error.path,
      message: error.msg
    }))
  });
};

const registerValidator = [
  body("name").trim().isLength({ min: 2, max: 60 }).withMessage("Name must be between 2 and 60 characters."),
  body("email").isEmail().withMessage("Enter a valid email address.").normalizeEmail(),
  body("password")
    .isStrongPassword({
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 0
    })
    .withMessage("Password must be at least 8 characters and include upper, lower, and a number."),
  validateRequest
];

const loginValidator = [
  body("email").isEmail().withMessage("Enter a valid email address.").normalizeEmail(),
  body("password").notEmpty().withMessage("Password is required."),
  validateRequest
];

const updateProfileValidator = [
  body("name").optional().trim().isLength({ min: 2, max: 60 }),
  body("preferredName").optional({ values: "falsy" }).trim().isLength({ max: 40 }),
  body("settings.preferredHomeMode")
    .optional()
    .isIn(["balanced", "breathing", "grounding", "sleep", "task-reset"]),
  body("settings.sleepFocusAtNight").optional().isBoolean(),
  body("settings.reducedMotion").optional().isBoolean(),
  validateRequest
];

const createSessionValidator = [
  body("anxietyType").optional().isIn(ANXIETY_TYPE_KEYS),
  body("initialNotes").optional().trim().isLength({ max: 800 }),
  body("metadata.source").optional().trim().isLength({ max: 40 }),
  body("metadata.platform").optional().trim().isLength({ max: 20 }),
  validateRequest
];

const updateAnxietyTypeValidator = [
  param("sessionId").isMongoId().withMessage("Invalid session id."),
  body("anxietyType").isIn(ANXIETY_TYPE_KEYS).withMessage("Unknown anxiety type."),
  validateRequest
];

const saveExerciseValidator = [
  param("sessionId").isMongoId().withMessage("Invalid session id."),
  body("method").isIn(METHOD_KEYS).withMessage("Unknown calming method."),
  body("durationSeconds").optional().isInt({ min: 0, max: 600 }),
  body("notes").optional().custom((value) => {
    const valid =
      typeof value === "string" ||
      (typeof value === "object" && value !== null) ||
      Array.isArray(value);

    if (!valid) {
      throw new Error("Exercise notes must be text, an object, or an array.");
    }

    return true;
  }),
  validateRequest
];

const saveFeedbackValidator = [
  param("sessionId").isMongoId().withMessage("Invalid session id."),
  body("feedback").isIn(FEEDBACK_OPTIONS).withMessage("Feedback must be better, same, or worse."),
  body("durationSeconds").optional().isInt({ min: 0, max: 1200 }),
  validateRequest
];

const recommendationValidator = [
  query("anxietyType").optional().isIn(ANXIETY_TYPE_KEYS),
  validateRequest
];

const contactValidator = [
  body("name").trim().isLength({ min: 2, max: 60 }),
  body("relationship").optional().trim().isLength({ max: 40 }),
  body("phone").optional({ values: "falsy" }).trim().isLength({ max: 30 }),
  body("email").optional({ values: "falsy" }).isEmail().normalizeEmail(),
  body("preferredChannel").optional().isIn(["text", "call", "email"]),
  body("note").optional().trim().isLength({ max: 140 }),
  validateRequest
];

const contactIdValidator = [param("contactId").isMongoId().withMessage("Invalid contact id."), validateRequest];

module.exports = {
  contactIdValidator,
  contactValidator,
  createSessionValidator,
  loginValidator,
  recommendationValidator,
  registerValidator,
  saveExerciseValidator,
  saveFeedbackValidator,
  updateAnxietyTypeValidator,
  updateProfileValidator
};

