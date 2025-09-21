import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import React from 'react'
import App from './App.jsx'

const x=createRoot(document.getElementById('root'));
x.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
