"use client"

import { useState } from 'react';
import css from './Counter.module.css';

const Counter = () => {

    const [value, setValue] = useState(0);

    const handleIncrementClick = () => {
        setValue(value + 1);
    }

    const handleDecrementClick = () => {
        setValue(value - 1);
    }
  return (
    <div className={css['counter']}>
          <button className={css['button']} type='button' onClick={handleIncrementClick}>+</button>
          <p className={css['value']}>{value}</p>
      <button className={css['button']} type='button' onClick={handleDecrementClick}>-</button>
    </div>
  );
};

export default Counter;
