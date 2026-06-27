// React and StrictMode imports are done here
import { StrictMode } from 'react';
// createRoot from react-dom/client is imported for rendering
import { createRoot } from 'react-dom/client';
// App component is imported from local directory App.jsx
import App from './App.jsx';
// global index.css containing tailwind is loaded
import './index.css';

// Renders the main App component inside HTML root element safely
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
