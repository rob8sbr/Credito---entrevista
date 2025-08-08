# Deploy-ready Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install --production || npm install --only=prod
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
