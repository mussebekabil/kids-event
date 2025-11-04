# Frontend Dockerfile
FROM node:24-alpine AS base

RUN npm install -g pnpm

WORKDIR /app

# Copy root package files
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml* ./

# Copy package.json files
COPY packages/frontend/package.json ./packages/frontend/
COPY packages/shared/package.json ./packages/shared/

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy source code
COPY packages/frontend ./packages/frontend
COPY packages/shared ./packages/shared
COPY turbo.json ./

# Build shared package
RUN pnpm --filter @kids-events/shared build

# Build frontend
WORKDIR /app/packages/frontend
RUN pnpm build

# Production stage
FROM node:24-alpine AS production

RUN npm install -g pnpm

WORKDIR /app

COPY --from=base /app/packages/frontend/dist ./dist
COPY --from=base /app/packages/frontend/package.json ./

RUN pnpm install --prod

EXPOSE 4321

CMD ["pnpm", "preview", "--host", "0.0.0.0"]
