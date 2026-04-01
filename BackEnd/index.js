const express = require("express");
const app = express();
const jwt = require("jsonwebtoken");

const USERS = [
    {username: "suyash",
        password:"suyash"
    }
];


let USERS_ID = 1;
let ORGANIZATION_ID = 1;
let BOARD_ID = 1;
let ISSUES_ID = 1;

app.use(express.json());

//SIGNUP--
app.post("/sign-up", (req,res) => {
    let username = req.body.username;
    let password = req.body.password;
    
    let userexits = USERS.find(u => u.username === username);
    if (userexits) {
         res.status(411).json({
            message:"user already exists"
         });
        
    }


    USERS.push({
        username:username,
        password:password,
        id: USERS_ID++
    })
})


//SIGNIN --
app.post("/sign-in", (req,res) => {
    let username = req.body.username;
    let password = req.body.password;

    const userexists = USERS.find(u => u.username === username && u.password === password);

    if (!userexists) {
        res.status(411).json({
            message:"Recheck Your Credentials"
        })
    } 

    // if (userexists) {
    //     console.log(userexists.id)
    // }

    const token = jwt.sign({
        userId:userexists.id,
    },"super-secret-password")

    res.json({
       token
    })
    
})










app.listen(6969, () => {
    console.log("Server Running");
});
