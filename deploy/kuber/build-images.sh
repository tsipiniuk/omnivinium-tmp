#!/bin/bash

# Запуск локального реестра Docker, если он еще не запущен
if ! docker ps | grep -q "registry:2"; then
  echo "Starting local Docker registry..."
  docker run -d -p 5000:5000 --name registry registry:2
else
  echo "Local Docker registry is already running"
fi

# Сборка и публикация frontend
cd ../../frontend
docker build -t frontend:latest -f Dockerfile .
docker tag frontend:latest localhost:5000/frontend:latest
docker push localhost:5000/frontend:latest

# Сборка и публикация backend
cd ../backend/Core
docker build -t backend-core:latest -f Dockerfile.dev .
docker tag backend-core:latest localhost:5000/backend-core:latest
docker push localhost:5000/backend-core:latest

echo "Images built and pushed to local registry successfully!"

# Обновляем конфигурацию minikube для использования локального реестра
if command -v minikube &> /dev/null; then
  echo "Configuring minikube to use local registry..."
  minikube addons enable registry
  minikube kubectl -- set image deployment/frontend frontend=localhost:5000/frontend:latest -n omnivinium
  minikube kubectl -- set image deployment/backend-core backend-core=localhost:5000/backend-core:latest -n omnivinium
fi 