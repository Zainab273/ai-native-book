import React from 'react';

export default function FloatingBot() {
  return (
    <div className="fixed bottom-8 right-8">
      <button className="bg-primary-500 hover:bg-primary-600 text-white rounded-full h-16 w-16 flex items-center justify-center shadow-lg transition-transform transform hover:scale-110 floating-bot-button">
        {/* Using a simple emoji as a placeholder for the robot icon */}
        🤖
      </button>
    </div>
  );
}
