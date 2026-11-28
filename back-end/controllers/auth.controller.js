const User = require("../models/model.user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken")
/* ================= SIGN UP ================= */

exports.signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "User registered successfully",
      userId: user._id,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

/* ================= SIGN IN ================= */
exports.signin = async (req, res) => {
  try {
    const { password } = req.body;
    const user = req.currentUser; 

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Wrong password" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role}, 
      process.env.JWT_SECRET, 
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "Login success",
      token,
      role: user.role,
      name: user.name, 
      userId: user._id,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
