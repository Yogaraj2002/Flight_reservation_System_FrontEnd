import { useState } from 'react'
import './App.css'
import About from './Components/About/About'
import Contact from './Components/Contact/Contact'
import Country_Slider from './Components/Country_Slider/Country_Slider'
import { Route, Routes,useLocation } from 'react-router-dom'
import Layout from './Components/Layout/Layout'






function App() {
  const location = useLocation()
  const standaloneRoutes = [
    '/admin-dashboard',
    '/customer-signup',
    '/flight-booking',
    '/my-bookings'
  ]
  const showMainComponents = !standaloneRoutes.includes(location.pathname)

  return (
    <div>
      <Layout/>
      
      {showMainComponents && (
        <>
          <About/>
          <Country_Slider/>
          <Contact/>
        </>
      )}
    </div>
  )
}



export default App
