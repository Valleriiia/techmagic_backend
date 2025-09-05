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

/**
 * @swagger
 * tags:
 *   name: Repairs
 *   description: Repairs management
 */

/**
 * @swagger
 * /repairs:
 *   get:
 *     summary: Get all repairs
 *     tags: [Repairs]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of repairs
 */

router.get("/", authMiddleware(["admin", "user"]), getRepairs);

/**
 * @swagger
 * /repairs/{id}:
 *   get:
 *     summary: Get repair by ID
 *     tags: [Repairs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Repair ID
 *     responses:
 *       200:
 *         description: Repair data
 *       404:
 *         description: Repair not found
 */

router.get("/:id", authMiddleware(["admin", "user"]), getRepair);

/**
 * @swagger
 * /repairs:
 *   post:
 *     summary: Create a repair (admin only)
 *     tags: [Repairs]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [machine, repairType, startDate]
 *             properties:
 *               machine:
 *                 type: string
 *                 description: Machine ID
 *               repairType:
 *                 type: string
 *                 description: RepairType ID
 *               startDate:
 *                 type: string
 *                 format: date
 *                 description: Start date of repair
 *               endDate:
 *                 type: string
 *                 format: date
 *                 description: End date of repair
 *               cost:
 *                 type: number
 *                 description: Cost of repair
 *               notes:
 *                 type: string
 *                 description: Additional notes
 *     responses:
 *       201:
 *         description: Repair created
 *       400:
 *         description: Validation error
 */

router.post(
  "/",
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
  createRepair
);

/**
 * @swagger
 * /repairs/{id}:
 *   put:
 *     summary: Update repair by ID (admin only)
 *     tags: [Repairs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Repair ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               machine:
 *                 type: string
 *                 description: Machine ID
 *               repairType:
 *                 type: string
 *                 description: RepairType ID
 *               startDate:
 *                 type: string
 *                 format: date
 *                 description: Start date of repair
 *               endDate:
 *                 type: string
 *                 format: date
 *                 description: End date of repair
 *               cost:
 *                 type: number
 *                 description: Cost of repair
 *               notes:
 *                 type: string
 *                 description: Additional notes
 *     responses:
 *       200:
 *         description: Repair updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Repair not found
 */

router.put(
  "/:id",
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
  updateRepair
);

/**
 * @swagger
 * /repairs/{id}:
 *   delete:
 *     summary: Delete repair by ID (admin only)
 *     tags: [Repairs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Repair ID
 *     responses:
 *       200:
 *         description: Repair deleted
 *       404:
 *         description: Repair not found
 */
router.delete("/:id", authMiddleware(["admin"]), deleteRepair);

module.exports = router;
