const User = require("../models/model.user");

exports.validateSignup = async (req, res, next) => {
    let { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    req.body.email = email.toLowerCase().trim();

    const existingUser = await User.findOne({ email: req.body.email });
    if (existingUser) {
        return res.status(400).json({ message: "Email already exists" });
    }

    next(); 
};

exports.validateSignin = async (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
        return res.status(400).json({ message: "Email not found" });
    }

    req.currentUser = user; 
    next();
};