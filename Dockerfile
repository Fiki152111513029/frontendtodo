# Stage build
FROM node:20-alpine AS build
WORKDIR /app

# Install dependencies
COPY package*.json ./

# Hapus package-lock.json dan node_modules jika ada, lalu install
RUN rm -rf package-lock.json node_modules && \
    npm install --legacy-peer-deps

# Copy semua source code
COPY . .

# Build project
RUN npm run build

# Stage serve
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80