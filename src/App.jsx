import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import { BrowserRouter } from 'react-router-dom'
import LandingPage from './pages/LandingPage.jsx'
import Auth from './pages/Auth.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx'
import PDP from './pages/PDP.jsx'
import PLP from './pages/PLP.jsx'

function App() {
  

  return (

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<Auth />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/forgotpassword" element={<ForgotPassword />} />
        <Route path="/productpage" element={<PDP />} />
        <Route path="/listingpage" element={<PLP />} />

      </Routes>
    </BrowserRouter>

    
  )
}

export default App
