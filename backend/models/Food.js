const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    calories: {
        type: Number,
        required: true,
        min: 0
    },
    quantity: {
        type: String,
        default: "1 serving"
    },
    date: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Food", foodSchema);
