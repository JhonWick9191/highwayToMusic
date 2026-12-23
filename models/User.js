const mongoose = require("mongoose");


const userScehma = new mongoose.Schema({

    full_name: {
        type: String,
        required: true,
    },

    mobile_Number: {
        type: String,

    },

    email: {
        type: String,
    },

    isPhoneVerified: {
        type: Boolean,
        default: false,
    },

    user_id: {
        type: String,
    },

    profile_image:{
        type:String,
        default:"",
    },

    Date_of_Birth:{
        type:Date,

    },

    role: {
        type: String,
        enum: ["user", "manager", "admin"],
        default: "user"
    },

    status: {
        type: String,
        enum: ["active", "blocked"],
        default: "active"
    },

    isNewUSer: {
        type: Boolean,
        default: false,
    },

    instrumentIplay: {
        type: String,
        enum: ["Guitar", "Keys", "Drums", "Vocal", "Production", "Just starting"]
    },

    address: [{
       
        city: {
            type: String,
            required: true
        },
        pincode: {
            type: String,
            required: true
        }
    }]

},

    {
        timestamps: true
    }

)


module.exports = mongoose.model("userschema", userScehma);
