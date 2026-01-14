const expressAsyncHandler = require("express-async-handler");
const userModel = require("../models/userModel")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const registerUser = expressAsyncHandler(async(req, res) => {
    const {username, email, password} = req.body
    if (!username || !email || !password) {
        res.status(400)
        throw new Error("All fields are mandatory")
    }
    const user = await userModel.findOne({email})
    if (user) {
        res.status(400)
        throw new Error("User already registered")
    }
    const hashedPass = await bcrypt.hash(password,10)
    const newUser = await userModel.create({username, email, password: hashedPass})
    if (newUser) {
        res.status(201).json({_id: newUser.id, email: newUser.email})
    }
    else {
        res.status(400)
        throw new Error("user data is not valid")
    }
})

const loginUser = expressAsyncHandler(async(req, res) => {
    const {email, password} = req.body
    if (!email || !password) {
        res.status(400)
        throw new Error("All fields are mandatory!")
    }
    const user = await userModel.findOne({email})
    if (user && (await bcrypt.compare(password, user.password))){
        const accessToken = jwt.sign({
            user: {
                username: user.username,
                email: user.email,
                id: user.id
            }
        }, 
        process.env.ACCESS_TOKEN_SECRET,
        {expiresIn: "30m"})
        res.status(200).json({accessToken})
    }
    else {
        res.status(401)
        throw new Error("email or password is not valid")
    }
})

const currentUser = expressAsyncHandler(async(req, res) => {
    res.json(req.user)
})

module.exports = {registerUser, loginUser, currentUser}