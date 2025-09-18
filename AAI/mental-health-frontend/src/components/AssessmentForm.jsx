import React, { useState } from 'react';
import '../styles/Components.css';

const AssessmentForm = () => {
  const [formData, setFormData] = useState({
    feeling: '',
    anxiety: '',
    sleep: '',
    energy: '',
    support: ''
  });

  const [showResult, setShowResult] = useState(false);
  const [result, setResult] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple scoring system for demo purposes
    let score = 0;
    
    // Calculate score based on answers
    Object.values(formData).forEach(value => {
      if (value === 'excellent' || value === 'never' || value === 'very_good') score += 4;
      else if (value === 'good' || value === 'rarely') score += 3;
      else if (value === 'fair' || value === 'sometimes') score += 2;
      else if (value === 'poor' || value === 'often' || value === 'always') score += 1;
    });
    
    // Determine result message based on score
    let resultMessage = '';
    const maxScore = Object.keys(formData).length * 4; // Maximum possible score
    const percentage = (score / maxScore) * 100;
    
    if (percentage >= 75) {
      resultMessage = "You're doing well! Keep up the good habits and remember to practice self-care regularly.";
    } else if (percentage >= 50) {
      resultMessage = "You're managing okay, but there might be areas where you could use some support. Consider exploring our resources.";
    } else if (percentage >= 25) {
      resultMessage = "It seems you're going through a challenging time. Please consider reaching out to a mental health professional. You don't have to face this alone.";
    } else {
      resultMessage = "We're concerned about your well-being. Please consider speaking with a mental health professional as soon as possible. Remember, asking for help is a sign of strength.";
    }
    
    setResult(resultMessage);
    setShowResult(true);
  };

  const resetForm = () => {
    setFormData({
      feeling: '',
      anxiety: '',
      sleep: '',
      energy: '',
      support: ''
    });
    setShowResult(false);
  };

  return (
    <div className="assessment-container">
      {!showResult ? (
        <form className="assessment-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>How are you feeling today?</label>
            <div className="radio-group">
              <label>
                <input 
                  type="radio" 
                  name="feeling" 
                  value="excellent" 
                  onChange={handleChange} 
                  required 
                />
                Excellent
              </label>
              <label>
                <input 
                  type="radio" 
                  name="feeling" 
                  value="good" 
                  onChange={handleChange} 
                />
                Good
              </label>
              <label>
                <input 
                  type="radio" 
                  name="feeling" 
                  value="fair" 
                  onChange={handleChange} 
                />
                Fair
              </label>
              <label>
                <input 
                  type="radio" 
                  name="feeling" 
                  value="poor" 
                  onChange={handleChange} 
                />
                Poor
              </label>
            </div>
          </div>

          <div className="form-group">
            <label>Are you experiencing anxiety or stress?</label>
            <div className="radio-group">
              <label>
                <input 
                  type="radio" 
                  name="anxiety" 
                  value="never" 
                  onChange={handleChange} 
                  required 
                />
                Never
              </label>
              <label>
                <input 
                  type="radio" 
                  name="anxiety" 
                  value="rarely" 
                  onChange={handleChange} 
                />
                Rarely
              </label>
              <label>
                <input 
                  type="radio" 
                  name="anxiety" 
                  value="sometimes" 
                  onChange={handleChange} 
                />
                Sometimes
              </label>
              <label>
                <input 
                  type="radio" 
                  name="anxiety" 
                  value="often" 
                  onChange={handleChange} 
                />
                Often
              </label>
            </div>
          </div>

          <div className="form-group">
            <label>How has your sleep been recently?</label>
            <div className="radio-group">
              <label>
                <input 
                  type="radio" 
                  name="sleep" 
                  value="very_good" 
                  onChange={handleChange} 
                  required 
                />
                Very Good
              </label>
              <label>
                <input 
                  type="radio" 
                  name="sleep" 
                  value="good" 
                  onChange={handleChange} 
                />
                Good
              </label>
              <label>
                <input 
                  type="radio" 
                  name="sleep" 
                  value="fair" 
                  onChange={handleChange} 
                />
                Fair
              </label>
              <label>
                <input 
                  type="radio" 
                  name="sleep" 
                  value="poor" 
                  onChange={handleChange} 
                />
                Poor
              </label>
            </div>
          </div>

          <div className="form-group">
            <label>How would you rate your energy levels?</label>
            <div className="radio-group">
              <label>
                <input 
                  type="radio" 
                  name="energy" 
                  value="excellent" 
                  onChange={handleChange} 
                  required 
                />
                Excellent
              </label>
              <label>
                <input 
                  type="radio" 
                  name="energy" 
                  value="good" 
                  onChange={handleChange} 
                />
                Good
              </label>
              <label>
                <input 
                  type="radio" 
                  name="energy" 
                  value="fair" 
                  onChange={handleChange} 
                />
                Fair
              </label>
              <label>
                <input 
                  type="radio" 
                  name="energy" 
                  value="poor" 
                  onChange={handleChange} 
                />
                Poor
              </label>
            </div>
          </div>

          <div className="form-group">
            <label>Do you feel you have adequate support in your life?</label>
            <div className="radio-group">
              <label>
                <input 
                  type="radio" 
                  name="support" 
                  value="always" 
                  onChange={handleChange} 
                  required 
                />
                Always
              </label>
              <label>
                <input 
                  type="radio" 
                  name="support" 
                  value="often" 
                  onChange={handleChange} 
                />
                Often
              </label>
              <label>
                <input 
                  type="radio" 
                  name="support" 
                  value="sometimes" 
                  onChange={handleChange} 
                />
                Sometimes
              </label>
              <label>
                <input 
                  type="radio" 
                  name="support" 
                  value="rarely" 
                  onChange={handleChange} 
                />
                Rarely
              </label>
            </div>
          </div>

          <button type="submit" className="btn-primary">Submit</button>
        </form>
      ) : (
        <div className="assessment-result">
          <h3>Your Assessment Result</h3>
          <p>{result}</p>
          <button onClick={resetForm} className="btn-secondary">Take Assessment Again</button>
        </div>
      )}
    </div>
  );
};

export default AssessmentForm;