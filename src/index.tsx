import React from 'react';
import ReactDOM from 'react-dom/client';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

console.log(import.meta.env);

root.render(
  <React.StrictMode>
    <h1>Hello, World!</h1>
  </React.StrictMode>
);
