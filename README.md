# เว็บการ์ดเชิญร่วมงานอุปสมบท (บวชนาคคู่)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FErbiyon%2Fbuad)

Landing Page หน้าเดียวสำหรับเชิญเพื่อน ๆ มาร่วมงานอุปสมบท (บวชนาคคู่) พัฒนาด้วย **Next.js (Stable)**, **React**, **Tailwind CSS** และออกแบบระบบสี ตัวอักษร และเลย์เอาต์ด้วย **UI/UX Pro Max (`https://uupm.cc/`)**

## รายละเอียดงานมงคล

- **ชื่องาน:** ขอเชิญเพื่อน ๆ ร่วมงานอุปสมบท (บวชนาคคู่)
- **วันจัดงาน:** วันจันทร์ที่ 28 ธันวาคม 2569 (วันเดียว)
- **กำหนดการพิธี (คร่าวๆ):**
  - **ช่วงเช้า:** ปลงผมนาค
  - **ช่วงบ่าย:** เดินทางสู่วัด
- **สถานที่:** ณ วัดศรีสมบูรณ์ ตำบลสักงาม อำเภอคลองลาน จังหวัดกำแพงเพชร

## เทคโนโลยีและเวอร์ชัน (Stable)

- **Next.js:** `16.5.0` (App Router + TypeScript)
- **React / React DOM:** `19.3.1`
- **Tailwind CSS:** `4.3.3`
- **Lucide Icons:** `lucide-react`
- **Design System (`uupm.cc`):** `design-system/buad-dual-ordination/MASTER.md`

## การปรับแต่งชื่อนาคและข้อความ

สามารถแก้ไขรายชื่อนาคทั้งสองท่าน (`นาคไก่` / `นาคมัด`), ชื่อเล่น, ข้อความคำขอขมา หรือเวลาเพิ่มเติมได้ในไฟล์เดียวที่:

- `src/config/invitation.ts`

## การรันบนเครื่อง

```bash
npm install
npm run dev
```

เปิดเบราว์เซอร์ไปที่ `http://localhost:3000`

## การ Deploy บน Vercel ผ่าน GitHub

1. กดปุ่ม **Deploy with Vercel** ด้านบน หรือเข้า [Vercel Dashboard](https://vercel.com/new)
2. เลือก Import Repository **`Erbiyon/buad`**
3. Vercel จะตรวจจับ `Next.js` และอ่านค่าจาก `vercel.json` (Region `sin1` สิงคโปร์) ให้อัตโนมัติ
4. กด **Deploy** และทุกครั้งที่ `git push` ขึ้น branch `main` ระบบจะอัปเดตหน้าเว็บให้อัตโนมัติ
