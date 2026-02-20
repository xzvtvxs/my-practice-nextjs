import css from './page.module.css';
import { getAllCars } from '@/services/carsService';
import Car from '@/components/Car/Car';


const Page = async () => {
    const response = await getAllCars({});


  return (
    <div className={css['page']}>
      <ul>{response.items.map((car, i) => {
         return <li key={i}>
             <Car car={car} />
         </li>
      })}</ul>
    </div>
  );
};

export default Page;