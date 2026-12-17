import { asyncHandler } from "../utils/asyncHandler.js"
import { User } from "../models/user.model.js"
import ApiError from "../utils/ApiError.js"
import jsonwebtoken from "jsonwebtoken"
import ApiResponse from "../utils/ApiResponse.js"
import dotenv from "dotenv"
dotenv.config()

const generateRefreshAndAccessTokens =  async (id)=>{
  try {
    const user = await User.findById(id)

    
    const accessToken = await user.generateAccessToken()
    const refreshToken = await user.generateRefreshToken()

    

    user.refreshToken = refreshToken
    await user.save()

    return {refreshToken,accessToken}
  }
  catch (error) {
    throw new ApiError(500, "Something went wrong while generating access and refresh tokens")
  }
}

const userRegister = asyncHandler(async (req, res) => {
   const { fullName, email, password, phoneNo } = req.body;

   if ([fullName, email, password, phoneNo].some((item) => item === "")) {
    console.log("FULLNAME",fullName,"EMAIL:",email,"PASSWORD",password,"PHONE NUMBER",phoneNo);
    
      throw new ApiError(400, "All field are required")
   }

   const existedUser = await User.find({ email })

   console.log(existedUser)

   if (existedUser.length > 0) {
      throw new ApiError(401, "User Email Already Exist")
   }

   const user = await User.create({
      fullName,
      email,
      password,
      phoneNo
   })

   const createdUser = await User.findById(user._id).select("-password -refreshToken")

   if (!createdUser) {
      throw new ApiError(500, "Something went wrong while registering a user")
   }

   return res.status(201).json(
      new ApiResponse(200, createdUser, "User Registered Successfully")
   )

})

const userLogin = asyncHandler(async (req, res) => {
   const { email, password } = req.body
   if ([email, password].some((item) => item === "")) {
      throw new ApiError(401, "All fields are required")
   }

   const user = await User.find({ email })


   if (user.length <= 0) {
      throw new ApiError(401, "User Not Found")
   }
   if (!user[0].isPasswordCorrect(password)) {
      throw new ApiError(402, "Password Incorrect")
   }

   const {refreshToken,accessToken} = await generateRefreshAndAccessTokens(user[0]._id);

   const userLoggedIn = await User.findById(user[0]._id).select("-password -refreshToken")
// console.log(userLoggedIn,accessToken,refreshToken);

   const options = {
    httpOnly: true,
    secure: false
  }

  return res.status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(
      new ApiResponse(
        200,
        {
          user: userLoggedIn, accessToken, refreshToken
        },
        "User Loggedin successfully"
      )
    )
})

const userLogout = asyncHandler(async (req,res)=>{
   await User.findByIdAndUpdate(
      req.user._id,
      {
         $set: {
            refreshToken: undefined
         }
      },
      {
         returnDocument: 'after'
      }
   )

   const options = {
      httpOnly:true,
      secure:false
   }
   console.log("logged out");
   

   res.status(200)
   .clearCookie("accessToken",options)
   .clearCookie("refreshToken",options)
   .json(new ApiResponse(201,{},"User Logged Out Successfully"))
   
})

const refreshAccessToken = asyncHandler(async function (req, res) {
  const incomingrefreshToken = req.cookies?.refreshToken || req.body.refreshToken
  if (!incomingrefreshToken) {
    throw new ApiError(400, "invalid refreshtoken")
  }

  try {
    const decodedToken = await  jsonwebtoken.verify(incomingrefreshToken, process.env.REFRESH_TOKEN_SECRET)

    const user = await User.findById(decodedToken?._id)

    if (!user) {
      throw new ApiError(400, "invalid user authorization")
    }

    if (user?.refreshToken !== incomingrefreshToken) {
      throw new ApiError(400, "refresh token mismatch")
    }

    const options = {
      httpOnly: true,
      secure: true
    }

    const { accessToken, refreshToken } = await generateRefreshAndAccessTokens(user._id)

    return res.status(200)
      .cookie("accessToken", accessToken, options)
      .cookie("refreshToken", refreshToken, options)
      .json(
        new ApiResponse(
          200,
          {
            accessToken,
            refreshToken: refreshToken
          },
          "Access Token Refreshed Successfully"
        )
      )
  } catch (error) {
    throw new ApiError(401, "refreshaccesstoken error", error)
  }

})

const currentUser = asyncHandler(async (req,res)=>{
  return res.status(200).json({
    success:true,
    user:req.user
  })
})

export { userRegister, userLogin,userLogout,refreshAccessToken,currentUser }

