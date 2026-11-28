import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "./Quiz.css";

const Quiz = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // جلب البيانات من الـ State
  const quizData = location.state?.quiz || []; 
  const subjectId = location.state?.subjectId; 
  const themeIndex = location.state?.themeIndex; 

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selected, setSelected] = useState(null);
  const [validated, setValidated] = useState(false);
  const [score, setScore] = useState(0);

  // حالة إذا ما ثماش أسئلة
  if (quizData.length === 0) {
    return (
      <div className="quiz-wrapper">
        <div className="quiz-box">
          <p>Pas de quiz disponible pour ce thème.</p>
          <button onClick={() => navigate(-1)} className="next-btn">Retour</button>
        </div>
      </div>
    );
  }

  const handleAnswer = (index) => {
    if (validated) return;
    setSelected(index);
    setValidated(true);

    if (index === quizData[currentQuestion].correctIndex) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion + 1 < quizData.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelected(null);
      setValidated(false);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    // 1. تسجيل النتيجة في localStorage باش الـ Plan يقرأها
    const quizKey = `quiz_${subjectId}_${themeIndex}_score`;
    localStorage.setItem(quizKey, `${score}/${quizData.length}`);

    // 2. إظهار SweetAlert المزيانة
    Swal.fire({
      title: "Quiz Terminé !",
      html: `<p style="font-size: 20px;">Ton score est : <b>${score} / ${quizData.length}</b></p>`,
      icon: score >= (quizData.length / 2) ? "success" : "info",
      confirmButtonText: "Retour au Plan",
      confirmButtonColor: "#3b82f6",
      allowOutsideClick: false
    }).then(() => {
      navigate(-1); // يرجع للـ Plan
    });
  };

  const question = quizData[currentQuestion];

  return (
    <div className="quiz-wrapper">
      <div className="quiz-box">
        {/* Progress bar صغيرة اختيارية */}
        <div style={{ marginBottom: '10px', fontSize: '14px', color: '#666' }}>
          Question {currentQuestion + 1} sur {quizData.length}
        </div>

        <h1 className="quiz-title">{question.question}</h1>

        <div className="quiz-answers">
          {question.choices.map((answer, index) => {
            let className = "answer-option";
            if (selected === index) className += " selected";
            
            // تلوين الإجابات بعد التثبت
            if (validated) {
              if (index === question.correctIndex) className += " correct";
              else if (selected === index) className += " wrong";
            }

            return (
              <div 
                key={index} 
                className={className} 
                onClick={() => handleAnswer(index)}
              >
                {answer}
              </div>
            );
          })}
        </div>

        {validated && (
          <button className="next-btn" onClick={nextQuestion}>
            {currentQuestion + 1 === quizData.length ? "Terminer le Quiz" : "Suivant →"}
          </button>
        )}
      </div>
    </div>
  );
};

export default Quiz;
