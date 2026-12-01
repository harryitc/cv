# AGENTS.md

Quy tắc bắt buộc cho mọi AI coding agent làm việc trong repository này. Tài liệu dành cho con người nằm ở `README.md`.

## 1. Dự án & Công nghệ cố định

Website hồ sơ năng lực cá nhân (`harryitc.io.vn`), phân phối tĩnh qua Cloudflare Workers Static Assets (`wrangler.jsonc` trỏ tới `./dist`).

- **Stack cố định:** React 19 · TypeScript (`strict`) · Vite 6 · Tailwind CSS 4 (`@tailwindcss/vite`) · `lucide-react` · Wrangler 4.
- Không tự đổi công nghệ, không nâng cấp hay thêm thư viện khi chưa hỏi người dùng.

## 2. Lệnh làm việc

```bash
npm install                    # Cài đặt phụ thuộc theo lockfile
npm run dev                    # Chạy máy chủ phát triển Vite
npm run typecheck              # Kiểm tra kiểu TypeScript (tsc --noEmit)
npm run build                  # Kiểm tra kiểu và dựng bản production vào dist/
npm run preview                # Xem thử bản dựng cục bộ
npx wrangler deploy --dry-run  # Kiểm tra đóng gói Cloudflare Worker
npm run deploy                 # Dựng và triển khai lên Cloudflare (chỉ chạy khi được yêu cầu)
```

## 3. Nạp ngữ cảnh theo công việc

Không đọc tràn lan toàn bộ repository hoặc toàn bộ kho tri thức. Nạp tài liệu đúng theo phạm vi nhiệm vụ:

1. **Cập nhật thông tin hồ sơ CV:** chỉ đọc `src/types/cv.ts` và `src/data/cvData.ts` (đọc thêm `index.html` nếu đổi thẻ meta SEO / Open Graph).
2. **Sửa giao diện, bố cục, thêm phân khu hoặc component:**
   - Đọc `.agents/ui-ux-knowledge/projects/harryitc/project-design-context.md` để nắm token, đối tượng người dùng và ràng buộc của dự án.
   - Áp dụng quy trình quyết định tại `.agents/ui-ux-knowledge/agent/design-agent-instructions.md` và `.agents/ui-ux-knowledge/agent/retrieval-workflow.md` (chỉ chọn đọc 3–7 bài liên quan từ `.agents/ui-ux-knowledge/knowledge/knowledge-index.md`, ưu tiên `verified` → `reviewed` → `draft`).
   - Giải quyết xung đột theo thứ tự ưu tiên tại `.agents/ui-ux-knowledge/architecture/diagrams/06-project-context-precedence.mmd`.
3. **Tra cứu thư viện / CLI ngoài:** dùng `ctx7` CLI để lấy tài liệu phiên bản tương ứng trước khi viết cấu hình hoặc API; tìm kiếm trong repo bằng `rg`.

## 4. Kiến trúc & Trách nhiệm tầng

Luồng dữ liệu đi một chiều: `src/data/cvData.ts` (`CVProfile`) → `src/App.tsx` / `src/utils/aiResponder.ts` → `src/components/*.tsx`.

- `src/types/cv.ts`: hợp đồng kiểu dữ liệu duy nhất cho toàn bộ hồ sơ và cấu trúc đa ngôn ngữ (`Locale`, `LocalizedText`).
- `src/data/cvData.ts`: nguồn sự thật duy nhất (Single Source of Truth) chứa nội dung CV.
- `src/utils/`: hàm xử lý thuần (pure functions), không import React, không truy cập DOM hay `window`.
- `src/components/`: component hiển thị nhận dữ liệu qua props, phát sự kiện lên cha; mỗi file một trách nhiệm gọn (dưới 200 dòng), dùng named export (không dùng default export).
- `src/index.css`: định nghĩa design tokens trong `@theme`, quy tắc gốc trong `@layer base`, lớp tiện ích HUD và quy tắc bản in `@media print`.

## 5. Ràng buộc dữ liệu & Giao diện

1. **Tách biệt dữ liệu:** Không viết cứng thông tin cá nhân (họ tên, email, số điện thoại, công ty, dự án, liên kết) bên trong `src/components/*.tsx`.
2. **Song ngữ đồng bộ:** Mọi chuỗi nội dung phụ thuộc ngôn ngữ dùng `LocalizedText` (`{ vi, en }`). Trường tùy chọn rỗng (`""` hoặc `undefined`) thì ẩn phần tử tương ứng, không render liên kết chết (`#`).
3. **Token hóa thiết kế:** Màu sắc, font chữ, khoảng cách chỉ lấy từ token trong `@theme` (`src/index.css`). Không viết mã màu hex hoặc giá trị pixel lệch thang cứng trong component.
4. **Typography tiếng Việt:** Chỉ dùng các họ font có đầy đủ bảng mã `vietnamese` theo `project-design-context.md`.
5. **Cấm ký tự Emoji:** Tuyệt đối không dùng emoji trong code, dữ liệu, giao diện và tài liệu hướng dẫn kỹ thuật. Biểu tượng trên giao diện chỉ dùng SVG (`lucide-react`) có `aria-hidden="true"`, hoặc `aria-label` rõ ràng đối với nút chỉ có biểu tượng.
6. **Trạng thái, tiếp cận & bản in:**
   - Bộ lọc có trạng thái chọn tất cả và trạng thái rỗng (`role="status"`) khi không khớp dữ liệu; thao tác sao chép có thông báo `aria-live="polite"`.
   - Đạt tương phản WCAG 2.1 AA (`>= 4.5:1`), điều hướng bàn phím trọn vẹn (`Tab`, `Enter`, `Escape`, `Ctrl/Cmd+K`), vòng `:focus-visible` rõ nét và tôn trọng `@media (prefers-reduced-motion: reduce)`.
   - Bảo toàn bản in A4 trên nền sáng tại `@media print`; gắn lớp `.no-print` cho thanh điều hướng, bộ lọc, cửa sổ lệnh và nút thao tác thuần màn hình.

## 6. Code style & Bảo mật

- Tên biến, hàm, kiểu, tên file code và commit message viết bằng tiếng Anh.
- Ghim phiên bản thư viện chính xác trong `package.json` (không dùng `^` hoặc `~`).
- Cấm `any` trừ khi có chú thích lý do xác đáng ngay tại dòng đó.
- Comment chỉ giải thích lý do (*why*) mà code không tự nói được, tối đa 1–2 dòng. Không viết comment mô tả lại tên hàm/khối JSX hiển nhiên, không ghi lịch sử thay đổi, không nhắc yêu cầu người dùng, không kẻ vạch trang trí, không để code bị comment out.
- Không commit `.env`, khóa bí mật, token xác thực; không dùng `dangerouslySetInnerHTML` với dữ liệu chưa lọc.

## 7. Ranh giới quyết định, Git & Triển khai

- **Phải hỏi người dùng trước khi:** thêm/gỡ thư viện; đổi hệ màu hoặc bộ font trong `src/index.css`; sửa cấu trúc `CVProfile` làm gãy tương thích dữ liệu; sửa cấu hình route/domain trong `wrangler.jsonc`.
- Khi yêu cầu mơ hồ hoặc xung đột với quy tắc thiết kế: nêu rõ điểm xung đột cùng các phương án lựa chọn và chờ người dùng xác nhận, không tự suy đoán im lặng.
- Quy ước commit theo Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`, `chore:`).
- **Chỉ commit, push hoặc chạy `npm run deploy` / `wrangler deploy` khi người dùng yêu cầu rõ ràng.**

## 8. Trước khi báo hoàn thành

- [ ] `npm run typecheck` và `npm run build` vượt qua không lỗi (báo kèm kết quả chạy lệnh).
- [ ] Giao diện hiển thị đúng ở cả hai ngôn ngữ `vi` / `en`, các mốc màn hình `375px`, `768px`, `1024px`, `1440px`, điều hướng bàn phím và chế độ in `@media print`.
- [ ] Đúng ranh giới tầng dữ liệu, named exports đồng nhất, không mã màu cứng, không emoji, không còn TODO hoặc code dở dang.
- [ ] Kiểm tra `git status` đảm bảo chỉ chạm đúng phạm vi công việc; báo rõ mọi điểm còn mở cần người dùng quyết định.
