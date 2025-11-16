import React from 'react';
import { Card as BootstrapCard, Button } from 'react-bootstrap'; 

interface CardProps {
  title: string;
  text: string;
  styleClass: string;
  imageSrc: string;
}

const Card: React.FC<CardProps> = ({ title, text, styleClass, imageSrc }) => {
  return (
    <BootstrapCard className={`h-100 shadow-sm ${styleClass}`}>
      
      {imageSrc && (
        <BootstrapCard.Img 
          variant="top" 
          src={imageSrc} 
          className="w-100" // Añadido: Ocupa el 100% del ancho
          style={{ objectFit: 'cover' }} // Corregido: Se elimina la altura fija
        />
      )}
      
      <BootstrapCard.Body>
        <BootstrapCard.Title>{title}</BootstrapCard.Title> 
        <BootstrapCard.Text>{text}</BootstrapCard.Text> 
        
        <div className="d-flex justify-content-between align-items-center mt-3">
          <Button variant={styleClass.includes('text-white') ? "outline-light" : "primary"}>
            Ver detalle
          </Button>
        </div>
      </BootstrapCard.Body>
    </BootstrapCard>
  );
}

export default Card;