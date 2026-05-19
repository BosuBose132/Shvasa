const app = require("../backend/app");
const connectDB = require("../backend/config/db");

let connectionPromise;

const ensureDatabase = async () => {
  if (!connectionPromise) {
    connectionPromise = connectDB().catch((error) => {
      connectionPromise = null;
      throw error;
    });
  }

  return connectionPromise;
};

module.exports = async (req, res) => {
  await ensureDatabase();
  return app(req, res);
};
