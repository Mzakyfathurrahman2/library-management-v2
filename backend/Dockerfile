# Stage 1: Build
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

# Copy database schema first to build types
COPY prisma ./prisma
RUN npx prisma generate

COPY . .
RUN npm run build

# Stage 2: Runtime
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

# Re-copy and generate Prisma client for runtime
COPY prisma ./prisma
RUN npx prisma generate

COPY --from=builder /app/dist ./dist

# Create database volume directory
RUN mkdir -p /app/database

EXPOSE 5000

# Run migrations and start Express server
CMD ["sh", "-c", "npx prisma migrate deploy && npx prisma db seed && node dist/index.js"]
```
