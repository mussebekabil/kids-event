# API Dockerfile
FROM node:24-alpine

# Install pnpm
RUN npm install -g pnpm

WORKDIR /app

# Copy root package files
COPY package.json pnpm-workspace.yaml ./
COPY pnpm-lock.yaml* ./

# Copy all package.json files
COPY packages/api/package.json ./packages/api/
COPY packages/shared/package.json ./packages/shared/
COPY packages/database/package.json ./packages/database/

# Install all dependencies
RUN pnpm install

# Copy source code
COPY packages/api ./packages/api
COPY packages/shared ./packages/shared
COPY packages/database ./packages/database
COPY turbo.json ./

# Generate Prisma client
WORKDIR /app/packages/database
RUN pnpm db:generate

# Build shared package
WORKDIR /app
RUN pnpm --filter @kids-events/shared build

# Set working directory to API
WORKDIR /app/packages/api

EXPOSE 3000

# Use tsx for development with hot reload
CMD ["pnpm", "dev"]
