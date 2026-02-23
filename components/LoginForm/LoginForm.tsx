"use client"

import { useUserLoginStore } from '@/store/loginStore';
import css from './LoginForm.module.css';
import { login } from '@/services/auth';
interface LoginFormProps{}
const LoginForm = ({ }: LoginFormProps) => {
    
    const setUser = useUserLoginStore(s => s.setUser);

    const handleSubmit = async (formData: FormData) => {
        const emailValue = formData.get('email') as string;
        const passwordValue = formData.get('password') as string;

        const allValue = {
            email: emailValue,
            password: passwordValue,
        }

        const result = await login(allValue);

        setUser(result.user);
    }
  return (
    <div className={css['loginForm']}>
          <form action={handleSubmit}>
              <input type='text' name='email' placeholder='email'/>
              <input type='text' name='password' placeholder='password' />
              <button type='submit'>Login</button>
      </form>
    </div>
  );
};

export default LoginForm;

