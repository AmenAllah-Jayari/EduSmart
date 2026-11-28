// controllers/firebase.controller.js
const admin = require('firebase-admin');
const User = require("../models/model.user");
const jwt = require("jsonwebtoken");

exports.googleAuth = async (req, res) => {
  const { token, action } = req.body; // action: 'login' walla 'signup'

  try {
    const decodedToken = await admin.auth().verifyIdToken(token);
    const { email, name } = decodedToken;
    let user = await User.findOne({ email: email.toLowerCase() });

    // --- CASE 1: SIGN IN ---
    if (action === 'login') {
      if (!user) {
        return res.status(404).json({ 
          message: "Compte non trouvé. Veuillez d'abord vous inscrire avec Google. ❌" 
        });
      }
    } 
    // --- CASE 2: SIGN UP ---
    else if (action === 'signup') {
      if (user) {
        return res.status(400).json({ 
          message: "Cet email est déjà enregistré. Connectez-vous ! 😊" 
        });
      }
      // Création mta3 user jdid
      user = new User({
        name: name,
        email: email,
        role: "user",
        isGoogleUser: true
      });
      await user.save();
    }

    // Génération du Token JWT
    const appToken = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      token: appToken,
      role: user.role,
      name: user.name
    });

  } catch (error) {
    res.status(401).json({ message: "Erreur Authentification Google" });
  }
};