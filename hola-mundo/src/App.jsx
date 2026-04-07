// Importa la librería React
import React from 'react'

// Importa los componentes creados desde la carpeta "Componentes"
import Navbar from './Componentes/Navbar'              // Barra de navegación
import MainSection from './Componentes/MainSection'    // Sección principal
import SecondarySection from './Componentes/SecondarySection' // Sección secundaria
import Aside from './Componentes/Aside'                // Contenido adicional (lateral)
import Footer from './Componentes/Footer'              // Pie de página

// Importa los estilos del archivo CSS
import './App.css'

// Se define el componente principal de la aplicación
const App = () => {

  // Aquí se renderizan todos los componentes en orden
  return (
    <div> {/* Contenedor principal de toda la app */}

      {/* Componente de navegación */}
      <Navbar />

      {/* Sección principal */}
      <MainSection />

      {/* Sección secundaria */}
      <SecondarySection />

      {/* Sección lateral o información adicional */}
      <Aside />

      {/* Pie de página */}
      <Footer />

    </div>
  )
}

// Exporta el componente App para que sea el principal del proyecto
export default App