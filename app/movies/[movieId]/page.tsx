import { getMovieId } from '@/services/movieService';
import css from './page.module.css';
import Link from 'next/link';
interface PageProps{
    params: Promise<{movieId: string}>
}
const Page = async ({params}: PageProps) => {
    
    const { movieId } = await params;

    const response = await getMovieId(movieId);

    const movie = response.item;
    console.log(movie);
    

  return (
    <div className={css['page']}>
          <h1>{movie.title}</h1>
          <p>{movie.director}</p>
          <Link href={`/movies/${movie._id}/edit`}>Edit</Link>
          <Link href={`/movies/${movie._id}/delete`}>Delete</Link>
    </div>
  );
};

export default Page;
