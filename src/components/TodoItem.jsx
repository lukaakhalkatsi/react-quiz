import { FaEdit, FaTrash } from "react-icons/fa";

export default function TodoItem({ todo, toggle, remove, edit }) {
  return (
    <div className="todo-item">
      <div className="todo-left">
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => toggle(todo.id)}
        />
        <span className={todo.done ? "strike" : ""}>{todo.text}</span>
      </div>

      <div>
        <FaEdit className="icon-btn" onClick={() => edit(todo)} />
        <FaTrash className="icon-btn" onClick={() => remove(todo.id)} />
      </div>
    </div>
  );
}
