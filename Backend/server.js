import connectDB from "./db/index.js";
import dotenv from "dotenv"
import express from "express"
import {app} from "./app.js"
import passport from "./src/config/passport.js"

dotenv.config()
connectDB()
.then(()=>{
 app.listen(process.env.PORT || 5000,(req,res)=>{
   console.log("server is running on port ",process.env.PORT || 5000);
 })
})
.catch((err)=>{
    console.log("Mongo Db Connection error : ",err);
})