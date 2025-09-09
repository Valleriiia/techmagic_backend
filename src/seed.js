const mongoose = require("mongoose");
const connectDB = require("./config/db");

const Machine = require("./models/Machine");
const RepairType = require("./models/RepairType");
const Repair = require("./models/Repair");
const User = require("./models/User");

const seed = async () => {
  try {
    await connectDB();

    await Machine.deleteMany();
    await RepairType.deleteMany();
    await Repair.deleteMany();
    await User.deleteMany();

    const machine1 = await Machine.create({ country: "Germany", year: 2015, brand: "Siemens" });
    const machine2 = await Machine.create({ country: "Japan", year: 2018, brand: "Hitachi" });

    const repairType1 = await RepairType.create({
      name: "Diagnostics",
      duration: 2,
      cost: 500,
      notes: "Full checkup"
    });

    const repairType2 = await RepairType.create({
      name: "Replacement",
      duration: 5,
      cost: 2000,
      notes: "Parts replaced"
    });

    await Repair.create({
      machine: machine1._id,
      repairType: repairType1._id,
      startDate: new Date("2023-01-10"),
      notes: "Initial diagnostics"
    });

    await Repair.create({
      machine: machine2._id,
      repairType: repairType2._id,
      startDate: new Date("2023-02-15"),
      notes: "Replaced motor"
    });

    await User.create({ username: "admin", password: "admin123", role: "admin" });
    await User.create({ username: "user", password: "user123", role: "user" });

    console.log("Database seeded successfully");
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
};

seed();
