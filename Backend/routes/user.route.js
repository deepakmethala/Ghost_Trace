import {Router} from "express"
import {userRegister,userLogin,userLogout, refreshAccessToken,currentUser} from "../controllers/user.controller.js"
import verifyJwt from "../middlewares/auth.middleware.js"
const router = Router()
router.route("/register").post(userRegister)
router.route("/login").post(userLogin)
router.route("/logout").post(verifyJwt,userLogout)
router.route("/refresh-token").post(verifyJwt,refreshAccessToken)
router.route("/current-user")
.get(verifyJwt, currentUser)
export default router