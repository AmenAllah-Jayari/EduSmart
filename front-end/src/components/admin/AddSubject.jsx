import { useState } from "react";
import axios from "axios";
import * as pdfjsLib from "pdfjs-dist";
import "@fortawesome/fontawesome-free/css/all.min.css";

import "./AddSubject.css";

// Worker PDF
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString();

export default function AddSubject() {
  const [subjectTitle, setSubjectTitle] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [isGenerating, setIsGenerating] = useState(null);
  const [isGeneratingCours, setIsGeneratingCours] = useState(null);

  const createEmptyQuiz = () =>
    Array(10)
      .fill(null)
      .map(() => ({
        question: "",
        choices: ["", "", ""],
        correctIndex: 0,
      }));

  const [plans, setPlans] = useState([
    { titre: "", cours: "", quiz: createEmptyQuiz() },
  ]);

  const handleGenerateAICours = async (planIndex) => {
    const currentTitre = plans[planIndex].titre;
    if (!currentTitre) return alert("Veuillez donner un titre !");

    setIsGeneratingCours(planIndex);
    try {
      const res = await axios.post(
        "http://localhost:5000/api/subjects/generate-cours",
        { titre: currentTitre }
      );
      const updatedPlans = [...plans];
      updatedPlans[planIndex].cours = res.data.cours;
      setPlans(updatedPlans);
    } catch {
      alert("Erreur lors de la génération du cours.");
    } finally {
      setIsGeneratingCours(null);
    }
  };

  const handleGenerateIAQuiz = async (planIndex) => {
    const currentCours = plans[planIndex].cours;
    if (!currentCours || currentCours.length < 20) {
      return alert("Veuillez remplir le contenu du cours !");
    }

    setIsGenerating(planIndex);
    try {
      const res = await axios.post(
        "http://localhost:5000/api/subjects/generate-quiz",
        { cours: currentCours }
      );
      if (Array.isArray(res.data)) {
        const updatedPlans = [...plans];
        updatedPlans[planIndex].quiz = res.data;
        setPlans(updatedPlans);
      }
    } catch {
      alert("Erreur lors de la génération du quiz.");
    } finally {
      setIsGenerating(null);
    }
  };

  const updatePlan = (i, field, value) => {
    const newPlans = [...plans];
    newPlans[i][field] = value;
    setPlans(newPlans);
  };

  const handlePDFUpload = async (e, planIndex) => {
    const file = e.target.files[0];
    if (!file || file.type !== "application/pdf") {
      return alert("PDF غير صالح");
    }

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let text = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      text += content.items.map((item) => item.str).join(" ") + "\n";
    }

    const updatedPlans = [...plans];
    updatedPlans[planIndex].cours = text;
    setPlans(updatedPlans);
  };

  const updateQuizQuestion = (p, q, val) => {
    const newPlans = [...plans];
    newPlans[p].quiz[q].question = val;
    setPlans(newPlans);
  };

  const updateQuizChoice = (p, q, c, val) => {
    const newPlans = [...plans];
    newPlans[p].quiz[q].choices[c] = val;
    setPlans(newPlans);
  };

  const addTheme = () =>
    setPlans([...plans, { titre: "", cours: "", quiz: createEmptyQuiz() }]);

  const removeTheme = (i) =>
    plans.length > 1 && setPlans(plans.filter((_, idx) => idx !== i));

  const handleFinalSave = async () => {
    if (!subjectTitle || !imageFile)
      return alert("Titre و Image obligatoires");

    const formData = new FormData();
    formData.append("title", subjectTitle);
    formData.append("image", imageFile);
    formData.append("plans", JSON.stringify(plans));

    await axios.post("http://localhost:5000/api/subjects/save", formData);
    alert("✔ Matière enregistrée");

    setSubjectTitle("");
    setImageFile(null);
    setPlans([{ titre: "", cours: "", quiz: createEmptyQuiz() }]);
  };

  return (
    <div className="add-page">
      <div className="add-container">
        <h2>Ajouter une Nouvelle Matière</h2>

        <div className="main-fields">
          <input
            type="text"
            placeholder="Nom de la matière"
            value={subjectTitle}
            onChange={(e) => setSubjectTitle(e.target.value)}
          />
          <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} />
        </div>

        {plans.map((plan, pIdx) => (
          <div key={pIdx} className="plan-card">
            <button className="remove-btn" onClick={() => removeTheme(pIdx)}>
              <i className="fa-solid fa-trash"></i>
            </button>


            <h3>Thème {pIdx + 1}</h3>

            <input
              type="text"
              placeholder="Titre du thème"
              value={plan.titre}
              onChange={(e) => updatePlan(pIdx, "titre", e.target.value)}
            />

            <textarea
              rows="8"
              placeholder="Contenu du cours"
              value={plan.cours}
              onChange={(e) => updatePlan(pIdx, "cours", e.target.value)}
            />

            <div className="pdf-ai-quiz-container">
              <label className="pdf-btn">
                <i className="fa-solid fa-file-pdf"></i> Importer PDF
                <input type="file" accept=".pdf" hidden onChange={(e) => handlePDFUpload(e, pIdx)} />
              </label>

              <div className="ai-quiz-group">
                <button className="ai-btn" onClick={() => handleGenerateAICours(pIdx)}>
                  <i className="fa-solid fa-pen"></i> Générer Cours IA
                </button>
                <button className="quiz-btn" onClick={() => handleGenerateIAQuiz(pIdx)}>
                  <i className="fa-solid fa-star"></i> Générer Quiz
                </button>
              </div>
            </div>


            {plan.quiz.map((q, qIdx) => (
              <div key={qIdx} className="quiz-card">
                <input
                  placeholder={`Question ${qIdx + 1}`}
                  value={q.question}
                  onChange={(e) => updateQuizQuestion(pIdx, qIdx, e.target.value)}
                />
                {q.choices.map((c, i) => (
                  <input
                    key={i}
                    placeholder={i === 0 ? "Réponse correcte" : "Faux"}
                    value={c}
                    onChange={(e) => updateQuizChoice(pIdx, qIdx, i, e.target.value)}
                  />
                ))}
              </div>
            ))}
          </div>
        ))}

        <div className="actions">
          <button onClick={addTheme}>
            <i className="fa-solid fa-plus"></i> Ajouter Thème
          </button>

          <button onClick={handleFinalSave}>
            <i className="fa-solid fa-file-circle-check"></i> Enregistrer
          </button>


        </div>
      </div>
    </div>
  );
}