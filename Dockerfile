# The designs.here website: built to plain files, served by Caddy.
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# The address of the API the pages talk to.
ARG PUBLIC_API_URL=https://api.designs.here
ENV PUBLIC_API_URL=$PUBLIC_API_URL
RUN npm run build

FROM caddy:2-alpine
COPY --from=build /app/dist /srv
RUN printf ':80 {\n\troot * /srv\n\tencode gzip zstd\n\tfile_server\n\thandle_errors {\n\t\trewrite * /404.html\n\t\tfile_server\n\t}\n}\n' > /etc/caddy/Caddyfile
EXPOSE 80
