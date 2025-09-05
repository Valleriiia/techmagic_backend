const express = require('express');
const cors = require('cors');
const { swaggerUi, swaggerDocs } = require("./config/swagger");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const machineRoutes = require("./routes/machineRoutes");
const repairTypeRoutes = require("./routes/repairTypeRoutes");
const repairRoutes = require("./routes/repairRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/machines", machineRoutes);
app.use("/api/repair-types", repairTypeRoutes);
app.use("/api/repairs", repairRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Server Error' });
});

module.exports = app;