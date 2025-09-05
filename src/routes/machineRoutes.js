const express = require("express");
const { body } = require("express-validator");
const {
  getMachines,
  getMachine,
  createMachine,
  updateMachine,
  deleteMachine
} = require("../controllers/machineController");
const authMiddleware = require("../middleware/auth");
const validate = require("../middleware/validate");

const router = express.Router();

router.get("/", authMiddleware(["admin", "user"]), getMachines);
router.get("/:id", authMiddleware(["admin", "user"]), getMachine);

router.post("/", 
  authMiddleware(["admin"]),
  [
    body("country").notEmpty().withMessage("Country is required"),
    body("year").isInt({ min: 1900, max: new Date().getFullYear() }).withMessage("Year must be valid"),
    body("brand").notEmpty().withMessage("Brand is required"),
  ],
  validate,
  createMachine);
router.put("/:id",
  authMiddleware(["admin"]),
  [
    body("country").optional().notEmpty(),
    body("year").optional().isInt({ min: 1900, max: new Date().getFullYear() }),
    body("brand").optional().notEmpty(),
  ],
  validate,
  updateMachine);
router.delete("/:id", authMiddleware(["admin"]), deleteMachine);

module.exports = router;
