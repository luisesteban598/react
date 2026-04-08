// Importa la librería React para poder crear componentes
import React from 'react'

// Se define un componente funcional llamado MainSection
const MainSection = () => {

  // El return contiene lo que se mostrará en la interfaz (JSX)
  return (
    <>
      <section> {/* Etiqueta semántica que representa una sección del contenido */}
        
        {/* Título de la sección */}
        <h3>Sección Principal</h3>

        {/* Párrafo con información sobre React Native */}
        <p>
          Aprender React Native permite desarrollar aplicaciones móviles nativas 
          para iOS y Android simultáneamente usando una sola base de código en 
          JavaScript/React, lo que reduce costos y tiempos de desarrollo. 
          Ofrece alto rendimiento, recarga rápida (Fast Refresh) para iteraciones 
          inmediatas y cuenta con gran demanda labora
        </p>

      </section>
    </>
  )
}

// Exporta el componente para poder usarlo en otras partes del proyecto
export default MainSection