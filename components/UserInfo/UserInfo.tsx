"use client"

import { useUserStore } from '@/store/authStore';
import css from './UserInfo.module.css';
interface UserInfoProps{}
const UserInfo = ({ }: UserInfoProps) => {
    
    const user = useUserStore(s => s.user);

    return (
      
    <div className={css['userInfo']}>
      <p className={css['label']}>{user?.name ?? 'User is not authorized'}</p>
    </div>
  );
};

export default UserInfo;
