# UI/UX Knowledge Base — Starter Kit

Bộ khung tri thức dùng chung cho AI Agent khi phân tích, thiết kế và triển khai giao diện sản phẩm số.

## Mục tiêu

Kho này không chỉ lưu định nghĩa thuật ngữ. Mỗi tài liệu phải giúp Agent trả lời được:

1. Vấn đề thiết kế nào đang cần giải quyết?
2. Có những lựa chọn/pattern nào?
3. Khi nào nên và không nên dùng từng lựa chọn?
4. Cấu trúc, hành vi và trạng thái cần có là gì?
5. Những yêu cầu về responsive, accessibility và implementation là gì?
6. Căn cứ nào hỗ trợ khuyến nghị đó, và mức độ chắc chắn đến đâu?

## Cấu trúc

```text
ui-ux-knowledge-starter/
├── README.md
├── architecture/
│   ├── README.md
│   ├── architecture-overview.md
│   ├── discipline-map.md
│   ├── agent-design-decision-model.md
│   ├── content-model.md
│   ├── knowledge-governance.md
│   ├── diagrams/          # Mermaid source, có thể chỉnh sửa
│   ├── dot/               # Graphviz source cho các SVG render sẵn
│   └── rendered/          # SVG để xem nhanh
├── knowledge/
│   ├── knowledge-index.md
│   ├── taxonomy.yml
│   ├── metadata.schema.json
│   ├── source-and-evidence-policy.md
│   ├── 00-foundations/
│   ├── 01-ux-principles-laws/
│   ├── 02-information-architecture/
│   ├── 03-interaction-patterns/
│   ├── 04-visual-design/
│   ├── 05-component-guidelines/
│   ├── 06-page-patterns/
│   ├── 07-design-system/
│   ├── 08-accessibility-responsive/
│   ├── 09-frontend-implementation/
│   ├── 10-design-evaluation/
│   ├── 11-domain-patterns/
│   ├── _templates/
│   └── _examples/
├── agent/
│   ├── design-agent-instructions.md
│   └── retrieval-workflow.md
└── projects/
    └── _template/
        └── project-design-context.md
```

## Kiến trúc và sơ đồ

Đọc `architecture/README.md` trước khi mở rộng kho. Các sơ đồ chính:

- `architecture/rendered/01-knowledge-architecture.svg`: kiến trúc tổng thể.
- `architecture/rendered/02-discipline-map.svg`: quan hệ UX/UI/Interaction và các lĩnh vực liên quan.
- `architecture/rendered/03-agent-retrieval-workflow.svg`: quy trình Agent truy xuất và áp dụng kiến thức.
- `architecture/rendered/04-project-context-precedence.svg`: thứ tự ưu tiên khi kết hợp shared knowledge với project context.
- `architecture/rendered/05-knowledge-lifecycle.svg`: vòng đời tài liệu.
- `architecture/rendered/06-component-selection-flow.svg`: cách suy nghĩ khi chọn component/pattern.
- `architecture/rendered/07-page-composition.svg`: cách ghép cấu trúc một page.
- `architecture/rendered/08-evidence-pipeline.svg`: cách kiểm chứng nguồn và claim.

Nguồn Mermaid chỉnh sửa được nằm trong `architecture/diagrams/`. Khi cập nhật taxonomy hoặc workflow, hãy cập nhật sơ đồ tương ứng.

## Cách bắt đầu

1. Đọc `architecture/architecture-overview.md` và `architecture/agent-design-decision-model.md` để hiểu cách kho vận hành.
2. Đặt thư mục `knowledge/` vào workspace hoặc repository mà Agent có thể đọc.
3. Nạp `agent/design-agent-instructions.md` vào system/agent instructions hoặc file luôn được đọc.
4. Khi thêm tài liệu mới, chọn đúng template trong `knowledge/_templates/`.
5. Cập nhật `knowledge/knowledge-index.md` sau khi thêm hoặc đổi tài liệu.
6. Chỉ nâng trạng thái tài liệu lên `reviewed` hoặc `verified` sau khi đã kiểm tra nội dung và nguồn.
7. Khi thay đổi taxonomy/workflow, cập nhật `architecture/diagrams/*.mmd` và bản render liên quan.
8. Mỗi dự án tạo một bản `projects/<project-name>/project-design-context.md` từ template. Không đưa màu thương hiệu, token riêng hoặc quy tắc nội bộ của dự án vào knowledge dùng chung.

## Nguyên tắc tổ chức

- **Knowledge dùng chung** lưu nguyên tắc, pattern có thể tái sử dụng, hướng dẫn và tiêu chí đánh giá.
- **Project context** lưu yêu cầu, thương hiệu, design system, ràng buộc kỹ thuật và quy ước riêng của dự án.
- **Principle/Law** giải thích *why*; **Pattern/Guideline** giải thích *when* và *what*; **Implementation** giải thích *how*; **Checklist/Examples** hỗ trợ *verify*.
- Phân loại `discipline` không đồng nghĩa với `type`: ví dụ Progressive Disclosure có `type: principle` và `disciplines: [UX, Interaction]`.
- Không coi UX Law là định luật tuyệt đối. Ghi rõ phạm vi áp dụng, giới hạn và chất lượng bằng chứng.
- Không biến ví dụ giao diện thành quy tắc phổ quát. Luôn ghi lại context và trade-off.

## Quy ước ID và tên file

- ID và tên file dùng `kebab-case`, ngắn, ổn định, duy nhất.
- Một tài liệu tập trung vào một chủ đề chính.
- Ví dụ: `progressive-disclosure.md`, `data-table-guidelines.md`, `listing-page-pattern.md`.
- Khi nội dung quá rộng, tách thành các tài liệu liên quan thay vì tạo một tài liệu tổng hợp khổng lồ.

## Trạng thái tài liệu

| Status | Ý nghĩa | Agent nên sử dụng thế nào |
|---|---|---|
| `draft` | Mới tạo, chưa được rà soát đầy đủ | Chỉ tham khảo; không dùng làm quy tắc bắt buộc |
| `reviewed` | Đã được người có chuyên môn rà soát | Có thể dùng làm hướng dẫn thông thường |
| `verified` | Đã đối chiếu nguồn/tiêu chuẩn và kiểm tra tính áp dụng | Ưu tiên cao khi phù hợp bối cảnh |
| `deprecated` | Không còn khuyến nghị hoặc đã được thay thế | Không áp dụng; chỉ đọc để hiểu lịch sử/migration |

## Lưu ý

Đây là bộ khung khởi đầu, không phải một thư viện đã chứa đầy đủ hàng trăm guideline. Ba tài liệu trong `_examples/` là ví dụ cấu trúc và phải được rà soát/đối chiếu nguồn trước khi nâng trạng thái.
