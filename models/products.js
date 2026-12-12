// @author Shan Narayanan Sivakumar
// @reference Week 11 lecture and lab for schema and model
// @reference Mongoose docs for Schema validation and Subdocuments and Week 11 labs for timestamps
// @reference mongoosejs.com/docs/validation.html
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    code: { type: String, required: true, unique: true, match: /^\d{3}-\d{2}$/ },
    name: { type: String, required: true },
    category: { type: String, required: true, enum: ["Monitors", "Computers", "Laptops", "Peripherals", "Audio", "Storage", "Mobile", "Wearables", "Accessories", "Other"] },
    description: { type: String, required: true },
    quantity: { type: Number, required: true, min: 0 },
    unit_price: { type: Number, required: true, min: 0 },
    image: { type: String, required: true },
    tags: [String],
    specs: {
        brand: { type: String, required: true },
        warrantyMonths: { type: Number, min: 0 }
    },
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);