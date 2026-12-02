# taskflow

Aplicación de gestión de tareas con registro, inicio de sesión mediante JWT en cookie `httpOnly` y CRUD de tareas por usuario.

## Clonación

```bash
git clone https://github.com/lopezqueirhol-debug/taskflow.git
cd taskflow
```

Para actualizar un clon existente:

```bash
git pull origin main
```

## Estructura

- `server/`: API REST con Express, SQLite (`better-sqlite3`), `bcryptjs` y `jsonwebtoken`.
- `client/`: aplicación React con Vite, React Router y Bootstrap 5.

## Requisitos

- Node.js 18 o superior.
- npm.

## Backend

```bash
cd server
npm install
cp .env.example .env
npm start
```

Variables de entorno (`server/.env`):

```env
PORT=4000
JWT_SECRET=change-me
CLIENT_ORIGIN=http://localhost:5173
DB_PATH=./data/taskflow.db
```

`JWT_SECRET` es obligatorio. La base de datos SQLite se crea automáticamente en `server/data/taskflow.db`.

## Frontend

```bash
cd client
npm install
npm run dev
```

El cliente usa el puerto `5173` con `strictPort` y redirige `/api` al backend en `http://localhost:4000`.

## Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| POST | `/api/auth/register` | Registro de usuario |
| POST | `/api/auth/login` | Inicio de sesión |
| POST | `/api/auth/logout` | Cierre de sesión |
| GET | `/api/auth/me` | Usuario autenticado |
| GET | `/api/tasks` | Listar tareas del usuario |
| POST | `/api/tasks` | Crear tarea |
| GET | `/api/tasks/:id` | Consultar tarea por ID |
| PUT | `/api/tasks/:id` | Actualizar tarea por ID |
| DELETE | `/api/tasks/:id` | Eliminar tarea por ID |

Todas las rutas de tareas requieren la cookie de sesión y filtran por el usuario autenticado.

## Pruebas automatizadas

Las pruebas Selenium se mantienen en el repositorio `taskflow-selenium`, junto con el reporte HTML y las capturas de pantalla.

## Notas

- Para reiniciar la base de datos, detén el servidor, elimina `server/data/taskflow.db*` y vuelve a iniciar.
- No se debe versionar el archivo `.env` ni la base de datos.
