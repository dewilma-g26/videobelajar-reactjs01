import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

import './styles/admin.css';
import './styles/auth.css';
import './styles/header.css';
import './styles/home.css';
import './styles/main.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);