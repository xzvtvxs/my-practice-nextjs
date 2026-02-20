import { Car } from '@/types/cars';
import css from './Car.module.css';
import Link from 'next/link';
interface CarProps{
  car: Car,
}
const Car = ({car}:CarProps) => {
  return (
    <div className={css['car']}>
      <Link className={css['primaryLink']} href={`/cars/${car._id}`}>{car.model} {car.price}</Link>
      <div className={css['actions']}>
        <Link className={`${css['action']} ${css['edit']}`} href={`/cars/${car._id}/edit`}>Edit</Link>
        <Link className={`${css['action']} ${css['delete']}`} href={`/cars/${car._id}/delete`}>Delete</Link>
      </div>
    </div>
  );
};

export default Car;
