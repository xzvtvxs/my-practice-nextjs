

import { getMovieId } from '@/services/movieService';
import css from './page.module.css';
import Link from 'next/link';
import MovieDeleteBtn from '@/components/MovieDeleteBtn/MovieDeleteBtn';
interface PageProps{
  params: Promise<{ movieId: string }>;
}
const Page = async ({ params }: PageProps) => {
  
  const { movieId } = await params;
  
  const response = await getMovieId(movieId);

  const movie = response.item;
    console.log(movie);

  return (
    <div className={css['page']}>
      <p>Вы действыительно хотите удалить {movie.title}</p>
      <MovieDeleteBtn/>
      <Link href={`/movies/${movie._id}`}>No</Link>
    </div>
  );
};

export default Page;