import { useState } from 'react'
import './App.css'
import About from './Components/About/About'
import Contact from './Components/Contact/Contact'
import Country_Slider from './Components/Country_Slider/Country_Slider'
import { Route, Routes } from 'react-router-dom'
import Layout from './Components/Layout/Layout'





function App() {

  return (
    <div>
     <Layout/>
      <About/>
      <Country_Slider/>
      <Contact/>
     
    </div>
  )
}

export default App
