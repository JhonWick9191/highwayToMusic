
const Otp = require("../models/Otp")
const otpGenerator = require("otp-generator")


//create otp for user as a function 

async function globalCreateOtp(mobile_Number) {

    const uniqueOTP = otpGenerator.generate(5, {
        upperCaseAlphabets: false,
        lowerCaseAlphabets: false,
        specialChars: false
    });

    await Otp.create({
        mobile_Number,
        OTP: uniqueOTP
    });

    console.log(uniqueOTP);

    return uniqueOTP;


}


// generate otp for login and signup 
async function generateOTP(req, res) {
    try {

        const { mobile_Number } = req.body;

        if (!mobile_Number) {
            res.status(400).json({
                success: "false",
                message: "Please Enter Your Contact Number"
            })
        }

        // else generate the otp
        await globalCreateOtp(mobile_Number);

        return res.status(200).json({
            success: true,
            message: "OTP Has Been Generated Successfully"
        });



      

    } catch (error) {

        console.log("Getting error while Generating the Otp ")
        console.log(error)
    }
}



module.exports = { globalCreateOtp , generateOTP  }; 