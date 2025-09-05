const mongoose = require("mongoose");

const repairSchema = new mongoose.Schema({
  machine: { type: mongoose.Schema.Types.ObjectId, ref: "Machine", required: true },
  repairType: { type: mongoose.Schema.Types.ObjectId, ref: "RepairType", required: true },
  startDate: { type: Date, required: true },
  notes: { type: String }
}, { timestamps: true });

module.exports = mongoose.model("Repair", repairSchema);
