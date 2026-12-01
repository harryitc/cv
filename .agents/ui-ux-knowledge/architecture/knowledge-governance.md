# Knowledge Governance

## 1. Vòng đời tài liệu

```mermaid
stateDiagram-v2
  [*] --> Draft
  Draft --> InReview: Nội dung + nguồn đã có
  InReview --> Reviewed: Chuyên môn đã rà soát
  InReview --> Draft: Cần sửa
  Reviewed --> Verified: Đã kiểm chứng nguồn / tiêu chuẩn
  Reviewed --> Draft: Có feedback mới
  Verified --> Reviewed: Cần đánh giá lại
  Reviewed --> Deprecated: Bị thay thế / không còn phù hợp
  Verified --> Deprecated: Chuẩn hoặc pattern thay đổi
  Deprecated --> [*]
```

Status hiện tại trong `metadata.schema.json` dùng `draft`, `reviewed`, `verified`, `deprecated`. `InReview` trong sơ đồ là một bước vận hành có thể theo dõi bằng issue/PR, không nhất thiết là status metadata.

## 2. Tiêu chí trạng thái

| Status | Điều kiện | Cách Agent sử dụng |
|---|---|---|
| `draft` | Đã có outline/nội dung sơ bộ, chưa được review đầy đủ | Chỉ tham khảo; phải coi là provisional |
| `reviewed` | Nội dung được người có chuyên môn xem xét, scope/caveat rõ | Có thể dùng làm hướng dẫn thông thường |
| `verified` | Claim quan trọng được đối chiếu với nguồn phù hợp; các yêu cầu chuẩn được kiểm tra | Ưu tiên cao khi đúng context |
| `deprecated` | Lỗi thời, sai, bị thay thế hoặc không còn áp dụng | Không dùng để quyết định mới; giữ lại để migration/history |

Không đồng nhất `verified` với “đúng vĩnh viễn”. Một tài liệu verified vẫn cần review khi tiêu chuẩn, nền tảng hoặc bối cảnh thay đổi.

## 3. Quy trình đề xuất cập nhật

1. Phát hiện gap từ thiết kế thực tế, review, user feedback hoặc nguồn mới.
2. Tạo issue/proposal gồm article ID, nội dung thay đổi và lý do.
3. Kiểm tra nguồn gốc, ngày cập nhật, phạm vi và evidence level.
4. Cập nhật article, related links, knowledge index và diagram nếu ảnh hưởng kiến trúc.
5. Review chuyên môn và kiểm tra schema/links.
6. Merge thay đổi; ghi change log và ngày review kế tiếp.

## 4. Quy tắc nguồn và bằng chứng

- Tiêu chuẩn chính thức: ưu tiên tổ chức ban hành/duy trì tiêu chuẩn.
- Platform behavior: ưu tiên tài liệu chính thức của nền tảng.
- UX law: kiểm tra nghiên cứu gốc hoặc nguồn nghiên cứu uy tín; nêu giới hạn và tranh luận.
- Practitioner pattern: ghi là kinh nghiệm/guideline, không nâng thành chuẩn bắt buộc.
- Ví dụ minh họa: chỉ chứng minh cách thể hiện, không chứng minh hiệu quả phổ quát.

## 5. Cơ chế quản trị tối thiểu

- Có `owner` hoặc nhóm chịu trách nhiệm cho từng nhóm tài liệu quan trọng.
- Review định kỳ theo mức độ thay đổi của nguồn; tiêu chuẩn/platform docs cần rà soát thường xuyên hơn nguyên lý nền tảng.
- Kiểm tra link, schema, ID trùng, related links hỏng và article không có trong index.
- Khi thay thế tài liệu, dùng `deprecated` + `supersedes`, không xóa lịch sử một cách âm thầm.
- AI Agent được phép đề xuất patch; không tự ý đổi status thành reviewed/verified hoặc sửa shared knowledge không qua review.
