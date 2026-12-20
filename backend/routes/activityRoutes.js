const express = require("express");
const router = express.Router();
const Activity = require("../models/Activity");

// Add activity
router.post("/", async (req, res) => {
    try {
        const { name, duration, caloriesBurned } = req.body;

        const activity = new Activity({
            name,
            duration,
            caloriesBurned
        });

        const savedActivity = await activity.save();
        res.status(201).json(savedActivity);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get all activities
router.get("/", async (req, res) => {
    try {
        const activities = await Activity.find().sort({ date: -1 });
        res.json(activities);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete activity
router.delete("/:id", async (req, res) => {
    try {
        const deletedActivity = await Activity.findByIdAndDelete(req.params.id);

        if (!deletedActivity) {
            return res.status(404).json({ message: "Activity not found" });
        }

        res.json({ message: "Activity deleted successfully" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
