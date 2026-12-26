
# 1. Use Node.js 22
FROM node:22-alpine

# 2. Set working directory
WORKDIR /app

# 3. Copy package.json and package-lock.json
COPY package*.json ./

# 4. Install dependencies
RUN npm i

# 5. Copy all backend files
COPY . .

# 6. Expose backend port
EXPOSE 8000

# 7. Start Node.js server
CMD ["node", "server.js"]
