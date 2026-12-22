const express = require("express");
const app = express()
const cookieParser = require("cookie-parser")
const dbconnection = require("./config/db");
const authRoute = require("./routes/AuthRoute")
require("dotenv").config()
const PORT = process.env.PORT || 5001;


app.listen(PORT, () => {
    console.log(`Server is running on this PORT ${PORT}`)
})

app.use(express.json());
app.use(cookieParser());

app.use("/api/v1", authRoute)
dbconnection()