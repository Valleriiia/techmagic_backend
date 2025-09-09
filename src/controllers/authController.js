const User = require("../models/User");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
  try {
    const { username, password, role } = req.body;

    // Крок 1: Перевірити, чи існує користувач з таким же юзернеймом
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      // Якщо користувач знайдений, повертаємо помилку 409
      return res.status(409).json({ message: "User with this username already exists" });
    }

    // Крок 2: Якщо юзернейм унікальний, створюємо і зберігаємо нового користувача
    const user = new User({ username, password, role });
    await user.save();

    // Повертаємо успішний статус 201
    res.status(201).json({ message: "User registered successfully" });

  } catch (err) {
    // Якщо сталася інша помилка (наприклад, валідація даних, помилка сервера), повертаємо 400 або 500
    res.status(400).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ error: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || "secretkey",
      { expiresIn: "1d" }
    );

    res.json({ token });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
