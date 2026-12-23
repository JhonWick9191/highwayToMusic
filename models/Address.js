const mongoose = require("mongoose");

const AddressSchema = new mongoose.Schema({

    userID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        require: true,
    },

    address: {
        type: String,
        required: true,
    },

    city: {
        type: String,
        required: true,
    },

    pincode: {
        type: String,
        required: true,
    }
})

module.exports = ("Address", AddressSchema);