import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './site.css'

// Enables the scroll-reveal styles only when JS is running.
document.documentElement.classList.add('js')

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
