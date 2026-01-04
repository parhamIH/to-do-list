# Docker Setup برای Todo List Application

این راهنما شامل تمام مراحلی است که برای اجرای پروژه با Docker نیاز دارید.

## ✅ Prerequisites

- Docker نصب شده باشد ([دانلود](https://www.docker.com/products/docker-desktop))
- Docker Compose نصب شده باشد (معمولا با Docker Desktop میاید)

## 📦 ساختار پروژه

```
todolist/
├── backend/          # Django REST API
│   └── Dockerfile
├── frontend/todo/    # React + Vite
│   └── Dockerfile
├── docker-compose.yml
├── .env.example
└── README_DOCKER.md
```

## 🚀 راه اندازی سریع

### مرحله 1: Clone یا دانلود پروژه
```bash
cd c:\Users\prhm\Desktop\prj\todolist
```

### مرحله 2: ایجاد فایل .env
```bash
copy .env.example .env
```

### مرحله 3: ساخت و اجرای Docker Containers
```bash
docker-compose up --build
```

اگر می‌خواهید در background اجرا شود:
```bash
docker-compose up -d --build
```

### مرحله 4: بررسی وضعیت Services

```bash
docker-compose ps
```

## 🌐 دسترسی به Services

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **Admin Panel**: http://localhost:8000/admin
- **Database**: localhost:5432

## 📝 دستورات مفید

### مشاهده Logs
```bash
# تمام services
docker-compose logs

# فقط backend
docker-compose logs backend

# فقط frontend
docker-compose logs frontend

# فقط database
docker-compose logs db

# Real-time logs
docker-compose logs -f
```

### اجرای Migrations
```bash
docker-compose exec backend python manage.py migrate
```

### ایجاد Superuser برای Admin
```bash
docker-compose exec backend python manage.py createsuperuser
```

### توقف Services
```bash
docker-compose stop
```

### حذف Containers و Volumes
```bash
# فقط containers
docker-compose down

# همراه با database
docker-compose down -v
```

### Rebuild Services
```bash
docker-compose up --build
```

## 🔧 تنظیمات پیشرفته

### تغییر Ports
فایل `docker-compose.yml` را ویرایش کنید:

```yaml
services:
  backend:
    ports:
      - "8001:8000"  # backend بر روی port 8001
  
  frontend:
    ports:
      - "3001:3000"  # frontend بر روی port 3001
```

### استفاده از Environment Variables
تنظیمات را در فایل `.env` تغییر دهید.

## 🐛 Troubleshooting

### خطا: "Port is already in use"
```bash
# پیدا کردن process که از port استفاده می‌کند
netstat -ano | findstr :<port_number>

# کشتن process
taskkill /PID <PID> /F
```

### خطا: "Cannot connect to Docker daemon"
- مطمئن شوید Docker Desktop اجرا می‌شود
- بر Windows: بررسی WSL 2 backend

### Database Connection Issues
```bash
# بررسی database
docker-compose exec db psql -U todouser -d todolist

# Run migrations again
docker-compose exec backend python manage.py migrate
```

## 📊 مراقبت و نگهداری

### تمیز کردن Unused Resources
```bash
docker system prune
```

### Backup Database
```bash
docker-compose exec db pg_dump -U todouser todolist > backup.sql
```

### Restore Database
```bash
cat backup.sql | docker-compose exec -T db psql -U todouser todolist
```

## 🔐 نکات امنیتی

⚠️ این تنظیمات **فقط برای Development** است. برای Production:

1. تغییر `SECRET_KEY` در settings.py
2. تنظیم `DEBUG = False`
3. استفاده از strong password برای database
4. تنظیم `CORS_ALLOWED_ORIGINS` صحیح
5. استفاده از HTTPS

## 📚 منابع مفید

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Django Docker Setup](https://docs.djangoproject.com/en/6.0/topics/install/)

## ✨ مشکلی پیدا شد؟

اگر با مشکلی مواجه شدید:

1. Logs را بررسی کنید: `docker-compose logs`
2. Containers را متوقف کنید: `docker-compose down`
3. دوباره rebuild کنید: `docker-compose up --build`
