import { TodoItem } from "./TodoItem";

export function TodoList({ todos, toggleTodo, deleteTodo }) {
  return (
    <>
    <ul className="list">
    
    <p className="nadica">{todos.length === 0 && "Nadica pra fazer! :)"}</p>

      {todos.map(todo => {
        return (
            <>
            <TodoItem
                {...todo}
                key={todo.id}
                toggleTodo={toggleTodo}
                deleteTodo={deleteTodo}
            />
            </>
        )
      })}
    </ul>
    </>
  )
}