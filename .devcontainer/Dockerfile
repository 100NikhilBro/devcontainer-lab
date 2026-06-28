FROM node:22-bookworm

WORKDIR /workspace

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 3000

# Start the development server
CMD ["npm", "run", "dev"]