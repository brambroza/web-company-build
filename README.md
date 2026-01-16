# SaTech Web App

เว็บแอปสำหรับเว็บไซต์องค์กร พร้อมระบบแอดมินเพื่อจัดการเนื้อหา, SEO, แบรนด์ และหลายภาษา เชื่อมต่อกับ Supabase เป็นแบ็กเอนด์หลัก

## ฟีเจอร์หลัก
- หน้าเว็บสาธารณะ: Home, Services, Products, Machines, About
- แอดมินแดชบอร์ดพร้อมระบบล็อกอิน
- จัดการบริการ/สินค้า/เกี่ยวกับ/ฟุตเตอร์/แบรนด์
- Visual Editor สำหรับอัปเดตคอนเทนต์แบบทันที
- SEO Manager สำหรับจัดการเมตาแท็กแบบไดนามิก
- ระบบแปลภาษา (Translations)
- อัปโหลดรูปภาพไปที่ Supabase Storage

## เทคโนโลยีที่ใช้
- React + Vite
- React Router
- Tailwind CSS + Radix UI
- Supabase (Database, Auth, Storage)
- Framer Motion

## เริ่มต้นใช้งาน
ติดตั้ง dependencies:
```bash
npm install
```

รันโหมดพัฒนา:
```bash
npm run dev
```

บิลด์สำหรับโปรดักชัน:
```bash
npm run build
```

พรีวิวบิลด์:
```bash
npm run preview
```

## การตั้งค่า Supabase
การเชื่อมต่อ Supabase ถูกกำหนดไว้ที่ `src/lib/customSupabaseClient.js` (URL และ Anon Key)

ตารางข้อมูลที่ใช้งาน:
- `site_services`
- `site_products`
- `site_content`
- `translations`
- `seo_settings`
- `footer_settings`
- `branding_settings`

Storage bucket ที่ใช้งาน:
- `site-uploads`

แนะนำ: หากใช้งานจริงในโปรดักชัน ควรย้ายคีย์ไปใช้ Environment Variables และตั้งค่าความปลอดภัยใน Supabase ให้เหมาะสม

## โครงสร้างโปรเจกต์ (ย่อ)
- `src/pages` หน้าสาธารณะและหน้าแอดมิน
- `src/components` คอมโพเนนต์ UI
- `src/contexts` ตัวจัดการ state ระดับแอป (Auth, Branding, Language, Visual Editor)
- `src/layouts` โครงหน้าแอดมิน

## เส้นทางสำคัญ
- `/` หน้า Home
- `/services` รายการบริการ
- `/products` รายการสินค้า
- `/machines` เครื่องจักร
- `/about` เกี่ยวกับบริษัท
- `/admin` แอดมิน (ต้องล็อกอิน)
- `/admin/login` หน้าเข้าสู่ระบบแอดมิน

## สคริปต์ที่มี
- `npm run dev` เริ่มเซิร์ฟเวอร์ dev ที่พอร์ต 3000
- `npm run build` สร้างไฟล์โปรดักชัน (มีขั้นตอน generate-llms)
- `npm run preview` พรีวิวไฟล์โปรดักชัน

## หมายเหตุ
โปรเจกต์นี้เป็นแบบ private และยังไม่ระบุสัญญาอนุญาตอย่างเป็นทางการ
