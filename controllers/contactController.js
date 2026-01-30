const Contact = require("../models/contactModel");
const path = require("path");

exports.getHomePage = (req, res) => {
  res.sendFile(path.join(__dirname, "../public", "index.html"));
};

exports.createContact = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const newContact = await Contact.create({
      name,
      email,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Message received! We will be in touch shortly.",
      data: newContact,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};
