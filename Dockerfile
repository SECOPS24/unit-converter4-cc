FROM node:22-slim
ENV NODE_ENV=production
WORKDIR /app
# The app has no dependencies, so npm is not needed at all.
RUN rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx
COPY server.js ./
COPY public ./public
USER node
EXPOSE 3000
CMD ["node", "server.js"]
