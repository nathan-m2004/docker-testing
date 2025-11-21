FROM node:24 AS base
WORKDIR /backend
COPY package*.json .

FROM base AS development
RUN npm i
COPY . .
EXPOSE 3001
CMD [ "npm", "run", "dev" ]

FROM base AS build
RUN npm i
COPY . .
RUN npm run build
RUN [ -d "dist" ] || (echo "Error: 'dist' directory not found. listing contents:" && ls -la && exit 1)


FROM node:24-slim AS production
WORKDIR /backend
COPY --from=build --chown=node:node /backend/dist ./dist
COPY --from=build --chown=node:node /backend/package*.json ./
RUN npm ci --omit=dev
EXPOSE 3001
CMD ["node", "dist/index.js"]