import { Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import TaskList from './pages/TaskList.jsx';
import TaskCreate from './pages/TaskCreate.jsx';
import TaskDetail from './pages/TaskDetail.jsx';

function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  return (
    <nav className="navbar navbar-expand navbar-light bg-light border-bottom mb-4">
      <div className="container">
        <Link className="navbar-brand" to={user ? '/tasks' : '/login'}>
          taskflow
        </Link>
        {user ? (
          <div className="d-flex align-items-center gap-3">
            <span data-testid="current-user">{user.name}</span>
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm"
              data-testid="logout-button"
              onClick={handleLogout}
            >
              Cerrar sesión
            </button>
          </div>
        ) : (
          <div className="d-flex gap-3">
            <Link to="/login">Iniciar sesión</Link>
            <Link to="/register">Registro</Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/tasks" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/tasks"
          element={
            <ProtectedRoute>
              <TaskList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tasks/new"
          element={
            <ProtectedRoute>
              <TaskCreate />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tasks/:id"
          element={
            <ProtectedRoute>
              <TaskDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="*"
          element={
            <div className="container py-5" data-testid="not-found">
              <h1 className="h3">Página no encontrada</h1>
            </div>
          }
        />
      </Routes>
    </>
  );
}
