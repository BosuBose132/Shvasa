const express = require("express");
const {
  createSession,
  getRecommendation,
  saveCompletedExercise,
  saveSelectedAnxietyType,
  saveSessionFeedback
} = require("../controllers/sessionController");
const { protect } = require("../middleware/authMiddleware");
const { sensitiveWriteLimiter } = require("../middleware/rateLimitMiddleware");
const {
  createSessionValidator,
  recommendationValidator,
  saveExerciseValidator,
  saveFeedbackValidator,
  updateAnxietyTypeValidator
} = require("../utils/validators");

const router = express.Router();

router.use(protect);

router.post("/", sensitiveWriteLimiter, createSessionValidator, createSession);
router.get("/recommendation", recommendationValidator, getRecommendation);
router.patch("/:sessionId/type", sensitiveWriteLimiter, updateAnxietyTypeValidator, saveSelectedAnxietyType);
router.patch("/:sessionId/exercises", sensitiveWriteLimiter, saveExerciseValidator, saveCompletedExercise);
router.patch("/:sessionId/feedback", sensitiveWriteLimiter, saveFeedbackValidator, saveSessionFeedback);

module.exports = router;

