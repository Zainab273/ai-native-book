import React from 'react';
import Layout from '@theme/Layout';

function RoboticsLandingPage() {
  return (
    <Layout
      title="Robotics Landing Page"
      description="A landing page for robotics projects and services.">
      <main>
        {/* Hero Section */}
        <section className="hero-section text-center py-20 bg-gray-100 dark:bg-gray-800">
          <div className="container mx-auto">
            <h1 className="text-5xl font-bold text-primary dark:text-primary-light">Welcome to Robotics</h1>
            <p className="text-xl mt-4 text-gray-700 dark:text-gray-300">
              Exploring the future of automation and intelligent systems.
            </p>
            <div className="mt-8">
              {/* Placeholder for Robotics Animation */}
              <div className="robotics-animation-container w-64 h-64 mx-auto flex items-center justify-center">
                <img src="https://media.giphy.com/media/v1.gif" alt="Robotics Animation" className="w-full h-full object-contain" />
              </div>
            </div>
            <div className="mt-8">
              <a href="#get-started" className="button button--primary button--lg">
                Get Started
              </a>
            </div>
          </div>
        </section>

        {/* Content Modules will go here */}
        <section id="get-started" className="container mx-auto py-16">
          <h2 className="text-4xl font-bold text-center mb-12">Our Robotics Focus Areas</h2>

          {/* Module: Quickstart */}
          <div className="module bg-white dark:bg-gray-900 shadow-lg rounded-lg p-8 mb-8">
            <h3 className="text-3xl font-semibold mb-4">Quickstart to Robotics</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              Dive into our guides to quickly set up your first robotics project. Learn the fundamentals and best practices.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Card 1 */}
              <div className="card bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow">
                <h4 className="text-xl font-bold mb-2">Setup Environment</h4>
                <p className="text-gray-600 dark:text-gray-400">Step-by-step instructions for development environment setup.</p>
              </div>
              {/* Card 2 */}
              <div className="card bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow">
                <h4 className="text-xl font-bold mb-2">First Robot Program</h4>
                <p className="text-gray-600 dark:text-gray-400">Write and deploy your very first robotics application.</p>
              </div>
              {/* Card 3 */}
              <div className="card bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow">
                <h4 className="text-xl font-bold mb-2">Explore Examples</h4>
                <p className="text-gray-600 dark:text-gray-400">Browse a collection of ready-to-use robotics code examples.</p>
              </div>
            </div>
          </div>

          {/* Module: Research & Development */}
          <div className="module bg-white dark:bg-gray-900 shadow-lg rounded-lg p-8 mb-8">
            <h3 className="text-3xl font-semibold mb-4">Research & Development</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              Explore our cutting-edge research in AI, machine learning, and advanced robotics.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Card 1 */}
              <div className="card bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow">
                <h4 className="text-xl font-bold mb-2">AI in Robotics</h4>
                <p className="text-gray-600 dark:text-gray-400">Innovations in artificial intelligence for autonomous robots.</p>
              </div>
              {/* Card 2 */}
              <div className="card bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow">
                <h4 className="text-xl font-bold mb-2">New Materials</h4>
                <p className="text-gray-600 dark:text-gray-400">Developing next-generation materials for durable robotics.</p>
              </div>
            </div>
          </div>

          {/* Module: Project Plan (from master) */}
          <div className="module bg-white dark:bg-gray-900 shadow-lg rounded-lg p-8 mb-8">
            <h3 className="text-3xl font-semibold mb-4">Project Roadmap</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              Our vision for the future of robotics and our strategic development plan.
            </p>
            <div className="card bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow">
                <h4 className="text-xl font-bold mb-2">Future Milestones</h4>
                <p className="text-gray-600 dark:text-gray-400">Discover upcoming features and development goals.</p>
              </div>
          </div>

          {/* Module: Tasks & Implementation */}
          <div className="module bg-white dark:bg-gray-900 shadow-lg rounded-lg p-8 mb-8">
            <h3 className="text-3xl font-semibold mb-4">Tasks & Implementation</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              Details on current development tasks, their status, and implementation strategies.
            </p>
            <div className="card bg-gray-50 dark:bg-gray-800 p-6 rounded-lg shadow">
                <h4 className="text-xl font-bold mb-2">Active Developments</h4>
                <p className="text-gray-600 dark:text-gray-400">View our sprint backlogs and task breakdowns.</p>
              </div>
          </div>


        </section>
      </main>
    </Layout>
  );
}

export default RoboticsLandingPage;
