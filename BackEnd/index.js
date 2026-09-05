const express = require("express");
const app = express();
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const { organizationModel, userModel } = require("./models.js");

console.log(userModel);

// mongoose.connect("mongodb://localhost:27017/Trello")
// .then(() => {
//     console.log("Mongo Connected");
// })
// .catch((err) => {
//     console.log("Mongo error", err);
// })

mongoose.connect("mongodb://127.0.0.1:27017/Trello", {})
.then(() => {
    console.log("Mongo Connected");
})
.catch((err) => {
    console.log("Mongo error:", err);
});


app.use(express.json());

//SIGNUP--
app.post("/sign-up",async (req,res) => {
    let username = req.body.username;
    let password = req.body.password;

    const userexists = await userModel.findOne({username});

    if (userexists) {
        return res.status(411).json({
            message: "User already exists"
        });
    }
    
    const user = await userModel.create({
        username,
        password
    });

    res.json({
        message: "New User Created",
        user
    });
  
})


//SIGNIN --
app.post("/sign-in", async(req,res) => {
    let username = req.body.username;
    let password = req.body.password;

    
    const userexists = await userModel.findOne({
        username,
        password
    });

    if (!userexists) {
        return res.status(411).json({
            message:"Recheck Your Credentials"
        });
    } 

   

    const token = jwt.sign({
        userId:userexists._id,
    },"super-secret-password")

    res.json({
       token
    })
    
})

app.post("/createorg", async(req,res) => {
    const 
})










app.listen(6969, () => {
    console.log("Server Running");
});
