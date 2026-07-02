const asyncHandler = require("express-async-handler");
const Contact = require("../models/Contact");

// @desc    Create new contact message
// @route   POST /api/contacts
// @access  Public
const createContact = asyncHandler(async (req, res) => {
  console.log("Incoming Contact Submission:", req.body);
  const { name, email, phone, message } = req.body;

  if (!name || !email || !phone || !message) {
    res.status(400);
    throw new Error("All fields are required (Name, Email, Phone, Message)");
  }

  const contact = await Contact.create({
    name,
    email,
    phone,
    message,
  });

  if (contact) {
    console.log("Contact saved successfully:", contact._id);
    res.status(201).json(contact);
  } else {
    res.status(400);
    throw new Error("Invalid contact data");
  }
});

// @desc    Get all contact messages
// @route   GET /api/contacts
// @access  Private/Admin
const getContacts = asyncHandler(async (req, res) => {
  const contacts = await Contact.find({}).sort({ createdAt: -1 });
  res.json(contacts);
});

module.exports = {
  createContact,
  getContacts,
};
