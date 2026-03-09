# Build stage
FROM ruby:3.3.1-alpine AS build

RUN apk add --no-cache \
    build-base \
    postgresql-dev \
    tzdata \
    git \
    yaml-dev

WORKDIR /app

COPY Gemfile Gemfile.lock ./
RUN bundle config set --local without 'development test' && \
    bundle install --jobs 4 --retry 3

COPY . .

# Production stage
FROM ruby:3.3.1-alpine

RUN apk add --no-cache \
    postgresql-dev \
    tzdata \
    bash \
    jemalloc

WORKDIR /app

COPY --from=build /usr/local/bundle /usr/local/bundle
COPY --from=build /app /app

ENV RAILS_ENV=production \
    RAILS_LOG_TO_STDOUT=true \
    BUNDLE_WITHOUT="development test"

EXPOSE 3001

ENTRYPOINT ["./bin/docker-entrypoint"]
CMD ["./bin/rails", "server", "-b", "0.0.0.0", "-p", "3001"]
