const express = require("express");
const router = express.Router();
const {getHomePage, createContact} = require("../controllers/contactController");

router.get("/", getHomePage);

router.post("/api/contact", createContact);

module.exports = router;
