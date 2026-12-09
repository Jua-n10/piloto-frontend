# Plantilla de Dockerfile para frontend Angular (16 o superior con salida dist/<proyecto>/index.html).
# Contrato con el servidor:
#   - Nginx sin privilegios escucha en el puerto 8080.
#   - La app llama al backend con rutas relativas que empiezan por /api/ (el servidor las dirige al backend).

# Etapa 1: compilar Angular
FROM node:22 AS build
WORKDIR /app
ENV NODE_OPTIONS=--max-old-space-size=4096
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts
COPY . .
RUN npm run build -- --configuration production
# Toma la carpeta de salida sea cual sea el nombre del proyecto y exige index.html.
#   Angular 16 o menor: dist/<nombre>/index.html
#   Angular 17 o mayor (builder "application"): dist/<nombre>/browser/index.html
RUN mkdir /out && if [ -d dist/*/browser ]; then cp -r dist/*/browser/. /out/; else cp -r dist/*/. /out/; fi && test -f /out/index.html

# Etapa 2: servir con Nginx sin privilegios
FROM nginxinc/nginx-unprivileged:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /out /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=10s --timeout=3s --start-period=5s --retries=3 CMD wget -q -O /dev/null http://127.0.0.1:8080/ || exit 1
