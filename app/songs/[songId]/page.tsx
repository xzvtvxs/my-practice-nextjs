import { getSongId } from '@/services/songsService';
import css from './page.module.css';
import Link from 'next/link';
interface PageProps{
    params: Promise<{ songId: string}>
}
const Page = async ({ params }: PageProps) => {
    
    const { songId } = await params;

    const response = await getSongId(songId);

    const song = response.item


  return (
    <div className={css['page']}>
          <h1>{song.title}</h1>
          <p>{song.artist}</p>
          <Link href={`/songs/${song._id}/edit`}>Edit</Link>
          <Link href={`/songs/${song._id}/delete`}>Delete</Link>
    </div>
  );
};

export default Page;