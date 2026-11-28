import { useState, useEffect } from "react";
import axios from "axios";
import { FaEdit, FaSave, FaPlus, FaTrash, FaMagic, FaArrowLeft, FaFilePdf } from "react-icons/fa";
import * as pdfjsLib from "pdfjs-dist";
import "./UpdateSubject.css"; // تأكد من استيراد ملف الـ CSS

// إعداد الـ Worker الخاص بـ PDF.js
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString();

export default function UpdateSubject() {
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [newImage, setNewImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isGenerating, setIsGenerating] = useState(null);
  const [isGeneratingCours, setIsGeneratingCours] = useState(null);

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/subjects/all");
      setSubjects(res.data);
    } catch (err) {
      console.error("Erreur fetching subjects:", err);
    }
  };

  const handleSelectSubject = (subject) => {
    setSelectedSubject({ ...subject });
    setPreview(`http://localhost:5000/uploads/${subject.image}`);
    setNewImage(null);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const createEmptyQuiz = () => Array(10).fill(null).map(() => ({
    question: "",
    choices: ["", "", ""],
    correctIndex: 0
  }));

  const updatePlan = (index, field, value) => {
    const updatedPlans = [...selectedSubject.plans];
    updatedPlans[index][field] = value;
    setSelectedSubject({ ...selectedSubject, plans: updatedPlans });
  };

  const updateQuizQuestion = (pIdx, qIdx, value) => {
    const updatedPlans = [...selectedSubject.plans];
    updatedPlans[pIdx].quiz[qIdx].question = value;
    setSelectedSubject({ ...selectedSubject, plans: updatedPlans });
  };

  const updateQuizChoice = (pIdx, qIdx, cIdx, value) => {
    const updatedPlans = [...selectedSubject.plans];
    updatedPlans[pIdx].quiz[qIdx].choices[cIdx] = value;
    setSelectedSubject({ ...selectedSubject, plans: updatedPlans });
  };

  const handleGenerateAICours = async (pIdx) => {
    const currentTitre = selectedSubject.plans[pIdx].titre;
    if (!currentTitre) return alert("Titre requis !");
    setIsGeneratingCours(pIdx);
    try {
      const res = await axios.post("http://localhost:5000/api/subjects/generate-cours", { titre: currentTitre });
      updatePlan(pIdx, "cours", res.data.cours);
    } catch (err) { alert("Erreur IA Cours"); }
    finally { setIsGeneratingCours(null); }
  };

  const handleGenerateIAQuiz = async (pIdx) => {
    const currentCours = selectedSubject.plans[pIdx].cours;
    if (!currentCours || currentCours.length < 20) return alert("Cours trop court !");
    setIsGenerating(pIdx);
    try {
      const res = await axios.post("http://localhost:5000/api/subjects/generate-quiz", { cours: currentCours });
      if (Array.isArray(res.data)) updatePlan(pIdx, "quiz", res.data);
    } catch (err) { alert("Erreur IA Quiz"); }
    finally { setIsGenerating(null); }
  };

  const handlePDFUpload = async (e, planIndex) => {
    const file = e.target.files[0];
    if (!file || file.type !== "application/pdf") return alert("Sélectionnez un PDF.");
    try {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      let fullText = "";
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        fullText += textContent.items.map(item => item.str).join(" ") + "\n";
      }
      updatePlan(planIndex, "cours", fullText);
      alert("✅ PDF importé !");
    } catch (err) { alert("❌ Erreur PDF"); }
  };

  const handleUpdateSave = async () => {
    try {
      const formData = new FormData();
      formData.append("title", selectedSubject.title);
      formData.append("plans", JSON.stringify(selectedSubject.plans));
      if (newImage) formData.append("image", newImage);
      await axios.put(`http://localhost:5000/api/subjects/update/${selectedSubject._id}`, formData);
      alert("Mise à jour réussie ! ✅");
      setSelectedSubject(null);
      fetchSubjects();
    } catch (err) { alert("Erreur lors de l'enregistrement"); }
  };

  return (
    <div className="update-page-container">
      {!selectedSubject ? (
        <div className="subjects-grid">
          {subjects.map(s => (
            <div key={s._id} className="subject-card">
              <img src={`http://localhost:5000/uploads/${s.image}`} alt={s.title} />
              <h3>{s.title}</h3>
              <button onClick={() => handleSelectSubject(s)} className="ai-btn" style={{ margin: '0 auto' }}>
                <FaEdit /> Modifier
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="edit-form-container">
          <button onClick={() => setSelectedSubject(null)} className="back-link">
            <FaArrowLeft /> Retour à la liste
          </button>

          <div className="header-section">
            <div className="image-picker">
              <img src={preview} alt="Preview" />
              <input type="file" id="fileInput" hidden onChange={handleImageChange} />
              <label htmlFor="fileInput" className="img-label"><FaEdit size={12} /></label>
            </div>
            <input
              type="text"
              className="main-title-input"
              value={selectedSubject.title}
              onChange={(e) => setSelectedSubject({ ...selectedSubject, title: e.target.value })}
            />
          </div>

          {selectedSubject.plans.map((plan, pIdx) => (
            <div key={pIdx} className="theme-block">
              <div className="theme-header">
                <h3>Thème n°{pIdx + 1}</h3>
                <button onClick={() => {
                  const p = [...selectedSubject.plans]; p.splice(pIdx, 1); setSelectedSubject({ ...selectedSubject, plans: p });
                }} style={{ color: "#ff4d4d", border: "none", background: "none", cursor: "pointer" }}><FaTrash /></button>
              </div>

              <input
                type="text" className="theme-input" value={plan.titre}
                onChange={(e) => updatePlan(pIdx, "titre", e.target.value)}
                placeholder="Titre du thème"
              />

              <textarea
                className="cours-textarea" value={plan.cours}
                onChange={(e) => updatePlan(pIdx, "cours", e.target.value)}
                placeholder="Contenu du cours..."
              />

              <div className="action-row">
                <button onClick={() => handleGenerateAICours(pIdx)} disabled={isGeneratingCours === pIdx} className="ai-btn">
                  <FaMagic /> {isGeneratingCours === pIdx ? "Génération..." : "Générer Cours via IA"}
                </button>

                <label className="pdf-label">
                  <FaFilePdf /> Importer PDF
                  <input type="file" accept="application/pdf" onChange={(e) => handlePDFUpload(e, pIdx)} style={{ display: "none" }} />
                </label>
              </div>

              <div className="quiz-container">
                <div className="theme-header">
                  <h4>Quiz (10 Questions)</h4>
                  <button onClick={() => handleGenerateIAQuiz(pIdx)} disabled={isGenerating === pIdx} className="ai-btn" style={{ background: '#6f42c1' }}>
                    <FaMagic /> {isGenerating === pIdx ? "Génération..." : "Générer Quiz IA"}
                  </button>
                </div>

                <div className="quiz-scroll-area">
                  {plan.quiz.map((q, qIdx) => (
                    <div key={qIdx} className="quiz-question-card">
                      <input
                        type="text" value={q.question} className="theme-input"
                        onChange={(e) => updateQuizQuestion(pIdx, qIdx, e.target.value)}
                        placeholder={`Question ${qIdx + 1}`}
                      />
                      <div style={{ display: "flex", gap: "10px" }}>
                        {q.choices.map((choice, cIdx) => (
                          <input
                            key={cIdx} type="text" value={choice} className="theme-input"
                            style={{ flex: 1, borderColor: cIdx === 0 ? "#10b981" : "#cbd5e1" }}
                            onChange={(e) => updateQuizChoice(pIdx, qIdx, cIdx, e.target.value)}
                            placeholder={cIdx === 0 ? "Correcte" : "Faux"}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}

          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "30px" }}>
            <button onClick={() => setSelectedSubject({ ...selectedSubject, plans: [...selectedSubject.plans, { titre: "", cours: "", quiz: createEmptyQuiz() }] })} className="add-theme-btn">
              <FaPlus /> Ajouter un Thème
            </button>
            <button onClick={handleUpdateSave} className="save-final-btn">
              <FaSave /> Enregistrer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}