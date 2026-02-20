import { getCarId } from '@/services/carsService';
import css from './page.module.css';
import CarDeleteBtn from '@/components/CarDeleteBtn/CarDeleteBtn';
import Link from 'next/link';
interface PageProps{
  params: Promise<{ carId: string }>,
}

const Page = async ({ params }: PageProps) => {
  const { carId } = await params;

  const response = await getCarId(carId);

  const car = response.item;
  console.log(car);

  return (
    <div className={css['page']}>
      <p>Вы действительно хотите удалить {car.model}</p>
      <CarDeleteBtn />
      <Link href={`/cars/${car._id}`}>No</Link>
    </div>
  );
};

export default Page;