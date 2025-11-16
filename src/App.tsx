import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom'; 
import Web from './webInstituto/componentes/Web'; 
import 'bootstrap/dist/css/bootstrap.min.css'; 

function App() {
  return (
    <Router>
      <Web /> 
    </Router>
  );
}

export default App;