# GTA 5 RP Demo

GTA 5 RP сервер, созданный для изучения разработки под RageMP.
Основная цель проекта - реализация серверной логики, взаимодействия клиента и сервера, работы с CEF, gRPC, базой данных и разделение приложения на отдельные компоненты.

## Архитектура

Проект состоит из нескольких частей:

- **RageMP server** — основная серверная логика;
- **RageMP client** — клиентская логика;
- **CEF** — React-интерфейс, отображаемый внутри игры;
- **Python gRPC backend** — отдельный backend-сервис;
- **protobuf** — контракты взаимодействия между Node.js и Python.


## Требования

Для работы с проектом необходимы:

- Node.js
- npm
- Python 3.14+
- Файлы сервера RageMP

## Установка

### Клонирование

```powershell
git clone <репозиторий>
cd <репозиторий>
```

### Установка Node.js зависимостей

```powershell
npm run install:all
```

### Python backend

Перейти в папку `_grpc_backend` и создать виртуальное окружение

```powershell
cd _grpc_backend
python -m venv .venv
```

Активация окружения

```powershell
.\.venv\Scripts\Activate.ps1
```

Установка зависимостей

```powershell
pip install -r requirements.txt
```

### Настройка окружения

```powershell
cp .env.example .env
```

### Миграция базы данных

При наличии утилиты Task

```powershell
cd _grpc_backend
task migrate
```

либо

```powershell
cd _grpc_backend/backend
python -m tortoise -c config.TORTOISE_ORM migrate
```

### Сборка

```powershell
npm run build
```

### Запуск

```powershell
cd _grpc_backend
task runserver
```

либо 

```powershell
cd _grpc_backend/backend
python main.py
```

Python backend должен быть запущен до запуска RageMP-сервера.
После этого можно запускать `ragemp-server.exe`

## Protobuf

Исходные `.proto` файлы находятся в:

```
_protobuf/
```

Для запуска проекта генерация не требуется. При изменении каких-либо `.proto` файлов необходимо запустить команды

Для Node.js:

```powershell
npm run grpc:generate
```

Для Python backend:

```powershell
task grpc:generate
```

## Реализованные фичи

- регистрация
- авторизация
- работа с backend через gRPC
- работа с базой данных
- система interactables
- работа водителем автобуса
- начисление игровой валюты

