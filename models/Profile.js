const mongoose = require("mongoose")

const profile = new mongoose.Schema({
       full_Name:{
        type:String,
        required:true,
        match:[/^[a-zA-z]+$/],        
    },
    email:{
        type:String,
    },
    date_of_Birth:{
        type:Number,
    },
    city:{
        type:String,
    },
    playing_Level:{
      type:String,
      enum:["Beginers" , "intermediate" , "Expert"],
      default:"Bignners"
    },


})