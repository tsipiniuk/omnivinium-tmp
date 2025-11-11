# Omnivinium Template

A monorepo template for full-stack web applications with separate frontend and backend components.

## Technologies

### Frontend
- **Vue 3** - Progressive JavaScript framework
- **TypeScript** - Typed JavaScript
- **Vite** - Fast build tool
- **PrimeVue** - UI component library
- **TailwindCSS** - CSS framework for styling
- **Pinia** - State management
- **Vue Router** - Routing
- **Vue i18n** - Internationalization
- **Axios** - HTTP client
- **Chart.js** - Chart library
- **ESLint + Stylelint** - Code linting

### Backend
- **Rails 8.0.1** - Ruby web framework
- **PostgreSQL** - Relational database
- **Devise + JWT** - Authentication
- **Puma** - Web server
- **Solid Cache/Queue/Cable** - New Rails 8 features
- **Rack CORS** - CORS support
- **RuboCop** - Ruby code linting

### Deployment
- **Docker** - Containerization
- **Docker Compose** - Orchestration for development
- **Kubernetes** - Orchestration for production

## Project Structure

```
omnivinium-tmp/
├── backend/           # Rails backend
│   └── Core/         # Main Rails application
├── frontend/         # Vue.js frontend
├── deploy/           # Deployment configurations
│   ├── docker/       # Docker configurations
│   └── kuber/        # Kubernetes manifests
└── .gitignore        # Global ignore rules
```

## Development Setup

### Prerequisites

- Docker and Docker Compose
- Node.js 18+ (for local frontend development)
- Ruby 3.2+ (for local backend development)
- Yarn or npm

### Quick Start with Docker

1. **Configure environment variables:**
   ```bash
   cp deploy/docker/.env.example deploy/docker/.env.development
   # Edit .env.development as needed
   ```

2. **Start services:**
   ```bash
   cd deploy/docker
   docker-compose -f docker-compose.dev.yml up --build
   ```

3. **Access applications:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - PostgreSQL: localhost:5432

### Local Development

#### Frontend
```bash
cd frontend
yarn install
yarn dev
# Application will be available at http://localhost:5173
```

#### Backend
```bash
cd backend/Core
bundle install
rails db:create db:migrate
rails server
# API will be available at http://localhost:3000
```

### Scripts

#### Frontend
```bash
yarn dev          # Start dev server
yarn build        # Build for production
yarn serve        # Preview build
yarn lint:script  # Lint JavaScript/TypeScript
yarn lint:style   # Lint styles
```

#### Backend
```bash
rails server      # Start server
rails console     # Rails console
rails db:migrate  # Database migrations
rails test        # Run tests
bundle exec rubocop # Lint code
```

## Configuration

### Environment Variables

Create `.env` files in appropriate directories based on examples:

- `deploy/docker/.env.development` - for Docker development
- `frontend/.env.development` - for local frontend
- `backend/Core/.env` - for local backend

### Database

PostgreSQL is used by default. For Docker development, the database starts automatically.

## Development

### Code Style

The project uses automatic formatting and linting:

- **Frontend**: ESLint, Stylelint, Prettier
- **Backend**: RuboCop

### Git Hooks

Pre-commit hooks are configured via Husky for automatic linting.

## Deployment

### Docker

```bash
# Build images
docker build -f frontend/Dockerfile -t frontend .
docker build -f backend/Core/Dockerfile -t backend .

# Run via docker-compose
docker-compose -f deploy/docker/docker-compose.yml up
```

### Kubernetes

Kubernetes manifests are located in `deploy/kuber/`. Use the `build-images.sh` script to build images.

## Contributing

1. Create a feature branch from `main`
2. Make changes
3. Run linting: `yarn lint:script && yarn lint:style` (frontend) or `rubocop` (backend)
4. Create a Pull Request

## License

MIT License

Copyright (c) 2025 Omnivinium

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
