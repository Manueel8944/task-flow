# TaskFlow

**TaskFlow** es una aplicación web para organizar proyectos y colaborar con un equipo mediante tableros Kanban.

## Índice

- [Capturas](#capturas)
- [¿Qué permite hacer el proyecto?](#qué-permite-hacer-el-proyecto)
- [Características](#características)
- [Diagramas](#diagramas)
  - [Diagrama de clases](#diagrama-de-clases)
  - [Diagrama de casos de uso](#diagrama-de-casos-de-uso)
- [Tecnologías](#tecnologías)
- [Requisitos](#requisitos)
- [Instalación](#instalación)
- [Uso](#uso)
- [Estructura del proyecto](#estructura-del-proyecto)
- [API](#api)
  - [Modelos](#modelos)

## Capturas

| Inicio de sesión y registro | Dashboard de proyectos |
| --- | --- |
| ![Captura del acceso](./readmeAssets/login.png) | ![Captura del dashboard](./readmeAssets/dashboard.png) |

| Tablero Kanban | Gestión del equipo |
| --- | --- |
| ![Captura del tablero](./readmeAssets/board.png) | ![Captura del equipo](./readmeAssets/team.png) |


## ¿Qué permite hacer el proyecto?

TaskFlow permite organizar el trabajo de uno o varios proyectos mediante un tablero Kanban compartido.

- **Como administrador del proyecto**, puedes crear el proyecto, cambiar su nombre y descripción, eliminarlo y gestionar sus miembros.
- **Como administrador**, también puedes crear, editar y eliminar incidencias, moverlas entre las columnas del tablero y administrar sus tareas.
- **Como miembro de un proyecto compartido**, puedes ver el proyecto y sus incidencias, consultar el tablero y marcar o desmarcar las tareas.
- Los miembros que no administran el proyecto no pueden editarlo, añadir o retirar miembros, crear o eliminar incidencias ni moverlas entre columnas.

## Características

- Registro e inicio de sesión de usuarios.
- Creación, edición y eliminación de proyectos.
- Visualización de propios y proyectos compartidos.
- Añadir y retirar de miembros por correo electrónico.
- Tablero Kanban con cinco estados: `Backlog`, `To Do`, `In Progress`, `Testing` y `Done`.
- Creación y edición de incidencias con tareas.
- Arrastrar incidencias entre columnas.
- Gestión completa mediante una API REST.

## Diagramas

### Diagrama de clases

```mermaid
classDiagram
    class User {
        String username
        String email
        String password
    }

    class Project {
        String name
        String description
        ObjectId adminId
        ObjectId[] members
    }

    class Issue {
        String title
        String description
        String status
        ObjectId projectId
        Task[] tasks
    }

    class Task {
        String text
        Boolean completed
    }

    User --> Project : administra
    User -- Project : participa
    Project *-- Issue : contiene
    Issue *-- Task : incluye
```

### Diagrama de casos de uso

```mermaid
flowchart LR
    Usuario([Usuario])
    Admin([Administrador])

    subgraph TaskFlow
        Registrar[Registrarse e iniciar sesión]
        Consultar[Consultar proyectos]
        GestionarProyecto[Crear, editar o eliminar proyecto]
        GestionarMiembros[Gestionar miembros del proyecto]
        GestionarIssue[Crear, editar o eliminar incidencias]
        MoverIssue[Mover incidencias entre columnas]
        ActualizarTarea[Marcar tareas como completadas]
        ConsultarTablero[Consultar el tablero Kanban]
    end

    Usuario --> Registrar
    Usuario --> Consultar
    Usuario --> ConsultarTablero
    Usuario --> ActualizarTarea
    Usuario --> GestionarProyecto

    Admin --> Registrar
    Admin --> GestionarProyecto
    Admin --> GestionarMiembros
    Admin --> GestionarIssue
    Admin --> MoverIssue
```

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
TaskFlow/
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

### Modelos

#### User

| Campo | Tipo | Descripción |
| --- | --- | --- |
| `username` | `String` | Nombre del usuario. |
| `email` | `String` | Correo electrónico único. |
| `password` | `String` | Contraseña del usuario. |

```json
{
  "_id": "ObjectId",
  "username": "Nombre de usuario",
  "email": "usuario@ejemplo.com",
  "password": "Contraseña cifrada"
}
```

#### Project

| Campo | Tipo | Descripción |
| --- | --- | --- |
| `name` | `String` | Nombre del proyecto. |
| `description` | `String` | Descripción opcional del proyecto. |
| `adminId` | `ObjectId` | Usuario administrador del proyecto. |
| `members` | `ObjectId[]` | Usuarios miembros del proyecto. |

```json
{
  "_id": "ObjectId",
  "name": "Proyecto",
  "description": "Descripción del proyecto",
  "adminId": "ObjectId",
  "members": ["ObjectId"]
}
```

#### Issue

| Campo | Tipo | Descripción |
| --- | --- | --- |
| `title` | `String` | Título de la incidencia. |
| `description` | `String` | Descripción opcional de la incidencia. |
| `status` | `String` | Estado: `Backlog`, `To Do`, `In Progress`, `Testing` o `Done`. |
| `projectId` | `ObjectId` | Proyecto al que pertenece la incidencia. |
| `tasks` | `Task[]` | Lista de tareas asociadas. |

```json
{
  "_id": "ObjectId",
  "title": "Incidencia",
  "description": "Descripción de la incidencia",
  "status": "Backlog",
  "projectId": "ObjectId",
  "tasks": [
    {
      "_id": "ObjectId",
      "text": "Tarea",
      "completed": false
    }
  ]
}
```