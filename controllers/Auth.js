const user_Model = require("../models/User")
const generateOTP = require("../controllers/GenerateOTP")


// user signup 

async function userAuth(req, res) {

    try {

        // get user mobile no
        // check user is present or not 
        // use OTP function 
        await generateOTP(req, res);
        // 3 - verify otp 
        // 4 - Genarate JWT token 
        // 5 - Return User Id 
    }
    catch (error) {
        console.log(error);
    }
}

module.exports = { userAuth };
