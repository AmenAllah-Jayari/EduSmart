const express = require("express");
const router = express.Router();
const {googleAuth}  = require("../controllers/firebase.controller");
const { signup, signin } = require("../controllers/auth.controller");
const { validateSignup,validateSignin } = require("../middlewares/auth.middleware");

router.post("/signup", validateSignup , signup);
router.post("/signin", validateSignin , signin);
router.post("/google", googleAuth);

module.exports = router;
