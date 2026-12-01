import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api.js';

export default function TaskCreate() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', description: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await api.post('/tasks', form);
      navigate('/tasks');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="container py-4" style={{ maxWidth: '640px' }}>
      <h1 className="h3 mb-4" data-testid="task-create-title">
        Nueva tarea
      </h1>
      <form onSubmit={handleSubmit} data-testid="task-create-form">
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
        {error ? (
          <div className="alert alert-danger" data-testid="task-create-error">
            {error}
          </div>
        ) : null}
        <div className="d-flex gap-2">
          <button
            type="submit"
            className="btn btn-primary"
            data-testid="task-submit"
            disabled={submitting}
          >
            {submitting ? 'Guardando...' : 'Guardar'}
          </button>
          <Link className="btn btn-outline-secondary" to="/tasks">
            Cancelar
          </Link>
        </div>
      </form>
    </div>
  );
}
