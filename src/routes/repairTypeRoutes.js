const express = require("express");
const { body } = require("express-validator");
const {
  getRepairTypes,
  getRepairType,
  createRepairType,
  updateRepairType,
  deleteRepairType
} = require("../controllers/repairTypeController");
const authMiddleware = require("../middleware/auth");
const validate = require("../middleware/validate");

const router = express.Router();

router.get("/", authMiddleware(["admin", "user"]), getRepairTypes);
router.get("/:id", authMiddleware(["admin", "user"]), getRepairType);

router.post("/",
  authMiddleware(["admin"]),
  [
    body("name").notEmpty().withMessage("Repair type name is required"),
    body("duration").isInt({ min: 1 }).withMessage("Duration must be a positive number"),
    body("cost").isFloat({ min: 0 }).withMessage("Cost must be non-negative"),
    body("notes").optional().isString(),
  ],
  validate,
  createRepairType);
router.put("/:id",
  authMiddleware(["admin"]),
  [
    body("name").optional().notEmpty(),
    body("duration").optional().isInt({ min: 1 }),
    body("cost").optional().isFloat({ min: 0 }),
    body("notes").optional().isString(),
  ],
  validate,
  updateRepairType);
router.delete("/:id", authMiddleware(["admin"]), deleteRepairType);

module.exports = router;
