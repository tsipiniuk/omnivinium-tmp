# Запуск приложения в Docker

## Требования

- Docker
- Docker Compose
- Git

## Структура проекта

```
omnivinium/
├── frontend/          # Vue.js приложение
├── backend/          # Ruby on Rails приложение
│   └── Core/        # Основной бэкенд
└── deploy/
    └── docker/      # Docker конфигурации
```

## Подготовка

1. Клонируйте репозиторий:
   ```bash
   git clone <repository-url>
   cd omnivinium
   ```

2. Создайте файл `.env` в директории `deploy/docker/`:
   ```bash
   # Frontend
   VITE_API_URL=http://localhost:3001

   # Backend
   RAILS_ENV=development
   DATABASE_URL=postgresql://postgres:postgres@db:5432/omnivinium_development
   RAILS_MAX_THREADS=5
   RAILS_SERVE_STATIC_FILES=true

   # Database
   POSTGRES_USER=postgres
   POSTGRES_PASSWORD=postgres
   POSTGRES_DB=omnivinium_development
   ```

## Запуск приложения

1. Перейдите в директорию с Docker конфигурациями:
   ```bash
   cd deploy/docker
   ```

2. Запустите приложение в режиме разработки:
   ```bash
   docker compose -f docker-compose.dev.yml up --build
   ```

   Флаг `--build` гарантирует, что образы будут пересобраны с последними изменениями.

3. В отдельном терминале выполните миграции базы данных:
   ```bash
   docker compose -f docker-compose.dev.yml exec backend-core rails db:migrate
   ```

## Доступ к приложению

После успешного запуска приложение будет доступно:
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- PostgreSQL: localhost:5432

## Полезные команды

### Просмотр логов
```bash
# Все сервисы
docker compose -f docker-compose.dev.yml logs -f

# Отдельный сервис
docker compose -f docker-compose.dev.yml logs -f frontend
docker compose -f docker-compose.dev.yml logs -f backend-core
docker compose -f docker-compose.dev.yml logs -f db
```

### Выполнение команд в контейнере
```bash
# Frontend
docker compose -f docker-compose.dev.yml exec frontend sh

# Backend
docker compose -f docker-compose.dev.yml exec backend-core bash

# Database
docker compose -f docker-compose.dev.yml exec db psql -U postgres
```

### Остановка приложения
```bash
# Остановка с сохранением данных
docker compose -f docker-compose.dev.yml down

# Остановка с удалением всех данных
docker compose -f docker-compose.dev.yml down -v
```

## Решение проблем

### Очистка Docker
Если возникли проблемы с образами или контейнерами:
```bash
# Остановка всех контейнеров
docker compose -f docker-compose.dev.yml down

# Удаление всех образов
docker rmi $(docker images -q)

# Удаление всех неиспользуемых томов
docker volume prune -f

# Пересборка и запуск
docker compose -f docker-compose.dev.yml up --build
```

### Проблемы с базой данных
Если нужно сбросить базу данных:
```bash
# Удаление и создание базы данных
docker compose -f docker-compose.dev.yml exec db psql -U postgres -c "DROP DATABASE omnivinium_development;"
docker compose -f docker-compose.dev.yml exec db psql -U postgres -c "CREATE DATABASE omnivinium_development;"

# Выполнение миграций
docker compose -f docker-compose.dev.yml exec backend-core rails db:migrate
```

## Разработка

### Добавление новых зависимостей

#### Frontend
```bash
# Внутри контейнера frontend
docker compose -f docker-compose.dev.yml exec frontend yarn add <package-name>
```

#### Backend
```bash
# Внутри контейнера backend-core
docker compose -f docker-compose.dev.yml exec backend-core bundle add <gem-name>
```

### Перезапуск сервисов
```bash
# Перезапуск отдельного сервиса
docker compose -f docker-compose.dev.yml restart frontend
docker compose -f docker-compose.dev.yml restart backend-core
docker compose -f docker-compose.dev.yml restart db

# Перезапуск всех сервисов
docker compose -f docker-compose.dev.yml restart
``` 