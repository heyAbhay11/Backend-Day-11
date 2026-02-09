const express = require("express")
const app = express()
app.use(express.json())
const userModels = require("../src/models/note.models")

app.post("/api/user", async (req, res) => {
    const { title, description } = req.body

    const user = await userModels.create({
        title, description
    })
    res.status(201).json({
        Message: "user created successfully",
        user
    })
})

app.get("/api/user", async (req, res) => {
    const users = await userModels.find()
    res.status(200).json({
        Message: "All user are fetched successfully",
        users
    })
})

app.delete("/api/user/:id", async (req, res) => {
    const id = req.params.id
    const deleteuser = await userModels.findByIdAndDelete(id)

    res.status(200).json({
        Message: 'user all deleted successfully'
    })
})


app.patch("/api/user/:id", async (req, res) => {
    const id = req.params.id
    const { description } = req.body

    const updateuser = await userModels.findByIdAndUpdate(id, { description })
    res.status(200).json({
        Message: "your description updated successcully"
    })
})

module.exports = app