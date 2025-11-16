import React from 'react';
import { Container } from 'react-bootstrap';

const Noticias = () => {
  return (
    <Container className="my-5">
      <h2 className="mb-4">Noticia Destacada: X Concurso Indalmat</h2>
      
      <div className="p-4 border rounded bg-light">
        
        <p>
          El pasado viernes 10 de Octubre, 15 alumnos y alumnas de 4°ESO y 1° Bachillerato del IES Cura Valera, 
          acompañados de nuestra profesora Dª Rocío Sánchez Alcalde, participaron en el X Concurso Indalmat, 
          organizado por la Universidad de Almería (UAL). Este concurso, que reúne a estudiantes de distintos centros, 
          tiene como objetivo fomentar el interés por las matemáticas y el pensamiento lógico y creativo.
        </p>

        <p>
          El IES Cura Valera ha sido uno de los premiados y el próximo 18 de noviembre se entregarán los Premios en la UAL. 
          Serán tres categorías: 4° de ESO y 1° y 2° de Bachillerato, con 10 premiados en cada una de ellas. 
          Los 19 centros educativos cuyos estudiantes han resultado premiados son: IES Abdera, IES Alborán Manuel Cáliz, 
          IES Alyanub, IES Azcona, IES Carmen de Burgos, IES Cura Valera, IES Maestro Padilla, IES Las Marinas, 
          IES Mediterráneo (Garrucha), IES La Mojonera, IES Nuevo (Las Salinas), IES Palmeral, IES Sierra de Gádor, 
          Colegio Agave, Colegio Altaduna, Colegio Diocesano, Colegio Novaschool, Colegio Saladares, Colegio SEK Alborán.
        </p>

        <p>
          Desde el IES CURA VALERA nos gustaría en primer lugar felicitar a todos los responsables por la organización 
          del X Concurso Indalmat. Además, nos complace informar de que nuestra alumna Ariadna Azor Gabaldón de 4° de la ESO 
          ha quedado entre los finalistas, siendo la entrega de premios el próximo 18 de noviembre en la Universidad de Almería. 
          ¡Enhorabuena! ¡Estamos muy orgullosos de vosotros!
        </p>
      </div>
      
    </Container>
  );
};

export default Noticias;