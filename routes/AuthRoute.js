const express = require("express");
const router = express.Router();

// importing files 

const { userAuth } = require("../controllers/Auth");

// user Routes 

// Auth Route 

router.post("/userAuth", userAuth);


module.exports = router;