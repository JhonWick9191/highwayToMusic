const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();
const dbconnection = async () => {

    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("DB connected sucessfully ")


    } catch (error) {
        console.log("Error while in Db connectionn", error)
    }
}


module.exports = dbconnection;