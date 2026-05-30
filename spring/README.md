# App Backend - Productos Financieros

Backend REST con Java 17, Spring Boot 4, Spring Data JPA, MySQL y Flyway.

## Ejecutar

Desde la raiz del repositorio:

```bash
docker compose -f docker/docker-compose.yml up -d mysql
```

Luego:

```bash
cd spring
mvn spring-boot:run
```

URL local:

```text
http://localhost:8080/api
```

Swagger:

```text
http://localhost:8080/api/swagger-ui.html
```

## Endpoints

- `GET /bp/products`
- `POST /bp/products`
- `PUT /bp/products/{id}`
- `DELETE /bp/products/{id}`
- `GET /bp/products/verification/{id}`

## Configuracion

Variables soportadas:

```text
SPRING_DATASOURCE_URL
SPRING_DATASOURCE_USERNAME
SPRING_DATASOURCE_PASSWORD
APP_CORS_ALLOWED_ORIGINS
```

## Flyway

El esquema de productos financieros se genera con:

```text
src/main/resources/db/migration/V3__crear_productos_financieros.sql
```

## Pruebas

```bash
mvn test
```

Las pruebas usan H2 en modo MySQL y ejecutan las migraciones Flyway.
