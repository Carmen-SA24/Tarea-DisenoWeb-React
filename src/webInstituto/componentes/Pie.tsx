import { FaTwitter, FaFacebook, FaInstagram } from 'react-icons/fa';

const Pie = () => {
  return (
    <footer className="bg-dark text-white text-center p-4 mt-5">
      <div className="container">
        <h5>Redes Sociales</h5>
        <div className="d-flex justify-content-center gap-3 fs-4">
          
          {/* FACEBOOK */}
          <a 
            href="https://www.facebook.com/p/Ies-Cura-Valera-100011212297789/?locale=es_ES" 
            className="text-white"
            target="_blank" 
            rel="noopener noreferrer"
          >
            <FaFacebook />
          </a>
          
          {/* YOUTUBE */}
          <a 
            href="https://www.youtube.com/@iescuravalerayoutube" 
            className="text-white"
            target="_blank" 
            rel="noopener noreferrer"
          >
            <FaTwitter />
          </a>
          
          {/* INSTAGRAM */}
          <a 
            href="https://www.instagram.com/ies_cura_valera/" 
            className="text-white"
            target="_blank" 
            rel="noopener noreferrer"
          >
            <FaInstagram />
          </a>
          
        </div>
        <p className="mt-3 mb-0">© {new Date().getFullYear()} IES CURA VALERA. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
};
export default Pie;