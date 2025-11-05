# Frontend Dockerfile for Next.js
FROM node:24-alpine

# Install pnpm
RUN npm install -g pnpm

WORKDIR /app

# Copy root package files
COPY package.json pnpm-workspace.yaml ./
COPY pnpm-lock.yaml* ./

# Copy package.json files
COPY packages/frontend/package.json ./packages/frontend/
COPY packages/shared/package.json ./packages/shared/

# Install all dependencies
RUN pnpm install

# Copy source code
COPY packages/frontend ./packages/frontend
COPY packages/shared ./packages/shared
COPY turbo.json ./

# Build shared package
RUN pnpm --filter @kids-events/shared build

# Set working directory to frontend
WORKDIR /app/packages/frontend

EXPOSE 3001

# Run Next.js in development mode
CMD ["pnpm", "dev"]
