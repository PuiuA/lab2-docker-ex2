FROM node:18-alpine

WORKDIR /usr/src/app

# copie doar manifestele ca sa cache-uim npm install
COPY package*.json ./
RUN npm install --only=production

# apoi codul
COPY . .

EXPOSE 3000
CMD ["node", "server.js"]
