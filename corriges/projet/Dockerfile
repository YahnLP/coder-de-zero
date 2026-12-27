FROM node:24-slim
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev
COPY serveur.js ./
COPY public ./public
RUN mkdir /data && chown node /data
ENV BASE=/data/bibliotheque.db
USER node
EXPOSE 3000
CMD ["node", "serveur.js"]
