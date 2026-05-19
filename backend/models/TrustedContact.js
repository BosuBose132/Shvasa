const mongoose = require("mongoose");

const trustedContactSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 60
    },
    relationship: {
      type: String,
      trim: true,
      maxlength: 40,
      default: "Support person"
    },
    phone: {
      type: String,
      trim: true,
      maxlength: 30
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 80
    },
    preferredChannel: {
      type: String,
      enum: ["text", "call", "email"],
      default: "text"
    },
    note: {
      type: String,
      trim: true,
      maxlength: 140
    }
  },
  {
    timestamps: true
  }
);

trustedContactSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model("TrustedContact", trustedContactSchema);

