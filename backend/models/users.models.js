const express = require('express')
const mongoose= require('mongoose')

const userSchema = new mongoose.Schema({
    Name:{
        type: String,
        required:true
    },
    Phone_Number:{
        type: Number,
        length:10,
        required:true
    },
    Email:{
        type:String,
        required:true
    },
    Password:{
        type:String,
        required:true
    }
})

const userModel = mongoose.model("User",userSchema)
module.exports = userModel