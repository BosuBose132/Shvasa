const AnxietySession = require("../models/AnxietySession");
const { getCache, setCache } = require("../services/cacheService");
const { FEEDBACK_WEIGHTS, FLOW_LIBRARY, METHOD_LIBRARY } = require("../utils/constants");
const asyncHandler = require("../utils/asyncHandler");

const getDayLabel = (dateInput) =>
  new Date(dateInput).toLocaleDateString("en-US", {
    weekday: "short"
  });

const buildWeeklyChart = (sessions) => {
  const weeklyMap = new Map();

  for (let index = 6; index >= 0; index -= 1) {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - index);
    weeklyMap.set(date.toDateString(), {
      label: getDayLabel(date),
      count: 0
    });
  }

  for (const session of sessions) {
    const key = new Date(session.createdAt).toDateString();

    if (weeklyMap.has(key)) {
      weeklyMap.get(key).count += 1;
    }
  }

  return [...weeklyMap.values()];
};

const getMostCommon = (counter) =>
  Object.entries(counter).sort((a, b) => b[1] - a[1])[0]?.[0] || null;

const getMostEffectiveMethod = (sessions) => {
  const methodScores = {};

  for (const session of sessions) {
    const score = FEEDBACK_WEIGHTS[session.feedback] || 0;

    for (const exercise of session.completedExercises || []) {
      methodScores[exercise.method] = (methodScores[exercise.method] || 0) + score;
    }
  }

  const bestMethodKey = Object.entries(methodScores).sort((a, b) => b[1] - a[1])[0]?.[0];
  return bestMethodKey ? METHOD_LIBRARY[bestMethodKey]?.label || bestMethodKey : null;
};

const buildPatternHints = ({ mostCommonTrigger, timeOfDay }) => {
  const hints = [];

  if (mostCommonTrigger) {
    hints.push(`Your most frequent trigger lately is ${FLOW_LIBRARY[mostCommonTrigger]?.label.toLowerCase()}.`);
  }

  if (timeOfDay) {
    hints.push(`Your check-ins are showing up most often in the ${timeOfDay}.`);
  }

  if (!hints.length) {
    hints.push("You'll start seeing stronger pattern hints after a few completed calm sessions.");
  }

  return hints;
};

const getDashboardData = asyncHandler(async (req, res) => {
  const cacheKey = `${req.user._id}:progress:dashboard`;
  const cached = getCache(cacheKey);

  if (cached) {
    return res.status(200).json(cached);
  }

  const sessions = await AnxietySession.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .limit(200)
    .lean();

  const triggerCount = {};
  const timeCount = {};

  for (const session of sessions) {
    triggerCount[session.anxietyType] = (triggerCount[session.anxietyType] || 0) + 1;
    timeCount[session.timeBucket] = (timeCount[session.timeBucket] || 0) + 1;
  }

  const mostCommonTrigger = getMostCommon(triggerCount);
  const timeOfDay = getMostCommon(timeCount);
  const recentSessions = sessions.slice(0, 6).map((session) => ({
    id: session._id,
    anxietyType: FLOW_LIBRARY[session.anxietyType]?.label || session.anxietyType,
    feedback: session.feedback || "pending",
    durationSeconds: session.durationSeconds,
    createdAt: session.createdAt,
    methods: (session.completedExercises || []).map((exercise) => METHOD_LIBRARY[exercise.method]?.label || exercise.method)
  }));

  const response = {
    summary: {
      totalCalmSessions: sessions.length,
      mostCommonTriggerKey: mostCommonTrigger || null,
      mostCommonTrigger: mostCommonTrigger ? FLOW_LIBRARY[mostCommonTrigger]?.label : "Not enough data yet",
      mostEffectiveMethod: getMostEffectiveMethod(sessions) || "Not enough data yet",
      timeOfDayKey: timeOfDay || null,
      timeOfDay: timeOfDay || "Not enough data yet"
    },
    weeklyProgress: buildWeeklyChart(sessions),
    recentSessions,
    patternHints: buildPatternHints({ mostCommonTrigger, timeOfDay })
  };

  setCache(cacheKey, response, 60 * 1000);
  res.status(200).json(response);
});

module.exports = {
  getDashboardData
};
