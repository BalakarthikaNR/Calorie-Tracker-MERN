const express = require("express");
const router = express.Router();
const Food = require("../models/Food");

// Add food
router.post("/", async (req, res) => {
    try {
        const { name, calories, quantity } = req.body;

        const food = new Food({ name, calories, quantity });
        const savedFood = await food.save();

        res.status(201).json(savedFood);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get all food entries
router.get("/", async (req, res) => {
    try {
        const foods = await Food.find().sort({ date: -1 });
        res.json(foods);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete food
router.delete("/:id", async (req, res) => {
    try {
        const deletedFood = await Food.findByIdAndDelete(req.params.id);

        if (!deletedFood) {
            return res.status(404).json({ message: "Food not found" });
        }

        res.json({ message: "Food deleted successfully" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;
