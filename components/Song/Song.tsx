import { Song } from '@/types/songs';
import css from './Song.module.css';
import Link from 'next/link';
interface SongProps{
    song: Song,
}
const Song = ({ song }: SongProps) => {
  return (
    <div className={css['song']}>
          <Link href={`/songs/${song._id}`}>{song.artist} {song.title}</Link>
    </div>
  );
};

export default Song;