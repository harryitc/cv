# Agent Design Decision Model

## Mục tiêu

Chuẩn hóa cách Agent ra quyết định thiết kế. Agent không được nhảy thẳng từ yêu cầu sang chọn component hoặc viết CSS.

## Luồng quyết định

```mermaid
flowchart TD
  A[User Request] --> B[Extract User Goal & Task]
  B --> C{What is being designed?}
  C -->|Flow / Navigation| D[Read IA + UX Principles]
  C -->|Page| E[Read Page Pattern]
  C -->|Component| F[Read Component Guideline + Interaction Pattern]
  C -->|Visual refinement| G[Read Visual Design + Evaluation]
  C -->|Frontend implementation| H[Read Design System + Frontend + A11y]
  D --> I[Load Project Context]
  E --> I
  F --> I
  G --> I
  H --> I
  I --> J[Generate 2-3 viable options when decision is material]
  J --> K[Compare task fit, constraints, states, accessibility, trade-offs]
  K --> L[Choose + Record Rationale]
  L --> M[Design / Implement]
  M --> N[Run relevant checklists]
  N --> O{Critical issue?}
  O -->|Yes| K
  O -->|No| P[Deliver + Note Knowledge Gaps]
```

## Decision questions theo từng lớp

### 1. User / task context

- Ai là người dùng? Có role/permission nào khác nhau?
- Mục tiêu chính của màn hình hoặc thao tác là gì?
- Tác vụ thường xuyên hay hiếm khi dùng? Có rủi ro cao không?
- Dữ liệu ít hay nhiều? Có cần so sánh, lọc, bulk action không?
- Người dùng cần hoàn tất tác vụ nhanh hay cần kiểm tra/đối chiếu kỹ?

### 2. IA & page structure

- Nội dung nào là primary, supporting, metadata?
- Cần điều hướng cấp trang, cấp module hay cấp bản ghi?
- Trang thuộc Listing, Detail, Create/Edit, Dashboard, Settings hay workflow khác?

### 3. Pattern & component selection

- Cần thao tác tại chỗ, chuyển trang, overlay hay mở panel?
- Người dùng cần nhìn cùng lúc nội dung nền không?
- Có cần giữ ngữ cảnh và trạng thái đang làm không?
- Hành động có destructive hoặc khó hoàn tác không?
- Pattern nào ít gây bất ngờ nhất với convention của sản phẩm?

### 4. Visual hierarchy

- Người dùng cần nhìn thấy điều gì đầu tiên?
- Có quá nhiều nội dung cùng nhấn mạnh không?
- Nhãn, trạng thái, giá trị và hành động có phân biệt rõ không?
- Khoảng trắng có hỗ trợ grouping hay chỉ làm giao diện rộng và loãng?

### 5. States & behavior

Xem xét theo ngữ cảnh: initial, loading, populated, empty, error, success, disabled, read-only, permission denied, partial data, offline và saving.

### 6. Accessibility / responsive / implementation

- Có vận hành được bằng keyboard không? Focus có hiển thị và được quản lý đúng không?
- Có tên accessible, label, semantic structure và trạng thái được công bố cho assistive technology không?
- Khi viewport hẹp hoặc touch input, thứ tự và cách thao tác có còn hợp lý không?
- Có tận dụng token/component sẵn có không? Có ảnh hưởng performance không?

## Ma trận chọn pattern: ví dụ Modal vs Drawer vs Page

| Điều kiện | Modal | Drawer / Side Panel | Dedicated Page |
|---|---|---|---|
| Tác vụ ngắn, phạm vi hẹp | Thường phù hợp | Có thể phù hợp | Có thể quá nặng |
| Cần tham chiếu nội dung trang nền | Không lý tưởng nếu che nội dung | Thường phù hợp | Phụ thuộc navigation |
| Form dài/nhiều section | Tránh nếu gây cuộn khó | Có thể phù hợp nếu panel đủ rộng | Thường phù hợp hơn |
| Có URL riêng, bookmark, deep link | Thường không | Có thể, tùy kiến trúc | Thường phù hợp |
| Cần nhiều không gian và điều hướng con | Không phù hợp | Có giới hạn | Thường phù hợp |

Đây là hướng dẫn định hướng, không phải luật tuyệt đối. Agent phải kiểm tra platform convention, kích thước viewport, mức độ phức tạp và design system của dự án.

## Decision Record tối thiểu

```yaml
context:
  user_role: ""
  user_goal: ""
  task_frequency: ""
  data_complexity: ""
  constraints: []
selected_pattern: ""
selected_components: []
rationale: []
alternatives_considered: []
tradeoffs: []
states_covered: []
accessibility_notes: []
responsive_notes: []
knowledge_articles: []
open_risks: []
```
