import { getSongs } from '@/services/songsService';
import css from './page.module.css';
import Song from '@/components/Song/Song';

const Page = async () => {

    const response = await getSongs({})

  return (
    <div className={css['page']}>
      <ul>{response.items.map((song, i) => {
         return <li key={i}>
            <Song song={song}/>
         </li>
      })}</ul>
    </div>
  );
};

export default Page;