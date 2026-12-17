import { asyncHandler } from "../utils/asyncHandler.js"
import ApiError from "../utils/ApiError.js"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
import { User } from "../models/user.model.js"

dotenv.config()

const verifyJwt = asyncHandler(async (req, res, next) => {
    const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ", "")


    if (!token) {
        throw new ApiError(401, "Unauthorized request: access token missing")
    }

    const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)

    const user = await User.findById(decodedToken?._id).select("-password -refreshToken")

    if (!user) {
        throw new ApiError(401, "Invalid or expired access token")
    }

    req.user = user
    next()
})

export default verifyJwt