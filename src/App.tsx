import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom'; 
import Web from './webInstituto/componentes/Web'; 
// Asegúrate de importar los estilos de Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css'; 
// Si tenías otros estilos globales, impórtalos aquí

function App() {
  return (
    <Router>
      <Web /> 
    </Router>
  );
}

export default App;