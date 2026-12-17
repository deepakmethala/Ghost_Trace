import express from "express"
import cors from "cors"
import userRouter from "./routes/user.route.js"
import authRouter from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"
import ApiResponse from "./utils/ApiResponse.js"
import deleteRouter from "./routes/delete.routes.js"
import riskRouter from "./routes/riskHandler.routes.js"
export const app = express()

app.use(cors({
   origin:"http://localhost:5173",
   credentials:true
}))
app.use(express.json())
app.use(cookieParser())
app.use("/api/v1/user", userRouter)
app.use("/api/v1/auth", authRouter)
app.use("/api/v1/delete-guide", deleteRouter)
app.use("/api/v1/risk",riskRouter)

app.use((err, req, res, next) => {
   const statusCode = err.statusCode || 500
   const message = err.message || "Something went wrong"

   res.status(statusCode).json(
      new ApiResponse(statusCode, null, message)
   )
})