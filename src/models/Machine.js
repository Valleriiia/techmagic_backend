const mongoose = require("mongoose");

const machineSchema = new mongoose.Schema({
  country: { type: String, required: true },
  year: { type: Number, required: true },
  brand: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model("Machine", machineSchema);
