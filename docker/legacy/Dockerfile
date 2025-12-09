# Production build for pegasus-web application
# Multi-stage build: build stage and nginx stage

# Build stage
FROM node:12-alpine AS builder
WORKDIR /app

# Install build dependencies for node-sass native bindings
# Using cache to speed up subsequent builds
RUN apk add --update-cache \
    python3 \
    make \
    g++ \
    libc6-compat \
    && ln -sf python3 /usr/bin/python \
    && rm -rf /var/cache/apk/*

# Copy package.json first for better caching
COPY package.json ./

# Setup .npmrc file for Nexus registry authentication
RUN echo "=== Creating Nexus registry .npmrc ===" && \
    echo "registry=https://nexus.commencis.com/repository/npm-group/" > /root/.npmrc && \
    echo "//nexus.commencis.com/repository/npm-group/:username=pegasus-external-wfe" >> /root/.npmrc && \
    echo "//nexus.commencis.com/repository/npm-group/:_password=WUk1aEFzZUF5RzNUeHBo" >> /root/.npmrc && \
    echo "//nexus.commencis.com/repository/npm-group/:always-auth=true" >> /root/.npmrc

# Install dependencies with cache mount for faster subsequent builds
# Using BuildKit cache mount to persist npm cache and node_modules between builds
RUN --mount=type=cache,target=/root/.npm \
    --mount=type=cache,target=/app/node_modules \
    echo "=== Starting npm install (skipping scripts) ===" && \
    npm install --legacy-peer-deps --no-audit --no-fund --ignore-scripts --prefer-offline && \
    echo "=== Rebuilding node-sass ===" && \
    (npm rebuild node-sass --legacy-peer-deps 2>&1 || \
     (echo "=== Warning: node-sass rebuild failed, continuing anyway ===" && true))

# Copy source code and config files
# Note: dist folder will be included if it exists (see .dockerignore - !dist/)
# Docker will cache the dist layer separately if it exists and hasn't changed
COPY . .

# Build arguments
ARG BUILD_ENV=prod
ARG FORCE_BUILD=false
ENV NODE_ENV=production
# Use 'local' to enable proxy endpoints (/local/mw) which are proxied by Express server
# This solves CORS issues by making requests same-origin
ENV BUILD_ENV=${BUILD_ENV}
ENV FORCE_BUILD=${FORCE_BUILD}
ENV API_URL=${API_URL}

# Build the application only if dist doesn't exist or FORCE_BUILD is true
# Optimized build flags: --no-source-map (faster), --progress (show progress), --bail (stop on error)
# Using BuildKit cache mount for webpack cache to speed up subsequent builds
RUN --mount=type=cache,target=/app/.webpack-cache \
    if [ -d "dist" ] && [ -n "$(ls -A dist 2>/dev/null)" ] && [ "$FORCE_BUILD" != "true" ]; then \
        echo "=== Using cached dist folder, skipping build ===" && \
        ls -la dist/ | head -10; \
    else \
        echo "=== Building application (FORCE_BUILD=$FORCE_BUILD) ===" && \
        npm run clean && \
        NODE_OPTIONS="--max-old-space-size=4096" \
        WEBPACK_CACHE_DIR=/app/.webpack-cache \
        UV_THREADPOOL_SIZE=$(nproc) \
        npx webpack -p --env=${BUILD_ENV} --no-source-map --progress --bail 2>&1 | tee /tmp/build.log || (cat /tmp/build.log && exit 1); \
    fi

# Nginx stage - serve static files with nginx
FROM nginx:1.29-alpine

# Copy built files from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy nginx configuration from builder stage and change port to 3000
COPY --from=builder /app/config/nginx.conf /tmp/nginx.conf
RUN sed 's/listen       80;/listen       3000;/' /tmp/nginx.conf > /etc/nginx/conf.d/default.conf && \
    rm /tmp/nginx.conf

# Expose port 3000 (to match legacy app port)
EXPOSE 3000

# Start nginx
CMD ["nginx", "-g", "daemon off;"]

