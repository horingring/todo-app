import { Header } from '@/widgets/header';
import { TodoListWidget } from '@/widgets/todo-list';

export default function TodosPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-2xl mx-auto px-4 py-6">
        <TodoListWidget />
      </main>
    </div>
  );
}
