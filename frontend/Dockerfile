FROM node:24 AS base
WORKDIR /frontend
COPY package*.json .

FROM base AS development
RUN npm i
COPY . .
EXPOSE 3000 24678
CMD ["npm", "run", "dev"]

FROM base AS build
RUN npm ci
COPY . .
RUN npm run build

FROM node:24-slim AS production
WORKDIR /frontend
USER node
COPY --from=build --chown=node:node /frontend/.output ./.output
EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]