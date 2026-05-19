const AnxietySession = require("../models/AnxietySession");
const { invalidateByPrefix, getCache, setCache } = require("../services/cacheService");
const { getPersonalizedRecommendation } = require("../services/recommendationService");
const asyncHandler = require("../utils/asyncHandler");
const { containsCrisisLanguage } = require("../utils/safety");

const serializeSession = (session) => ({
  id: session._id,
  anxietyType: session.anxietyType,
  initialNotes: session.initialNotes,
  completedExercises: session.completedExercises,
  feedback: session.feedback,
  crisisEscalated: session.crisisEscalated,
  durationSeconds: session.durationSeconds,
  timeBucket: session.timeBucket,
  startedAt: session.startedAt,
  completedAt: session.completedAt
});

const findUserSession = async (userId, sessionId) => {
  const session = await AnxietySession.findOne({ _id: sessionId, user: userId });

  if (!session) {
    const error = new Error("Session not found.");
    error.statusCode = 404;
    throw error;
  }

  return session;
};

const createSession = asyncHandler(async (req, res) => {
  const { anxietyType = "unsure", initialNotes, metadata } = req.body;
  const crisisEscalated = containsCrisisLanguage(initialNotes);

  const recommendation = await getPersonalizedRecommendation({
    userId: req.user._id,
    anxietyType,
    userSettings: req.user.settings
  });

  const session = await AnxietySession.create({
    user: req.user._id,
    anxietyType,
    initialNotes,
    crisisEscalated,
    metadata,
    recommendationSnapshot: {
      primaryMethod: recommendation.primaryMethod.key,
      secondaryMethod: recommendation.secondaryMethod.key,
      route: recommendation.route
    }
  });

  invalidateByPrefix(`${req.user._id}:progress`);
  invalidateByPrefix(`${req.user._id}:recommendation`);

  res.status(201).json({
    message: "Calm session started.",
    session: serializeSession(session),
    recommendation,
    crisisEscalated
  });
});

const saveSelectedAnxietyType = asyncHandler(async (req, res) => {
  const session = await findUserSession(req.user._id, req.params.sessionId);
  session.anxietyType = req.body.anxietyType;

  const recommendation = await getPersonalizedRecommendation({
    userId: req.user._id,
    anxietyType: session.anxietyType,
    userSettings: req.user.settings
  });

  session.recommendationSnapshot = {
    primaryMethod: recommendation.primaryMethod.key,
    secondaryMethod: recommendation.secondaryMethod.key,
    route: recommendation.route
  };

  await session.save();
  invalidateByPrefix(`${req.user._id}:progress`);
  invalidateByPrefix(`${req.user._id}:recommendation`);

  res.status(200).json({
    message: "Anxiety type saved.",
    session: serializeSession(session),
    recommendation
  });
});

const saveCompletedExercise = asyncHandler(async (req, res) => {
  const session = await findUserSession(req.user._id, req.params.sessionId);
  const { method, durationSeconds = 60, notes } = req.body;

  session.completedExercises.push({
    method,
    durationSeconds,
    notes,
    completedAt: new Date()
  });

  session.durationSeconds += Number(durationSeconds);
  session.completedAt = new Date();

  if (containsCrisisLanguage(notes)) {
    session.crisisEscalated = true;
  }

  await session.save();
  invalidateByPrefix(`${req.user._id}:progress`);
  invalidateByPrefix(`${req.user._id}:recommendation`);

  res.status(200).json({
    message: "Exercise saved.",
    session: serializeSession(session),
    crisisEscalated: session.crisisEscalated
  });
});

const saveSessionFeedback = asyncHandler(async (req, res) => {
  const session = await findUserSession(req.user._id, req.params.sessionId);
  const { feedback, durationSeconds } = req.body;

  session.feedback = feedback;

  if (durationSeconds !== undefined) {
    session.durationSeconds = Number(durationSeconds);
  }

  if (!session.completedAt) {
    session.completedAt = new Date();
  }

  await session.save();
  invalidateByPrefix(`${req.user._id}:progress`);
  invalidateByPrefix(`${req.user._id}:recommendation`);

  res.status(200).json({
    message: "Session feedback saved.",
    session: serializeSession(session)
  });
});

const getRecommendation = asyncHandler(async (req, res) => {
  const cacheKey = `${req.user._id}:recommendation:${req.query.anxietyType || "unsure"}`;
  const cached = getCache(cacheKey);

  if (cached) {
    return res.status(200).json(cached);
  }

  const recommendation = await getPersonalizedRecommendation({
    userId: req.user._id,
    anxietyType: req.query.anxietyType || "unsure",
    userSettings: req.user.settings
  });

  const response = { recommendation };
  setCache(cacheKey, response, 60 * 1000);

  res.status(200).json(response);
});

module.exports = {
  createSession,
  getRecommendation,
  saveCompletedExercise,
  saveSelectedAnxietyType,
  saveSessionFeedback
};

