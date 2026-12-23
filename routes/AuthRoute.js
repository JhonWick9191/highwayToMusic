const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth")

// importing files 

const { generateOTP } = require("../controllers/GenerateOTP");
const {VerifyOTP ,signUpUser , getUserProfile , updateUserProfile } = require("../controllers/Auth");

// user Routes 

// Auth Route 

router.post("/generateOTP", generateOTP);
router.post("/verify_Otp" , VerifyOTP)
router.post("/userSignup", signUpUser)

// Profile route 

router.get("/userPorfile", auth , getUserProfile)
router.patch("/updateProfile" , auth , updateUserProfile  )


module.exports = router;