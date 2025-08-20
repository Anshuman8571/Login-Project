FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . . 
EXPOSE 6375
EXPOSE 5321
CMD [ "node","server.js"]