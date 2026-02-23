"use client"

import { useFruitsStore } from '@/store/fruits';
import css from './AllCount.module.css';
interface AllCountProps{}
const AllCount = ({ }: AllCountProps) => {
    
    const appleCount = useFruitsStore(s => s.appleCount);
    const peachCount = useFruitsStore(s => s.peachCount);
    const peareCount = useFruitsStore(s => s.peareCount);


  return (
    <div className={css['allCount']}>
      <p className={css['label']}>Total: {appleCount + peachCount + peareCount}</p>
    </div>
  );
};

export default AllCount;
