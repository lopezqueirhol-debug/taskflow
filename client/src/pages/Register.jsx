import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api.js';

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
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
      await api.post('/auth/register', form);
      navigate('/login');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="container py-5" style={{ maxWidth: '480px' }}>
      <h1 className="h3 mb-4" data-testid="register-title">
        Registro
      </h1>
      <form onSubmit={handleSubmit} data-testid="register-form">
        <div className="mb-3">
          <label className="form-label" htmlFor="name">
            Nombre
          </label>
          <input
            id="name"
            name="name"
            className="form-control"
            value={form.name}
            onChange={handleChange}
            data-testid="register-name"
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="email">
            Correo
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className="form-control"
            value={form.email}
            onChange={handleChange}
            data-testid="register-email"
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="password">
            Contraseña
          </label>
          <input
            id="password"
            name="password"
            type="password"
            className="form-control"
            value={form.password}
            onChange={handleChange}
            data-testid="register-password"
            required
          />
        </div>
        {error ? (
          <div className="alert alert-danger" data-testid="register-error">
            {error}
          </div>
        ) : null}
        <button
          type="submit"
          className="btn btn-primary w-100"
          data-testid="register-submit"
          disabled={submitting}
        >
          {submitting ? 'Registrando...' : 'Registrarme'}
        </button>
      </form>
      <p className="mt-3 mb-0">
        ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
      </p>
    </div>
  );
}
