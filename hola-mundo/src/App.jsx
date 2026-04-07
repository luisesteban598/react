import React from 'react'

import Navbar from './Componentes/Navbar'
import MainSection from './Componentes/MainSection'
import SecondarySection from './Componentes/SecondarySection'
import Aside from './Componentes/Aside'
import Footer from './Componentes/Footer'
import './App.css'
const App = () => {
  return (
    <div>
      <Navbar />
      <MainSection />
      <SecondarySection />
      <Aside />
      <Footer />
    </div>
  )
}

export default App