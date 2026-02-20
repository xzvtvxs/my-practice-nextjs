import Link from 'next/link';
import css from './Sidebar.module.css';
const Sidebar = () => {
  return (
    <div className={css['sidebar']}>
      <Link className={css['link']} href={'/profile/notification'}>Notification</Link>
      <Link className={css['link']} href={'/profile/avatar'}>Avatar</Link>
      <Link className={css['link']} href={'/profile/settings'}>Settings</Link>
    </div>
  );
};

export default Sidebar;

