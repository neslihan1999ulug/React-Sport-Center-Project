import { useState } from 'react'
import Home from './components/Pages/Home'
import Stats from './components/Pages/Stats'
import Classes from './components/Pages/Classes'
import Calculator from './components/Pages/Calculator'
import Trainers from './components/Pages/Trainers'
import Purchase from './components/Pages/Purchase'
import Reviews from './components/Pages/Reviews'
import Contact from './components/Pages/Contact'
import Footer from './components/Pages/Footer'
import './App.css'

function App() {
  return (
    <>
      <Home />
      <Stats />
      <Classes />
      <Calculator />
      <Trainers />
      <Purchase />
      <Reviews />
      <Contact />
      <Footer />
    </>
  )
}

export default App
