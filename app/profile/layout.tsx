import Sidebar from '@/components/Sidebar/Sidebar';
import css from './profile.module.css';
interface LayoutProps{
    children: React.ReactNode;
}
const Layout = ({ children }: LayoutProps) => {
    
  return (
      <div className={css['layout']}>
          <Sidebar/>
        {children}
    </div>
  );
};

export default Layout;