# Развертывание в Kubernetes

## Подготовка

1. Убедитесь, что у вас установлен и настроен kubectl
2. Убедитесь, что у вас есть доступ к кластеру Kubernetes
3. Установите Ingress Controller, если еще не установлен:
   ```bash
   kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v1.8.2/deploy/static/provider/cloud/deploy.yaml
   ```

## Локальный реестр Docker

Скрипт `build-images.sh` автоматически:
1. Запускает локальный реестр Docker на порту 5000
2. Собирает образы frontend и backend
3. Публикует образы в локальный реестр
4. Настраивает minikube для работы с локальным реестром (если используется minikube)

Проверить работу локального реестра можно командой:
```bash
curl http://localhost:5000/v2/_catalog
```

## Сборка и публикация образов

```bash
chmod +x build-images.sh
./build-images.sh
```

## Развертывание

1. Создайте namespace:
   ```bash
   kubectl apply -f namespace.yaml
   ```

2. Создайте ConfigMap и Secret:
   ```bash
   kubectl apply -f configmap.yaml
   kubectl apply -f secrets.yaml
   ```

3. Создайте PersistentVolumeClaim для PostgreSQL:
   ```bash
   kubectl apply -f postgres-pvc.yaml
   ```

4. Разверните базу данных:
   ```bash
   kubectl apply -f postgres.yaml
   ```

5. Разверните backend и frontend:
   ```bash
   kubectl apply -f backend.yaml
   kubectl apply -f frontend.yaml
   ```

6. Настройте Ingress:
   ```bash
   kubectl apply -f ingress.yaml
   ```

## Проверка

1. Проверьте статус подов:
   ```bash
   kubectl get pods -n omnivinium
   ```

2. Проверьте сервисы:
   ```bash
   kubectl get services -n omnivinium
   ```

3. Проверьте Ingress:
   ```bash
   kubectl get ingress -n omnivinium
   ```

4. Проверьте образы в локальном реестре:
   ```bash
   curl http://localhost:5000/v2/_catalog
   ```

## Доступ к приложению

После успешного развертывания приложение будет доступно:
- Frontend: http://localhost/
- Backend API: http://localhost/api/

## Удаление

Для удаления всех ресурсов выполните:
```bash
kubectl delete namespace omnivinium
```

Для остановки локального реестра:
```bash
docker stop registry
docker rm registry
``` 