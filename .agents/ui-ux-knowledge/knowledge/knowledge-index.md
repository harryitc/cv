# Knowledge Index

> Điểm vào để Agent định tuyến đến đúng nhóm tài liệu. Cập nhật file này khi thêm, đổi tên hoặc deprecate tài liệu.

## Kiến trúc kho và sơ đồ định hướng

Đọc trước khi thêm hoặc tái cấu trúc kiến thức:

- [`architecture/architecture-overview.md`](../architecture/architecture-overview.md) — mô hình WHY / WHEN / HOW / VERIFY.
- [`architecture/discipline-map.md`](../architecture/discipline-map.md) — phân biệt UX, UI, Interaction, IA và các lĩnh vực giao thoa.
- [`architecture/agent-design-decision-model.md`](../architecture/agent-design-decision-model.md) — cách Agent chọn và áp dụng kiến thức.
- [`architecture/content-model.md`](../architecture/content-model.md) — metadata, article và quan hệ dữ liệu.
- [`architecture/knowledge-governance.md`](../architecture/knowledge-governance.md) — lifecycle, review và evidence.

Sơ đồ Mermaid source nằm trong `architecture/diagrams/`; SVG xem nhanh nằm trong `architecture/rendered/`.

## Taxonomy

| ID | Nhóm | Câu hỏi mà nhóm giải quyết | Ví dụ tài liệu |
|---|---|---|---|
| `00-foundations` | Foundations | Thuật ngữ, phạm vi, cách phân loại và nguyên tắc dùng kho là gì? | UX/UI/Interaction/Design System glossary |
| `01-ux-principles-laws` | UX Principles & Laws | Vì sao một giải pháp có thể dễ hoặc khó sử dụng? | Progressive Disclosure, Hick's Law, Fitts's Law, Recognition over Recall |
| `02-information-architecture` | Information Architecture | Thông tin, điều hướng và luồng tác vụ nên được tổ chức thế nào? | Sitemap, navigation models, user flow, task flow |
| `03-interaction-patterns` | Interaction Patterns | Người dùng tương tác với hệ thống theo mẫu hành vi nào? | Modal, Drawer, Tabs, Accordion, Undo, Optimistic UI |
| `04-visual-design` | Visual Design | Nội dung và thành phần nên được trình bày trực quan ra sao? | Visual Hierarchy, Gestalt, typography, color, spacing |
| `05-component-guidelines` | Component Guidelines | Một component cụ thể cần có cấu trúc, hành vi và trạng thái nào? | Button, Form, Data Table, Select, Date Picker |
| `06-page-patterns` | Page & Layout Patterns | Nên kết hợp component để tạo một loại màn hình như thế nào? | Dashboard, Listing, Detail, Settings, Form page |
| `07-design-system` | Design System | Làm sao chuẩn hóa và tái sử dụng ngôn ngữ thiết kế? | Tokens, semantic colors, component variants, theming |
| `08-accessibility-responsive` | Accessibility & Responsive | Giao diện có sử dụng được với nhiều khả năng và thiết bị không? | WCAG, keyboard, focus, responsive behavior |
| `09-frontend-implementation` | Frontend Implementation | Chuyển guideline thành giao diện chạy thật như thế nào? | Semantic HTML, CSS layout, state, animation, performance |
| `10-design-evaluation` | Design Evaluation | Đánh giá chất lượng và phát hiện vấn đề bằng cách nào? | Heuristic review, design audit, UI checklist |
| `11-domain-patterns` | Domain-specific Patterns | Ngành/nghiệp vụ đặc thù cần những pattern gì? | LMS, ERP, CRM, admin, e-commerce |

## Điều hướng theo yêu cầu thiết kế

| Khi Agent cần... | Đọc trước | Đọc bổ sung |
|---|---|---|
| Quyết định giữa Modal và Drawer | `03-interaction-patterns` | `05-component-guidelines`, `01-ux-principles-laws`, `08-accessibility-responsive` |
| Thiết kế nút chính/phụ/xóa | `05-component-guidelines/button-guidelines.md` | `01-ux-principles-laws`, `04-visual-design`, project design system |
| Thiết kế form tạo/cập nhật | `05-component-guidelines/form-guidelines.md` | `03-interaction-patterns`, `01-ux-principles-laws`, `08-accessibility-responsive` |
| Thiết kế màn hình danh sách | `06-page-patterns/listing-page-pattern.md` | `05-component-guidelines/data-table-guidelines.md`, search/filter/pagination patterns |
| Thiết kế dashboard | `06-page-patterns/dashboard-page-pattern.md` | `04-visual-design`, chart guidelines, domain patterns |
| Thiết kế màn hình chi tiết | `06-page-patterns/detail-page-pattern.md` | `03-interaction-patterns`, component guidelines |
| Xử lý loading/empty/error | `03-interaction-patterns/ui-states-pattern.md` | `05-component-guidelines`, `01-ux-principles-laws` |
| Rà soát UI/UX | `10-design-evaluation` | `08-accessibility-responsive`, các guideline liên quan |
| Triển khai responsive | `08-accessibility-responsive` | `04-visual-design`, `09-frontend-implementation`, project design system |

## Tài liệu mẫu hiện có

| Tài liệu | Loại | Trạng thái | Mô tả |
|---|---|---|---|
| `_examples/progressive-disclosure.md` | Principle | `draft` | Ví dụ cấu trúc cho một UX principle |
| `_examples/listing-page-pattern.md` | Page pattern | `draft` | Ví dụ cấu trúc một trang danh sách quản trị |
| `_examples/data-table-guidelines.md` | Component guideline | `draft` | Ví dụ hướng dẫn component Data Table |

Các đường dẫn `button-guidelines.md`, `form-guidelines.md`, `dashboard-page-pattern.md` trong bảng điều hướng là **article mục tiêu nên bổ sung**, chưa phải tài liệu đã có trong Starter Kit. Chỉ đánh dấu là đã có sau khi tạo article và cập nhật index.

## Quy tắc cập nhật Index

- Thêm entry cho mọi tài liệu có thể được Agent truy xuất.
- Mô tả bằng vấn đề mà tài liệu giải quyết, không chỉ lặp lại tên file.
- Ghi trạng thái thực tế của tài liệu.
- Khi một tài liệu bị thay thế, giữ entry nhưng đánh dấu deprecated và chỉ rõ tài liệu thay thế.
