// Importa la librería React, necesaria para crear componentes
import React from 'react'

// Se define un componente funcional llamado Navbar
const Navbar = () => {

  // El return contiene lo que se va a renderizar en pantalla (HTML en JSX)
  return (
    <div> {/* Contenedor principal */}
      
      {/* Título de la aplicación */}
      <h1>Conocer Mas Sobre React</h1>

      {/* Salto de línea */}
      <br />

      {/* Etiqueta de navegación */}
      <nav>
        <ul> {/* Lista no ordenada */}
          
          {/* Elementos del menú */}
          <li>Inicio</li>
          <li>Acerca de</li>
          <li>Contacto</li>

        </ul>
      </nav>

    </div>
  )
}

// Exporta el componente para poder usarlo en otros archivos
export default Navbar