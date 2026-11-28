const Subject = require("../models/model.subject");
const fs = require("fs"); 
const path = require("path");

// --- 1. Save Subject ---
exports.saveSubject = async (req, res) => {
  try {
    const { title, plans } = req.body;
    
    const image = req.file ? req.file.filename : null; 

    const parsedPlans = typeof plans === 'string' ? JSON.parse(plans) : plans;

    const newSubject = new Subject({
      title,
      image,
      plans: parsedPlans 
    });

    await newSubject.save();
    res.status(201).json({ message: "Matière enregistrée !" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- 2. Update Subject ---
exports.updateSubject = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, plans } = req.body;

    const oldSubject = await Subject.findById(id);
    if (!oldSubject) return res.status(404).json({ message: "Matière non trouvée" });

    const parsedPlans = typeof plans === 'string' ? JSON.parse(plans) : plans;
    
    let updateData = { title, plans: parsedPlans };

    if (req.file) {
      updateData.image = req.file.filename;

      if (oldSubject.image) {
        const oldImagePath = path.join(__dirname, "..", "uploads", oldSubject.image);
        if (fs.existsSync(oldImagePath)) fs.unlinkSync(oldImagePath);
      }
    }

    const updated = await Subject.findByIdAndUpdate(id, { $set: updateData }, { new: true });
    res.status(200).json({ message: "Matière mise à jour ✅", updated });
  } catch (error) {
    res.status(500).json({ message: "Erreur update", error: error.message });
  }
};

// --- 3. Delete Subject ---
exports.deleteSubject = async (req, res) => {
  try {
    const { id } = req.params;
    const subject = await Subject.findById(id);
    if (!subject) return res.status(404).json({ message: "Matière non trouvée" });

    if (subject.image) {
      const imagePath = path.join(__dirname, "..", "uploads", subject.image); 
      if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
    }

    await Subject.findByIdAndDelete(id);
    res.status(200).json({ message: "Matière et image supprimées ✅" });
  } catch (error) {
    res.status(500).json({ message: "Erreur suppression", error: error.message });
  }
};

// --- 4. Delete Theme ---
exports.deleteTheme = async (req, res) => {
  try {
    const { subjectId, themeId } = req.params;
    
    await Subject.findByIdAndUpdate(subjectId, {
      $pull: { plans: { _id: themeId } } 
    });
    
    res.status(200).json({ message: "Thème supprimé ✅" });
  } catch (error) {
    res.status(500).json({ message: "Erreur suppression thème" });
  }
};

// --- 5. Get All ---
exports.getAllSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find();
    res.status(200).json(subjects);
  } catch (error) {
    res.status(500).json({ message: "Erreur fetching subjects" });
  }
};