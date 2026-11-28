import React, { useState, useEffect } from "react";
import "./Cour.css";
import { useNavigate, useLocation } from "react-router-dom";
import { FaFileDownload, FaVolumeUp, FaStop } from "react-icons/fa";
import axios from "axios";
import { jsPDF } from "jspdf";
import ChatAssistance from "./ChatAssistant";

function Cour() {
  const navigate = useNavigate();
  const location = useLocation();

  const theme = location.state?.theme;
  const subjectId = location.state?.subjectId;
  const index = location.state?.index;

  const [isReading, setIsReading] = useState(false);
  const synth = window.speechSynthesis;

  useEffect(() => {
    if (subjectId) {
      sessionStorage.setItem("currentSubjectId", subjectId);
    }
    return () => { synth.cancel(); };
  }, [subjectId, synth]);

  const toggleAutoRead = () => {
    if (isReading) {
      synth.cancel();
      setIsReading(false);
    } else {
      if (!theme?.cours) return alert("Pas de contenu à lire");
      synth.cancel();
      const utterance = new SpeechSynthesisUtterance(theme.cours);
      utterance.lang = "fr-FR";
      utterance.onend = () => setIsReading(false);
      synth.speak(utterance);
      setIsReading(true);
    }
  };

  const downloadPDF = () => {
    if (!theme?.cours) return alert("Pas de contenu");
    const doc = new jsPDF();
    doc.text(theme.titre, 20, 20);
    const splitText = doc.splitTextToSize(theme.cours, 170);
    doc.text(splitText, 20, 35);
    doc.save(`${theme.titre}.pdf`);
  };

  if (!theme) return <div className="loader">Aucun contenu trouvé.</div>;

  return (
    <div className="cour-wrapper">
      <div className="cour-box">
        <div className="cour-header-container">
          <h1 className="cour-title" style={{ margin: 0 }}>{theme.titre}</h1>
          <div style={{ display: "flex", gap: "10px" }}>
            <button className="read-btn" onClick={toggleAutoRead} style={{ background: isReading ? "#ef4444" : "#3b82f6", color: "white", border: "none", padding: "10px 15px", borderRadius: "8px", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}>
              {isReading ? <><FaStop /> Stop</> : <><FaVolumeUp /> Auto-Read</>}
            </button>
            <button className="download-btn" onClick={downloadPDF} style={{ background: "#059669", color: "white", border: "none", padding: "10px 15px", borderRadius: "8px", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}>
              <FaFileDownload /> PDF
            </button>
          </div>
        </div>

        <div className="cour-content">
          <h3 className="cour-subtitle">📘 Leçon détaillée</h3>
          <p className="cour-text" style={{ whiteSpace: "pre-wrap" }}>{theme.cours}</p>
        </div>

        <div className="cour-footer">
          <button className="cour-btn" onClick={() => navigate(-1)}>✔️ Terminer le cours</button>
        </div>

        <ChatAssistance context={theme.cours} />
      </div>
    </div>
  );
}

export default Cour;