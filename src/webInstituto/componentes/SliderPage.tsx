import React from 'react';
import { Container } from 'react-bootstrap';
import Slider from './Slider';

const SliderPage = () => (
  // CORRECCIÓN: Usar Container sin 'fluid' ni padding extra, para un ancho estándar y centrado.
  <Container className="my-5"> 
    <Slider />
  </Container>
);

export default SliderPage;