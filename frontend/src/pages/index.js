import React from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './index.module.css';

// Re-using the ModuleCards component logic, but adapting for the new styles
function HomepageModuleCards() {
  const moduleData = [
    {
      title: 'Foundation of Physical AI',
      emoji: '🧠',
      description: 'Explore the core concepts of integrating AI with physical systems and robotics.'
    },
    {
      title: 'Humanoid Robotics Architectures',
      emoji: '🤖',
      description: 'Delve into the design, control, and embodiment of advanced humanoid robots.'
    },
    {
      title: 'AI-Powered Locomotion & Navigation',
      emoji: '🧭',
      description: 'Understand algorithms enabling robots to move and perceive complex environments.'
    },
    {
      title: 'Robot-Human Interaction (HRI)',
      emoji: '🤝',
      description: 'Learn about natural and intuitive interfaces for human-robot collaboration.'
    },
    {
      title: 'Digital Twin & Simulation',
      emoji: '💻',
      description: 'Master virtual environments for robotic development and realistic simulation.'
    },
    {
      title: 'Perception & Vision Systems',
      emoji: '👁️',
      description: 'Integrate advanced vision AI for object recognition, tracking, and scene understanding.'
    },
    {
      title: 'Manipulation & Grasping',
      emoji: '🤏',
      description: 'Develop robotic systems for dexterous manipulation and object interaction.'
    },
    {
      title: 'Ethical AI in Robotics',
      emoji: '⚖️',
      description: 'Address the moral and societal implications of intelligent autonomous systems.'
    },
  ];

  return (
    <section className="module-cards-grid">
      {moduleData.map((module, index) => (
        <div key={index} className="module-card">
          <div className="module-card-icon">{module.emoji}</div>
          <h3 className="module-card-title">{module.title}</h3>
          <p className="module-card-description">{module.description}</p>
        </div>
      ))}
    </section>
  );
}


function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero-section', styles.heroBanner)}>
      <div className="container">
        <h1 className="hero-title">
          {siteConfig.title}
        </h1>
        <p className="hero-subtitle">Bridging the gap between digital theory and physical hardware deployment.</p>
        <div className={styles.buttons}>
          <Link
            className="button--start-learning"
            to="/docs/intro">
            Start Learning
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Home`}
      description="Interactive Course Book for Physical AI & Humanoid Robotics">
      <HomepageHeader />
      <main>
        <HomepageModuleCards />
      </main>
    </Layout>
  );
}