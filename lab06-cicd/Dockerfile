# ---------- Stage 1: dependency layer ----------
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
 
# ---------- Stage 2: minimal runtime ----------
FROM node:20-alpine AS runtime
ENV NODE_ENV=production
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY package.json ./
COPY src ./src
# Copy application source and static assets (/lab07-proof.css)
COPY public ./public
# Inject commit SHA at build time for /api/status verification
ARG GIT_SHA=unknown
ENV GIT_SHA=${GIT_SHA}
# Remove bundled npm/yarn in runtime stage to eliminate vulnerable tar@6.2.1
RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx /opt/yarn* /usr/local/bin/yarn /usr/local/bin/yarnpkg
# Run as non-root user
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:3000/healthz || exit 1
CMD ["node", "src/server.js"]