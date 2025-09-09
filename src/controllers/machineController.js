const Machine = require("../models/Machine");
const Repair = require("../models/Repair");

exports.getMachines = async (req, res) => {
  try {
    const machines = await Machine.find();

    const machinesWithCounts = await Promise.all(
      machines.map(async (machine) => {
        const repairsCount = await Repair.countDocuments({ machine: machine._id });
        return {
          ...machine.toObject(),
          repairsCount,
        };
      })
    );

    res.json(machinesWithCounts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getMachine = async (req, res) => {
  try {
    const machine = await Machine.findById(req.params.id);
    if (!machine) {
      return res.status(404).json({ error: "Machine not found" });
    }

    // окремо витягуємо ремонти
    const repairs = await Repair.find({ machine: machine._id })
      .populate("repairType", "name cost duration");

    res.json({
      ...machine.toObject(),
      repairs, // додаємо масив ремонтів
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.createMachine = async (req, res) => {
  try {
    const machine = await Machine.create(req.body);
    res.status(201).json(machine);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.updateMachine = async (req, res) => {
  try {
    const machine = await Machine.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!machine) return res.status(404).json({ error: "Machine not found" });
    res.json(machine);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteMachine = async (req, res) => {
  try {
    const machine = await Machine.findByIdAndDelete(req.params.id);
    if (!machine) return res.status(404).json({ error: "Machine not found" });
    res.json({ message: "Machine deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
