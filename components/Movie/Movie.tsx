import { Movie } from '@/types/movies';
import css from './Movie.module.css';
import Link from 'next/link';
interface MovieProps{
    movie: Movie, 
}
const Movie = ({movie}:MovieProps) => {
  return (
    <div className={css['movie']}>
          <Link className={css['primaryLink']} href={`/movies/${movie._id}`}>{movie.director} {movie.rating}</Link>
          <div className={css['actions']}>
            <Link className={`${css['action']} ${css['edit']}`} href={`/movies/${movie._id}/edit`}>Edit</Link>
            <Link className={`${css['action']} ${css['delete']}`} href={`/movies/${movie._id}/delete`}>Delete</Link>
          </div>
    </div>
  );
};

export default Movie;
