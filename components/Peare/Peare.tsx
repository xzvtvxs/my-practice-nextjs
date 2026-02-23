"use client"

import { useFruitsStore } from '@/store/fruits';
import css from './Peare.module.css';
interface PeareProps{}
const Peare = ({ }: PeareProps) => {
    const peareCount = useFruitsStore(s => s.peareCount)
  return (
    <div className={css['peare']}>
      <p className={css['label']}>Peare: {peareCount}</p>
    </div>
  );
};

export default Peare;
