const user_Model = require("../models/User")
const jwt = require("jsonwebtoken");
// const generateOTP = require("../controllers/GenerateOTP");
const otpModel = require("../models/Otp")
const {globalCreateOtp} = require("../controllers/GenerateOTP");
// user signup 




async function VerifyOTP(req, res) {
    try {
        const { mobile_Number, OTP } = req.body;

        // 1. Validate request body
        if (!mobile_Number || !OTP) {
            return res.status(400).json({
                success: false,
                message: "Please enter your contact number and OTP"
            });
        }

        // 2. Find the latest OTP for this mobile number
        const getRecentOTP = await otpModel
            .findOne({ mobile_Number })
            .sort({ createdAt: -1 });

        if (!getRecentOTP) {
            return res.status(404).json({
                success: false,
                message: "OTP not found. Please generate a new OTP."
            });
        }

        // 3. Verify OTP
        if (String(getRecentOTP.OTP) !== String(OTP)) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP"
            });
        }

        // 4. Check whether user already exists
        const checkExistingUser = await user_Model.findOne({
            mobile_Number
        });

        // 5. Cookie options
        const cookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 5 * 60 * 60 * 1000
        };

        // 6. Existing user - Login
        if (checkExistingUser) {

            const payload = {
                email: checkExistingUser.email,
                id: checkExistingUser._id,
                role: checkExistingUser.role
            };

            const generateToken = jwt.sign(
                payload,
                process.env.JWT_SECRET,
                { expiresIn: "5h" }
            );

            // Set login cookie
            res.cookie("token", generateToken, cookieOptions);

            // Delete OTP after successful verification
            await otpModel.deleteMany({ mobile_Number });

            return res.status(200).json({
                success: true,
                isNewUser: false,
                message: "Login Successfully",
                data: checkExistingUser
            });
        }

        // 7. New user - Generate temporary signup token
        const signupPayload = {
            mobile_Number,
            purpose: "signup"
        };

        const signupToken = jwt.sign(
            signupPayload,
            process.env.JWT_SECRET,
            { expiresIn: "10m" }
        );

        // Set temporary signup cookie
        res.cookie("signupToken", signupToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 10 * 60 * 1000
        });

        // Delete OTP after successful verification
        await otpModel.deleteMany({ mobile_Number });

        return res.status(200).json({
            success: true,
            isNewUser: true,
            message: "OTP verified successfully. Please create your account."
        });

    } catch (error) {
        console.log("Error in VerifyOTP function:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}



async function signUpUser(req, res) {
    try {
        // 1. Get details from frontend
        const { full_name, email, instrumentIplay, address } = req.body;

        if (!full_name || !email) {
            return res.status(400).json({
                success: false,
                message: "Please enter your full name and email"
            });
        }

        // 2. Get temporary signup token from cookies
        const signupToken = req.cookies.signupToken;

        if (!signupToken) {
            return res.status(401).json({
                success: false,
                message: "Please verify your mobile number first"
            });
        }

        // 3. Verify signup token
        let decoded;

        try {
            decoded = jwt.verify(
                signupToken,
                process.env.JWT_SECRET
            );
        } catch (error) {
            return res.status(401).json({
                success: false,
                message: "Signup session expired. Please verify OTP again."
            });
        }

        // 4. Check token purpose
        if (decoded.purpose !== "signup" || !decoded.mobile_Number) {
            return res.status(401).json({
                success: false,
                message: "Invalid signup session"
            });
        }

        // 5. Get verified mobile number from token
        const mobile_Number = decoded.mobile_Number;

        // 6. Normalize email
        const normalizedEmail = email.trim().toLowerCase();

        // 7. Check existing user by mobile number or email
        const checkExistingUser = await user_Model.findOne({
            $or: [
                { mobile_Number },
                { email: normalizedEmail }
            ]
        });

        if (checkExistingUser) {
            return res.status(409).json({
                success: false,
                message: "User already exists with this mobile number or email"
            });
        }

        // 8. Create new user
        const createNewUser = await user_Model.create({
            user_id: `User${Date.now()}`,
            full_name: full_name.trim(),
            email: normalizedEmail,
            mobile_Number,
            instrumentIplay,
            address,
            isPhoneVerified: true,
            role: "user",
            status: "active"

        });

        // 9. Generate actual login JWT
        const payload = {
            user_id: createNewUser.user_id,
            email: createNewUser.email,
            id: createNewUser._id,
            role: createNewUser.role
        };

        const generateToken = jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: "5h" }
        );

        // 10. Cookie options
        const cookieOptions = {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 5 * 60 * 60 * 1000
        };

        // 11. Remove temporary signup cookie
        res.clearCookie("signupToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax"
        });

        // 12. Set actual login cookie
        res.cookie("token", generateToken, cookieOptions);

        // 13. Send response
        return res.status(201).json({
            success: true,
            message: "Registration Successfully",
            data: createNewUser
        });

    } catch (error) {
        console.log("Error in signUpUser function:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}


//Profile for user 

// get profile 

async function getUserProfile(req, res) {
    try {

        const user_id = req.user.id;

        console.log(user_id)

        const user = await user_Model.findById(user_id);

        if (!user) {
            return res.status(404).json({
                sucess: false,
                message: "User Does't Found "
            })
        }

        return res.status(200).json({
            sucess: false,
            message: "Here is Your Profile",
            user
        })

    } catch (error) {
        console.log("Getting error while get user profile ")
        console.log(error)
        res.status(500).json({
            sucess: false,
            messgae: "Internal Server Error "
        })
    }
}

async function updateUserProfile(req, res) {

    try{
    const user_id = req.user.id;
    const { full_name, email, instrumentIplay, address, mobile_Number } = req.body
    console.log(user_id)

    // check esiting email 

    const existingEmail = await user_Model.exists({
        email:email,
        
    })
    if(existingEmail){
        return res.status(409).json({
            success:false,
            message:"Thia email already exist please use another one "
        })
    }

    // is user need to change the mobile number 
    if(mobile_Number !== user_id.mobile_Number){

        const checkExistingMobNumber = await user_Model.exists({
            mobile_Number,
        })

        if(checkExistingMobNumber){

            return res.status(409).json({
                sucess:false,
                message:"User Phone number Already exist "
            })

        }

        globalCreateOtp();

        return res.status(200).json({
            success:true,
            message:"OTP need to change the mobile number"
        })

    }
    const updateUserProfile = await user_Model.findByIdAndUpdate(
        user_id,
        {
            full_name,
            email,
            instrumentIplay,
            address
        }
    )
    console.log(updateUserProfile)
    return res.status(202).json({

        success:true,
        message:"Your Profile has been updated Successfully "


    })
}catch(error){
    console.log("Getting error while ")
    console.log(error);


}

}

// async function deleteuser(req , res){
//     try{

//         const user_id = req.user.id;





//     }catch(error){
//         console.log(error)
//         console.log("Getting error while deleting an user ")
//     }
// }




module.exports = { VerifyOTP, signUpUser, getUserProfile , updateUserProfile };
