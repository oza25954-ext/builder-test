# Multi-stage build for Next.js application
FROM node:22-alpine AS base

# Install pnpm
RUN corepack enable && corepack prepare pnpm@10.26.2 --activate

# Dependencies stage
FROM base AS deps
WORKDIR /app

# Copy lock file first for better caching
# If lock file doesn't change, Docker will use cache for the install step
COPY pnpm-lock.yaml ./

# Copy package files (package.json files are needed for install)
COPY package.json pnpm-workspace.yaml ./
COPY apps/web/package.json ./apps/web/

# Copy packages directory (needed for monorepo dependency resolution)
# This includes all package.json files in packages and subdirectories
COPY packages ./packages

# Install dependencies
# Using frozen-lockfile for reproducible builds and better cache usage
# Docker cache will be used if pnpm-lock.yaml hasn't changed
# This layer will be cached unless lock file or package.json files change
RUN pnpm install --frozen-lockfile

# Builder stage
FROM base AS builder
WORKDIR /app

# Copy dependencies
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/apps/web/node_modules ./apps/web/node_modules
COPY --from=deps /app/packages ./packages

# Copy source code
COPY . .

# Build arguments
ARG NEXT_PUBLIC_API_URL
ARG HYBRID_MODE
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NODE_ENV=production
ENV HYBRID_MODE=$HYBRID_MODE

# Build the application
RUN NEXTJS_STANDALONE=true pnpm build --filter=@pegasus/web 

# Runner stage
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production

# Create non-root user
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy standalone output
# Standalone output includes only necessary files and optimized node_modules
# In monorepo, standalone preserves the directory structure
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=builder --chown=nextjs:nodejs /app/apps/web/public ./apps/web/public

USER nextjs

EXPOSE 4000

ENV PORT=4000
ENV HOSTNAME="0.0.0.0"

# Standalone output structure in monorepo: server.js is at apps/web/server.js
CMD ["node", "apps/web/server.js"]

