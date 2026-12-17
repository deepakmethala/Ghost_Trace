import express from "express"
import passport from "passport"
const router = express.Router()

router.route("/google").get(passport.authenticate("google",{
    scope:["profile","email","https://www.googleapis.com/auth/gmail.readonly"],
}));

router.route("/google/callback").get(

passport.authenticate("google",{
    failureRedirect:"/login",
    session:false
}),

(req, res) => {

//    console.log(req.user);

   const websites = encodeURIComponent(
      JSON.stringify(req.user.uniqueWebsites)
   );

   res.redirect(
     `http://localhost:5173/Upload/?websites=${websites}`
   );

}

);

export default router