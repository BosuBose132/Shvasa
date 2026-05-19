const { CRISIS_KEYWORDS } = require("./constants");

const flattenText = (input) => {
  if (!input) {
    return "";
  }

  if (typeof input === "string") {
    return input;
  }

  if (Array.isArray(input)) {
    return input.map(flattenText).join(" ");
  }

  if (typeof input === "object") {
    return Object.values(input).map(flattenText).join(" ");
  }

  return "";
};

const containsCrisisLanguage = (input) => {
  const text = flattenText(input).toLowerCase().replace(/\s+/g, " ").trim();
  return CRISIS_KEYWORDS.some((keyword) => text.includes(keyword));
};

module.exports = { containsCrisisLanguage };

