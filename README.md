# ระบบจัดการและแสดงผล Log (Log Management)

ระบบสำหรับค้นหาและแสดงผลข้อมูล Log พร้อมตัวกรองหลายเงื่อนไข และสามารถส่งออกรายงานเป็นไฟล์ Excel ได้

## Branch สำหรับส่งงาน

กรุณาตรวจงานที่ branch: `main`

## Deployment

โปรเจกต์นี้ Deploy บน **Render**

- Frontend URL: https://firmer-frontend.onrender.com/

> หมายเหตุ: เมื่อเปิดลิงก์ครั้งแรก อาจใช้เวลาโหลดประมาณ 1 นาที

## Tech Stack

### Frontend

- React (Vite)
- Tailwind CSS

### Backend

- Node.js
- Express.js
- MongoDB (Mongoose)

## วิธีติดตั้งและรันโปรเจกต์

### 1. Run Backend

```bash
cd Backend
npm install
npm start
```

### 2. Run Frontend

```bash
cd Frontend
npm install
npm run dev
```

## สิ่งที่ทำได้ตามโจทย์

1. งานหลัก
2. Export รายงานเป็นไฟล์ Excel
3. Deploy ขึ้น Cloud (Render)
