const TrustedContact = require("../models/TrustedContact");
const asyncHandler = require("../utils/asyncHandler");

const listContacts = asyncHandler(async (req, res) => {
  const contacts = await TrustedContact.find({ user: req.user._id }).sort({ createdAt: -1 }).lean();

  res.status(200).json({
    contacts
  });
});

const createContact = asyncHandler(async (req, res) => {
  const contact = await TrustedContact.create({
    user: req.user._id,
    ...req.body
  });

  res.status(201).json({
    message: "Trusted contact saved.",
    contact
  });
});

const deleteContact = asyncHandler(async (req, res) => {
  const contact = await TrustedContact.findOneAndDelete({
    _id: req.params.contactId,
    user: req.user._id
  });

  if (!contact) {
    const error = new Error("Trusted contact not found.");
    error.statusCode = 404;
    throw error;
  }

  res.status(200).json({
    message: "Trusted contact deleted."
  });
});

module.exports = {
  createContact,
  deleteContact,
  listContacts
};

