"use client"

import { useFruitsStore } from '@/store/fruits';
import css from './Apple.module.css';
interface AppleProps{}
const Apple = ({ }: AppleProps) => {
    const appleCount = useFruitsStore(s => s.appleCount);
  return (
    <div className={css['apple']}>
      <p className={css['label']}>Apple: {appleCount}</p>
    </div>
  );
};

export default Apple;
