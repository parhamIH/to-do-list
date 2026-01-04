@echo off
REM Script برای راه اندازی اولیه پروژه در Windows

echo 🚀 شروع راه اندازی پروژه TodoList...

echo 📦 ساختن Docker Containers...
docker-compose up -d --build

echo ⏳ صبر برای آماده شدن Database...
timeout /t 10

echo 🔄 اجرای Migrations...
docker-compose exec backend python manage.py migrate

echo ✅ راه اندازی تکمیل شد!
echo.
echo 🌐 دسترسی به Services:
echo    Frontend: http://localhost:3000
echo    Backend API: http://localhost:8000/api/
echo    Admin Panel: http://localhost:8000/admin/
echo.
echo 👤 برای ایجاد Superuser اجرا کنید:
echo    docker-compose exec backend python manage.py createsuperuser
