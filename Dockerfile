# 1. Base image (Node runtime)
FROM node:20-alpine

# 2. App directory inside the container
WORKDIR /app

# 3. Copy package files first (cache-friendly)
COPY package*.json ./

# 4. Install production dependencies only
RUN npm install --omit=dev

# 5. Copy compiled JS output
COPY dist ./dist

# 6. Expose port (informational)
EXPOSE 3000

# 7. Start the app
CMD ["node", "dist/server.js"]
