import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Card from './Card'; 
import Sidebar from './Sidebar'; 
import Slider from './Slider'; 


const cardsData = [
  { 
    id: 1, 
    title: 'Bootstrap Cards', 
    text: 'Estilo y datos pasados por props.', 
    styleClass: 'bg-primary text-white',
    imageSrc: '/imagenes/react.jpg' 
  },
  { 
    id: 2, 
    title: 'Material-UI', 
    text: 'Select Autocomplete y Youtube.', 
    styleClass: 'bg-success text-white',
    imageSrc: '/imagenes/react.jpg' 
  },
  { 
    id: 3, 
    title: 'Estructura Web', 
    text: 'Uso de Header, Footer y Rutas.', 
    styleClass: 'bg-warning',
    imageSrc: '/imagenes/react.jpg' 
  },
];


const Home = () => {
  return (
    <Container fluid className="my-5">
      <Row>
          
        <Col md={8}>
          <section className="p-3">
            <h2 className="mb-4">Componentes de la Tarea</h2>

            <Row xs={1} md={3} className="g-4 mb-5">
              {cardsData.map(card => (
                <Col key={card.id}>
                  <Card 
                    title={card.title} 
                    text={card.text} 
                    styleClass={card.styleClass} 
                    imageSrc={card.imageSrc} 
                  />
                </Col>
              ))}
            </Row>

            {/* CORRECCIÓN: Se renderiza el Slider completo en el Home */}
            <div className="bg-light p-4 border rounded" id="fotos-slider">
              <h3 className="mb-3 text-center">Galería de Fotos de Andalucía</h3>
              <Slider />
            </div>
          </section>
        </Col>

        <Col md={4}>
          <aside>
            <Sidebar /> 
          </aside>
        </Col>
      </Row>
    </Container>
  );
};

export default Home;