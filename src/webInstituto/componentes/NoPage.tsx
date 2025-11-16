import React from 'react';
import { Container } from 'react-bootstrap';

const NoPage = () => {
  return (
    <Container className="text-center my-5 py-5">
      
      {/* Muestra la imagen de error 404 (asumiendo que la imagen ya incluye el texto) */}
      <img 
        src="/imagenes/error.jpg" 
        alt="Página no encontrada" 
        className="img-fluid my-4 rounded shadow"
        style={{ maxWidth: '500px', height: 'auto' }} 
      />
      
      <p className="lead mt-4">
        Lo sentimos, la página que buscas no existe.
      </p>
      
      <p>
        Vuelve a la <a href="/">Página de Inicio</a>.
      </p>
    </Container>
  );
};

export default NoPage;