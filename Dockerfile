# ---------- 1️⃣ Build stage ----------
FROM node:20-slim AS builder


WORKDIR /app

# Copy package manifests first (leverages Docker cache)
COPY package*.json ./
RUN npm ci 

# Copy the source and build
COPY . .
RUN npm run build      # <-- produces ./dist (Vite)

# ---------- 2️⃣ Serve stage ----------
FROM nginx:1.27-alpine AS runner

# Copy build artefacts from previous stage
COPY --from=builder /app/dist  /usr/share/nginx/html 

# Remove default Nginx conf and add our own (gzip + SPA fallback)
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
