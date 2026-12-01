# Knowledge Architecture & Diagrams

Thư mục này mô tả **cách Knowledge Base được tổ chức, liên kết, truy xuất, áp dụng và quản trị**. Đây là tài liệu kiến trúc, không phải một nhóm kiến thức UI/UX để Agent áp dụng trực tiếp cho giao diện.

## Đọc theo thứ tự

1. `architecture-overview.md` — kiến trúc tổng thể và bốn lớp tri thức WHY / WHEN / HOW / VERIFY.
2. `discipline-map.md` — ranh giới tương đối và vùng giao nhau giữa UX, UI, Interaction, IA, Design System, Accessibility, Responsive và Frontend.
3. `agent-design-decision-model.md` — cách Agent chuyển yêu cầu thành quyết định thiết kế có căn cứ.
4. `content-model.md` — mô hình dữ liệu, metadata và quan hệ giữa các loại tài liệu.
5. `knowledge-governance.md` — vòng đời tài liệu, review, evidence và deprecation.

## Sơ đồ

Nguồn Mermaid có thể chỉnh sửa nằm trong `diagrams/*.mmd`. Bản SVG dựng sẵn để xem nhanh nằm trong `rendered/*.svg`.

| Sơ đồ | Dùng để hiểu |
|---|---|
| `01-knowledge-architecture.mmd` | Các lớp kiến thức, thư mục và luồng từ yêu cầu đến kết quả |
| `02-discipline-map.mmd` | Mối quan hệ giữa các lĩnh vực UX/UI liên quan |
| `03-agent-retrieval-workflow.mmd` | Agent phân loại yêu cầu, truy xuất tài liệu và tự đánh giá |
| `04-component-selection-flow.mmd` | Cách chọn pattern/component thay vì chọn theo cảm tính |
| `05-knowledge-content-model.mmd` | Article, category, discipline, source, example và project context liên hệ ra sao |
| `06-project-context-precedence.mmd` | Cách kết hợp Knowledge dùng chung với design system và yêu cầu dự án |
| `07-knowledge-lifecycle.mmd` | Từ draft đến reviewed/verified/deprecated |
| `08-page-composition.mmd` | Cách ghép page pattern, component, interaction và state thành một màn hình |
| `09-evidence-pipeline.mmd` | Luồng kiểm chứng nguồn và mức độ tin cậy |
| `10-knowledge-retrieval-ranking.mmd` | Cách lọc, xếp hạng và truy xuất article |

## Xem nhanh một số sơ đồ

![Knowledge Base Architecture](rendered/01-knowledge-architecture.svg)

![Agent Retrieval Workflow](rendered/03-agent-retrieval-workflow.svg)

![Component Selection Flow](rendered/06-component-selection-flow.svg)

## Quy ước duy trì sơ đồ

- File `.mmd` là **source of truth**; SVG chỉ là bản render để đọc nhanh.
- Khi đổi taxonomy hoặc workflow, phải cập nhật sơ đồ liên quan và `knowledge/knowledge-index.md`.
- Sơ đồ mô tả quan hệ khái niệm, không phải quy định thứ tự cứng cho mọi dự án.
- Các quyết định thực tế luôn chịu ảnh hưởng của yêu cầu nghiệp vụ, người dùng, dữ liệu, nền tảng và ràng buộc dự án.
