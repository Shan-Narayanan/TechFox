// @author Shan Narayanan Sivakumar
// @reference Week 11 lecture and lab Mongoose schema/model with required: true and timestamps
// @reference Mongoose docs for Schema validation (mongoosejs.com/docs/validation.html)
const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, match: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ },
    message: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Contact", contactSchema);