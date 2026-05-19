const ANXIETY_TYPES = [
  { key: "heart_racing", label: "My heart is racing" },
  { key: "overthinking", label: "I am overthinking" },
  { key: "panic", label: "I feel panic" },
  { key: "crying", label: "I feel like crying" },
  { key: "lonely", label: "I feel lonely" },
  { key: "cannot_sleep", label: "I cannot sleep" },
  { key: "work_stress", label: "I feel stressed about work or studies" },
  { key: "unsure", label: "I do not know, I just feel bad" }
];

const METHOD_LIBRARY = {
  breathing: {
    key: "breathing",
    label: "Guided breathing",
    route: "/pages/breathing.html"
  },
  grounding: {
    key: "grounding",
    label: "5-4-3-2-1 grounding",
    route: "/pages/grounding.html"
  },
  "thought-dump": {
    key: "thought-dump",
    label: "Guided mind reset",
    route: "/pages/thought-dump.html"
  },
  "task-reset": {
    key: "task-reset",
    label: "Step-down reset",
    route: "/pages/thought-dump.html?mode=work-stress"
  },
  "support-message": {
    key: "support-message",
    label: "Support circle",
    route: "/pages/support-circle.html?mode=lonely"
  },
  "contact-message": {
    key: "contact-message",
    label: "Support circle",
    route: "/pages/support-circle.html?mode=lonely"
  },
  "safe-space": {
    key: "safe-space",
    label: "Safe space reset",
    route: "/pages/breathing.html?mode=crying"
  },
  "sleep-reset": {
    key: "sleep-reset",
    label: "Sleep reset",
    route: "/pages/breathing.html?mode=sleep"
  },
  "sand-garden": {
    key: "sand-garden",
    label: "Sand garden",
    route: "/pages/sand-therapy.html?mode=reset"
  }
};

const FLOW_LIBRARY = {
  heart_racing: {
    label: "My heart is racing",
    defaultMethods: ["breathing"],
    route: "/pages/breathing.html?mode=heart-racing"
  },
  overthinking: {
    label: "I am overthinking",
    defaultMethods: ["thought-dump", "sand-garden"],
    route: "/pages/thought-dump.html?mode=overthinking"
  },
  panic: {
    label: "I feel panic",
    defaultMethods: ["grounding", "breathing"],
    route: "/pages/grounding.html?mode=panic"
  },
  crying: {
    label: "I feel like crying",
    defaultMethods: ["safe-space", "breathing"],
    route: "/pages/breathing.html?mode=crying"
  },
  lonely: {
    label: "I feel lonely",
    defaultMethods: ["support-message", "contact-message"],
    route: "/pages/support-circle.html?mode=lonely"
  },
  cannot_sleep: {
    label: "I cannot sleep",
    defaultMethods: ["sleep-reset", "breathing"],
    route: "/pages/breathing.html?mode=sleep"
  },
  work_stress: {
    label: "I feel stressed about work or studies",
    defaultMethods: ["task-reset", "sand-garden"],
    route: "/pages/thought-dump.html?mode=work-stress"
  },
  unsure: {
    label: "I do not know, I just feel bad",
    defaultMethods: ["sand-garden", "grounding"],
    route: "/pages/sand-therapy.html?mode=reset"
  }
};

const CONTACT_MESSAGE_TEMPLATES = [
  "Hey, I'm feeling anxious right now. Can you stay with me for a few minutes?",
  "I don't need advice right now. I just need someone to talk to.",
  "Can you check on me when you get a chance?",
  "I'm having a hard moment. A simple reply would really help."
];

const GROUNDING_PROMPTS = [
  { sense: "see", count: 5, prompt: "Name five things you can see." },
  { sense: "feel", count: 4, prompt: "Name four things you can feel." },
  { sense: "hear", count: 3, prompt: "Name three things you can hear." },
  { sense: "smell", count: 2, prompt: "Name two things you can smell." },
  { sense: "taste", count: 1, prompt: "Name one thing you can taste." }
];

const FEEDBACK_OPTIONS = ["better", "same", "worse"];

const FEEDBACK_WEIGHTS = {
  better: 3,
  same: 1,
  worse: -2
};

const CRISIS_KEYWORDS = [
  "suicide",
  "kill myself",
  "hurt myself",
  "harm myself",
  "self harm",
  "end my life",
  "i want to die",
  "i do not want to live",
  "overdose",
  "cut myself"
];

const ANXIETY_TYPE_KEYS = ANXIETY_TYPES.map((type) => type.key);
const METHOD_KEYS = Object.keys(METHOD_LIBRARY);

const getTimeBucket = (dateInput = new Date()) => {
  const date = new Date(dateInput);
  const hour = date.getHours();

  if (hour >= 5 && hour < 12) {
    return "morning";
  }

  if (hour >= 12 && hour < 17) {
    return "afternoon";
  }

  if (hour >= 17 && hour < 22) {
    return "evening";
  }

  return "night";
};

module.exports = {
  ANXIETY_TYPES,
  ANXIETY_TYPE_KEYS,
  CONTACT_MESSAGE_TEMPLATES,
  CRISIS_KEYWORDS,
  FEEDBACK_OPTIONS,
  FEEDBACK_WEIGHTS,
  FLOW_LIBRARY,
  GROUNDING_PROMPTS,
  METHOD_KEYS,
  METHOD_LIBRARY,
  getTimeBucket
};
