FROM node:22 as base

RUN corepack enable

# Настраиваем Yarn 4 (указан в package.json)
WORKDIR /app
COPY package.json yarn.lock ./
RUN corepack prepare yarn@4.7.0 --activate

COPY . .
RUN yarn install --immutable

RUN chmod +x entrypointdev.sh
ENTRYPOINT ["./entrypointdev.sh"]
