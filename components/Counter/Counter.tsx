"use client"

import { useFruitsStore } from '@/store/fruits';
import css from './Counter.module.css';
interface CounterProps{}
const Counter = ({ }: CounterProps) => {
  
  const appleIncrement = useFruitsStore(s => s.appleIncrement);
  const appleDecrement = useFruitsStore(s => s.appleDecrement);

  const peachIncremenet = useFruitsStore(s => s.peachIncrement);
  const peachDecrement = useFruitsStore(s => s.peachDecrement);

  const peareIncrement = useFruitsStore(s => s.peareIncrement);
  const peareDecrement = useFruitsStore(s => s.peareDecrement);
  return (
    <div className={css['counter']}>
      <div className={css['row']}>
        <button className={css['button']} type='button' onClick={() => appleIncrement()}>Apple +</button>
        <button className={css['button']} type='button' onClick={() => appleDecrement()}>Apple -</button>
      </div>
      <div className={css['row']}>
        <button className={css['button']} type='button' onClick={() => peachIncremenet()}>Peach +</button>
        <button className={css['button']} type='button' onClick={() => peachDecrement()}>Peach -</button>
      </div>
      <div className={css['row']}>
        <button className={css['button']} type='button' onClick={() => peareIncrement()}>Peare +</button>
        <button className={css['button']} type='button' onClick={() => peareDecrement()}>Peare -</button>
      </div>
    </div>
  );
};

export default Counter;
