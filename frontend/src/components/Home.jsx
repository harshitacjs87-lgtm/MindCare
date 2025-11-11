import React from "react";
import "./Home.css";
import {Link} from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="homepage">
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">MindCare</h2>
        <div className="nav-buttons">
          <Link to="/login"><button className="btn-outline">Log In</button></Link>
          <Link to="/register"><button className="btn-primary">Register</button></Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Heal Your Mind. <span className="highlight">Love Yourself.</span>
          </h1>
          <p>
            Connect with a caring community and access tools designed to support
            your mental well-being every day.
          </p>
          <div className="hero-buttons">
            <Link to="Register"><button className="btn-primary">Get Started</button></Link>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2927/2927022.png"
            alt="Mental health illustration"
          />
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <p>A simple three-step process to support your mental well-being</p>
        <div className="steps">
          <div className="step">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4333/4333609.png"
              alt="Track Mood"
            />
            <h3>Track Your Mood</h3>
            <p>Record your emotions daily and understand your mental patterns.</p>
          </div>
          <div className="step">
            <img
              src="https://cdn-icons-png.flaticon.com/512/9012/9012594.png"
              alt="Connect Support"
            />
            <h3>Connect with Support</h3>
            <p>Find trained mentors and peers to share and listen safely.</p>
          </div>
          <div className="step">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2820/2820665.png"
              alt="Self Growth"
            />
            <h3>Practice Self-Growth</h3>
            <p>Access guided meditation, therapy exercises, and self-help tools.</p>
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="features">
        <h2>Platform Features</h2>
        <p>Built with compassion and privacy in mind</p>
        <div className="feature-grid">
          <div className="feature-card">
            <h4>Daily Check-ins</h4>
            <p>Quick reflections to help you stay mindful and track progress.</p>
          </div>
          <div className="feature-card">
            <h4>Community Support</h4>
            <p>Safe spaces where users can share stories and encourage each other.</p>
          </div>
          <div className="feature-card">
            <h4>Expert Guidance</h4>
            <p>Access advice from mental health professionals when you need it.</p>
          </div>
          <div className="feature-card">
            <h4>Privacy First</h4>
            <p>Your data and emotions are secure with complete confidentiality.</p>
          </div>
        </div>
      </section>


      <footer>
        <p>© 2025 MindCare. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;
