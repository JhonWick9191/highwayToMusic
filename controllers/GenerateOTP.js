
const Otp = require("../models/Otp")
const otpGenerator = require("otp-generator")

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

        const uniqueOTP = otpGenerator.generate(5, {
            upperCaseAlphabets: false,
            lowerCaseAlphabets: false,
            specialChars: false
        }
        )




        // make entry in our otp db 

        await Otp.create({
            mobile_Number,
            OTP: uniqueOTP
        })

        console.log(uniqueOTP)
        console.log(typeof (uniqueOTP))

        res.status(200).json({
            success: true,
            message: "Otp Has been Send Successfully"
        })




    } catch (error) {

        console.log("Getting error while Generating the Otp ")
        console.log(error)
    }
}



module.exports = {generateOTP};