# Shared Module

Thư mục này chứa tất cả các thành phần, dịch vụ, và tiện ích tái sử dụng được trong toàn bộ ứng dụng.

## Cấu trúc thư mục

### `/components`
Các component tái sử dụng được cấp toàn cục
- Button, Modal, Dialog, etc.
- Ví dụ: `shared/components/header/`, `shared/components/footer/`

### `/directives`
Các directive tái sử dụng được
- Ví dụ: `*appHighlight`, `*appLoading`

### `/pipes`
Các pipe tái sử dụng được
- Ví dụ: `{{ date | appFormatDate }}`

### `/models`
Interfaces, types, và models dùng chung
- Ví dụ: `User`, `Product`, `ApiResponse`

### `/guards`
Route guards tái sử dụng được
- Ví dụ: `AuthGuard`, `AdminGuard`

### `/utils`
Các hàm tiện ích và helpers
- Ví dụ: `formatDate()`, `validateEmail()`, `calculateTotal()`

## Cách sử dụng

Các thành phần trong shared module nên được export qua `shared.module.ts` nếu là module-based, 
hoặc import trực tiếp từ các file tương ứng nếu là standalone components.

## Quy tắc

- Chỉ đặt code tái sử dụng được ở đây
- Code dành riêng cho module nên ở trong module đó
- Tránh dependencies vòng tròn với other modules
