// const express = require("express");

// const {
//     getLiveMatches
// } = require("../services/cricketService");

// const router = express.Router();

// router.get("/live", async (req, res) => {
//     try {
//         const data = await getLiveMatches();

//         const { apikey, ...safeResponse } = data;

//         res.json(safeResponse);
//     } catch (error) {
//         res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
// });

// module.exports = router;

const express = require("express");

const {
    getLiveMatches,
    getMatchDetails
} = require("../services/cricketService");

const router = express.Router();

router.get("/live", async (req, res) => {
    try {
        const data = await getLiveMatches();

        // Remove API key before sending response to frontend
        const { apikey, ...safeResponse } = data;

        res.json(safeResponse);
    } catch (error) {
        console.error("Route Error:", error);

        res.status(503).json({
            success: false,
            message: error.message || "Live matches are temporarily unavailable."
        });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const data = await getMatchDetails(req.params.id);
        const { apikey, ...safeResponse } = data;

        res.json(safeResponse);
    } catch (error) {
        console.error("Match details error:", error);

        res.status(503).json({
            success: false,
            message: error.message || "Match details are temporarily unavailable."
        });
    }
});

module.exports = router;