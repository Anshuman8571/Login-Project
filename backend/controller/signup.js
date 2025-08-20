const express = require('express')
const userModel = require('../models/users.models')



exports.signup = async function(req,res){ //Signup of user
    if(!req.body){
        return res.json({error:"User email already exists"})
    }

    const {Name,Email,Password,Phone_Number} = req.body
    const user = await userModel.findOne({Email});
    console.log("printing user",user)

    if(user){
        return res.json({error: "This mail is already registerd."})
    }
    const newUser = new userModel({Name, Phone_Number,Email,Password});
    await newUser.save() // This is a mongoose command, this will save this code into the database
    return res.json({message: "User has been Added"})
}

module.exports =  signup