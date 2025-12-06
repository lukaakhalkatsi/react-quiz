import { useState } from "react";
import Header from "./components/Header";
import TodoItem from "./components/TodoItem";
import AddModal from "./components/AddModal";
import { ThemeProvider } from "./context/ThemeContext";
import IMAGE from "./assets/detective.png";

export default function App() {
  const [todos, setTodos] = useState([]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // all | active | completed
  const [modalOpen, setModalOpen] = useState(false);
  const [editTodo, setEditTodo] = useState(null);

  // Toggle completed state
  const toggleTodo = (id) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  // Delete todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  // Add or edit todo
  const saveTodo = (text) => {
    if (editTodo) {
      // Edit
      setTodos(todos.map((t) => (t.id === editTodo.id ? { ...t, text } : t)));
      setEditTodo(null);
    } else {
      // Add new
      setTodos([...todos, { id: Date.now(), text, done: false }]);
    }
    setModalOpen(false);
  };

  // FILTER + SEARCH LOGIC
  const filteredTodos = todos
    .filter((t) => t.text.toLowerCase().includes(search.toLowerCase()))
    .filter((t) => {
      if (filter === "active") return !t.done;
      if (filter === "completed") return t.done;
      return true;
    });

  return (
    <ThemeProvider>
      <div className="container">
        <h1>TODO LIST</h1>

        <Header
          search={search}
          setSearch={setSearch}
          filter={filter}
          setFilter={setFilter}
        />

        {/* LIST OR EMPTY STATE */}
        <div className="todo-list">
          {filteredTodos.length === 0 ? (
            <div className="empty-box">
              <img src={IMAGE} alt="empty" />
              <p>Empty...</p>
            </div>
          ) : (
            filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                toggle={toggleTodo}
                remove={deleteTodo}
                edit={(t) => {
                  setEditTodo(t);
                  setModalOpen(true);
                }}
              />
            ))
          )}
        </div>

        {/* FLOATING + BUTTON */}
        <div
          className="floating-btn"
          onClick={() => {
            setEditTodo(null);
            setModalOpen(true);
          }}
          style={{
            marginRight: "400px",
          }}
        >
          +
        </div>

        {/* MODAL */}
        {modalOpen && (
          <AddModal
            close={() => {
              setEditTodo(null);
              setModalOpen(false);
            }}
            save={saveTodo}
            selected={editTodo}
          />
        )}
      </div>
    </ThemeProvider>
  );
}
