const express = require("express");
const app = express();
app.use(express.json());
const mongoose = require("mongoose");
const cors = require("cors");
app.use(cors());

mongoose.connect("mongodb+srv://sanjana:12345@cluster0.r4uolfu.mongodb.net/FinalPractice?appName=Cluster0")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

const userSchema = new mongoose.Schema({
    name: String,
    email: String
});
const User = mongoose.model("User", userSchema);

app.post("/add-user", async (req,res) => {
    const user = new User({
        name: req.body.name,
        email: req.body.email
    });
    await user.save();
    res.json({
        message : "User Saved"
    });
});

app.get("/users", async (req, res) => {
    const users = await User.find();
    res.json(users);
});

app.delete("/delete-user/:id", async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({
        message: "User Deleted"
    });
});

app.put("/update-user/:id", async (req, res) => {
    await User.findByIdAndUpdate(
        req.params.id,
        {
            name: req.body.name,
            email: req.body.email
        }
    );
    res.json({
        message: "User Updated"
    });
});

app.listen(5000,()=>{
    console.log("Server Running On Port 5000");
});