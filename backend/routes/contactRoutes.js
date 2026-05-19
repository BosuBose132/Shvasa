const express = require("express");
const { createContact, deleteContact, listContacts } = require("../controllers/contactController");
const { protect } = require("../middleware/authMiddleware");
const { sensitiveWriteLimiter } = require("../middleware/rateLimitMiddleware");
const { contactIdValidator, contactValidator } = require("../utils/validators");

const router = express.Router();

router.use(protect);

router.get("/", listContacts);
router.post("/", sensitiveWriteLimiter, contactValidator, createContact);
router.delete("/:contactId", sensitiveWriteLimiter, contactIdValidator, deleteContact);

module.exports = router;

