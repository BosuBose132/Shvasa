const mongoose = require("mongoose");
const { ANXIETY_TYPE_KEYS, FEEDBACK_OPTIONS, METHOD_KEYS, getTimeBucket } = require("../utils/constants");

const completedExerciseSchema = new mongoose.Schema(
  {
    method: {
      type: String,
      enum: METHOD_KEYS,
      required: true
    },
    startedAt: {
      type: Date,
      default: Date.now
    },
    completedAt: {
      type: Date,
      default: Date.now
    },
    durationSeconds: {
      type: Number,
      min: 0,
      max: 600,
      default: 60
    },
    notes: {
      type: mongoose.Schema.Types.Mixed
    }
  },
  { _id: false }
);

const anxietySessionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    anxietyType: {
      type: String,
      enum: ANXIETY_TYPE_KEYS,
      default: "unsure",
      index: true
    },
    initialNotes: {
      type: String,
      trim: true,
      maxlength: 800
    },
    completedExercises: {
      type: [completedExerciseSchema],
      default: []
    },
    feedback: {
      type: String,
      enum: FEEDBACK_OPTIONS
    },
    crisisEscalated: {
      type: Boolean,
      default: false
    },
    durationSeconds: {
      type: Number,
      min: 0,
      max: 1200,
      default: 0
    },
    timeBucket: {
      type: String,
      enum: ["morning", "afternoon", "evening", "night"],
      index: true
    },
    recommendationSnapshot: {
      primaryMethod: String,
      secondaryMethod: String,
      route: String
    },
    metadata: {
      source: {
        type: String,
        trim: true,
        maxlength: 40
      },
      platform: {
        type: String,
        trim: true,
        maxlength: 20
      }
    },
    startedAt: {
      type: Date,
      default: Date.now
    },
    completedAt: {
      type: Date
    }
  },
  {
    timestamps: true
  }
);

anxietySessionSchema.pre("validate", function setTimeBucket(next) {
  this.timeBucket = getTimeBucket(this.startedAt || new Date());
  next();
});

anxietySessionSchema.index({ user: 1, createdAt: -1 });
anxietySessionSchema.index({ user: 1, anxietyType: 1, createdAt: -1 });
anxietySessionSchema.index({ user: 1, timeBucket: 1, createdAt: -1 });
anxietySessionSchema.index({ user: 1, "completedExercises.method": 1 });

module.exports = mongoose.model("AnxietySession", anxietySessionSchema);

