// Importa la librería React para poder crear componentes
import React from 'react'

// Se define un componente funcional llamado Aside
const Aside = () => {

  // El return contiene lo que se mostrará en la interfaz (JSX)
  return (
    <>
      <aside> {/* Etiqueta semántica para contenido secundario o lateral */}
        
        {/* Título de la sección */}
        <h3>Información Adicional</h3>

        {/* Descripción breve */}
        <p>Contenido para aprender más sobre React.</p>

        {/* Lista de enlaces */}
        <ul>
          <li>
            {/* Enlace a un video de YouTube */}
            <a href="https://youtu.be/0-S5a0eXPoc?si=kixqO4iBZW5iGlXM">Enalace 1 </a>
          </li>

          <li>
            {/* Enlace a la documentación oficial de React */}
            <a href="https://reactjs.org/">
              Enlace 2
            </a>
          </li>

          <li>
            {/* Enlace al repositorio oficial de React en GitHub */}
            <a href="https://github.com/facebook/react">
              Enlace 3
            </a>
          </li>
        </ul>

      </aside>
  
    </>
  )
}

// Exporta el componente para poder usarlo en otros archivos
export default Aside