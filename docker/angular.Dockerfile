FROM node:22-alpine AS build

WORKDIR /app
COPY angular/package*.json ./
RUN npm ci
COPY angular/ .
RUN npm run build

FROM nginx:1.27-alpine

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/app-frontend/browser /usr/share/nginx/html
EXPOSE 80
