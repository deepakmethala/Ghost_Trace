import axios from "axios"
import express from "express"

const router  = express.Router()

router.get('/:website',async (req,res)=>{
    try {
        const website = req.params.website.toLowerCase();

        const response = await axios.get("https://raw.githubusercontent.com/jdm-contrib/jdm/master/_data/sites.json")

        const websites = response.data;

        const matchedWebsite = websites.find((site)=>site.name.toLowerCase() === website)
        
        if (!matchedWebsite) {

            return res.status(404).json({
                success: false,
                message: "Delete guide not found"
            });

        }
        return res.status(200).json({

            success: true,
            notes: matchedWebsite.notes,

            name: matchedWebsite.name,

            difficulty: matchedWebsite.difficulty,

            deleteUrl: matchedWebsite.url

        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
})

export default router;