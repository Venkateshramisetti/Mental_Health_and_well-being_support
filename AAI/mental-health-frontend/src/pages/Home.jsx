import React from 'react';
import Navbar from '../components/Navbar';
import Chatbot from '../components/Chatbot';
import AssessmentForm from '../components/AssessmentForm';
import ResourceCards from '../components/ResourceCards';
import AppointmentForm from '../components/AppointmentForm';
import Footer from '../components/Footer';
import '../styles/App.css';

const Home = () => {
  return (
    <div className="home">
      <Navbar />
      
      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-content">
          <h1>Your Mental Health Matters</h1>
          <p>
            Taking care of your mental well-being is just as important as physical health. 
            We're here to provide support, resources, and guidance on your journey to better mental health.
          </p>
          <a href="#chatbot" className="btn-primary">Get Started</a>
        </div>
      </section>
      
      {/* Chatbot Section */}
      <section id="chatbot" className="section">
        <div className="section-container">
          <h2>Talk to Our Support Bot</h2>
          <p>Share your thoughts and get immediate support from our virtual assistant.</p>
          <Chatbot />
        </div>
      </section>
      
      {/* Assessment Section */}
      <section id="assessment" className="section">
        <div className="section-container">
          <h2>Self-Assessment</h2>
          <p>Take a quick assessment to understand your current mental well-being.</p>
          <AssessmentForm />
        </div>
      </section>
      
      {/* Resources Section */}
      <section id="resources" className="section">
        <div className="section-container">
          <h2>Mental Health Resources</h2>
          <p>Explore these resources to help improve your mental well-being.</p>
          <ResourceCards />
        </div>
      </section>
      
      {/* Appointment Section */}
      <section id="appointment" className="section">
        <div className="section-container">
          <h2>Book a Counseling Session</h2>
          <p>Schedule a confidential session with one of our counselors.</p>
          <AppointmentForm />
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Home;