"use client"

import { useParams } from 'next/navigation';
import css from './CarDeleteBtn.module.css';

const CarDeleteBtn = () => {

    const params = useParams();

    const id = params.carId;

    const handleDelete = () => {
        console.log('Удалили', id);
    }
  return (
    <div className={css['carDeleteBtn']}>
      <button className={css['button']} type='button' onClick={handleDelete}>Yes</button>
    </div>
  );
};

export default CarDeleteBtn;
