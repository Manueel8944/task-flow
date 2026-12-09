# TaskFlow

**TaskFlow** es una aplicación web para organizar proyectos y colaborar con un equipo mediante tableros Kanban.

## Capturas

| Inicio de sesión y registro | Dashboard de proyectos |
| --- | --- |
| ![Captura del acceso](./readmeAssets/login.png) | ![Captura del dashboard](./readmeAssets/dashboard.png) |

| Tablero Kanban | Gestión del equipo |
| --- | --- |
| ![Captura del tablero](./readmeAssets/board.png) | ![Captura del equipo](./readmeAssets/team.png) |

---

## Características

- Registro e inicio de sesión de usuarios.
- Creación, edición y eliminación de proyectos.
- Separación entre proyectos propios y proyectos compartidos.
- Invitación y retirada de miembros por correo electrónico.
- Tablero Kanban con cinco estados: `Backlog`, `To Do`, `In Progress`, `Testing` y `Done`.
- Creación y edición de incidencias con tareas y progreso individual.
- Arrastrar incidencias entre columnas.
- Gestión completa mediante una API REST.

## Tecnologías

| Frontend | Backend | Base de datos |
| --- | --- | --- |
| HTML5, CSS3 y JavaScript | Node.js y Express 5 | MongoDB y Mongoose |
| Bootstrap 5 y Bootstrap Icons | Axios y REST API | Variables con dotenv |
| SortableJS | Nodemon | |

## Requisitos

- Node.js y npm
- MongoDB local o una conexión remota compatible

## Instalación

1. Clona el repositorio:

   ```bash
   git clone https://github.com/Manueel8944/task-flow
   cd task-flow
   ```

2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Crea un archivo `.env` en la raíz del proyecto:

   ```env
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/taskflow
   ```

4. Inicia la aplicación:

   **Windows**

   ```bash
   npm run dev-w
   ```

   **Linux**

   ```bash
   npm run dev-l
   ```

5. Abre [http://localhost:3000](http://localhost:3000).

El servidor inicia Express solo después de establecer la conexión con MongoDB.

## Uso

1. Crea una cuenta o inicia sesión.
2. Desde el dashboard, crea un proyecto.
3. Añade miembros al proyecto mediante su correo electrónico.
4. Accede al tablero y crea incidencias.
5. Organiza las incidencias arrastrándolas entre columnas.
6. Abre una incidencia para consultar o marcar sus tareas.

## Estructura del proyecto

```text
4.-Kanban/
├── db/
│   ├── controllers/   # Lógica de usuarios, proyectos e incidencias
│   ├── models/        # Esquemas Mongoose
│   ├── routes/        # Definición de endpoints
│   └── server.js      # Servidor Express y conexión a MongoDB
├── public/
│   ├── assets/        # Logos e iconos
│   ├── js/            # Funcionalidad del frontend
│   ├── pages/         # Dashboard y tablero Kanban
│   ├── styles/        # Estilos de la aplicación
│   └── utils/         # Cliente API y utilidades
├── .env               # Configuración local
├── package.json
└── package-lock.json
```

## API

El servidor expone la API bajo el prefijo `/api`.

| Recurso | Endpoints principales |
| --- | --- |
| Usuarios | `/api/users/register`, `/api/users/login` |
| Proyectos | `/api/projects`, `/api/projects/user/:userId` |
| Miembros | `/api/projects/:projectId/members` |
| Incidencias | `/api/issues/project/:projectId`, `/api/issues/:issueId` |

Las operaciones disponibles permiten crear y consultar recursos, actualizar estados y tareas, gestionar miembros y eliminar registros.