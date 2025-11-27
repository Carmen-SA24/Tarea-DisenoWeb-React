import React from 'react';
import { Routes, Route, useParams } from 'react-router-dom';

import Layout from './Layout';
import Home from './Home';
import NoPage from './NoPage';
import Noticias from './Noticias';
import SliderPage from './SliderPage';

const AVATAR_COLORS = ['#3F51B5', '#009688', '#FF9800', '#F44336', '#9C27B0', '#03A9F4'];

function AvatarRouteComponent() {
  const params = useParams();
  const nombreUsuario = params.nombre;
  let avatarAMostrar = null;
  let textoAdicional = null;

  if (nombreUsuario && nombreUsuario.trim().length > 0) {
    const nombreLimpio = nombreUsuario.trim().toLowerCase();
    const partes = nombreLimpio.split(/\s+/).filter(p => p.length > 0);

    const iniciales = partes.length >= 2
      ? partes[0][0].toUpperCase() + partes[1][0].toUpperCase()
      : partes.length > 0 ? partes[0][0].toUpperCase() : '';

    const primerCharCode = nombreLimpio.charCodeAt(0);
    const colorFondo = AVATAR_COLORS[primerCharCode % AVATAR_COLORS.length];

    avatarAMostrar = (
      <div style={{
        width: '80px', height: '80px', borderRadius: '50%',
        backgroundColor: colorFondo, color: 'white', fontWeight: 'bold',
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        fontSize: '30px', margin: '20px auto'
      }}>
        {iniciales}
      </div>
    );

    // <-- TEXTO FINAL Y LIMPIO: Sin asteriscos y sin coma después de Bienvenido/a -->
    textoAdicional = (
      <p style={{ marginTop: '20px', fontSize: '1.1em', color: '#555' }}>
        Bienvenido/a "{nombreUsuario}" a tu página personalizada.
      </p>
    );

  } else {
    avatarAMostrar = (
      <div style={{ textAlign: 'center' }}>?</div>
    );
    textoAdicional = (
      <p style={{ marginTop: '20px', fontSize: '1.1em', color: '#888' }}>
        Introduce tu nombre en la URL para ver tu avatar y tu mensaje de bienvenida.
      </p>
    );
  }

  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1>Usuario: {nombreUsuario || "Invitado"}</h1>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
        {avatarAMostrar}
      </div>

      {textoAdicional}
    </div>
  );
}


const Web = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>

        <Route index element={<Home />} />

        <Route path="fotos" element={<SliderPage />} />

        <Route path="noticias" element={<Noticias />} />

        <Route path="contactos" element={<NoPage />} />

        <Route path=":nombre" element={<AvatarRouteComponent />} />

        <Route path="*" element={<NoPage />} />

      </Route>
    </Routes>
  );
};

export default Web;