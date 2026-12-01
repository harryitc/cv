# Discipline Map: UX, UI và các lĩnh vực liên quan

## Tóm tắt

UX, UI, Interaction Design, Information Architecture, Design System, Accessibility, Responsive Design và Frontend Engineering là các góc nhìn có phần giao nhau. Chúng **không phải các tầng loại trừ lẫn nhau**.

- **UX** tập trung vào mục tiêu, nhiệm vụ, khả năng hiểu, hiệu quả và trải nghiệm tổng thể.
- **UI / Visual Design** tập trung vào cách thông tin và điều khiển được thể hiện: hierarchy, typography, color, spacing, layout.
- **Interaction Design** mô tả hành vi khi người dùng thao tác và phản hồi của hệ thống.
- **Information Architecture (IA)** tổ chức nội dung, cấu trúc, nhãn và điều hướng.
- **Design System** chuẩn hóa ngôn ngữ thiết kế, tokens, components, patterns và governance.
- **Accessibility** đảm bảo giao diện có thể tiếp cận và vận hành với nhiều khả năng, bao gồm công nghệ hỗ trợ.
- **Responsive Design** thích ứng layout và hành vi theo viewport, thiết bị và phương thức nhập liệu.
- **Frontend Engineering** biến cấu trúc, visual, behavior và rules thành giao diện chạy thật.

## Ví dụ phân loại

| Khái niệm | Lĩnh vực chính | Lĩnh vực giao nhau | Vì sao |
|---|---|---|---|
| Progressive Disclosure | UX | Interaction, UI | Quyết định mức độ thông tin được tiết lộ và cách mở rộng nội dung |
| Hick's Law | UX | IA, Interaction | Số lượng lựa chọn ảnh hưởng đến quyết định và cách nhóm lựa chọn |
| Fitts's Law | UX | UI, Interaction | Kích thước/vị trí target ảnh hưởng đến thao tác |
| Visual Hierarchy | UI | UX, IA | Tổ chức thứ tự nhận biết để người dùng hiểu nội dung và ưu tiên |
| Gestalt Principles | UI | UX | Nhận thức thị giác ảnh hưởng đến grouping và cách hiểu nội dung |
| Modal / Drawer | Interaction | UX, UI, Accessibility | Chọn mô hình tương tác và kiểm soát focus/context |
| Empty State | UX | UI, Interaction | Trạng thái dữ liệu ảnh hưởng đến nội dung, hướng dẫn và hành động |
| Design Tokens | Design System | UI, Frontend | Chuẩn hóa giá trị thiết kế để nhất quán và triển khai được |
| WCAG | Accessibility | UX, UI, Frontend | Tiêu chí tiếp cận cần thể hiện trong thiết kế và code |
| Responsive Navigation | Responsive | IA, Interaction, Frontend | Điều hướng thay đổi theo không gian và input mode |

## Quy tắc cho metadata

Một article có:

- Một `category` chính để tìm theo chủ đề.
- Một `type` chính để Agent hiểu bản chất tài liệu.
- Một hoặc nhiều `disciplines` để truy vấn theo góc nhìn.
- `related` để nối kiến thức chéo lĩnh vực.

Không tạo bản sao `progressive-disclosure-ux.md` và `progressive-disclosure-ui.md` chỉ vì một concept giao thoa nhiều lĩnh vực. Hãy duy trì một article canonical và khai báo nhiều disciplines.
