import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

const root = document.getElementById('root');
if (!root) console.error('Missing `div#root` in index.html');
createRoot(root).render(
    <React.StrictMode>

            <App />

    </React.StrictMode>
);