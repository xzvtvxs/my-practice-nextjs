"use client"

import { useParams } from 'next/navigation';
import css from './MovieDeleteBtn.module.css';


const MovieDeleteBtn = () => {
    
    const params = useParams();

    const id = params.movieId;

    const handleDelete = () => { 
        console.log('Удалили', id);
    };
  return (
    <div className={css['movieDeleteBtn']}>
      <button className={css['button']} type='button' onClick={handleDelete}>Yes</button>
    </div>
  );
};

export default MovieDeleteBtn;
