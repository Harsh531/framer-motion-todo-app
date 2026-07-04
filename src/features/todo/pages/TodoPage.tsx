
import TodoForm from '../components/TodoForm'
import TodoStats from '../components/TodoStats'
import TodoList from '../components/TodoList'
import TodoToolbar from '../components/TodoToolbar'

export default function TodoPage() {
    return (
        <section className="mx-auto max-w-2xl flex flex-col gap-4 space-y-8">

            <div className="flex flex-col md:flex-row gap-4">

                <div className="flex flex-col gap-4 border p-2 rounded-xl">
                    <TodoStats />

                    <TodoForm />

                    <TodoToolbar />
                </div>

                <div className="flex gap-4">
                    <TodoList />
                </div>

            </div>

        </section>
    )
}
