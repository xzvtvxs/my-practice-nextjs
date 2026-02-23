"use client"

import { useFruitsStore } from '@/store/fruits';
import css from './Peach.module.css';
interface PeachProps{}
const Peach = ({ }: PeachProps) => {
    const peachCount = useFruitsStore(s => s.peachCount);
  return (
    <div className={css['peach']}>
      <p className={css['label']}>Peach: {peachCount}</p>
    </div>
  );
};

export default Peach;
