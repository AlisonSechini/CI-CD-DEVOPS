# Estágio 1: Construção
FROM node:20-alpine AS build
WORKDIR /app

# Instalar dependências primeiro para aproveitar o cache do Docker
COPY package*.json ./
RUN npm install

# Copiar código-fonte e compilar
COPY . .
RUN npm run build

# Estágio 2: Execução / Servidor Web Nginx
FROM nginx:1.25-alpine

# Copiar arquivos estáticos compilados do estágio anterior para o diretório padrão do Nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Configuração simples para habilitar roteamento SPA no Nginx (caso necessário no futuro)
RUN echo 'server { \
    listen 80; \
    location / { \
        root /usr/share/nginx/html; \
        index index.html index.htm; \
        try_files $uri $uri/ /index.html; \
    } \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
