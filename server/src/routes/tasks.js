const express = require('express');
const db = require('../db');

const router = express.Router();

const STATUSES = ['pending', 'in_progress', 'done'];

function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function validateTaskInput(body, { partial = false } = {}) {
  const data = {};
  const errors = [];

  if (!partial || body.title !== undefined) {
    if (typeof body.title !== 'string' || !body.title.trim()) {
      errors.push('El título es obligatorio');
    } else if (body.title.trim().length > 100) {
      errors.push('El título no puede superar los 100 caracteres');
    } else {
      data.title = body.title.trim();
    }
  }

  if (body.description !== undefined) {
    if (typeof body.description !== 'string') {
      errors.push('La descripción debe ser texto');
    } else if (body.description.length > 500) {
      errors.push('La descripción no puede superar los 500 caracteres');
    } else {
      data.description = body.description;
    }
  } else if (!partial) {
    data.description = '';
  }

  if (body.status !== undefined) {
    if (!STATUSES.includes(body.status)) {
      errors.push('El estado es inválido');
    } else {
      data.status = body.status;
    }
  } else if (!partial) {
    data.status = 'pending';
  }

  return { data, errors };
}

function serializeTask(row) {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    status: row.status,
    createdAt: row.created_at,
    userId: row.user_id,
  };
}

router.post('/', (req, res) => {
  const { data, errors } = validateTaskInput(req.body || {});
  if (errors.length) {
    return res.status(400).json({ message: errors[0], errors });
  }

  const result = db
    .prepare('INSERT INTO tasks (title, description, status, user_id) VALUES (?, ?, ?, ?)')
    .run(data.title, data.description, data.status, req.user.id);

  const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(result.lastInsertRowid);

  return res.status(201).json({ task: serializeTask(task) });
});

router.get('/', (req, res) => {
  const tasks = db
    .prepare('SELECT * FROM tasks WHERE user_id = ? ORDER BY id DESC')
    .all(req.user.id);

  return res.json({ tasks: tasks.map(serializeTask) });
});

router.get('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(404).json({ message: 'Tarea no encontrada' });
  }

  const task = db
    .prepare('SELECT * FROM tasks WHERE id = ? AND user_id = ?')
    .get(id, req.user.id);

  if (!task) {
    return res.status(404).json({ message: 'Tarea no encontrada' });
  }

  return res.json({ task: serializeTask(task) });
});

router.put('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(404).json({ message: 'Tarea no encontrada' });
  }

  const existing = db
    .prepare('SELECT * FROM tasks WHERE id = ? AND user_id = ?')
    .get(id, req.user.id);

  if (!existing) {
    return res.status(404).json({ message: 'Tarea no encontrada' });
  }

  const { data, errors } = validateTaskInput(req.body || {}, { partial: true });
  if (errors.length) {
    return res.status(400).json({ message: errors[0], errors });
  }

  if (Object.keys(data).length === 0) {
    return res.status(400).json({ message: 'No hay campos para actualizar' });
  }

  const next = {
    title: data.title !== undefined ? data.title : existing.title,
    description: data.description !== undefined ? data.description : existing.description,
    status: data.status !== undefined ? data.status : existing.status,
  };

  db.prepare('UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ? AND user_id = ?').run(
    next.title,
    next.description,
    next.status,
    id,
    req.user.id
  );

  const task = db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);

  return res.json({ task: serializeTask(task) });
});

router.delete('/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(404).json({ message: 'Tarea no encontrada' });
  }

  const result = db
    .prepare('DELETE FROM tasks WHERE id = ? AND user_id = ?')
    .run(id, req.user.id);

  if (result.changes === 0) {
    return res.status(404).json({ message: 'Tarea no encontrada' });
  }

  return res.status(204).end();
});

module.exports = router;
