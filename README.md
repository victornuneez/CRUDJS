# CRUDJS | Ranking de temas

Proyecto académico desarrollado con Node.js, Express, EJS y PostgreSQL. Permite gestionar temas de aprendizaje, compartir enlaces a recursos y ordenar los temas por cantidad de votos.

## Funcionalidades

- Crear, listar, editar y eliminar temas.
- Votar por un tema y consultar el ranking ordenado por votos.
- Mostrar medallas en los tres primeros puestos.
- Validar títulos, enlaces HTTP/HTTPS e identificadores en el servidor.

## Tecnologías y arquitectura

| Tecnología | Responsabilidad |
| --- | --- |
| Node.js | Entorno de ejecución |
| Express | Rutas y recepción de formularios |
| EJS | Renderizado de vistas HTML |
| PostgreSQL | Persistencia de temas y votos |
| pg | Consultas parametrizadas y pool de conexiones |
| CSS | Estilos de la interfaz |

El proyecto utiliza el patrón Modelo-Vista-Controlador (MVC).

```mermaid
flowchart TD
    U[Navegador] --> R[Rutas Express]
    R --> C[Controlador]
    C --> M[Modelo]
    M --> P[(PostgreSQL)]
    C --> V[Vistas EJS]
    V --> U
```

## Estructura

```text
CRUDJS/
├── app.js
├── config/db.js
├── controllers/temaController.js
├── models/temaModels.js
├── routes/temaRoutes.js
├── views/
│   ├── temas.ejs
│   └── editar.ejs
├── public/css/style.css
├── .env.example
├── package.json
└── package-lock.json
```

## Instalación

Requisitos: Node.js 24 recomendado (se utiliza loadEnvFile para cargar la configuración), npm, Git y PostgreSQL en funcionamiento.

```bash
git clone https://github.com/victornuneez/CRUDJS.git
cd CRUDJS
npm ci
```

### Configurar PostgreSQL

Desde una conexión administrativa a PostgreSQL, ejecutar:

```sql
CREATE DATABASE cursos_db;
```

Conectarse a la nueva base de datos antes de ejecutar la siguiente consulta (por ejemplo, con `\c cursos_db` en psql o abriendo una conexión a esa base en DBeaver):

```sql
CREATE TABLE IF NOT EXISTS temas (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    enlace TEXT NOT NULL,
    votos INTEGER NOT NULL DEFAULT 0
);
```

### Variables de entorno

Copiar .env.example a .env en la raíz del proyecto y completar la contraseña y el usuario de tu instalación:

```env
PGHOST=127.0.0.1
PGPORT=5432
PGUSER=postgres
PGPASSWORD=tu_contrasenha_local
PGDATABASE=cursos_db
PORT=3000
```

Si ya existe una base de datos con los temas, indicar su nombre exacto en PGDATABASE. No publicar el archivo .env. Si las credenciales anteriores del repositorio continúan en uso, cambiarlas.

### Ejecutar

```bash
npm start
```

Para desarrollo con recarga automática:

```bash
npm run dev
```

Abrir http://localhost:3000/temas. El servidor comprueba que puede acceder a la tabla antes de escuchar peticiones.

## Rutas

| Método | Ruta | Operación |
| --- | --- | --- |
| GET | /temas | Listado y ranking |
| POST | /temas/crear | Crear tema |
| GET | /temas/editar/:id | Formulario de edición |
| POST | /temas/editar/:id | Actualizar tema |
| POST | /temas/votar/:id | Incrementar votos |
| POST | /temas/eliminar/:id | Eliminar tema |

Las operaciones de escritura utilizan POST. El controlador valida los datos y responde con 400 si son inválidos o 404 si el tema no existe.

## Comprobaciones manuales

1. Crear un tema con un título y enlace válido.
2. Votar y comprobar que se actualiza el ranking.
3. Editar el título y enlace.
4. Eliminar el tema de prueba.
5. Comprobar que se rechazan identificadores inválidos y enlaces con protocolos no permitidos.

## Alcance

Proyecto académico de ejecución local. No incorpora autenticación ni restricciones de votos por usuario. No incluye pruebas automatizadas ni se considera preparado para producción.
