# ---- Stage 1: install dependencies and build ----
FROM node:18-alpine AS builder

WORKDIR /app

# copy only package files
COPY backend/package*.json ./  

# install deps
RUN npm install

# copy source code
COPY backend ./

# build TS
RUN npm run build

# ---- Stage 2: production ----
FROM node:18-alpine

WORKDIR /app

# copy built code
COPY --from=builder /app/dist ./dist

# copy node_modules
COPY --from=builder /app/node_modules ./node_modules

# expose
EXPOSE 5000

# start
CMD ["node", "dist/index.js"]
