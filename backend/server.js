const express = require('express')
const jwt = require("jsonwebtoken")
const cookieParser = require("cookie-parser")
const cors = require('cors')
const userModel = require('./models/users.models')
const { error } = require('console')
const connectDB = require('./db')
connectDB();

const app = express()
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: true,
    credentials: true
}))

app.listen("6375",'0.0.0.0', ()=> console.log("The server is working"))
app.get("/server",(req,res)=>{
    res.send("Server is running")
})

app.post('/signup',async(req,res,next)=>{
    // if(!req.body){
    //     return res.json({error:"User email already exists"})
    // }
    // const { Name, Email, Password, Phone_Number } = req.body;
    // if (!Name || !Email || !Password || !Phone_Number) {
    //     return res.status(400).json({ error: "All fields are required" });
    // }
    // // const {Name,Email,Password,Phone_Number} = req.body
    // const user = await userModel.findOne({Email});
    // console.log("printing user",user)

    // if(user){
    //     return res.json({error: "This mail is already registerd."})
    // }
    // const newUser = new userModel({Name, Phone_Number,Email,Password});
    // await newUser.save() // This is a mongoose command, this will save this code into the database
    // console.log(newUser)
    // return res.json({message: "User has been Added"})
    try {
        console.log("Recieved signup request:", req.body)
        const { Name, Email,Password,Phone_Number} = req.body;
        if(!Name || !Email || !Password || !Phone_Number){
            return res.status(400).json({error:"All fields are required"});
        }
        const existingUser = await userModel.findOne({Email});
        if(existingUser){
            return res.status(409).json({error:"Email already registered"})
        }
        const newUser = new userModel({Name,Email,Phone_Number,Password})
        await newUser.save()
        res.status(201).json({message:"User registered successfully"})
    } catch (error) {
        console.log("Signup Error",error.message)
        next(error)
    }
})

app.use((err, req, res, next) => {
  console.error("🔥 Unhandled error:", err.message);
  res.status(500).json({ error: "Internal Server Error" });
});

app.post('/login',async(req,res)=>{
    const {Email,Password,Phone_Number} = req.body; //res made by the user
    const user = await userModel.findOne({Email})
    if(!user){
        return res.json({message:"This User does not exist"})
    }
    if(user.Password === Password){
        const token = jwt.sign({Email:user.Email},"secret",{expiresIn:"4h"})
        res.cookie("token",token)
        return res.json({message: "This users token has been added"})
    } else {
        return res.json({message:"Invalid Password"})
    }
})

const authentication = async (req,res,next) =>{
    try{
        const token = req.cookies.token
        console.log(token)
        const payload = jwt.verify(token,"secret")
        req.user = payload
        next()
    } catch(error){
        console.log(error)
        return res.json({error:"Invalid/Expired token"})
    }
}

app.get("/profile",authentication,async (req,res)=>{
    const user = await userModel.findOne({Email:req.user.Email})
    res.send(user)
})