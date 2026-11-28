FROM node:22-alpine
WORKDIR /app
COPY package.json package-lock.json ./
COPY apps/api/package.json apps/api/
COPY apps/worker/package.json apps/worker/
COPY apps/web/package.json apps/web/
RUN npm ci -w apps/web
COPY apps/web apps/web
RUN chown -R node:node /app
USER node
WORKDIR /app/apps/web
CMD ["npm", "run", "dev", "--", "--host"]
