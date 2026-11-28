import "./Navbar.css";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

import { useEffect, useState } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [role, setRole] = useState(localStorage.getItem("role"));

  const currentSubjectId = sessionStorage.getItem("currentSubjectId");

  useEffect(() => {
    setToken(localStorage.getItem("token"));
    setRole(localStorage.getItem("role"));
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setToken(null);
    setRole(null);
    navigate("/");
  };

  const isAdminDashboard = location.pathname.startsWith("/admin"); 
  const isInSubjectPage = location.pathname === "/subject";
  const isInPlanPage = location.pathname.includes("/plan");
  const isInCourQuizPage = location.pathname.includes("/cour") || location.pathname.includes("/quiz");

  return (
    <nav className="navbar">
      <div className="navbar-container">
    <div className="navbar-logo">
  <i className="fa-solid fa-mortar-board edu-icon"></i>
  <span className="edu-text">EduSmart</span>
</div>
        <ul className="navbar-links">
          <li><HashLink className="nav-link-btn" smooth  to="/#home" >Home</HashLink></li>
          <li><HashLink className="nav-link-btn" smooth  to="/#about">About Us</HashLink></li>
          <li><HashLink className="nav-link-btn" smooth  to="/#service">service</HashLink></li>
          <li><HashLink className="nav-link-btn" smooth  to="/#contact">contact</HashLink></li>
          
          {role === "admin" && isAdminDashboard && (
            <li><Link className="nav-link-btn"  to="/subject">View Subjects</Link></li>
          )}

          {role === "admin" && isInSubjectPage && (
            <li><Link className="nav-link-btn" to="/admin">← Retour Admin Dashboard</Link></li>
          )}

          {role === "admin" && !isAdminDashboard && !isInSubjectPage && !isInPlanPage && !isInCourQuizPage && (
            <li><Link className="nav-link-btn" to="/admin">Admin Dashboard</Link></li>
          )}

          {isInPlanPage && (<li><Link to="/subject">← Retour au subject</Link></li>)}
          {isInCourQuizPage && currentSubjectId && (<li><Link to={`/plan/${currentSubjectId}`}>← Retour au plan</Link></li>)}

          {token ? (
            <li><button className="nav-link-btn-logout" onClick={handleLogout}>Logout</button></li>
          ) : (
            <li><button className="nav-link-btn-login" onClick={() => navigate("/login")}>Login</button></li>
          )}
        </ul>
      </div>
    </nav>
  );
}