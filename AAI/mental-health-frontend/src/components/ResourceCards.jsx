import React from 'react';
import '../styles/Components.css';

const ResourceCards = () => {
  // Static dummy data for resources
  const resources = [
    {
      id: 1,
      title: 'Stress Management Techniques',
      description: 'Learn effective techniques to manage stress in your daily life.',
      link: '#'
    },
    {
      id: 2,
      title: 'Mindfulness Meditation Guide',
      description: 'A beginner\'s guide to mindfulness meditation practices for mental well-being.',
      link: '#'
    },
    {
      id: 3,
      title: 'Healthy Sleep Habits',
      description: 'Tips for improving your sleep quality and establishing healthy sleep routines.',
      link: '#'
    },
    {
      id: 4,
      title: 'Anxiety Coping Strategies',
      description: 'Practical strategies to help manage and reduce anxiety symptoms.',
      link: '#'
    },
    {
      id: 5,
      title: 'Building Resilience',
      description: 'Resources to help build emotional resilience and cope with life\'s challenges.',
      link: '#'
    },
    {
      id: 6,
      title: 'Depression Support',
      description: 'Information and resources for understanding and managing depression.',
      link: '#'
    }
  ];

  return (
    <div className="resource-grid">
      {resources.map(resource => (
        <div key={resource.id} className="resource-card">
          <h3>{resource.title}</h3>
          <p>{resource.description}</p>
          <a href={resource.link} className="btn-secondary">Read More</a>
        </div>
      ))}
    </div>
  );
};

export default ResourceCards;