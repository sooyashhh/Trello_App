const mongoose = require("mongoose");


const userSchema = new mongoose.Schema({
    username : String,
    password : String
})

const organizationSchema = new mongoose.Schema({
    title: String,
    description: String,
    admin: mongoose.Types.ObjectId,
    members: [mongoose.Types.ObjectId]
})

const organizationModel = mongoose.model("organizations", organizationSchema);
const userModel = mongoose.model("users", userSchema);

module.exports = {organizationModel,userModel}