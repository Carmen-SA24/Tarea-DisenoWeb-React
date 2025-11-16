import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { NavLink } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibrary';
import PhoneIcon from '@mui/icons-material/Phone';
import NewspaperIcon from '@mui/icons-material/Newspaper';
import estilos from './header.module.css';


function Header() {
  return (
    <>
      <header className={estilos.header}>
        <Container className="text-center text-light d-flex flex-column justify-content-center align-items-center h-100">
          <h1 className="display-5 text-warning fw-bold">IES Cura Valera </h1>
          <p className="lead text-warning fw-bold">Desarrollo Web con React y Bootstrap</p>
        </Container>
      </header>
      <Navbar bg="dark" variant="dark" expand="lg" className="shadow-sm">
        <Container>
          <Navbar.Brand />

          <Navbar.Toggle aria-controls="navbar-nav" />

          <Navbar.Collapse id="navbar-nav" className="w-100 justify-content-center">

            <Nav>

              <Nav.Link as={NavLink} to="/" end className="d-flex align-items-center me-3">
                <HomeIcon className="me-1" fontSize="small" />Inicio
              </Nav.Link>

              <Nav.Link as={NavLink} to="/fotos" className="d-flex align-items-center me-3">
                <PhotoLibraryIcon className="me-1" fontSize="small" />Fotos
              </Nav.Link>

              <Nav.Link as={NavLink} to="/contactos" className="d-flex align-items-center me-3">
                <PhoneIcon className="me-1" fontSize="small" />Contactos
              </Nav.Link>

              <Nav.Link as={NavLink} to="/noticias" className="d-flex align-items-center">
                <NewspaperIcon className="me-1" fontSize="small" />Noticias
              </Nav.Link>

            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}

export default Header;