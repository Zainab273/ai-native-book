import React from 'react';
import FloatingBot from '@site/src/components/FloatingBot';

// Default implementation, that you can customize
// This is the "wrapper" component for the entire Docusaurus app
export default function Root({ children }) {
  return (
    <>
      {children}
      <FloatingBot />
    </>
  );
}
