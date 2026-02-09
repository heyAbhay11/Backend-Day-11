const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    title: String,
    description: String,
})

const userModels = mongoose.model("users", userSchema)
module.exports = userModels
