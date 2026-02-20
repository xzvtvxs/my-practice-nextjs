import Counter from '@/components/Counter/Counter';
import css from './page.module.css';
const Page = () => {
  return (
    <div className={css['page']}>
      <Counter/>
    </div>
  );
};

export default Page;
