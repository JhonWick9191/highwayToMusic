// const user_Model = require("../models/User")
// const generateOTP = require("../controllers/GenerateOTP");
const otpModel = require("../models/Otp")
// user signup 

async function VerifyOTP(req ,res){
    try{

        const{mobile_Number , OTP} = req.body;

        if(!mobile_Number || !OTP){
            return res.status(400).json({
                success:false,
                message:"Please Enter Your Contact Number and OTP "
            })
        }

        // else verify OTP 
        const getRecentOTP = await otpModel.findOne({
            mobile_Number:mobile_Number,            
        }).sort({createdAt : -1})

        console.log(getRecentOTP.OTP)
        console.log(typeof getRecentOTP.OTP)

        if(!getRecentOTP){
            return res.status(404).json({
                success:false,
                message:"Not geting an OTP"
            })
        }
        if(getRecentOTP.OTP !== OTP){
            return res.status(404).json({
                success:false,
                message:"OTP not match"
            })
        }

        return res.status(200).json({
            success:true,
            message:"OTP has been verified successfully "
        })

    }catch(error){
        console.log("There are some error occur in verify otp function")
        console.log(error)

    }
}

// async function userAuth(req, res) {

//     try {
//         // for verification of the OTP 

//         const {mobile_Number , OTP} = req.body

//         // get user mobile no
//         // check user is present or not 

//         //OTP sends to the users 
//         await generateOTP(req, res);
//         // 2 -verify OTP

//         // 2.1 - get otp from DB 
//         // 2.2 - match the otp 
//         // 2.3 - if otp is expire or did not match then return error else move to  3 
        
//         // 3 - Generate the JWT tokens and cookies 
//         // 4 - after generate the cookies make it entry in Data base 


    
    
//     }
//     catch (error) {
//         console.log(error);
//     }
// }

module.exports = {VerifyOTP};
