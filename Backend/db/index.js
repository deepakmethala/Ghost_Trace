import mongoose from "mongoose"
import {DB_NAME} from "../constant.js"
import dotenv from "dotenv"
dotenv.config()

const connectDB =  async () => {
try{
 const mongoDbInstance = await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`)
 console.log("Connection Instance: ",mongoDbInstance.connection.host);
 
}catch(err){
 console.log("Mongo Db Database connection error | ",err);
 process.exit(1);
}
}
export default connectDB
