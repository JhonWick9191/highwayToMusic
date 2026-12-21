const mongoose = require("mongoose");

const otpSchema = new mongoose.Schema({
    
    mobile_Number:{
        type:String,
        require:true,
    },

    email:{
        type:String,        
    },

    OTP:{
        type:String,
        required:true,
    },

    createdAt:{
        type:Date,
        default:Date.now,
        expires:60 * 60,

    },
   
},
  {
    timestamps: true,
  },
)

module.exports = mongoose.model("otp",otpSchema);

