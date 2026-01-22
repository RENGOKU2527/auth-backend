const express = require('express')
const router = express.Router();

const { login, signUp } = require("../Controllers/Auth");
const { auth, isAdmin, isStudent } = require("../middlewares/auth")

router.post("/signup", signUp);
router.post("/login", login);

// Testing Route for Middleware
router.get("/test", auth, (req,res) => {
    res.status(200).json({
        success: true,
        message: "Test successful",
        user: req.user
    });
})

// Protected Route for Student
router.get("/student", auth, isStudent, (req, res) => {
    res.json({
        success: true,
        message: "Welcome to Protected Route for Student"
    })
});

// Protected Route for Admin 
router.get("/admin", auth, isAdmin, (req, res) => {
    res.json({
        success: true,
        message: "Welcome to Protected Route for Admin"
    })
});

module.exports = router;