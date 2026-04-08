// Importa la librería React para poder crear componentes
import React from 'react'

// Se define un componente funcional llamado SecondarySection
const SecondarySection = () => {

  // El return contiene lo que se renderiza en la interfaz (JSX)
  return (
    <>
      <section> {/* Etiqueta semántica que representa otra sección del contenido */}
        
        {/* Título de la sección secundaria */}
        <h3>Sección Secundaria</h3>

        {/* Párrafo con información sobre React */}
        <p>
          React es una biblioteca de JavaScript de código abierto, desarrollada 
          por Meta (Facebook), diseñada para construir interfaces de usuario (UI) 
          interactivas, rápidas y escalables. Se basa en componentes reutilizables 
          y utiliza un DOM Virtual para actualizar la vista de forma eficiente sin 
          recargar la página completa, siendo ideal para aplicaciones web y móviles 
          (React Native).
        </p>

      </section>
    </>
  )
}

// Exporta el componente para poder usarlo en otros archivos
export default SecondarySection