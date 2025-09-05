const express = require("express");
const { body } = require("express-validator");
const { getUsers, getUser, updateUser, deleteUser } = require("../controllers/userController");
const authMiddleware = require("../middleware/auth");
const validate = require("../middleware/validate");

const router = express.Router();

router.get("/", authMiddleware(["admin"]), getUsers);
router.get("/:id", authMiddleware(["admin", "user"]), getUser);
router.put("/:id", authMiddleware(["admin"]),
  [
    body("username").optional().notEmpty().withMessage("Username cannot be empty"),
    body("password").not().exists().withMessage("Password cannot be updated here"),
    body("role").optional().isIn(["admin", "user"]).withMessage("Role must be admin or user"),
  ],
  validate,
  updateUser);
router.delete("/:id", authMiddleware(["admin"]), deleteUser);

module.exports = router;
