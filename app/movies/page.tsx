import { getAllMovies } from '@/services/movieService';
import css from './page.module.css';
import Movie from '@/components/Movie/Movie';

const Page = async () => {
    const response = await getAllMovies({});

    return (
    <div className={css['page']}>
      <ul>{response.items.map((movie, i) => {
         return <li key={i}>
            <Movie movie={movie}/>
         </li>
      })}</ul>
    </div>
  );
};

export default Page;