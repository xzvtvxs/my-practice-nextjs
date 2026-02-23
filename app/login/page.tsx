import LoginForm from '@/components/LoginForm/LoginForm';
import css from './page.module.css';
import LoginUserInfo from '@/components/LoginUserInfo/LoginUserInfo';
interface PageProps{}
const Page = ({}:PageProps) => {
  return (
    <div className={css['page']}>
          <LoginForm />
          <LoginUserInfo/>
    </div>
  );
};

export default Page;