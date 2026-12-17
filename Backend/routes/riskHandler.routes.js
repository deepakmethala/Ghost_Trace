import express from "express";
import analyzeRisk from "../src/services/RiskAnalyzer.js";
import axios from "axios";

const router = express.Router();

router.post("/analyze", async (req, res) => {
     try {
          const websiteData = req.body.websiteData;

          const response = await axios.get(
               `https://api.xposedornot.com/v1/check-email/${req.body.email}`,
               {
                    headers: {
                         "User-Agent":
                              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Safari/537.36",
                         "Accept": "application/json",
                    }
               }
          );
          let isHttps = true;

          try {

               const r = await axios.get(`https://${req.body.domain}`);

               r.headers["strict-transport-security"]

               


          } catch {

               isHttps = false;

          }
          websiteData.https = isHttps
          
          const breachData = response.data;
          websiteData.breached =
     breachData?.breaches?.length > 0;

          const riskData = analyzeRisk(websiteData);

          res.status(200).json({
               success: true,
               riskData,
               breachData
          });

     } catch (err) {
          console.log(err);

          res.status(500).json({
               success: false,
               message: err.message
          });
     }
});

export default router;