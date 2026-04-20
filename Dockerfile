# Base image for Node.js environment
FROM node:18-alpine AS builder

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json (if present)
COPY package*.json ./

# Install dependencies
RUN npm install

# Build the React application (adjust based on your build script)
COPY . .
RUN npm run build

# Switch to a lightweight image for serving the application
FROM nginx:alpine

# Charge the new nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy the build output from the builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port 80 for web traffic
EXPOSE 80

# Configure default behavior of Nginx
CMD ["nginx", "-g", "daemon off;"]
