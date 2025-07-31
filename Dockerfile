# Stage 1: Build the React application
# Use a Node.js base image to install dependencies and build the app
FROM node:20-alpine AS builder

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and bun.lockb to leverage Docker's build cache
# This step is done separately so that if only code changes, npm ci doesn't rerun
COPY package.json bun.lockb ./

# Install dependencies
RUN npm ci

# Copy the rest of the application code
COPY . .

# Build the React application for production
RUN npm run build

# Stage 2: Serve the application with Nginx
# Use a lightweight Nginx base image
FROM nginx:alpine

# Copy the built static files from the 'builder' stage to Nginx's default public directory
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port 80, which Nginx listens on by default
EXPOSE 80

# Command to run Nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]