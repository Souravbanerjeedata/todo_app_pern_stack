# Daymark – PERN Stack Todo App

A clean, modern full-stack todo application built with the **PERN stack** (PostgreSQL, Express, React, Node.js).  
Named **Daymark**, it helps you keep daily tasks clear and track your progress with a beautiful, responsive UI.

![Daymark Preview](preview.png)

## Features

- ✅ Create, read, update, and delete todos
- 🔄 Mark tasks as complete / incomplete
- 📊 Live progress tracker (completed vs total tasks)
- ✏️ Inline editing of task descriptions
- 🎨 Modern, responsive UI with Tailwind CSS
- ⚡ Fast frontend powered by Vite + React 19
- 🗄️ PostgreSQL database with Express REST API
- 🌐 CORS-enabled backend ready for local development

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 19, Vite, Tailwind CSS, Axios, React Icons |
| Backend    | Node.js, Express 5, CORS            |
| Database   | PostgreSQL (`pg` driver)            |
| Tooling    | Nodemon (dev), Oxlint               |

## Project Structure

```
todo_app_pern_stack/
├── backend/
│   ├── routes/
│   │   └── todos.js      # CRUD routes
│   ├── db.js             # PostgreSQL connection pool
│   ├── index.js          # Express server entry
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx       # Main application component
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── preview.png
└── .gitignore
```

## Prerequisites

- Node.js (v18 or higher recommended)
- PostgreSQL installed and running locally
- npm or yarn

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/Souravbanerjeedata/todo_app_pern_stack.git
cd todo_app_pern_stack
```

### 2. Database Setup

1. Create a PostgreSQL database named `tododb`:

```sql
CREATE DATABASE tododb;
```

2. Connect to the database and create the `todo` table:

```sql
CREATE TABLE todo (
  todo_id SERIAL PRIMARY KEY,
  description VARCHAR(255) NOT NULL,
  completed BOOLEAN DEFAULT FALSE
);
```

3. Update the connection credentials in `backend/db.js` if needed (default values are shown below):

```js
const pool = new Pool({
  user: "postgres",
  password: "password",
  host: "localhost",
  port: 5432,
  database: "tododb",
});
```

### 3. Backend Setup

```bash
cd backend
npm install
npm run dev          # starts with nodemon on http://localhost:5000
# or
npm start            # production start
```

The API will be available at `http://localhost:5000/todos`.

### 4. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev          # starts Vite dev server (usually http://localhost:5173)
```

Open the URL shown in the terminal to use the app.

## API Endpoints

| Method | Endpoint          | Description              |
|--------|-------------------|--------------------------|
| GET    | `/todos`          | Get all todos            |
| POST   | `/todos`          | Create a new todo        |
| PUT    | `/todos/:id`      | Update a todo            |
| DELETE | `/todos/:id`      | Delete a todo            |

### Example Request Bodies

**Create / Update**
```json
{
  "description": "Buy groceries",
  "completed": false
}
```

## Screenshots

![Daymark Preview](preview.png)

## Development Notes

- Frontend communicates with the backend at `http://localhost:5000`.
- Make sure both servers are running simultaneously.
- The UI includes loading states, error handling, and smooth transitions.
- Progress percentage is calculated client-side based on completed tasks.

## Scripts

### Backend
- `npm run dev` – Start with Nodemon (auto-reload)
- `npm start` – Start the production server

### Frontend
- `npm run dev` – Start Vite development server
- `npm run build` – Build for production
- `npm run preview` – Preview production build
- `npm run lint` – Run Oxlint

## License

This project is open source and available under the [ISC License](LICENSE).

---

**Built with ❤️ using the PERN stack**  
Feel free to star the repo if you find it useful!  
[GitHub Repository](https://github.com/Souravbanerjeedata/todo_app_pern_stack)
