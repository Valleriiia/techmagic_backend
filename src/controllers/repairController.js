const Repair = require("../models/Repair");

exports.getRepairs = async (req, res) => {
  try {
    const repairs = await Repair.find()
      .populate("machine")
      .populate("repairType");
    res.json(repairs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getRepair = async (req, res) => {
  try {
    const repair = await Repair.findById(req.params.id)
      .populate("machine")
      .populate("repairType");
    if (!repair) return res.status(404).json({ error: "Repair not found" });
    res.json(repair);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createRepair = async (req, res) => {
  try {
    const repair = await Repair.create(req.body);
    res.status(201).json(repair);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateRepair = async (req, res) => {
  try {
    const repair = await Repair.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!repair) return res.status(404).json({ error: "Repair not found" });
    res.json(repair);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteRepair = async (req, res) => {
  try {
    const repair = await Repair.findByIdAndDelete(req.params.id);
    if (!repair) return res.status(404).json({ error: "Repair not found" });
    res.json({ message: "Repair deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
