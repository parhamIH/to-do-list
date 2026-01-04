# استفاده از Python 3.12 بعنوان base image
FROM python:3.12-slim

# تنظیم working directory
WORKDIR /app

# نصب dependencies سیستمی
RUN apt-get update && apt-get install -y \
    gcc \
    postgresql-client \
    && rm -rf /var/lib/apt/lists/*

# کپی کردن requirements.txt
COPY requarments.txt .

# نصب Python dependencies
RUN pip install --no-cache-dir -r requarments.txt

# کپی کردن کل پروژه
COPY . .

# Expose port
EXPOSE 8000

# اجرای Django server
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]
