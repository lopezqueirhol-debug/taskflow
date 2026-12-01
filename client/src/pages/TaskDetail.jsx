import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api.js';

const STATUSES = [
  { value: 'pending', label: 'Pendiente' },
  { value: 'in_progress', label: 'En progreso' },
  { value: 'done', label: 'Completada' },
];

export default function TaskDetail() {
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;

    api
      .get(`/tasks/${id}`)
      .then((data) => {
        if (active) {
          setForm({
            title: data.task.title,
            description: data.task.description,
            status: data.task.status,
          });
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
  }, [id]);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);

    try {
      const data = await api.put(`/tasks/${id}`, form);
      setForm({
        title: data.task.title,
        description: data.task.description,
        status: data.task.status,
      });
      setSuccess('Tarea actualizada');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="container py-5" data-testid="task-detail-loading">
        Cargando...
      </div>
    );
  }

  if (!form) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger" data-testid="task-detail-error">
          {error || 'Tarea no encontrada'}
        </div>
        <Link className="btn btn-outline-secondary" to="/tasks">
          Volver al listado
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-4" style={{ maxWidth: '640px' }}>
      <h1 className="h3 mb-4" data-testid="task-detail-title">
        Detalle de tarea
      </h1>
      <form onSubmit={handleSubmit} data-testid="task-detail-form">
        <div className="mb-3">
          <label className="form-label" htmlFor="title">
            Título
          </label>
          <input
            id="title"
            name="title"
            className="form-control"
            value={form.title}
            onChange={handleChange}
            maxLength={100}
            data-testid="task-title"
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="description">
            Descripción
          </label>
          <textarea
            id="description"
            name="description"
            className="form-control"
            rows={4}
            value={form.description}
            onChange={handleChange}
            maxLength={500}
            data-testid="task-description"
          />
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="status">
            Estado
          </label>
          <select
            id="status"
            name="status"
            className="form-select"
            value={form.status}
            onChange={handleChange}
            data-testid="task-status"
          >
            {STATUSES.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </select>
        </div>
        {error ? (
          <div className="alert alert-danger" data-testid="task-detail-error">
            {error}
          </div>
        ) : null}
        {success ? (
          <div className="alert alert-success" data-testid="task-detail-success">
            {success}
          </div>
        ) : null}
        <div className="d-flex gap-2">
          <button
            type="submit"
            className="btn btn-primary"
            data-testid="task-save"
            disabled={submitting}
          >
            {submitting ? 'Guardando...' : 'Guardar cambios'}
          </button>
          <Link className="btn btn-outline-secondary" to="/tasks">
            Volver
          </Link>
        </div>
      </form>
    </div>
  );
}
