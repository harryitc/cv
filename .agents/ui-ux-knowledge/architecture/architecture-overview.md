# Architecture Overview

## 1. Mục tiêu kiến trúc

Knowledge Base được thiết kế như một **decision-support system** cho AI Agent. Nó không chỉ là thư mục chứa bài viết, mà là hệ thống tri thức có thể định tuyến theo vấn đề, tra cứu bằng metadata, nối các khái niệm liên quan và cung cấp căn cứ cho quyết định thiết kế.

Kiến trúc phải đáp ứng:

- Tách kiến thức dùng chung khỏi quy ước riêng của từng dự án.
- Tách **loại tri thức** (principle, law, pattern, guideline...) khỏi **lĩnh vực** (UX, UI, Interaction...).
- Từ một yêu cầu thực tế có thể truy ngược đến pattern, principle, guideline và nguồn chứng cứ.
- Agent chỉ nạp một tập tài liệu nhỏ, liên quan; không đọc toàn bộ kho cho mọi tác vụ.
- Có vòng đời review, phiên bản, nguồn, độ tin cậy và trạng thái rõ ràng.

## 2. Mô hình bốn lớp tri thức

| Lớp | Câu hỏi | Nội dung | Ví dụ |
|---|---|---|---|
| **WHY** | Vì sao? | Principles, Laws, Heuristics, concepts | Progressive Disclosure, Hick's Law, Cognitive Load |
| **WHEN** | Khi nào dùng giải pháp nào? | Interaction patterns, component guidelines, page patterns | Modal vs Drawer, Data Table, Listing Page |
| **HOW** | Triển khai ra sao? | Design System specs, frontend implementation, accessibility behavior | Tokens, keyboard behavior, responsive layout |
| **VERIFY** | Làm sao kiểm tra? | Checklists, examples, evaluation methods, source evidence | Heuristic review, component QA checklist |

Đây là mô hình tư duy, không phải cây thư mục 1:1. Một tài liệu có thể tham chiếu nhiều lớp. Ví dụ `data-table-guidelines` thuộc lớp WHEN nhưng cần liên kết đến WHY (recognition, cognitive load), HOW (table semantics, virtualization) và VERIFY (table checklist).

## 3. Kiến trúc logic

```mermaid
flowchart TB
  R[Design / Frontend Request] --> C[Task Classification]
  C --> P[Project Context]
  C --> I[Knowledge Index]
  P --> D[Decision Context]
  I --> K[Relevant Knowledge Articles]
  K --> D
  D --> W[WHY: Principles & Laws]
  D --> N[WHEN: Patterns & Guidelines]
  D --> H[HOW: System & Implementation]
  D --> V[VERIFY: Examples & Checklists]
  W --> O[Design Decision Record]
  N --> O
  H --> O
  V --> O
  O --> UI[Design / UI Implementation]
  UI --> Q[Review & Validation]
  Q --> G[Knowledge Gap / Article Feedback]
```

## 4. Hai vùng lưu trữ

### Shared Knowledge — `knowledge/`

Lưu kiến thức có khả năng tái sử dụng giữa nhiều sản phẩm: thuật ngữ, nguyên tắc, patterns, component guidelines, page patterns, tiêu chuẩn, frontend practices và evaluation checklists.

### Project Context — `projects/<project>/`

Lưu dữ liệu phụ thuộc vào dự án:

- Product goals, personas/roles, workflows và domain vocabulary.
- Design tokens, typography, colors, spacing, breakpoints và component library hiện có.
- Framework, UI library, browser/platform support và frontend constraints.
- Các convention đã được team phê duyệt, ngoại lệ và quyết định đã chốt.

Không đưa token/brand riêng của dự án vào Shared Knowledge.

## 5. Các trục phân loại độc lập

Một Knowledge Article được mô tả theo nhiều trục, không gộp vào một nhãn duy nhất:

1. `type`: tài liệu này là loại tri thức gì? Ví dụ `principle`, `law`, `pattern`, `component-guideline`.
2. `category`: tài liệu nằm ở khu vực thư mục nào trong taxonomy?
3. `disciplines`: kiến thức chạm đến lĩnh vực nào? Ví dụ UX, UI, Interaction.
4. `applies_to`: loại sản phẩm, nền tảng hoặc bối cảnh áp dụng.
5. `status`: độ trưởng thành của tài liệu.
6. `evidence_level` + `confidence`: chất lượng căn cứ và mức độ chắc chắn.

Ví dụ Progressive Disclosure: `type: principle`, `category: 01-ux-principles-laws`, `disciplines: [UX, Interaction]`. Một tài liệu có thể liên quan nhiều lĩnh vực mà không cần nhân bản thành nhiều bản.

## 6. Runtime flow cho Agent

1. Phân tích yêu cầu thành task type, user goal, page/component, workflow, domain, data complexity và constraints.
2. Đọc project context nếu có.
3. Dùng knowledge index để định tuyến đến 3–7 tài liệu phù hợp ban đầu.
4. Đọc articles và các `related` links thật sự cần thiết.
5. So sánh phương án, ghi rationale và trade-off.
6. Tạo UI/page hoặc implementation.
7. Chạy checklist phù hợp; ghi nhận khoảng trống tri thức để con người review.

## 7. Các nguyên tắc kiến trúc không được phá vỡ

- Không tự động nâng `draft` lên `reviewed` hoặc `verified`.
- Không xem UX Laws là quy luật tuyệt đối; ghi rõ bối cảnh và giới hạn.
- Không đặt một con số pixel, breakpoint hoặc thời gian animation thành chuẩn chung nếu không có nguồn hoặc design token của dự án.
- Không mặc định pattern phổ biến là pattern tốt nhất; phải căn cứ task và constraints.
- Không để Agent tự sửa Shared Knowledge chỉ dựa trên quyết định của một dự án. Đề xuất thay đổi để người có trách nhiệm duyệt.
