import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import CategoryPage from './pages/CategoryPage.jsx'
import ServicePage from './pages/ServicePage.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/register.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
     <BrowserRouter>
     <Routes>
      <Route path="/" element={<Navigate to="/categories"/>} />
      <Route path="/categories" element={<CategoryPage/>}/>
      <Route path="/services" element={<ServicePage/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/Login" element={<CategoryPage/>}/>

     </Routes>
     </BrowserRouter>
  )
}

export default App
