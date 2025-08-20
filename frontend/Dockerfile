# Use Node.js base image
FROM node:18

# Set working directory
WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Copy source code
COPY . .

# Expose React dev server port
EXPOSE 3000
EXPOSE 4321

# Start React dev server
CMD ["npm", "start"]