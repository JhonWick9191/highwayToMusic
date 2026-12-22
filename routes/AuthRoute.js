const express = require("express");
const router = express.Router();

// importing files 

const { generateOTP } = require("../controllers/GenerateOTP");
const {VerifyOTP ,signUpUser } = require("../controllers/Auth");

// user Routes 

// Auth Route 

router.post("/generateOTP", generateOTP);
router.post("/verify_Otp" , VerifyOTP)
router.post("/userSignup", signUpUser)


module.exports = router;