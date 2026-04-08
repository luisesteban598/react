// Importa la librería React, necesaria para crear componentes
import React from 'react'

// Se define un componente funcional llamado Navbar
const Navbar = () => {

  // El return contiene lo que se va a renderizar en pantalla (HTML en JSX)
  return (
    
    // Header: contiene el encabezado principal de la página
    <header>

      {/* Título principal de la aplicación */}
      <h1>Conocer Más Sobre React</h1>

      {/* Nav: sección de navegación */}
      <nav>

        {/* Lista no ordenada para el menú */}
        <ul>

          {/* Cada li representa una opción del menú */}
          <li>
            {/* Enlace a la sección Inicio */}
            <a href="#">Inicio</a>
          </li>

          <li>
            {/* Enlace a la sección Acerca de */}
            <a href="#">Acerca de</a>
          </li>

          <li>
            {/* Enlace a la sección Contacto */}
            <a href="#">Contacto</a>
          </li>

        </ul>
      </nav>

    </header>
  )
}

// Exporta el componente para poder usarlo en otros archivos
export default Navbar