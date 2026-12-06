import { useEffect, useState } from "react";
import axios from "axios";
import { MdOutlineDone } from "react-icons/md";
import { FaTrash } from "react-icons/fa";
import { MdEdit } from "react-icons/md";
import { TiTick } from "react-icons/ti";
import { IoCloseSharp } from "react-icons/io5";

const App = () => {
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);
  const [editedText, setEditedText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    getTodos();
  }, []);

  const getTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await axios.get("http://localhost:5000/todos");
      setTodos(res.data);
      console.log(res.data);
    } catch (err) {
      console.log(err.message);
      setError("Failed to fetch todos. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const saveEdit = async (id) => {
    try {
      setError(null);

      await axios.put(`http://localhost:5000/todos/${id}`, {
        description: editedText,
      });
      setEditingTodo(null);
      setEditedText("");
      setTodos(
        todos.map((todo) =>
          todo.todo_id === id
            ? { ...todo, description: editedText, completed: false }
            : todo,
        ),
      );
    } catch (err) {
      console.log(err.message);
      setError("Failed to update todo. Please try again later.");
    }
  };

  const onSubmitForm = async (e) => {
    e.preventDefault();
    if (!description.trim()) return;
    try {
      setError(null);
      const res = await axios.post("http://localhost:5000/todos", {
        description,
        completed: false,
      });
      setTodos([...todos, res.data]);
      setDescription("");
    } catch (err) {
      console.log(err.message);
      setError("Failed to add todo. Please try again later.");
    }
  };

  const deleteTodo = async (id) => {
    try {
      setError(null);
      await axios.delete(`http://localhost:5000/todos/${id}`);
      setTodos(todos.filter((todo) => todo.todo_id !== id));
    } catch (err) {
      console.log(err.message);
      setError("Failed to delete todo. Please try again later.");
    }
  };

  const toggleCompleted = async (id) => {
    try {
      setError(null);
      const todo = todos.find((todo) => todo.todo_id === id);
      await axios.put(`http://localhost:5000/todos/${id}`, {
        description: todo.description,
        completed: !todo.completed,
      });
      setTodos(
        todos.map((todo) =>
          todo.todo_id === id ? { ...todo, completed: !todo.completed } : todo,
        ),
      );
    } catch (err) {
      console.log(err.message);
      setError("Failed to update todo. Please try again later.");
    }
  };

  return (
    <div>
      <div>
        <h1>Todo App</h1>
        {error && <div>{error} </div>}
        <form onSubmit={onSubmitForm}>
          <input
            type="text"
            placeholder="What needs to be done?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
          <button>Add task</button>
        </form>
        <div>
          {loading ? (
            <div>
              <p>Loading tasks...</p>
            </div>
          ) : todos.length === 0 ? (
            <p>No tasks available, add a task.</p>
          ) : (
            <div>
              {todos.map((todo) => (
                <div key={todo.todo_id}>
                  {editingTodo === todo.todo_id ? (
                    <div>
                      <input
                        type="text"
                        value={editedText}
                        onChange={(e) => setEditedText(e.target.value)}
                      />
                      <div>
                        <button onClick={() => saveEdit(todo.todo_id)}>
                          <TiTick />
                        </button>
                        <button onClick={() => setEditingTodo(null)}>
                          <IoCloseSharp />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleCompleted(todo.todo_id)}
                        className={`shrink-0 h-6 w-6 border-2 rounded-full flex items-center justify-center ${todo.completed ? "bg-green-500 border-green-500 text-white" : "border-gray-300 hover:border-blue-400"}`}
                      >
                        {todo.completed && <MdOutlineDone size={16} />}
                      </button>
                      <span>{todo.description}</span>
                      <div>
                        <button
                          onClick={() => {
                            setEditingTodo(todo.todo_id);
                            setEditedText(todo.description);
                          }}
                        >
                          <MdEdit />
                        </button>
                        <button onClick={() => deleteTodo(todo.todo_id)}>
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
