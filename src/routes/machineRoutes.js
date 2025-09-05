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

/**
 * @swagger
 * tags:
 *   name: Machines
 *   description: Machine management
 */

/**
 * @swagger
 * /machines:
 *   get:
 *     summary: Get all machines
 *     tags: [Machines]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of machines
 */

router.get("/", authMiddleware(["admin", "user"]), getMachines);

/**
 * @swagger
 * /machines/{id}:
 *   get:
 *     summary: Get machine by ID
 *     tags: [Machines]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Machine ID
 *     responses:
 *       200:
 *         description: Machine data
 *       404:
 *         description: Machine not found
 */

router.get("/:id", authMiddleware(["admin", "user"]), getMachine);

/**
 * @swagger
 * /machines:
 *   post:
 *     summary: Create a machine (admin only)
 *     tags: [Machines]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [country, year, brand]
 *             properties:
 *               country:
 *                 type: string
 *               year:
 *                 type: number
 *               brand:
 *                 type: string
 *     responses:
 *       201:
 *         description: Machine created
 */

router.post(
  "/", 
  authMiddleware(["admin"]),
  [
    body("country").notEmpty().withMessage("Country is required"),
    body("year").isInt({ min: 1900, max: new Date().getFullYear() }).withMessage("Year must be valid"),
    body("brand").notEmpty().withMessage("Brand is required"),
  ],
  validate,
  createMachine
);

/**
 * @swagger
 * /machines/{id}:
 *   put:
 *     summary: Update machine by ID (admin only)
 *     tags: [Machines]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Machine ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               country:
 *                 type: string
 *                 description: Country of origin
 *               year:
 *                 type: number
 *                 description: Year of manufacture
 *               brand:
 *                 type: string
 *                 description: Machine brand
 *     responses:
 *       200:
 *         description: Machine updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Machine not found
 */

router.put(
  "/:id",
  authMiddleware(["admin"]),
  [
    body("country").optional().notEmpty(),
    body("year").optional().isInt({ min: 1900, max: new Date().getFullYear() }),
    body("brand").optional().notEmpty(),
  ],
  validate,
  updateMachine
);

/**
 * @swagger
 * /machines/{id}:
 *   delete:
 *     summary: Delete machine by ID (admin only)
 *     tags: [Machines]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Machine ID
 *     responses:
 *       200:
 *         description: Machine deleted
 *       404:
 *         description: Machine not found
 */
router.delete("/:id", authMiddleware(["admin"]), deleteMachine);

module.exports = router;
