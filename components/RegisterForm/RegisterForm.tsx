'use client'

import { register } from '@/services/auth';
import css from './RegisterForm.module.css';
import { useUserStore } from '@/store/authStore';
interface RegisterFormProps{}
const RegisterForm = ({ }: RegisterFormProps) => {

    const setUser = useUserStore(s => s.setUser);  
    
    const handleSubmit = async (formData: FormData) => {
        const emailValue = formData.get('email') as string;
        const nameValue = formData.get('name') as string;
        const passwordValue = formData.get('password') as string;

        const allValue = {
            email: emailValue,
            name: nameValue,
            password: passwordValue,
        }

        const result = await register(allValue);

        setUser(result.user); 
        
    }



  return (
    <div className={css['registerForm']}>
      <form className={css['form']} action={handleSubmit}>
        <input className={css['input']} type='text' name='email' placeholder='Email' />
        <input className={css['input']} type='text' name='name' placeholder='Name' />
        <input className={css['input']} type='password' name='password' placeholder='Password' />
        <button className={css['button']} type='submit'>Submit</button>
      </form>
    </div>
  );
};

export default RegisterForm;

