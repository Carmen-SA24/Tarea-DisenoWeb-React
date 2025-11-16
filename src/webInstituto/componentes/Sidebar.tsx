import React from 'react';
import { Autocomplete, TextField } from '@mui/material'; 
import heroesData from '../../assets/heroes.json'; 

// Definimos la estructura exacta del objeto JSON para eliminar el error rojo.
interface HeroOption {
  superhero: string;
  publisher: string; 
  alter_ego: string;
}

const youtubeEmbedUrl = "https://www.youtube.com/embed/t7iYc0yOUc8?si=SU8GPHYg84hbd8Fi"; 


// Filtramos solo los héroes de Marvel para cumplir con la tarea.
const marvelHeroes = (heroesData as HeroOption[])
    .filter(hero => hero.publisher === 'Marvel Comics');


const Sidebar = () => {
  return (
    <div className="p-3 border rounded bg-light">
      
      <h4>Selecciona un Héroe de Marvel</h4>
      <Autocomplete
        options={marvelHeroes} 
        // Usamos la propiedad 'superhero' para el texto visible.
        getOptionLabel={(option) => option.superhero || option.toString()}
        renderInput={(params) => <TextField {...params} label="Héroes" />}
        className="mb-4"
      />

      <h4>Video de YouTube</h4>
      <div className="ratio ratio-16x9">
        <iframe 
          src={youtubeEmbedUrl}
          title="Video de YouTube Destacado" 
          allowFullScreen
          className="rounded"
        ></iframe>
      </div>
    </div>
  );
};

export default Sidebar;