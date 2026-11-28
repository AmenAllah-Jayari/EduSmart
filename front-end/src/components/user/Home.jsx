import "./Home.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faFacebookF, faYoutube } from "@fortawesome/free-brands-svg-icons";
import { useNavigate } from "react-router-dom";
import Spline from '@splinetool/react-spline';
export default function Home() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleNavigation = () => {
  if (!token) {
    navigate("/login");
  } else {
    const userRole = localStorage.getItem("role"); 

    if (userRole === "admin") {
      navigate("/admin"); 
    } else {
      navigate("/subject");
    }
  }
};

  return (
    <div className="home-page">
{/* HOME */}
<section id="home" className="section home-section">
  <div className="home-content">
    <div className="home-text">
      <h1>Welcome to Our Platform</h1>
      <p>
        We build modern, fast and beautiful web applications
        using the latest technologies.
      </p>
      <button className="form-button" onClick={handleNavigation}>Get Started</button>
    </div>

    <div className="home-image">
      <Spline 
        scene="https://prod.spline.design/uNYOozrIQvogXAsq/scene.splinecode" 
      />
      <div className="spline-mask"></div>
    </div>
  </div>
</section>

      {/* ABOUT */}
      <section id="about" className="section about-section">
        <div className="about-content">
          <div className="about-image">
            <img
              src="logo.jpeg"
              alt="home"
            />
          </div>

          <div className="about-text">
            <h2>About Us</h2>
            <p>
              We are a passionate team focused on creating
              high-quality digital experiences and scalable solutions.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="service" className="section service-section">
        <h2 className="service-title">Our Services</h2>

        <div className="service-content">

          <div className="service-list">
            <div className="service-card">
              <h3>Front-End</h3>
              <p>React, HTML, CSS, JavaScript, Responsive UI</p>
            </div>

            <div className="service-card">
              <h3>Back-End</h3>
              <p>Node.js, PHP, REST API, Authentication</p>
            </div>

            <div className="service-card">
              <h3>Database</h3>
              <p>MySQL, MongoDB, PostgreSQL</p>
            </div>
          </div>

          <div className="service-image-box">
            <img
              src="bb.jpeg"
              alt="service"
            />
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact-section">
        <h2 className="contact-title">Contact Us</h2>

        <p className="contact-subtitle">
          Feel free to reach out to us for any questions or collaboration.
        </p>

        <div className="contact-cards">

          <div className="contact-card">
            <FontAwesomeIcon icon={faPhone} className="icon-fa" />
            <h3>Phone</h3>
            <p>+216 12 345 678</p>
          </div>

          <div className="contact-card">
            <FontAwesomeIcon icon={faEnvelope} className="icon-fa" />
            <h3>Email</h3>
            <p>contact@email.com</p>
          </div>

          <div className="contact-card">
            <FontAwesomeIcon icon={faFacebookF} className="icon-fa" />
            <h3>Facebook</h3>
            <p>facebook.com/yourpage</p>
          </div>

          <div className="contact-card">
            <FontAwesomeIcon icon={faYoutube} className="icon-fa" />
            <h3>YouTube</h3>
            <p>youtube.com/yourchannel</p>
          </div>

        </div>
      </section>

    </div>
  );
}