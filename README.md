โครงสร้างโปรเจกต์
library-api/
├── data/
│ ├── books.json
│ ├── authors.json
│ └── categories.json
├── src/
│ ├── controllers/
│ ├── routes/
│ ├── models/
│ ├── middleware/
│ └── app.js
├── package.json
└── server.js

# วิธีการรันโปรเจกต์
1. สร้างโครงสร้างไฟล์ตามที่กําหนด
2. เปิด terminal สร้างโปรเจกต์ใหม่ด้วย npm init
3. ติดตั้ง dependencies
npm install express cors morgan uuid
npm install --save-dev nodemon
4. รันเซิร์ฟเวอร์ node server.js
5. เปิด browser http://localhost:3000
6. เปิด Postman เพื่อทดสอบ API

# API endpoints
## Books Endpoints
GET /api/books → ดึงรายการหนังสือทั้งหมด
GET /api/books/:id → ดึงข้อมูลหนังสือตาม ID
POST /api/books → เพิ่มหนังสือใหม่
PUT /api/books/:id → แก้ไขข้อมูลหนังสือตาม ID
DELETE /api/books/:id → ลบหนังสือตาม ID

## Authors Endpoints
GET /api/authors → ดึงรายการผู้เขียนทั้งหมด
GET /api/authors/:id → ดึงข้อมูลผู้เขียนตาม ID
POST /api/authors → เพิ่มผู้เขียนใหม่
PUT /api/authors/:id → แก้ไขข้อมูลผู้เขียนตาม ID
DELETE /api/authors/:id → ลบผู้เขียนตาม ID

## Categories Endpoints
GET /api/categories → ดึงรายการหมวดหมู่ทั้งหมด
GET /api/categories/:id → ดึงข้อมูลหมวดหมู่ตาม ID
POST /api/categories → เพิ่มหมวดหมู่ใหม่
PUT /api/categories/:id → แก้ไขข้อมูลหมวดหมู่ตาม ID
DELETE /api/categories/:id → ลบหมวดหมู่ตาม ID