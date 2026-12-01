import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';

const STATUS_LABELS = {
  pending: 'Pendiente',
  in_progress: 'En progreso',
  done: 'Completada',
};

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    api
      .get('/tasks')
      .then((data) => {
        if (active) {
          setTasks(data.tasks);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="container py-5" data-testid="tasks-loading">
        Cargando...
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger" data-testid="tasks-error">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h3 mb-0" data-testid="tasks-title">
          Mis tareas
        </h1>
        <Link className="btn btn-primary" to="/tasks/new" data-testid="new-task-link">
          Nueva tarea
        </Link>
      </div>
      {tasks.length === 0 ? (
        <div className="alert alert-info" data-testid="empty-state">
          No tienes tareas todavía.
        </div>
      ) : (
        <div className="list-group" data-testid="task-list">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="list-group-item d-flex justify-content-between align-items-center"
              data-testid="task-item"
            >
              <div>
                <Link to={`/tasks/${task.id}`} data-testid={`task-link-${task.id}`}>
                  {task.title}
                </Link>
                <div className="text-muted small">{STATUS_LABELS[task.status] || task.status}</div>
              </div>
              <Link className="btn btn-sm btn-outline-primary" to={`/tasks/${task.id}`}>
                Editar
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
