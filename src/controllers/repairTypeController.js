const RepairType = require("../models/RepairType");

exports.getRepairTypes = async (req, res) => {
  try {
    const repairTypes = await RepairType.find();
    res.json(repairTypes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getRepairType = async (req, res) => {
  try {
    const repairType = await RepairType.findById(req.params.id);
    if (!repairType) return res.status(404).json({ error: "Repair type not found" });
    res.json(repairType);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.createRepairType = async (req, res) => {
  try {
    const repairType = await RepairType.create(req.body);
    res.status(201).json(repairType);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateRepairType = async (req, res) => {
  try {
    const repairType = await RepairType.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!repairType) return res.status(404).json({ error: "Repair type not found" });
    res.json(repairType);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteRepairType = async (req, res) => {
  try {
    const repairType = await RepairType.findByIdAndDelete(req.params.id);
    if (!repairType) return res.status(404).json({ error: "Repair type not found" });
    res.json({ message: "Repair type deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
