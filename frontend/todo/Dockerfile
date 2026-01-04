# Stage 1: Build
FROM node:20-alpine AS builder

WORKDIR /app

# کپی کردن package.json و package-lock.json
COPY package.json package-lock.json* ./

# نصب dependencies
RUN npm ci

# کپی کردن source code
COPY . .

# build کردن پروژه
RUN npm run build

# Stage 2: Production
FROM node:20-alpine

WORKDIR /app

# نصب serve برای اجرای static files
RUN npm install -g serve

# کپی کردن build output از stage 1
COPY --from=builder /app/dist ./dist

# Expose port
EXPOSE 3000

# اجرای پروژه
CMD ["serve", "-s", "dist", "-l", "3000"]
