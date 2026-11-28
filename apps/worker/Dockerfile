FROM node:22-alpine
WORKDIR /app
COPY package.json package-lock.json ./
COPY apps/api/package.json apps/api/
COPY apps/worker/package.json apps/worker/
COPY apps/web/package.json apps/web/
RUN npm ci --omit=dev -w apps/worker
COPY apps/worker apps/worker
USER node
WORKDIR /app/apps/worker
CMD ["node", "index.js"]
