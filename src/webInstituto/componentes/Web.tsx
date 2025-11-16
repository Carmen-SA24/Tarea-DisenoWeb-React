import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './Layout'; 
import Home from './Home'; 
import NoPage from './NoPage'; 
import Noticias from './Noticias';
import SliderPage from './SliderPage'; 

const Web = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        
        <Route index element={<Home />} />
        
        <Route path="fotos" element={<SliderPage />} />
        
        <Route path="noticias" element={<Noticias />} />
        
        <Route path="contactos" element={<NoPage />} />
        
        <Route path="*" element={<NoPage />} />
        
      </Route>
    </Routes>
  );
};

export default Web;