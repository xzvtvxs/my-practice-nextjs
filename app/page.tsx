import Counter from '@/components/Counter/Counter';
import css from './page.module.css';
import Apple from '@/components/Apple/Apple';
import Peach from '@/components/Peach/Peach';
import Peare from '@/components/Peare/Peare';
import AllCount from '@/components/AllCount/AllCount';
interface PageProps{}
const Page = ({}:PageProps) => {
  return (
    <div className={css['page']}>
      <Counter />
      <Apple />
      <Peach />
      <Peare />
      <AllCount/>
    </div>
  );
};

export default Page;