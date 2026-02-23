import RegisterForm from '@/components/RegisterForm/RegisterForm';
import css from './page.module.css';
import UserInfo from '@/components/UserInfo/UserInfo';
interface PageProps{}
const Page = ({}:PageProps) => {
  return (
    <div className={css['page']}>
          <RegisterForm />
          <UserInfo/>
    </div>
  );
};

export default Page;