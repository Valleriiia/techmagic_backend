const mongoose = require("mongoose");

const repairTypeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  duration: { type: Number, required: true }, // у днях
  cost: { type: Number, required: true },
  notes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model("RepairType", repairTypeSchema);
