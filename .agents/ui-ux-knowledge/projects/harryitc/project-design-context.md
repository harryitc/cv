---
project_id: harryitc
project_name: "HarryITC — Tech & AI Interactive CV Website (harryitc.io.vn)"
status: active
updated: 2026-12-01
---

# Project Design Context — `harryitc` (`harryitc.io.vn`)

> Ngữ cảnh thiết kế và triển khai giao diện riêng cho dự án Website CV / Hồ sơ năng lực cá nhân của **HarryITC** (`harryitc.io.vn`). Đọc file này trước khi thiết kế phân khu, chỉnh sửa bố cục hoặc thay đổi hệ thống token.

## Product overview
- **Product type:** Website CV & Hồ sơ năng lực kỹ thuật cá nhân (Interactive Developer & AI Engineer Dossier).
- **Business/domain:** Thương hiệu cá nhân ngành Công nghệ thông tin, Kỹ thuật Phần mềm, Hệ thống Phân tán & Trí tuệ Nhân tạo (AI Engineering).
- **Primary users:** Nhà tuyển dụng kỹ thuật (Tech Recruiters), Engineering Managers / CTO, Khách hàng / Đối tác công nghệ.
- **Main user goals:**
  1. Nắm bắt vị trí chuyên môn, thế mạnh cốt lõi và trạng thái hợp tác trong 10–15 giây đầu.
  2. Tra cứu năng lực kỹ thuật (Tech Stack), kinh nghiệm làm việc, dự án đã triển khai và học vấn/chứng chỉ.
  3. Hỏi nhanh tóm tắt hồ sơ theo chủ đề qua cửa sổ lệnh AI (`Ctrl/Cmd + K`).
  4. Chuyển đổi ngôn ngữ Tiếng Việt (`VI`) / Tiếng Anh (`EN`), sao chép email một chạm hoặc xuất CV chuẩn trang A4 (`Export PDF`).

## User roles and permissions
| Role | Main goals | Permissions / restrictions | Notes |
|---|---|---|---|
| Khách truy cập / Nhà tuyển dụng | Đọc hồ sơ, lọc kỹ năng/dự án, tra cứu qua AI Terminal, đổi ngôn ngữ `VI/EN`, xuất PDF, liên hệ | 100% công khai, không đăng nhập, không thu thập dữ liệu ngầm | Phân phối tĩnh từ Cloudflare Edge |
| Chủ sở hữu (`HarryITC`) | Quản trị nội dung hồ sơ cá nhân và triển khai lên `harryitc.io.vn` | Cập nhật dữ liệu tập trung tại `src/data/cvData.ts` và triển khai qua Wrangler | Tách biệt hoàn toàn dữ liệu và giao diện |

## Product workflows
1. **Quét hồ sơ tuần tự:** Thanh điều hướng HUD → Khối Hero định danh & chỉ số Telemetry → Ma trận kỹ năng → Kinh nghiệm làm việc → Dự án tiêu biểu → Học vấn & Chứng chỉ → Liên hệ.
2. **Tra cứu tương tác qua AI Terminal (`Ctrl/Cmd + K`):** Chọn gợi ý có sẵn hoặc nhập lệnh (`/summary`, `/skills`, `/experience`, `/projects`, `/education`, `/contact`, từ khóa tự nhiên `vi`/`en`) → nhận tóm tắt trích xuất từ `cvData.ts` kèm liên kết nhảy tới phân khu tương ứng.
3. **Xuất bản in / PDF (`window.print()`):** Chuyển sang bảng màu sáng tương phản cao, ẩn các thành phần `.no-print`, căn lề A4 sạch gọn.

## Design direction
- **Brand personality:** Chính xác, Hiện đại, Đậm chất Kỹ thuật & Hệ thống AI (Precision Cybernetic / Neural Systems HUD), Tốc độ cao.
- **Visual direction:**
  - Nền tối chủ đạo (**Deep Obsidian Cyber-Slate**) kết hợp lưới kỹ thuật mảnh (`40px x 40px`) và dấu ngoặc góc HUD (`hud-panel`).
  - Màu nhấn thị giác bằng **Electric Cyan** (tương tác chính, định danh AI) và **Terminal Emerald** (trạng thái sẵn sàng, xác nhận).
  - Phân cấp thông tin kỷ luật, ưu tiên khả năng quét nhanh nội dung tuyển dụng.
- **Things to avoid:**
  - Không dùng gradient tím/hồng đại trà kiểu template AI chung chung.
  - Không dùng ký tự emoji làm biểu tượng giao diện.
  - Không dùng chuyển động rườm rà gây giật bố cục hoặc che khuất thông tin chính.
  - Không dùng font thiếu bảng mã tiếng Việt.

## Design system
- **Existing design system/library:** Custom Token System trên Tailwind CSS v4 (`@theme` trong `src/index.css`).
- **Design tokens location:** `src/index.css`.
- **Typography (hỗ trợ đầy đủ subset `vietnamese`):**
  - `--font-display`: `Chakra Petch` — tiêu đề, họ tên định danh, chỉ số lớn.
  - `--font-sans`: `Space Grotesk` — văn bản mô tả chính.
  - `--font-mono`: `JetBrains Mono` — nhãn HUD, mốc thời gian, tech badge, cửa sổ lệnh.
- **Colors (Semantic Dark HUD Palette — đạt chuẩn WCAG 2.1 AA):**
  - `--color-bg-base`: `#050810`
  - `--color-bg-surface`: `#0b1120`
  - `--color-bg-elevated`: `#111a2e`
  - `--color-bg-muted`: `#16213a`
  - `--color-border-subtle`: `#1e293b`
  - `--color-border-strong`: `#334155`
  - `--color-border-accent`: `#0891b2`
  - `--color-text-primary`: `#f8fafc`
  - `--color-text-secondary`: `#cbd5e1`
  - `--color-text-muted`: `#94a3b8`
  - `--color-accent-cyan`: `#22d3ee`
  - `--color-accent-cyan-strong`: `#06b6d4`
  - `--color-accent-emerald`: `#10b981`
  - `--color-accent-amber`: `#f59e0b`
- **Spacing/radius/shadows:** Thang khoảng cách bội số `4px` (`0.25rem`); bo góc `rounded-md` / `rounded-lg` đi kèm viền `1px` sắc nét.
- **Iconography:** `lucide-react`, gắn `aria-hidden="true"` cho icon trang trí.
- **Theme support:** Dark Tech HUD trên màn hình và Light Print Stylesheet trong `@media print`.

## Frontend constraints
- **Framework and version:** React 19 + TypeScript (`strict`) + Vite 6.
- **CSS/styling approach:** Tailwind CSS v4 (`@tailwindcss/vite`).
- **Data architecture:** Dữ liệu hồ sơ tách biệt tại `src/data/cvData.ts`, kiểu tại `src/types/cv.ts`.
- **Hosting & Deployment:** Cloudflare Workers Static Assets (`wrangler.jsonc`, thư mục `./dist`), tên miền mục tiêu `harryitc.io.vn`.
- **Browser/device support:** Mobile-first (`320px`, `375px`, `768px`, `1024px`, `1440px`), không cuộn ngang.
- **Performance constraints:** Khai báo `preconnect` cho Google Fonts, cố định kích thước vùng ảnh đại diện/biểu tượng để giữ `CLS = 0`.

## Accessibility and compliance
- **Required standard/target:** WCAG 2.1 Level AA.
- **Keyboard/screen-reader requirements:** Có liên kết `Skip to content`, phân cấp tiêu đề chuẩn (`h1` duy nhất cho tên chủ hồ sơ, `h2` cho phân khu, `h3` cho mục con), điều hướng bàn phím đầy đủ với `:focus-visible` rõ nét.
- **Localization requirements:** Song ngữ `vi` và `en` trên toàn bộ giao diện và bộ trả lời AI Terminal.

## References
- Quy tắc Agent của repo: [`../../../AGENTS.md`](../../../AGENTS.md)
- Quy tắc sử dụng Knowledge Base: [`../../agent/design-agent-instructions.md`](../../agent/design-agent-instructions.md)
- Quy trình truy xuất tri thức: [`../../agent/retrieval-workflow.md`](../../agent/retrieval-workflow.md)
- Chỉ mục tri thức dùng chung: [`../../knowledge/knowledge-index.md`](../../knowledge/knowledge-index.md)
