import React, { useState, useEffect, useRef } from "react";
// Import FontAwesome
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRobot, faPaperPlane, faTimes, faMicrophone } from "@fortawesome/free-solid-svg-icons";
import axios from "axios";
import "./ChatAssistant.css";

function ChatAssistance({ context }) {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Bonjour! Je suis ton assistant IA. Une question sur ce cours ?", isBot: true }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const chatBodyRef = useRef(null);

  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [messages]);

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = SpeechRecognition ? new SpeechRecognition() : null;

  if (recognition) {
    recognition.lang = "fr-FR";
    recognition.onresult = (event) => {
      setInput(event.results[0][0].transcript);
      setIsListening(false);
    };
    recognition.onend = () => setIsListening(false);
  }

  const toggleListen = () => {
    if (isListening) { recognition.stop(); setIsListening(false); }
    else { recognition.start(); setIsListening(true); }
  };

  const sendMessage = async () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { text: input, isBot: false }]);
    setInput("");
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/subjects/ask-assistant", {
        question: input,
        context: context
      });
      setMessages(prev => [...prev, { text: res.data.answer, isBot: true }]);
    } catch {
      setMessages(prev => [...prev, { text: "Désolé, erreur technique.", isBot: true }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-assistant-wrapper">
      <div className="chat-trigger-btn" onClick={() => setIsChatOpen(!isChatOpen)}>
        <FontAwesomeIcon icon={faRobot} style={{ fontSize: "28px", color: "white" }} />
      </div>

      {isChatOpen && (
        <div className="chat-popup-window">
          <div className="chat-popup-header">
            <div className="header-flex">
              <FontAwesomeIcon icon={faRobot} />
              <span>AI Assistant</span>
            </div>
            <FontAwesomeIcon 
              icon={faTimes} 
              className="close-icon" 
              onClick={() => setIsChatOpen(false)} 
              style={{ cursor: "pointer" }}
            />
          </div>

          <div className="chat-popup-body" ref={chatBodyRef}>
            {messages.map((m, i) => (
              <div key={i} className={m.isBot ? "bot-bubble" : "user-bubble"}>{m.text}</div>
            ))}
            {loading && <div className="bot-bubble typing-status">Réflexion...</div>}
          </div>

          <div className="chat-popup-footer">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && sendMessage()}
              placeholder={isListening ? "Écoute..." : "Question..."}
            />
            <button 
              type="button" 
              className={`icon-btn mic-btn ${isListening ? "active-mic" : ""}`}
              onClick={toggleListen}
            >
              <FontAwesomeIcon icon={faMicrophone} />
            </button>
            <button className="icon-btn send-btn" onClick={sendMessage} disabled={loading}>
              <FontAwesomeIcon icon={faPaperPlane} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ChatAssistance;