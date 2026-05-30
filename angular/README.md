# App Frontend - Productos Financieros

Frontend Angular 21 para listar, buscar, crear, editar y eliminar productos financieros.

## Ejecutar

Requisito local: Node.js 22.12 o superior, o Node.js 20.19 o superior.

Primero levanta el backend:

```bash
docker compose -f docker/docker-compose.yml up mysql backend
```

Luego:

```bash
cd angular
npm ci
npm start
```

URL local:

```text
http://localhost:4200
```

La URL del API se configura en:

```text
src/environments/environment.ts
```

Valor local:

```ts
apiBaseUrl: 'http://localhost:8080/api'
```

## Compilar

```bash
npm run build
```

## Pruebas

```bash
npm test -- --watch=false --browsers=ChromeHeadless
npm run test:coverage
```

## Estructura principal

```text
src/app
├── core
├── features
│   └── productos
└── shared
```

La funcionalidad activa del examen esta en `src/app/features/productos`.
