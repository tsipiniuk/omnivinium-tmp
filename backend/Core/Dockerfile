FROM ruby:3.2-alpine

# Установка необходимых зависимостей
RUN apk add --no-cache \
    build-base \
    postgresql-dev \
    tzdata \
    nodejs \
    yarn \
    git \
    bash \
    vim \
    yaml-dev

# Установка правильной версии Bundler
RUN gem install bundler:2.5.22

# Создание рабочей директории
WORKDIR /app

# Установка зависимостей
COPY Gemfile Gemfile.lock ./
RUN bundle _2.5.22_ config set --local without 'production' && \
    bundle _2.5.22_ install --jobs 4 --retry 3

# Настройка переменных окружения по умолчанию
ENV RAILS_ENV=development \
    RAILS_LOG_TO_STDOUT=true \
    BUNDLE_APP_CONFIG=/app/.bundle

# Открытие порта
EXPOSE 3001

# Запуск приложения
CMD ["bundle", "exec", "rails", "server", "-b", "0.0.0.0", "-p", "3001"] 