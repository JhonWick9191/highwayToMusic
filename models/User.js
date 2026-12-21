const mongoose = require("mongoose");


const userScehma = new mongoose.Schema({  

    mobile_Number:{
        type:String,
        required:true,
    },

    email:{
        type:String,        
    },

    isPhoneVerified:{
        type:Boolean,
        default:false,        
    },

    user_id:{
      type:String,
    },

    role:{
     type:String,
     enum:["user" , "manager" , "admin"],
     default:"user"
    },

    status:{
        type:String,
        enum:["active", "blocked"],
        default:"active"
    },
},

{
    timestamps:true
}

)


module.exports = userScehma;
