"use client"

import { useUserLoginStore } from '@/store/loginStore';
import css from './LoginUserInfo.module.css';
interface LoginUserInfoProps{}
const LoginUserInfo = ({ }: LoginUserInfoProps) => {
    
    const user = useUserLoginStore(s => s.user);
  return (
    <div className={css['loginUserInfo']}>
          <p>{user?.name}</p>
    </div>
  );
};

export default LoginUserInfo;