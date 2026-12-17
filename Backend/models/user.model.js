import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jsonwebtoken from "jsonwebtoken"
const UserSchema = new mongoose.Schema(
    {
        fullName:{
            type:String,
            required:true
        },
        email:{
            type:String,
            required:true,
            unique:true,
            lowercase:true
        },
        password:{
            type:String,
            required:true
        },
        phoneNo:{
            type:Number,
            unique:true
        },
        refreshToken:{
            type:String
        },
        googleID:{
            type:String
        }
    },{
        timestamps:true
    }
)

UserSchema.pre("save", async function(){
    if(!this.isModified(this.password)) return;
    this.password = await bcrypt.hash(this.password,10)
})

UserSchema.methods.isPasswordCorrect = async function(password){
    return await bcrypt.compare(password,this.password)
}

UserSchema.methods.generateAccessToken = async function(){
    return await jsonwebtoken.sign(
        {email:this.email,_id:this._id},
        process.env.ACCESS_TOKEN_SECRET,
        {expiresIn:process.env.ACCESS_TOKEN_EXPIRY}
    )
}
UserSchema.methods.generateRefreshToken = async function(){
    return await jsonwebtoken.sign(
        {_id:this._id},
        process.env.REFRESH_TOKEN_SECRET,
        {expiresIn:process.env.REFRESH_TOKEN_EXPIRY}
    )
}

export const User = mongoose.model("User",UserSchema)