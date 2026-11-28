import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock, faUser, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faFacebookF, faGoogle, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

import { auth } from "../../config/firebase.config";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";

import axios from "axios";

import './Login.css'




export default function LoginForm() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

const handleGoogleAuth = async (e) => {
  e.preventDefault();
  const provider = new GoogleAuthProvider();
  
  // Na3rfou l-user fil Sign In walla Sign Up
  const actionType = isLogin ? 'login' : 'signup'; 

  try {
    const result = await signInWithPopup(auth, provider);
    const idToken = await result.user.getIdToken();

    const res = await axios.post("http://localhost:5000/api/auth/google", {
      token: idToken,
      action: actionType // Naba3thou l-action hna
    });

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("role", res.data.role);

    Swal.fire({
      icon: "success",
      title: "Succès 🎉",
      text: isLogin ? "Connexion réussie" : "Inscription réussie",
      timer: 1500,
      showConfirmButton: false,
    }).then(() => {
      navigate(res.data.role === "admin" ? "/admin" : "/subject");
    });

  } catch (error) {
    // Hna yatl3ou les messages d'erreur elli 7atinehom fel backend
    Swal.fire({
      icon: "error",
      title: "Oups...",
      text: error.response?.data?.message || "Erreur Google Auth",
    });
  }
};

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ===== SIGN IN =====
    if (isLogin) {
      if (!formData.email || !formData.password) {
        Swal.fire("Erreur", "Veuillez remplir tous les champs ❌", "error");
        return;
      }

      try {
        const res = await axios.post("http://localhost:5000/api/auth/signin", {
          email: formData.email,
          password: formData.password,
        });

        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.role);

        const role = res.data.role;

        Swal.fire({
          icon: "success",
          title: "Bienvenue 🎉",
          text: "Connexion réussie",
          timer: 1500,
          showConfirmButton: false,
        }).then(() => {
          if (role === "admin") {
            navigate("/admin");
          } else {
            navigate("/subject");
          }
        });

      } catch (error) {
        Swal.fire(
          "Erreur",
          error.response?.data?.message || "Erreur de connexion",
          "error"
        );
      }

    }

    // ===== SIGN UP =====
    else {
      if (!formData.name || !formData.email || !formData.password) {
        Swal.fire("Erreur", "Veuillez remplir tous les champs ❌", "error");
        return;
      }


      try {
        const res = await axios.post("http://localhost:5000/api/auth/signup", {
          name: formData.name,
          email: formData.email,
          password: formData.password,
        });
        

        Swal.fire({
          icon: "success",
          title: "Compte créé ✅",
          text: "Vous pouvez vous connecter maintenant",
          timer: 2000,
          showConfirmButton: false,
        }).then(() => {
          setFormData({ name: "", email: "", password: "" });
          setIsLogin(true); 
        });

      } catch (error) {
        Swal.fire(
          "Erreur",
          error.response?.data?.message || "Email déjà utilisé ❌",
          "error"
        );
      }
    }
  };





  return (
    <>
      <div className="page">
        <div className={`container ${!isLogin ? "right-panel-active" : ""}`}>
          {/* Sign Up Form */}
          <div className="form-container sign-up-container">
            <form className="form" onSubmit={handleSubmit}>
              <h1 className="form-title">Create Account</h1>
              <div className="social-container">
                <button type="button" onClick={handleGoogleAuth} className="social"><FontAwesomeIcon icon={faFacebookF} /></button>
                <button type="button" onClick={handleGoogleAuth} className="social"><FontAwesomeIcon icon={faGoogle} /></button>
                <button type="button" onClick={handleGoogleAuth} className="social"><FontAwesomeIcon icon={faLinkedin} /></button>
              </div>
              <span>or use your email for registration</span>
              <div className="input-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleInputChange}
                />
                <FontAwesomeIcon icon={faUser} className="input-icon right" />
              </div>
              <div className="input-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                />
                <FontAwesomeIcon icon={faEnvelope} className="input-icon right" />
              </div>
              <div className="input-group">
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleInputChange}
                />

                <FontAwesomeIcon
                  icon={faLock}
                  className="input-icon right"
                />
              </div>

              <button type="submit" className="form-button">SIGN UP</button>
            </form>
          </div>

          {/* Sign In Form */}
          <div className="form-container sign-in-container">
            <form className="form" onSubmit={handleSubmit}>
              <h1 className="form-title">Sign in</h1>
              <div className="social-container">
                <button type="button" onClick={handleGoogleAuth} className="social"><FontAwesomeIcon icon={faFacebookF} /></button>
                <button type="button" onClick={handleGoogleAuth} className="social"><FontAwesomeIcon icon={faGoogle} /></button>
                <button type="button" onClick={handleGoogleAuth} className="social"><FontAwesomeIcon icon={faLinkedin} /></button>
              </div>
              <span>or use your account</span>
              <div className="input-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                />
                <FontAwesomeIcon icon={faEnvelope} className="input-icon right" />
              </div>
              <div className="input-group">
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleInputChange}
                />

                <FontAwesomeIcon
                  icon={faLock}
                  className="input-icon right"
                />
              </div>
              <a href="#" className="forgot-link">Forgot your password?</a>
              <button type="submit" className="form-button">SIGN IN</button>
            </form>
          </div>

          {/* Overlay Container */}
          <div className="overlay-container">
            <div className="overlay">
              <div className="overlay-panel overlay-left">
                <h1>Welcome Back!</h1>
                <p>To keep connected with us please login with your personal info</p>
                <button
                  className="ghost"
                  onClick={() => setIsLogin(true)}
                >
                  SIGN IN
                </button>
              </div>
              <div className="overlay-panel overlay-right">
                <h1>Hello, Friend!</h1>
                <p>Enter your personal details and start journey with us</p>
                <button
                  className="ghost"
                  onClick={() => setIsLogin(false)}
                >
                  SIGN UP
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}