const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


// MongoDB Compass Connection
mongoose.connect("mongodb://localhost:27017/eventDB")
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((err) => {
        console.log(err);
    });


// Schema
const registrationSchema = new mongoose.Schema({

    name: String,
    email: String,
    phone: String,
    ticketType: String

});

const Registration = mongoose.model("Registration", registrationSchema);


// Registration Limit
const LIMIT = 5;


// API
app.post("/register", async (req, res) => {

    try {

        const count = await Registration.countDocuments();

        if (count >= LIMIT) {

            return res.json({
                success: false,
                message: "Registration Limit Reached"
            });

        }

        const newUser = new Registration(req.body);

        await newUser.save();

        res.json({
            success: true,
            message: "Registration Successful"
        });

    } catch (error) {

        res.json({
            success: false,
            message: "Server Error"
        });

    }

});


// Server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});