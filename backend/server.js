const path = require("path");
const dotenv = require("dotenv");

dotenv.config({ path: path.join(__dirname, ".env") });

const connectDB = require("./config/db");
const app = require("./app");

const PORT = Number(process.env.PORT || 5001);

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Shvasa API running on port ${PORT}`);
  });
};

startServer().catch((error) => {
  console.error("Failed to start Shvasa", error);
  process.exit(1);
});
