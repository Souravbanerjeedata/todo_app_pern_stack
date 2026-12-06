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

  const completedCount = todos.filter((todo) => todo.completed).length;
  const progress = todos.length ? Math.round((completedCount / todos.length) * 100) : 0;

  return (
    <main className="min-h-screen px-4 py-10 text-slate-800 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <header className="mb-8 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-200">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-violet-600 text-white shadow-lg shadow-violet-200">
              <MdOutlineDone size={24} />
            </span>
            <span className="text-lg font-bold tracking-tight text-slate-900">Daymark</span>
          </a>
          <span className="rounded-full border border-violet-100 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-violet-700 shadow-sm">Your daily list</span>
        </header>

        <section id="top" className="overflow-hidden rounded-[2rem] border border-white bg-white/90 shadow-[0_24px_80px_-28px_rgba(64,53,116,0.28)] backdrop-blur">
          <div className="bg-gradient-to-br from-violet-50 via-white to-indigo-50 px-6 py-8 sm:px-10 sm:py-10">
            <div className="mb-7 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-violet-600">A little progress, every day</p>
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Make today count<span className="text-violet-600">.</span></h1>
                <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">Keep your next steps clear and your focus on what matters.</p>
              </div>
              <div className="min-w-40 rounded-2xl border border-white bg-white/80 px-5 py-4 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Your progress</p>
                <p className="mt-1 text-2xl font-extrabold text-slate-900">{completedCount}<span className="ml-1 text-base font-semibold text-slate-400">/ {todos.length}</span></p>
                <p className="text-xs text-slate-500">tasks completed</p>
              </div>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-violet-100" role="progressbar" aria-label="Task completion" aria-valuenow={progress} aria-valuemin="0" aria-valuemax="100">
              <div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>
          </div>

          <div className="px-6 pb-8 pt-7 sm:px-10 sm:pb-10">
            {error && <div role="alert" className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">{error}</div>}
            <form onSubmit={onSubmitForm} className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="new-todo" className="sr-only">New task</label>
              <input
                id="new-todo"
                type="text"
                placeholder="What would you like to get done?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:ring-4 focus:ring-violet-100"
              />
              <button className="rounded-2xl bg-violet-600 px-6 py-4 text-sm font-bold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-violet-700 hover:shadow-violet-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-200 sm:px-7">Add task <span aria-hidden="true">＋</span></button>
            </form>

            <div className="mb-4 mt-9 flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-slate-500">Your tasks</h2>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">{todos.length} {todos.length === 1 ? "task" : "tasks"}</span>
            </div>

            {loading ? (
              <div className="rounded-2xl border border-dashed border-slate-200 py-12 text-center text-sm text-slate-500">Loading your tasks…</div>
            ) : todos.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-violet-200 bg-violet-50/50 px-6 py-12 text-center">
                <span className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-white text-2xl text-violet-500 shadow-sm">✦</span>
                <p className="font-semibold text-slate-700">A fresh start</p>
                <p className="mt-1 text-sm text-slate-500">Add your first task above and build some momentum.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {todos.map((todo) => (
                  <div key={todo.todo_id} className={`group rounded-2xl border px-4 py-4 transition sm:px-5 ${todo.completed ? "border-emerald-100 bg-emerald-50/50" : "border-slate-100 bg-white hover:border-violet-200 hover:shadow-md hover:shadow-violet-100/60"}`}>
                    {editingTodo === todo.todo_id ? (
                      <div className="flex flex-col gap-3 sm:flex-row">
                        <input
                          type="text"
                          aria-label="Edit task description"
                          value={editedText}
                          onChange={(e) => setEditedText(e.target.value)}
                          className="min-w-0 flex-1 rounded-xl border border-violet-200 bg-white px-4 py-3 text-sm outline-none focus:ring-4 focus:ring-violet-100"
                        />
                        <div className="flex gap-2">
                          <button type="button" aria-label="Save changes" onClick={() => saveEdit(todo.todo_id)} className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-500 text-white transition hover:bg-emerald-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-100"><TiTick size={22} /></button>
                          <button type="button" aria-label="Cancel editing" onClick={() => setEditingTodo(null)} className="grid h-11 w-11 place-items-center rounded-xl bg-slate-100 text-slate-500 transition hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-200"><IoCloseSharp size={20} /></button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          aria-label={todo.completed ? "Mark task incomplete" : "Mark task complete"}
                          onClick={() => toggleCompleted(todo.todo_id)}
                          className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-100 ${todo.completed ? "border-emerald-500 bg-emerald-500 text-white" : "border-slate-300 text-transparent hover:border-violet-500"}`}
                        >
                          {todo.completed && <MdOutlineDone size={16} />}
                        </button>
                        <span className={`min-w-0 flex-1 break-words text-sm font-medium ${todo.completed ? "text-slate-400 line-through" : "text-slate-700"}`}>{todo.description}</span>
                        <div className="flex shrink-0 gap-1 opacity-100 transition sm:opacity-60 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
                          <button type="button" aria-label="Edit task" onClick={() => { setEditingTodo(todo.todo_id); setEditedText(todo.description); }} className="grid h-9 w-9 place-items-center rounded-xl text-slate-400 transition hover:bg-violet-50 hover:text-violet-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-100"><MdEdit size={17} /></button>
                          <button type="button" aria-label="Delete task" onClick={() => deleteTodo(todo.todo_id)} className="grid h-9 w-9 place-items-center rounded-xl text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-100"><FaTrash size={14} /></button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
            <p className="mt-6 text-center text-xs text-slate-400">One step at a time. You’ve got this.</p>
          </div>
        </section>
      </div>
    </main>
  );
};

export default App;
