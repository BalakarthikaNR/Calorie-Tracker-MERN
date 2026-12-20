const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// API routes
const foodRoutes = require("./routes/foodRoutes");
const activityRoutes = require("./routes/activityRoutes");

app.use("/api/foods", foodRoutes);
app.use("/api/activities", activityRoutes);

app.get("/", (req, res) => {
    res.send("Calorie Tracker API is running!");
});

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection failed:", error.message);
    });
