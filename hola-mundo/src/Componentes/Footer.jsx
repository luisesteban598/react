// Importa la librería React para poder crear componentes
import React from 'react'

// Se define un componente funcional llamado Footer
const Footer = () => {

  // El return contiene lo que se va a mostrar en la interfaz (JSX)
  return (
    <>
      <footer> {/* Etiqueta semántica que representa el pie de página */}
        
        {/* Texto que aparecerá en el footer */}
        <p>Aplicacion sobre React.</p>

      </footer>
    </>
  )
}

// Exporta el componente para poder usarlo en otros archivos
export default Footer