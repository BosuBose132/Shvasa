const AnxietySession = require("../models/AnxietySession");
const { FEEDBACK_WEIGHTS, FLOW_LIBRARY, METHOD_LIBRARY, getTimeBucket } = require("../utils/constants");

const scoreMethods = (sessions, anxietyType) => {
  const methodScores = {};

  for (const session of sessions) {
    const feedbackWeight = FEEDBACK_WEIGHTS[session.feedback] || 0;

    for (const exercise of session.completedExercises || []) {
      const baseScore = feedbackWeight + (session.anxietyType === anxietyType ? 2 : 0);
      methodScores[exercise.method] = (methodScores[exercise.method] || 0) + baseScore;
    }
  }

  return methodScores;
};

const sortBestMethod = (methodScores, candidates) =>
  [...candidates]
    .map((candidate) => [candidate, methodScores[candidate] || 0])
    .sort((a, b) => b[1] - a[1])[0]?.[0];

const resolveRoute = (anxietyType, primaryMethod) => {
  switch (primaryMethod) {
    case "breathing":
      if (anxietyType === "heart_racing") return "/pages/breathing.html?mode=heart-racing";
      if (anxietyType === "panic") return "/pages/breathing.html?mode=panic";
      if (anxietyType === "cannot_sleep") return "/pages/breathing.html?mode=sleep";
      if (anxietyType === "crying") return "/pages/breathing.html?mode=crying";
      return "/pages/breathing.html?mode=reset";
    case "grounding":
      if (anxietyType === "panic") return "/pages/grounding.html?mode=panic";
      return "/pages/grounding.html?mode=reset";
    case "thought-dump":
      if (anxietyType === "overthinking") return "/pages/thought-dump.html?mode=overthinking";
      return "/pages/thought-dump.html?mode=work-stress";
    case "task-reset":
      return "/pages/thought-dump.html?mode=work-stress";
    case "support-message":
    case "contact-message":
      return "/pages/support-circle.html?mode=lonely";
    case "safe-space":
      return "/pages/breathing.html?mode=crying";
    case "sleep-reset":
      return "/pages/breathing.html?mode=sleep";
    case "sand-garden":
      if (anxietyType === "overthinking") return "/pages/sand-therapy.html?mode=release";
      if (anxietyType === "work_stress") return "/pages/sand-therapy.html?mode=focus";
      if (anxietyType === "lonely") return "/pages/sand-therapy.html?mode=gentle";
      return "/pages/sand-therapy.html?mode=reset";
    default:
      return FLOW_LIBRARY[anxietyType]?.route || FLOW_LIBRARY.unsure.route;
  }
};

const buildRecommendation = ({ sessions, anxietyType, userSettings }) => {
  const selectedFlow = FLOW_LIBRARY[anxietyType] || FLOW_LIBRARY.unsure;
  const methodScores = scoreMethods(sessions, anxietyType);
  const currentTimeBucket = getTimeBucket();

  let primaryMethod = sortBestMethod(methodScores, selectedFlow.defaultMethods) || selectedFlow.defaultMethods[0];

  if (
    userSettings?.sleepFocusAtNight &&
    currentTimeBucket === "night" &&
    anxietyType !== "work_stress" &&
    anxietyType !== "lonely"
  ) {
    primaryMethod = anxietyType === "cannot_sleep" ? "sleep-reset" : primaryMethod;
  }

  const secondaryMethod =
    selectedFlow.defaultMethods.find((method) => method !== primaryMethod) || selectedFlow.defaultMethods[0];

  const primaryConfig = METHOD_LIBRARY[primaryMethod];
  const secondaryConfig = METHOD_LIBRARY[secondaryMethod];

  const reasons = [];

  if ((methodScores[primaryMethod] || 0) > 0) {
    reasons.push(`${primaryConfig.label} has helped you more often in past check-ins.`);
  } else {
    reasons.push(`We're starting with ${primaryConfig.label.toLowerCase()} based on what you selected.`);
  }

  if (currentTimeBucket === "night" && userSettings?.sleepFocusAtNight) {
    reasons.push("It looks like a later-hour moment, so the flow stays low-stimulation and brief.");
  }

  return {
    anxietyType,
    primaryMethod: primaryConfig,
    secondaryMethod: secondaryConfig,
    route: resolveRoute(anxietyType, primaryMethod),
    supportiveCopy: "You only need to get through the next minute. We'll keep this simple.",
    reasons
  };
};

const getPersonalizedRecommendation = async ({ userId, anxietyType = "unsure", userSettings = {} }) => {
  const sessions = await AnxietySession.find({ user: userId })
    .sort({ createdAt: -1 })
    .limit(80)
    .select("anxietyType feedback completedExercises createdAt")
    .lean();

  return buildRecommendation({
    sessions,
    anxietyType,
    userSettings
  });
};

module.exports = { buildRecommendation, getPersonalizedRecommendation };
