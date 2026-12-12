# Catálogo Tecnológico - API REST

## Descripción

Proyecto final desarrollado con Node.js y Express para la creación de una API REST que permite gestionar un catálogo de productos tecnológicos.

La API utiliza Firebase Firestore como base de datos y JSON Web Token (JWT) para proteger las operaciones de creación y eliminación de productos.

El proyecto está desplegado en Vercel y permite realizar consultas y operaciones mediante solicitudes HTTP.

## Tecnologías utilizadas

- Node.js
- JavaScript
- Express
- Firebase Firestore
- Firebase SDK
- JSON Web Token (JWT)
- dotenv
- CORS
- Git y GitHub
- Vercel

## Base de datos

Se utiliza Firebase Firestore para almacenar los productos.

Cada producto contiene los siguientes campos:

- `nombre`: nombre del producto.
- `precio`: precio del producto.
- `categoria`: categoría a la que pertenece.
- `descripcion`: descripción del producto.

## URL de la API

**API desplegada en Vercel:**

https://catalogo-tecnologia-pfi-vercel.vercel.app/

## Credenciales de Prueba 

Email:
```
admin@gmail.com
```
Password:
```
123456
```

## Endpoints disponibles

### GET - Obtener todos los productos

Permite consultar todos los productos registrados en Firestore.

```http
GET /api/products
```

### GET - Obtener producto por ID

Permite consultar un producto específico mediante su identificador.

```http
GET /api/products/:id
```

### GET - Filtrar productos por categoría

Permite obtener los productos pertenecientes a una categoría determinada.

```http
GET /api/products?category=perifericos
```

### POST - Iniciar sesión

Permite autenticarse y obtener un token JWT para realizar operaciones protegidas.

```http
POST /auth/login
```
Ejemplo del cuerpo de la solicitud:

```json
{
  "email": "admin@gmail.com",
  "password": "123456"
}
```

### POST - Crear un producto

Permite agregar un nuevo producto a Firestore. Requiere autenticación mediante JWT.

```http
POST /api/products/create
```

Ejemplo del cuerpo de la solicitud:

```json
{
  "nombre": "Mouse inalámbrico",
  "precio": 18000,
  "categoria": "perifericos",
  "descripcion": "Mouse inalámbrico USB"
}
```

### DELETE - Eliminar un producto

Permite eliminar un producto mediante su ID. Requiere autenticación mediante JWT.

```http
DELETE /api/products/:id
```

## Autenticación y seguridad

Las operaciones de creación y eliminación están protegidas mediante JSON Web Token (JWT).

Para acceder a estas operaciones se debe enviar el token en el encabezado HTTP:

```http
Authorization: Bearer TOKEN
```

Las credenciales y configuraciones de Firebase y JWT se administran mediante variables de entorno.

## Instalación y ejecución local

1. Clonar el repositorio.
2. Instalar las dependencias:

```bash
npm install
```

3. Configurar las variables de entorno necesarias en un archivo `.env`.
4. Iniciar el servidor en modo desarrollo:

```bash
npm run dev
```

El servidor se ejecutará localmente en:

```text
http://localhost:3000
```

## Manejo de errores

La API contempla respuestas HTTP para distintos escenarios:

- `200`: solicitud procesada correctamente.
- `201`: producto creado correctamente.
- `400`: datos de entrada inválidos.
- `401`: falta el token de autenticación.
- `403`: token inválido o expirado.
- `404`: recurso o producto no encontrado.
- `500`: error interno del servidor.

## Herramienta para probar la API

Para realizar pruebas de los endpoints se puede utilizar **[Hoppscotch](https://hoppscotch.io/)**, una herramienta web que permite enviar solicitudes HTTP y visualizar las respuestas de la API.

No requiere instalación. Se puede utilizar directamente desde el navegador.

**Pasos para probar la API:**
1. Ingresar a [Hoppscotch](https://hoppscotch.io/).
2. Configurar el método HTTP correspondiente (GET, POST o DELETE).
3. Ingresar la URL del endpoint.
4. Para las operaciones protegidas, obtener previamente un token JWT mediante el login y enviarlo en el encabezado `Authorization` con el formato `Bearer TU_TOKEN`.
5. Enviar la solicitud y verificar la respuesta.


## Autor

Gabriel Rodriguez
