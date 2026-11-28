const express = require("express");
const multer = require("multer");
const path = require("path");
const router = express.Router();

const subjectController = require("../controllers/subject.controller");
const quizController = require("../controllers/quiz.controller"); // استعمل require هنا
const { validateSubject } = require("../middlewares/subject.middleware");
const coursController = require("../controllers/cours.controller");

router.post("/generate-cours", coursController.generateAICours);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); 
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });


router.post("/generate-quiz", quizController.generateAIQuiz);


router.post("/save", upload.single("image"), validateSubject, subjectController.saveSubject);

router.get("/all", subjectController.getAllSubjects);

router.delete("/delete/:id", subjectController.deleteSubject);

router.delete("/:subjectId/theme/:themeId", subjectController.deleteTheme);


router.put("/update/:id", upload.single("image"), validateSubject, subjectController.updateSubject);


router.post("/ask-assistant", coursController.askAssistant);


module.exports = router;