# Frontend Dockerfile for Next.js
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

# Build Next.js app
WORKDIR /app/packages/frontend
RUN pnpm build

# Production stage
FROM node:24-alpine AS runner

RUN npm install -g pnpm

WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy built application
COPY --from=base /app/packages/frontend/public ./public
COPY --from=base --chown=nextjs:nodejs /app/packages/frontend/.next/standalone ./
COPY --from=base --chown=nextjs:nodejs /app/packages/frontend/.next/static ./.next/static

USER nextjs

EXPOSE 3001

ENV PORT 3001
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
