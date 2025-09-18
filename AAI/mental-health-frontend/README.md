# Mental Health & Well-being Support Webpage

A responsive React-based frontend application designed to provide mental health and well-being resources for students. This project features a clean, calming UI with various interactive components to help users access mental health support resources.

## Features

- **Modern, Responsive Design**: A calming interface that works on desktop, tablet, and mobile devices
- **Interactive Chatbot**: A simulated chat interface for immediate support
- **Self-Assessment Tool**: Quick questionnaire to check mental well-being
- **Resource Recommendations**: Grid-based layout of mental health resources
- **Appointment Booking**: Form to request counseling sessions
- **Emergency Contacts**: Quick access to crisis helplines

## Tech Stack

- **Framework**: React (Functional Components with Hooks)
- **Styling**: CSS (module-based)
- **Language**: JavaScript

## Project Structure

```
mental-health-frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Chatbot.jsx
│   │   ├── AssessmentForm.jsx
│   │   ├── ResourceCards.jsx
│   │   ├── AppointmentForm.jsx
│   │   └── Footer.jsx
│   ├── pages/
│   │   └── Home.jsx
│   ├── styles/
│   │   ├── App.css
│   │   └── Components.css
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js (v14.0.0 or later)
- npm (v6.0.0 or later)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd mental-health-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## Usage

- **Home Page**: Displays a welcoming hero section with a "Get Started" button
- **Chatbot**: Simulates a conversation with a support bot
- **Self-Assessment**: Answer questions about your mental state to receive feedback
- **Resources**: Browse through cards with mental health resources
- **Appointment Booking**: Fill out the form to request a counseling session

## Customization

- **Colors**: Edit the color variables in the CSS files to change the theme
- **Content**: Modify the static data in components to update resources and information
- **Styling**: Adjust the CSS files to match your design preferences

## Future Enhancements

- Backend integration for storing appointment requests
- User authentication system
- Real chatbot functionality using AI
- Personalized resource recommendations
- Dark mode toggle

## Notes

This is a frontend-only implementation. In a production environment, you would want to add:

- Backend API for data persistence
- Authentication and authorization
- Form validation and security measures
- Analytics tracking

## License

This project is licensed under the MIT License - see the LICENSE file for details.
