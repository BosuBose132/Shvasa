const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const asyncHandler = require("../utils/asyncHandler");

const sanitizeUser = (user) => ({
  id: user._id,
  name: user.name,
  preferredName: user.preferredName,
  email: user.email,
  settings: user.settings,
  createdAt: user.createdAt
});

const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    const error = new Error("An account with that email already exists.");
    error.statusCode = 409;
    throw error;
  }

  const user = await User.create({
    name,
    email,
    password
  });

  const token = generateToken(user._id);

  res.status(201).json({
    message: "Account created successfully.",
    token,
    user: sanitizeUser(user)
  });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");

  if (!user || !(await user.matchPassword(password))) {
    const error = new Error("Invalid email or password.");
    error.statusCode = 401;
    throw error;
  }

  user.lastLoginAt = new Date();
  await user.save();

  const token = generateToken(user._id);

  res.status(200).json({
    message: "Login successful.",
    token,
    user: sanitizeUser(user)
  });
});

const logout = asyncHandler(async (req, res) => {
  res.status(200).json({
    message: "Logout successful. Remove the token on the client."
  });
});

const getCurrentUser = asyncHandler(async (req, res) => {
  res.status(200).json({
    user: sanitizeUser(req.user)
  });
});

const updateCurrentUser = asyncHandler(async (req, res) => {
  const { name, preferredName, settings } = req.body;
  const user = await User.findById(req.user._id).select("-password");

  if (!user) {
    const error = new Error("User not found.");
    error.statusCode = 404;
    throw error;
  }

  if (name) {
    user.name = name;
  }

  if (preferredName !== undefined) {
    user.preferredName = preferredName;
  }

  if (settings) {
    user.settings = {
      ...user.settings,
      ...settings
    };
  }

  await user.save();

  res.status(200).json({
    message: "Profile updated.",
    user: sanitizeUser(user)
  });
});

module.exports = {
  getCurrentUser,
  login,
  logout,
  register,
  updateCurrentUser
};

