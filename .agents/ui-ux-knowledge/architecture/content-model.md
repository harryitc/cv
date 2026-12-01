# Knowledge Content Model

## 1. Các thực thể chính

| Thực thể | Vai trò | Định danh / vị trí |
|---|---|---|
| Knowledge Article | Đơn vị tri thức có thể truy xuất độc lập | `id` trong YAML frontmatter |
| Category | Nhóm chủ đề chính trong taxonomy | Folder ID, ví dụ `05-component-guidelines` |
| Discipline | Lĩnh vực kiến thức liên quan | `disciplines[]` |
| Source | Nguồn hỗ trợ một hoặc nhiều claim | `sources[]` |
| Related Article | Liên kết tri thức | `related[]` |
| Example / Case Study | Minh họa trong bối cảnh cụ thể | `type`, `applies_to`, context trong body |
| Project Context | Ràng buộc và chuẩn riêng dự án | `projects/<project>/` |
| Checklist | Tiêu chí kiểm tra đầu ra | `type: checklist` |

## 2. Quan hệ khái niệm

```mermaid
erDiagram
  CATEGORY ||--o{ ARTICLE : contains
  ARTICLE }o--o{ DISCIPLINE : tagged_with
  ARTICLE }o--o{ ARTICLE : related_to
  ARTICLE ||--o{ SOURCE : cites
  ARTICLE ||--o{ EXAMPLE : illustrates
  PROJECT_CONTEXT }o--o{ ARTICLE : overrides_or_applies
  ARTICLE }o--o{ CHECKLIST : evaluated_by
```

## 3. Metadata chuẩn

Metadata chuẩn được định nghĩa tại `knowledge/metadata.schema.json`. Các trường cốt lõi:

- `id`, `title`: định danh ổn định và tên dễ hiểu.
- `type`: principle/law/pattern/component-guideline/page-pattern/...
- `category`: một category chính.
- `disciplines`: một hoặc nhiều lĩnh vực.
- `status`, `version`, `created`, `updated`, `reviewed`, `review_due`.
- `summary`, `tags`, `applies_to`.
- `evidence_level`, `confidence`, `sources`.
- `related`, `supersedes`, `owner`.

Ví dụ:

```yaml
---
id: data-table-guidelines
title: Data Table Guidelines
type: component-guideline
category: 05-component-guidelines
disciplines: [UX, UI, Interaction, Accessibility, Responsive, Frontend]
status: draft
version: 0.1.0
created: 2026-11-28
updated: 2026-11-28
summary: "Hướng dẫn lựa chọn và thiết kế bảng dữ liệu cho tác vụ quản lý, tra cứu và thao tác hàng loạt."
tags: [table, data-grid, listing, enterprise]
applies_to: [admin, enterprise, management]
evidence_level: not_assessed
confidence: not_assessed
related: [listing-page-pattern, filtering-pattern, pagination-pattern]
sources: []
---
```

## 4. Quy tắc liên kết

- `related` dùng ID canonical, không dùng đường dẫn tuyệt đối.
- `supersedes` chỉ dùng khi một tài liệu thay thế nội dung cũ.
- `sources` phải chỉ ra claim nào được nguồn hỗ trợ; không đính nguồn chung chung.
- `applies_to` mô tả bối cảnh phù hợp, không phải danh sách framework.
- Một article nên giải quyết một quyết định hoặc một nhóm quyết định chặt chẽ.
- Tránh nhân bản cùng một principle trong nhiều folder. Dùng nhiều `disciplines` và liên kết chéo.

## 5. Quy tắc cho RAG / semantic retrieval

- Index `title`, `summary`, `tags`, `type`, `category`, `disciplines`, `applies_to`, `status`, `evidence_level` cùng body.
- Trước semantic search, lọc tài liệu `deprecated`; ưu tiên `verified` và `reviewed`.
- Dùng `category`, `type`, `disciplines` làm filter có cấu trúc, không chỉ dựa vào vector similarity.
- Chia chunk theo heading/section, giữ kèm metadata article và source references.
- Không tách chunk khỏi `id`, `status`, `confidence` và nguồn.
- Truy xuất ban đầu 3–7 tài liệu; mở rộng theo `related` khi có lý do.
