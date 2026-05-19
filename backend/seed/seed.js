const path = require("path");
const dotenv = require("dotenv");

dotenv.config({ path: path.join(__dirname, "..", ".env") });

const connectDB = require("../config/db");
const User = require("../models/User");
const AnxietySession = require("../models/AnxietySession");
const TrustedContact = require("../models/TrustedContact");

const seed = async () => {
  await connectDB();

  await Promise.all([User.deleteMany({}), AnxietySession.deleteMany({}), TrustedContact.deleteMany({})]);

  const user = await User.create({
    name: "Demo User",
    preferredName: "Alex",
    email: "demo@safeminute.app",
    password: "CalmMode1",
    settings: {
      preferredHomeMode: "grounding",
      sleepFocusAtNight: true,
      reducedMotion: false
    }
  });

  await TrustedContact.create({
    user: user._id,
    name: "Sam Rivera",
    relationship: "Friend",
    phone: "+1 555-555-0199",
    preferredChannel: "text",
    note: "Usually replies quickly."
  });

  await AnxietySession.insertMany([
    {
      user: user._id,
      anxietyType: "panic",
      completedExercises: [
        {
          method: "grounding",
          durationSeconds: 120,
          notes: { summary: "Listed things in the room." }
        }
      ],
      feedback: "better",
      durationSeconds: 120,
      completedAt: new Date()
    },
    {
      user: user._id,
      anxietyType: "work_stress",
      completedExercises: [
        {
          method: "task-reset",
          durationSeconds: 90,
          notes: { nextStep: "Reply to one email." }
        }
      ],
      feedback: "better",
      durationSeconds: 90,
      completedAt: new Date()
    }
  ]);

  console.log("Seed complete");
  process.exit(0);
};

seed().catch((error) => {
  console.error("Seed failed", error);
  process.exit(1);
});
