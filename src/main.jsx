import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './App.css'
import { BrowserRouter } from 'react-router-dom'
import { handleRedirect } from './helpers/auth'

if (location.hostname === 'localhost') {
  // Spotify does not accept localhost as a redirect address, only 127.0.0.1
  location.replace(location.href.replace('//localhost', '//127.0.0.1'))
} else {
  handleRedirect().then(render)
}

function render() {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>,
  )
}
