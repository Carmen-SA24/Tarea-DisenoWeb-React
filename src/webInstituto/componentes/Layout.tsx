import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header'; 
import Footer from './Pie'; 

const Layout = () => {
  return (
    // Usa un fragmento o un div para envolver todo
    <div className="d-flex flex-column min-vh-100">
      <Header />
      
      {/* Outlet renderiza el componente de la ruta actual (Home, Noticias, Slider) */}
      <main className="flex-grow-1">
        <Outlet />
      </main>
      
      <Footer />
    </div>
  );
};

export default Layout;