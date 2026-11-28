import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./Plan.css";

export default function Plan() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [subject, setSubject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSubject = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/subjects/all`);
        const currentSub = res.data.find((sub) => sub._id === id);
        setSubject(currentSub);

        
        if (id) {
          sessionStorage.setItem("currentSubjectId", id);
        }
      } catch (err) {
        console.error("Erreur fetching subject:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSubject();
  }, [id]);

  if (loading) return <div className="loader">Chargement du plan...</div>;
  if (!subject) return <div className="error">Matière non trouvée.</div>;

  return (
    <div className="plan-page">
      <div className="plan-header">
        <h1 className="plan-title">{subject.title}</h1>
        <p className="plan-subtitle">Suivez votre progression thème par thème</p>
      </div>

      <div className="theme-list">
        {subject.plans.map((theme, index) => {

          const courDone = sessionStorage.getItem(`cour_${id}_${index}_done`) === "true";

          const quizScore = localStorage.getItem(`quiz_${id}_${index}_score`);

          return (
            <div className="theme-row" key={index}>
              <div className="theme-info">
                <div className="theme-number">{index + 1}</div>
                <div className="theme-text">
                  <h3>{theme.titre}</h3>
                  <p>Contenu pédagogique et évaluation</p>
                </div>
              </div>

              <div className="theme-actions">

                <div className="action-item">
                  <button
                    className="form-button-plan"
                    onClick={() => navigate("/cour", {
                      state: { theme: theme, subjectId: id, index: index }
                    })}
                  >
                    Cours
                  </button>

                </div>


                <div className="action-item">
                  <button
                    className="form-button-plan quiz-cour-btn"
                    onClick={() => navigate("/quiz", {
                      state: {
                        quiz: theme.quiz,
                        subjectId: id,
                        themeIndex: index
                      }
                    })}
                  >
                    Quiz
                  </button>
                  {quizScore && (
                    <span className="score-badge-quiz">
                      🏆 {quizScore}
                    </span>
                  )}
                </div>
              </div>

           </div>
          );
        })}
      </div>
    </div>
  );
}