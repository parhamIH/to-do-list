# TodoList Application 📝

A full-stack todo application built with Django REST Framework and React.

## 🚀 Features

- ✅ Create, read, update, and delete tasks
- 📂 Organize tasks by categories
- ⏰ Set due dates for tasks
- ✨ Filter tasks (all, completed, incomplete)
- 🎨 Beautiful and responsive UI
- 🔌 RESTful API backend
- 🐳 Docker support for easy deployment

## 📋 Tech Stack

### Backend
- **Framework**: Django 6.0
- **API**: Django REST Framework
- **Database**: PostgreSQL
- **CORS**: django-cors-headers

### Frontend
- **Library**: React 19
- **Build Tool**: Vite
- **Styling**: CSS3 with gradients and animations

## 🛠️ Installation & Setup

### Prerequisites
- Python 3.12+
- Node.js 20+
- Docker & Docker Compose (optional)

### Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv .venv
.\.venv\Scripts\activate  # Windows
source .venv/bin/activate  # macOS/Linux

# Install dependencies
pip install -r requarments.txt

# Run migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Start server
python manage.py runserver 0.0.0.0:8000
```

### Frontend Setup

```bash
cd frontend/todo

# Install dependencies
npm install

# Start development server
npm run dev
```

## 🌐 Access Points

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8000/api/
- **Admin Panel**: http://localhost:8000/admin/

## 🐳 Docker Deployment

```bash
docker-compose up --build
```

This will start:
- Django backend on port 8000
- React frontend on port 3000
- PostgreSQL database on port 5432

## 📝 API Endpoints

### Tasks
- `GET /api/tasks/` - List all tasks
- `POST /api/tasks/` - Create a new task
- `GET /api/tasks/<id>/` - Get task details
- `PATCH /api/tasks/<id>/` - Update a task
- `DELETE /api/tasks/<id>/` - Delete a task

### Categories
- `GET /api/categories/` - List all categories
- `POST /api/categories/` - Create a new category
- `GET /api/categories/<id>/` - Get category details
- `PATCH /api/categories/<id>/` - Update a category
- `DELETE /api/categories/<id>/` - Delete a category

## 📦 Project Structure

```
todolist/
├── backend/
│   ├── core/                 # Django project settings
│   ├── todolist/             # Todo app
│   ├── manage.py
│   ├── Dockerfile
│   └── requarments.txt
├── frontend/
│   └── todo/
│       ├── src/              # React components
│       ├── package.json
│       ├── Dockerfile
│       └── vite.config.js
├── docker-compose.yml
└── README.md
```

## 🔐 Admin Credentials

Default superuser created during setup:
- **Username**: admin
- **Email**: admin@example.com
- **Password**: (set during creation)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

TodoList Dev Team

---

**Happy coding! 🚀**
