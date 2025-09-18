import React, { useState } from 'react';
import '../styles/Components.css';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    { text: 'Hi there! I\'m your mental health assistant. How are you feeling today?', sender: 'bot' },
  ]);
  const [input, setInput] = useState('');

  // Sample bot responses for demo
  const botResponses = [
    "I understand how you're feeling. Would you like to talk more about it?",
    "That sounds challenging. Have you tried any relaxation techniques?",
    "It's important to acknowledge your feelings. What support do you need right now?",
    "I'm here to listen. Would you like some resources that might help?",
    "Taking care of your mental health is a journey. Small steps matter."
  ];

  const handleSend = (e) => {
    e.preventDefault();
    if (input.trim() === '') return;

    // Add user message
    const newMessages = [...messages, { text: input, sender: 'user' }];
    setMessages(newMessages);
    setInput('');

    // Simulate bot response after a short delay
    setTimeout(() => {
      const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
      setMessages([...newMessages, { text: randomResponse, sender: 'bot' }]);
    }, 1000);
  };

  return (
    <div className="chatbot-container">
      <div className="chat-messages">
        {messages.map((message, index) => (
          <div key={index} className={`message ${message.sender}`}>
            {message.text}
          </div>
        ))}
      </div>
      <form className="chat-input-form" onSubmit={handleSend}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message here..."
          className="chat-input"
        />
        <button type="submit" className="chat-send-btn">Send</button>
      </form>
    </div>
  );
};

export default Chatbot;