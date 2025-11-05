# Scraper Dockerfile
FROM node:24-alpine

# Install Chromium for Puppeteer
RUN apk add --no-cache \
    chromium \
    nss \
    freetype \
    harfbuzz \
    ca-certificates \
    ttf-freefont

# Tell Puppeteer to use installed Chromium
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true

# Install pnpm
RUN npm install -g pnpm

WORKDIR /app

# Copy root package files
COPY package.json pnpm-workspace.yaml ./
COPY pnpm-lock.yaml* ./

# Copy package.json files
COPY packages/scraper/package.json ./packages/scraper/
COPY packages/shared/package.json ./packages/shared/
COPY packages/database/package.json ./packages/database/

# Install all dependencies
RUN pnpm install

# Copy source code
COPY packages/scraper ./packages/scraper
COPY packages/shared ./packages/shared
COPY packages/database ./packages/database
COPY turbo.json ./

# Generate Prisma client
WORKDIR /app/packages/database
RUN pnpm db:generate

# Build shared package
WORKDIR /app
RUN pnpm --filter @kids-events/shared build

# Set working directory to scraper
WORKDIR /app/packages/scraper

# Run scraper
CMD ["pnpm", "dev"]
