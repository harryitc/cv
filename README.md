# HarryITC — Tech & AI CV Website (`harryitc.io.vn`)

Website hồ sơ năng lực cá nhân (Interactive Developer & AI Engineer CV) mang phong cách **Cybernetic Systems / AI HUD**, tối ưu tốc độ trên **Cloudflare Workers Static Assets**.

## Điểm nổi bật

- **Giao diện Công nghệ & AI sắc nét:** Tông màu Deep Obsidian Cyber-Slate kết hợp Electric Cyan & Terminal Emerald, lưới kỹ thuật mảnh và khung viền HUD hiện đại.
- **Bộ 3 Font AI hỗ trợ trọn vẹn Tiếng Việt:** `Chakra Petch` (Display/Headings) + `Space Grotesk` (Body) + `JetBrains Mono` (Code/Telemetry).
- **Điền thông tin tại 1 file duy nhất:** Mọi nội dung CV (họ tên, chức danh, liên hệ, chỉ số, kỹ năng, kinh nghiệm, dự án, học vấn, chứng chỉ) nằm tập trung trong [`src/data/cvData.ts`](./src/data/cvData.ts).
- **Hỗ trợ Song ngữ `VI / EN` tức thì** và **Xuất PDF chuẩn A4 (`Ctrl/⌘ + P` hoặc nút Xuất PDF)**.
- **AI Command Terminal (`⌘K` / `Ctrl+K`):** Trợ lý hỏi-đáp nhanh trên dữ liệu CV thực tế ngay tại trình duyệt.
- **Tích hợp sẵn UI/UX Knowledge Base & Agent Guide:** Quy chuẩn thiết kế và hướng dẫn cho AI Agent tại [`AGENTS.md`](./AGENTS.md) và [`.agents/ui-ux-knowledge/`](./.agents/ui-ux-knowledge/).

## Điền thông tin CV của bạn ở đâu?

1. Mở file [`src/data/cvData.ts`](./src/data/cvData.ts).
2. Thay các giá trị mẫu trong `identity`, `metrics`, `socials`, `skillGroups`, `experiences`, `projects`, `education`, `certifications` bằng thông tin thật của bạn.
3. (Tuỳ chọn) Cập nhật thẻ `<title>` và `<meta name="description">` trong [`index.html`](./index.html).
4. Chạy build & deploy lại lên Cloudflare:
   ```bash
   npm run deploy
   ```

## Phát triển & Triển khai

```bash
# Cài đặt gói phụ thuộc
npm install

# Chạy môi trường phát triển cục bộ
npm run dev

# Kiểm tra kiểu TypeScript & dựng bản production
npm run typecheck
npm run build

# Triển khai lên Cloudflare Workers
npm run deploy
```

## Kết nối tên miền `harryitc.io.vn`

- **Qua Cloudflare Dashboard (nhanh nhất):**
  Truy cập **Cloudflare Dashboard → Workers & Pages → `harryitc-cv` → Settings → Domains & Routes → Add → Custom Domain**, nhập `harryitc.io.vn` (và `www.harryitc.io.vn`). Cloudflare sẽ tự tạo bản ghi DNS và chứng chỉ SSL tự động.
- **Hoặc cấu hình bằng code trong `wrangler.jsonc`:**
  Nếu tên miền `harryitc.io.vn` đang quản lý trực tiếp trên cùng tài khoản Cloudflare, bỏ comment mục `"routes"` trong `wrangler.jsonc` rồi chạy `npm run deploy`.
