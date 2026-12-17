import passport from "passport";
import pkg from 'passport-google-oauth20';
const { Strategy: GoogleStrategy } = pkg
import { User } from "../../models/user.model.js"
import dotenv from "dotenv"
import { google } from "googleapis"
dotenv.config()
passport.use(new GoogleStrategy(
  {
    clientID: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    callbackURL: "http://localhost:5000/api/v1/auth/google/callback",
  },
  async function (accessToken, refreshToken, profile, done) {
    // console.log(profile);
    try {
      const email = profile.emails[0].value;
      const oauth2client = new google.auth.OAuth2();
      oauth2client.setCredentials({
        access_token: accessToken
      })
      const gmail = google.gmail(
        {
          version: "v1",
          auth: oauth2client,
        }
      )

      const response = await gmail.users.messages.list(
        {
          userId: "me",
          maxResults: 100
        }
      )
      
      
      const messages = response.data.messages || [];

      const emailData = await Promise.all(
        messages.map(async (message) => {
          try {
            const messageData = await gmail.users.messages.get(
              {
                userId: "me",
                id: message.id,
                format: "metadata",
                metadataHeaders: ["From"],
              }
            )
            const headers =
              messageData.data.payload.headers;
            let date = messageData.data.internalDate;
            let status = "Inactive"
            date = new Date(Number(date))
            const now = new Date();
            const diff = Math.ceil((now - date) / (1000 * 60 * 60 * 24))
            if (diff <= 30) {
              status = "Active";
            }

            const fromHeader = headers.find(
              (header) => header.name === "From"
            );
            if (!fromHeader) return null;
            const data =
              fromHeader.value.match(/<(.+?)>/);

            if (!data) return null;

            const senderEmail = data[1];
            console.log(senderEmail);
            
            let domains = senderEmail.split("@")[1];
            const parts = domains.split(".");

            domains =
              parts.slice(-2).join(".");

            let domain = domains.replace(
              /\.(com|in|io|us|org|net|ai|dev|co)$/,
              ""
            );

            let website = domain
              .toLowerCase()
              .replace("mail.", "")
              .replace("app.", "")
              .replace("email.", "")
              .replace("accounts.", "")
              .replace("account.", "")
              .replace("inspire.", "")
              .replace("discover.", "")
              .replace("engage.", "")
              .replace("updates.", "")
              .replace(".iitm.ac", "")
              .replace("notifications.", "")
              .replace("accountprotection.", "")
              .replace("e.", "")
              .replace("noreply.", "");


            const websiteName = website.charAt(0).toUpperCase() + website.slice(1);
            const websiteCategories = {

              // Education

              Leetcode: "Education",
              Coursera: "Education",
              Udemy: "Education",
              Unacademy: "Education",
              Byjus: "Education",
              Skillshare: "Education",
              Edx: "Education",
              Netacad: "Education",
              Geeksforgeeks: "Education",
              Hackerrank: "Education",
              Codechef: "Education",
              Codeforces: "Education",
              Hack2skill: "Education",
              Nptel: "Education",

              // Professional

              Linkedin: "Professional",
              Indeed: "Professional",
              Naukri: "Professional",
              Glassdoor: "Professional",
              Internshala: "Professional",
              Monster: "Professional",

              // Development

              Github: "Development",
              Gitlab: "Development",
              Appwrite: "Development",
              Vercel: "Development",
              Netlify: "Development",
              Render: "Development",
              Replit: "Development",
              Railway: "Development",
              Heroku: "Development",
              Mongodb: "Development",
              Postman: "Development",

              // AI Tools

              Openai: "AI Tools",
              Claude: "AI Tools",
              Gemini: "AI Tools",
              Huggingface: "AI Tools",
              Midjourney: "AI Tools",
              Perplexity: "AI Tools",

              // Social Media

              Instagram: "Social Media",
              Facebook: "Social Media",
              Snapchat: "Social Media",
              Twitter: "Social Media",
              X: "Social Media",
              Reddit: "Social Media",
              Discord: "Social Media",
              Pinterest: "Social Media",
              Telegram: "Social Media",

              // Entertainment

              Netflix: "Entertainment",
              Primevideo: "Entertainment",
              Hotstar: "Entertainment",
              Spotify: "Entertainment",
              Youtube: "Entertainment",
              Zee5: "Entertainment",
              Sonyliv: "Entertainment",

              // Shopping

              Amazon: "Shopping",
              Flipkart: "Shopping",
              Myntra: "Shopping",
              Ajio: "Shopping",
              Meesho: "Shopping",
              Ebay: "Shopping",

              // Payments

              Paypal: "Payments",
              Paytm: "Payments",
              Phonepe: "Payments",
              Gpay: "Payments",
              Amazonpay: "Payments",

              // Cloud / Hosting

              Aws: "Cloud Services",
              Azure: "Cloud Services",
              Digitalocean: "Cloud Services",
              Cloudflare: "Cloud Services",

              // Communication

              Zoom: "Communication",
              Slack: "Communication",
              Teams: "Communication",
              Skype: "Communication",
              Microsoft: "Communication",

              // Travel

              Airbnb: "Travel",
              Booking: "Travel",
              Makemytrip: "Travel",
              Oyo: "Travel",

              // Food

              Swiggy: "Food Delivery",
              Zomato: "Food Delivery",
              Dominos: "Food Delivery",

              // Finance

              Zerodha: "Finance",
              Groww: "Finance",
              Upstox: "Finance",
              CoinDCX: "Finance",

              // Security

              Norton: "Security",
              Mcafee: "Security",
              Avast: "Security",

              // News & Blogs

              Medium: "News & Blogs",
              Beehiiv: "News & Blogs",
              Substack: "News & Blogs",

              // Productivity

              Canva: "Productivity",
              Notion: "Productivity",
              Napkin: "Productivity",

              // Google Services

              Google: "Google Services",
              Gmail: "Google Services",

            };
            console.log(email);
            

            return {

              name: websiteName,

              category:
                websiteCategories[websiteName]
                || "Other",

              status: status,

              domain: domains,

              lastLoggedIn:diff,

              email,
               
             

            }

          } catch (err) {
            return null;
          }
        })
      );
      const detectedWebsites =
        emailData.filter(Boolean);
      const uniqueWebsites = Array.from(

        new Map(

          detectedWebsites.map((item) => [
            item.domain,
            item
          ])

        ).values()

      );

      // console.log(uniqueWebsites);
      let user = await User.findOne({ email });


      if (!user) {

        user = await User.create({
          fullName: profile.displayName,
          email: email,
          googleId: profile.id,
          password: "GOOGLE_LOGIN_USER",
        });

      }

      return done(null, {
        user,
        uniqueWebsites,
      });

    } catch (error) {
      return done(error, null);
    }

  }
));
export default passport