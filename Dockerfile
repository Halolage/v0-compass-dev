# Stage 1: Build the React application
FROM node:20-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package.json and bun.lockb (or package-lock.json/yarn.lock)
COPY package.json bun.lockb ./

# Install dependencies
# Use 'npm install' if you prefer npm, or 'yarn install' if using yarn
RUN npm install

# Copy the rest of the application code
COPY . .

# Build the React app
# Use 'npm run build' if your build script is named 'build'
RUN npm run build

# Stage 2: Serve the application with Nginx
FROM nginx:alpine

# Copy custom Nginx configuration (optional, but good practice for SPAs)
# If you have a custom nginx.conf, uncomment the line below and place it in the public folder
# COPY ./nginx.conf /etc/nginx/conf.d/default.conf

# Remove default Nginx index.html
RUN rm /etc/nginx/conf.d/default.conf

# Copy a simple Nginx configuration for React SPA
COPY --from=builder /app/nginx.conf /etc/nginx/conf.d/default.conf

# Copy the built React app to Nginx's public directory
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]