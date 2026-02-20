"use client"

import { useMutation, useQueryClient } from '@tanstack/react-query';
import css from './CreateTodoForm.module.css';
import { CreateTodoBody } from '@/types/todos';
import { createTodo } from '@/services/totosService';
import { title } from 'process';

const CreateTodoForm = () => {

    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationKey: ['createTodo'],
        mutationFn: (body: CreateTodoBody) => createTodo(body),
        onSuccess: () => { 
            queryClient.invalidateQueries({
                queryKey: ['getTodos']
            })
        },
    })

    const handleSubmit = (formData: FormData) => {
        const titleValue = formData.get('title') as string;
        const descriptionValue = formData.get('description') as string;

        const allValue = {
            title: titleValue,
            description: descriptionValue,
        }

        mutation.mutate(allValue);
    }

  return (
    <div className={css['createTodoForm']}>
          <form action={handleSubmit}>
              <input type='text' name='title'/>
              <input type='text' name='description' />
              <button type='sumbit'>Submit</button>
      </form>
    </div>
  );
};

export default CreateTodoForm;

