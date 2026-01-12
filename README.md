# Express REST & GraphQL API

Proyecto realizado como prueba técnica para backend.  
Implementa un microservicio usando Express con:

- Programación Orientada a Objetos
- Patrón Singleton
- Swagger (OpenAPI)
- GraphQL
- Prisma ORM
- SQLite

REST y GraphQL conviven dentro del mismo servicio.

---

## 🚀 Tecnologías utilizadas

- Node.js
- TypeScript
- Express
- Prisma ORM
- SQLite
- Swagger (OpenAPI)
- Apollo Server (GraphQL)

---

## 📦 Instalación

Clonar repositorio:

```bash
git clone https://github.com/erick-gape/express-rest-graphql.git
cd express-rest-graphql
```

Instalar dependencias:

```bash
npm install
```

Inicializar Prisma:

```bash
npx prisma generate
npx prisma migrate dev
```

## ▶ Ejecutar proyecto

```
npx ts-node-dev src/index.ts
```

Servidor disponible en:

```
http://localhost:3000
```

## 🔐 Seguridad por dominio

La API solo permite tráfico desde:

```
example.com
```

Para probar debes enviar el header:

```
Origin: https://example.com
```

## 📘 Documentación Swagger

Accede desde el navegador:

```
http://localhost:3000/docs
```
Aquí podrás ver y probar los endpoints REST.


## 🌐 API REST
Obtener usuario por ID:
```
GET /users/{id}
```

Headers:
```
Origin: https://example.com
```

Ejemplo:
```
GET http://localhost:3000/users/1
```
Respuesta:
```
{
  "id": "1",
  "name": "Juan Perez"
}
```

## 🧩 GraphQL

Endpoint:
```
POST /graphql
```

Headers:
```
Origin: https://example.com
Content-Type: application/json
```

Body:
```
{
  "query": "query ($id: String!) { user(id: $id) { id name } }",
  "variables": {
    "id": "1"
  }
}
```

Respuesta:
```
{
  "data": {
    "user": {
      "id": "1",
      "name": "Juan Perez"
    }
  }
}
```

## 🗄 Base de datos

- SQLite
- Prisma ORM

Tabla User
|Campo | Tipo |
|------|------|
|id | string |
|name | string |

## 🏗 Arquitectura
- Express como servidor
- Patrón Singleton para instancia única
- Middlewares para seguridad
- Controladores
- Servicios
- Prisma como capa de datos
