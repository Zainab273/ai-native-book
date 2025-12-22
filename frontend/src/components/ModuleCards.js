import React from 'react';

function ModuleCards({ modules }) {
  return (
    <div className="flex flex-wrap justify-center gap-8 p-12 custom-module-cards-container">
      {modules.map((module, index) => (
        <div
          key={index}
          className="card relative w-80 p-8 rounded-lg overflow-hidden
                     transform transition-all duration-300 ease-in-out hover:-translate-y-2"
        >
          {/* Subtle background grid/pattern for tech feel */}
          <div className="absolute inset-0 z-0 opacity-10" style={{
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='var(--ifm-color-primary)' fill-opacity='0.1'%3E%3Cpath d='M0 0h1v20H0zM19 0h1v20H19z'/%3E%3C/g%3E%3C/svg%3E\")"
          }}></div>

          <div className="relative z-10 flex flex-col h-full">
            <h3 className="text-2xl font-bold mb-4 uppercase tracking-widest text-primary">
              {module.title}
            </h3>
            <p className="text-base leading-relaxed flex-grow text-gray-300">
              {module.description}
            </p>
            {/* Optional: Add a subtle glow or accent at the bottom */}
            <div className="mt-4 pt-4 border-t border-gray-700">
              <a href="#" className="text-primary hover:text-primary-light text-sm uppercase font-bold">
                Learn More &rarr;
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ModuleCards;