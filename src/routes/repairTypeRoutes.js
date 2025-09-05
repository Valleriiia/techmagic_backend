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

/**
 * @swagger
 * tags:
 *   name: RepairTypes
 *   description: Repair types management
 */

/**
 * @swagger
 * /repair-types:
 *   get:
 *     summary: Get all repair types
 *     tags: [RepairTypes]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of repair types
 */

router.get("/", authMiddleware(["admin", "user"]), getRepairTypes);

/**
 * @swagger
 * /repair-types/{id}:
 *   get:
 *     summary: Get repair type by ID
 *     tags: [RepairTypes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Repair type ID
 *     responses:
 *       200:
 *         description: Repair type data
 *       404:
 *         description: Repair type not found
 */

router.get("/:id", authMiddleware(["admin", "user"]), getRepairType);

/**
 * @swagger
 * /repair-types:
 *   post:
 *     summary: Create a repair type (admin only)
 *     tags: [RepairTypes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, duration, cost]
 *             properties:
 *               name:
 *                 type: string
 *                 description: Repair type name
 *               duration:
 *                 type: integer
 *                 description: Duration in hours
 *               cost:
 *                 type: number
 *                 description: Cost of repair
 *               notes:
 *                 type: string
 *                 description: Additional notes
 *     responses:
 *       201:
 *         description: Repair type created
 *       400:
 *         description: Validation error
 */

router.post(
  "/",
  authMiddleware(["admin"]),
  [
    body("name").notEmpty().withMessage("Repair type name is required"),
    body("duration").isInt({ min: 1 }).withMessage("Duration must be a positive number"),
    body("cost").isFloat({ min: 0 }).withMessage("Cost must be non-negative"),
    body("notes").optional().isString(),
  ],
  validate,
  createRepairType
);

  /**
 * @swagger
 * /repair-types/{id}:
 *   put:
 *     summary: Update repair type by ID (admin only)
 *     tags: [RepairTypes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Repair type ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: Repair type name
 *               duration:
 *                 type: integer
 *                 description: Duration in hours
 *               cost:
 *                 type: number
 *                 description: Cost of repair
 *               notes:
 *                 type: string
 *                 description: Additional notes
 *     responses:
 *       200:
 *         description: Repair type updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Repair type not found
 */

router.put(
  "/:id",
  authMiddleware(["admin"]),
  [
    body("name").optional().notEmpty(),
    body("duration").optional().isInt({ min: 1 }),
    body("cost").optional().isFloat({ min: 0 }),
    body("notes").optional().isString(),
  ],
  validate,
  updateRepairType
);

  /**
 * @swagger
 * /repair-types/{id}:
 *   delete:
 *     summary: Delete repair type by ID (admin only)
 *     tags: [RepairTypes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Repair type ID
 *     responses:
 *       200:
 *         description: Repair type deleted
 *       404:
 *         description: Repair type not found
 */

router.delete("/:id", authMiddleware(["admin"]), deleteRepairType);

module.exports = router;
