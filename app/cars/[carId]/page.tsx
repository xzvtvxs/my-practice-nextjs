import { getCarId } from '@/services/carsService';
import css from './page.module.css';
import Link from 'next/link';
interface PageProps{
  params: Promise<{ carId: string}>
}
const Page = async ({ params }: PageProps) => {
  
  const { carId } = await params;

  const response = await getCarId(carId);

  const car = response.item;
  console.log(car);
  return (
    <div className={css['page']}>
      <h1>{car.model}</h1>
      <p>{car.description}</p>
      <Link href={`/cars/${car._id}/edit`}>Edit</Link>
      <Link href={`/cars/${car._id}/delete`}>delete</Link>
    </div>
  );
};

export default Page;