import TodoList from '@/components/TodoList/TodoList';
import css from './page.module.css';
import CreateTodoForm from '@/components/CreateTodoForm/CreateTodoForm';
interface PageProps{}
const Page = ({}:PageProps) => {
  return (
      <div className={css['page']}>
          <CreateTodoForm/>
          <TodoList />
    </div>
  );
};

export default Page;