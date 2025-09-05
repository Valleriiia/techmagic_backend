const express = require("express");
const { body } = require("express-validator");
const {
  getRepairs,
  getRepair,
  createRepair,
  updateRepair,
  deleteRepair
} = require("../controllers/repairController");
const authMiddleware = require("../middleware/auth");
const validate = require("../middleware/validate");

const router = express.Router();

router.get("/", authMiddleware(["admin", "user"]), getRepairs);
router.get("/:id", authMiddleware(["admin", "user"]), getRepair);

router.post("/",
  authMiddleware(["admin"]),
  [
    body("machine").notEmpty().withMessage("Machine ID is required"),
    body("repairType").notEmpty().withMessage("RepairType ID is required"),
    body("startDate").isISO8601().withMessage("StartDate must be a valid date"),
    body("endDate").optional().isISO8601(),
    body("cost").optional().isFloat({ min: 0 }),
    body("notes").optional().isString(),
  ],
  validate,
  createRepair);
router.put("/:id",
  authMiddleware(["admin"]),
  [
    body("machine").optional().notEmpty(),
    body("repairType").optional().notEmpty(),
    body("startDate").optional().isISO8601(),
    body("endDate").optional().isISO8601(),
    body("cost").optional().isFloat({ min: 0 }),
    body("notes").optional().isString(),
  ],
  validate,
  updateRepair);
router.delete("/:id", authMiddleware(["admin"]), deleteRepair);

module.exports = router;
