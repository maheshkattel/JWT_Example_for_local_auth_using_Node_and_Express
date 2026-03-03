const express = require("express");
const User = require("../models/user");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// GET PROFILE
router.get("/profile", protect, async (req, res) =>
{
    try {
        const user = await User.findById(req.user).select("-password");
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;