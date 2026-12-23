FROM node:22-bookworm-slim AS base
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates && rm -rf /var/lib/apt/lists/*
WORKDIR /app

FROM base AS build
COPY package*.json ./
COPY prisma ./prisma
RUN npm ci --no-audit
COPY index.html tsconfig.json ./
COPY public ./public
COPY src ./src
RUN npm run build && npm prune --omit=dev --no-audit

FROM base
ENV NODE_ENV=production PORT=3000 DATABASE_URL=file:/data/house.db
RUN mkdir /data && chown node:node /data
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package.json ./
COPY prisma ./prisma
COPY server ./server
USER node
EXPOSE 3000
CMD ["npm","start"]
