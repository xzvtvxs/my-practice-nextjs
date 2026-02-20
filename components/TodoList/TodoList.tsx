"use client"

import { useQuery } from '@tanstack/react-query';
import css from './TodoList.module.css';
import { getTodos } from '@/services/totosService';

const TodoList = () => {  
    const todosQuery = useQuery({
        queryKey: ['getTodos'],
        queryFn: () => getTodos({}),
    });

    const todos = todosQuery.data?.todos || [];
    console.log(todos);


  return (
    <div className={css['todoList']}>
      <ul>{todos.map((todo, i) => {
         return <li key={i}>
             <p>{todo.title} {todo.category}</p>
         </li>
      })}</ul>
    </div>
  );
};

export default TodoList;