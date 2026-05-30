# Examen Practico FullStack - Productos Financieros

Aplicacion full stack para administrar productos financieros de una institucion bancaria.

- Backend: Java 17, Spring Boot 4, Spring Web, Spring Validation, Spring Data JPA, Flyway y MySQL.
- Frontend: Angular 21 standalone, Angular Router, Reactive Forms y HttpClient.
- Base de datos: MySQL 8.4 en Docker.

## Funcionalidades

- Listado de productos financieros desde API.
- Busqueda por ID, nombre, descripcion, logo y fechas.
- Cantidad de registros encontrados y selector de 5, 10 o 20 registros por pagina.
- Creacion de productos con validaciones.
- Edicion de productos con ID deshabilitado.
- Eliminacion con modal de confirmacion.
- Validacion remota de existencia de ID.

## Ejecutar todo con Docker

Desde la raiz del proyecto:

```bash
docker compose -f docker/docker-compose.yml up --build -d
```

URLs:

- Frontend: `http://localhost:4200`
- Backend API: `http://localhost:8080/api`
- Swagger UI: `http://localhost:8080/api/swagger-ui.html`
- MySQL: `localhost:3306`

Para detener:

```bash
docker compose -f docker/docker-compose.yml down
```

Si ya levantaste la version anterior de ventas con el mismo volumen de MySQL, recrea la base antes de probar este proyecto limpio:

```bash
docker compose -f docker/docker-compose.yml down -v
docker compose -f docker/docker-compose.yml up --build -d
```

## Ejecutar en local

Requisitos:

- Java 17 o superior.
- Maven 3.9 o superior.
- Node.js 22.12 o superior, o Node.js 20.19 o superior.
- Docker Desktop o Docker Engine para MySQL.

1. Levantar MySQL:

```bash
docker compose -f docker/docker-compose.yml up -d mysql
```

2. Levantar backend:

```bash
cd spring
mvn spring-boot:run
```

3. Levantar frontend:

```bash
cd angular
npm ci
npm start
```

## API principal

Base local:

```text
http://localhost:8080/api
```

Productos financieros:

- `GET /bp/products`
- `POST /bp/products`
- `PUT /bp/products/{id}`
- `DELETE /bp/products/{id}`
- `GET /bp/products/verification/{id}`

## Base de datos

Flyway genera el esquema automaticamente al iniciar el backend. La tabla principal nueva se crea en:

```text
spring/src/main/resources/db/migration/V3__crear_productos_financieros.sql
```

## Pruebas y compilacion

Backend:

```bash
cd spring
mvn test
mvn clean verify
```

Si tu terminal usa Java 11 por defecto, fuerza Java 17:

```bash
cd spring
JAVA_HOME=$(/usr/libexec/java_home -v 17) mvn test
```

Frontend:

```bash
cd angular
npm run build
npm test -- --watch=false --browsers=ChromeHeadless
npm run test:coverage
```

Reportes:

- Backend JaCoCo: `spring/target/site/jacoco/index.html`
- Frontend coverage: `angular/coverage/app-frontend/index.html`
