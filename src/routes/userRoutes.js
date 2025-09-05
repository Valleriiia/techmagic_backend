const express = require("express");
const { body } = require("express-validator");
const { getUsers, getUser, updateUser, deleteUser } = require("../controllers/userController");
const authMiddleware = require("../middleware/auth");
const validate = require("../middleware/validate");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management
 */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Get all users (admin only)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of users
 */

router.get("/", authMiddleware(["admin"]), getUsers);

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: Get user by ID
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *     responses:
 *       200:
 *         description: User data
 *       404:
 *         description: Not found
 */

router.get("/:id", authMiddleware(["admin", "user"]), getUser);

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: Update user by ID (admin only)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: User ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               username:
 *                 type: string
 *                 description: New username
 *               role:
 *                 type: string
 *                 enum: [admin, user]
 *                 description: User role
 *     responses:
 *       200:
 *         description: User updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: User not found
 */

router.put(
    "/:id", 
    authMiddleware(["admin"]),
  [
    body("username").optional().notEmpty().withMessage("Username cannot be empty"),
    body("password").not().exists().withMessage("Password cannot be updated here"),
    body("role").optional().isIn(["admin", "user"]).withMessage("Role must be admin or user"),
  ],
  validate,
  updateUser
);

  /**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: Delete user by ID (admin only)
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: User ID
 *     responses:
 *       200:
 *         description: User deleted
 *       404:
 *         description: User not found
 */

router.delete("/:id", authMiddleware(["admin"]), deleteUser);

module.exports = router;
