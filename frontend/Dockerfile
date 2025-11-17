# -----------------------------
# 1) Frontend build stage
# -----------------------------
FROM node:22-bullseye AS builder
WORKDIR /app

# Install dependencies
COPY package.json package-lock.json ./
RUN npm ci

# Copy rest of project
COPY . .

# Build Vite project
RUN npm run build

# -----------------------------
# 2) Serve with Nginx
# -----------------------------
FROM nginx:1.27-alpine
WORKDIR /usr/share/nginx/html

# Clean default files
RUN rm -rf ./*

# Copy built frontend
COPY --from=builder /app/dist .

# Copy custom nginx config if you have one
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
