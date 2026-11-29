/*
Pool: Es un conjunto de conexiones listas para usar.
Sirve para que la aplicacion sea rapida y estable.

Analogia: Es como tener 10 telefonos con la linea abierta, cuando necesitas hablar con alguien(base de datos), solo agarras una linea que este libre, llamas, te comunicas
y lo soltas para que otro lo use.
*/

// Importamos la clase 'Pool' desde el modulo 'pg', es una herramienta que sirve para poder hablar con la base de datos PostgreSQL desde Node.js.(Interprete entre Node.js y PostgreSQL)
const { Pool } = require('pg');

// Creamos un objeto pool que sirve para manejar conexiones a la base de datos(Administrador de conexiones).
// pg utiliza las variables PGUSER, PGHOST, PGDATABASE, PGPASSWORD y PGPORT.
const pool = new Pool();

// Exportamos
module.exports = pool