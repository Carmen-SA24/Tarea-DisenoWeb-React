import Carousel from 'react-bootstrap/Carousel';

function Slider() {
  return (
    <Carousel interval={1500}>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="/imagenes/alhambra.jpg"
          alt="Alhambra"
        />
        <Carousel.Caption>
          <h3>Alhambra</h3>
          <p>Disfruta de la impresionante Alhambra en Granada.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src="/imagenes/mezquita.webp"
          alt="Mezquita de Córdoba"
        />
        <Carousel.Caption>
          <h3>Mezquita de Córdoba</h3>
          <p>Un icono de la arquitectura andaluza.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src="/imagenes/sevilla.jpg"
          alt="Sevilla"
        />
        <Carousel.Caption>
          <h3>Sevilla</h3>
          <p>Conoce la belleza de Sevilla y su cultura.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default Slider;
