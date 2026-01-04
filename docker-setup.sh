#!/bin/bash
# Script برای راه اندازی اولیه پروژه

echo "🚀 شروع راه اندازی پروژه TodoList..."

echo "📦 ساختن Docker Containers..."
docker-compose up -d --build

echo "⏳ صبر برای آماده شدن Database..."
sleep 10

echo "🔄 اجرای Migrations..."
docker-compose exec -T backend python manage.py migrate

echo "👤 ایجاد Superuser..."
echo "from django.contrib.auth import get_user_model; User = get_user_model(); User.objects.create_superuser('admin', 'admin@example.com', 'admin123') if not User.objects.filter(username='admin').exists() else None" | docker-compose exec -T backend python manage.py shell

echo "✅ راه اندازی تکمیل شد!"
echo ""
echo "🌐 دسترسی به Services:"
echo "   Frontend: http://localhost:3000"
echo "   Backend API: http://localhost:8000/api/"
echo "   Admin Panel: http://localhost:8000/admin/"
echo ""
echo "🔑 Admin Credentials:"
echo "   Username: admin"
echo "   Password: admin123"
