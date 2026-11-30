# BÀI LÀM – ĐÁNH GIÁ NĂNG LỰC FRONTEND (K24)

- **Mã đề:** 02
- **Họ tên: Phạm Nhật Tân**
- **Lớp:CNTT4**
- **Link repository:[github.com/WallkerTan/HN_KS24_CNTT4_Pham_Nhat_Tan_de02](https://github.com/WallkerTan/HN_KS24_CNTT4_Pham_Nhat_Tan_de02)**
- **Hệ điều hành (Windows/macOS): windows**
- **Mã commit P2 đã nộp trước phút 90 (gõ `git log --oneline -1`):p1 no ai**
- **Phiên bản Node.js (gõ `node -v`):** v22.18.0

## 4.1. Giao diện danh sách sản phẩm

> Pha 1 – mức AI-0 (không dùng AI).

> Chấm trực tiếp trên mã nguồn thư mục booknest_admin. Đánh dấu `[x]` vào các mục đã làm để tự kiểm tra.

- [X] 4.1.1. Bố cục trang
- [X] 4.1.2. Bảng sản phẩm
- [X] 4.1.3. Định dạng dữ liệu
- [X] 4.1.4. Hiển thị trên điện thoại

## 4.2. Thêm, sửa, xoá sản phẩm qua API

> Pha 1 – mức AI-0 (không dùng AI).

> Chấm trực tiếp trên mã nguồn thư mục booknest_admin.

- [X] 4.2.1. Tải danh sách
- [X] 4.2.2. Form thêm sản phẩm
- [X] 4.2.3. Gửi form
- [X] 4.2.4. Sửa sản phẩm
- [X] 4.2.5. Xoá sản phẩm

## 4.3. Tìm kiếm, lọc và phân trang

> Pha 2 – mức AI-2 (được dùng AI, ghi nhật ký ở Mục 4.3.5).

> Mục 4.3.1 đến 4.3.3 và ý c của Mục 4.3.4 chấm trực tiếp trên mã nguồn.

- [X] 4.3.1. Tìm kiếm và lọc
- [X] 4.3.2. Phân trang
- [X] 4.3.3. Đồng bộ URL

### 4.3.4. Phản biện mã do AI sinh

#### a) Thao tác làm danh sách hiển thị sai

Các bước thao tác:

```text
1. Chạy API bằng lệnh `npm run api:cham` (request có từ khoá bắt đầu bằng "tieu" bị trễ 2,5 giây; request khác trễ 0,1 giây).
2. Mở trang `/products`, gõ "tieu" vào ô tìm kiếm (`search-input`) và đợi request đầu tiên được gửi đi.
3. Ngay sau đó (khi request "tieu" chưa trả về), xoá "tieu" và gõ "meo" vào ô tìm kiếm.
```

Kết quả hiển thị:

```text
Ban đầu bảng hiển thị nhanh danh sách sách khớp với "meo" (do request "meo" chỉ mất 0,1 giây). Nhưng khoảng 2 giây sau, danh sách trên màn hình tự động bị thay đổi thành các sản phẩm chứa "tieu", dù ô tìm kiếm đang hiển thị chữ "meo".
```

Kết quả đúng:

```text
Danh sách hiển thị phải luôn là các sản phẩm khớp với từ khoá mới nhất trên ô tìm kiếm ("meo"), không được bị kết quả của request cũ ("tieu") ghi đè lên.
```

#### b) Vì sao hook hiển thị sai

Hook `useProductSearch_ai.js` không huỷ request cũ bằng `AbortController` (và không bỏ qua kết quả của request đã lỗi thời) khi tham số thay đổi. Khi request cũ ("tieu") chậm hơn và hoàn thành sau request mới ("meo"), hàm `setData(res.data.data)` của request cũ vẫn chạy và ghi đè state bằng dữ liệu cũ (lỗi race condition).

#### c) Hook đã sửa

> Chấm trực tiếp trên file src/hooks/useProductSearch.js và trang danh sách.

### 4.3.5. Nhật ký dùng AI (giữ – sửa – loại bỏ)

> Ghi ít nhất 2 lần dùng AI có ảnh hưởng đến mã nộp. Không dùng AI trong Pha 2 thì xoá bảng và ghi "Không sử dụng AI trong Pha 2".

| Lần | Câu lệnh chính gửi cho AI                                                                                                          | Đoạn mã hoặc ý AI đưa ra (file)                                                                                                                                       | Quyết định (giữ/sửa/loại bỏ) | Lý do                                                                                                                                                                             | Bằng chứng kiểm chứng (chạy thử gì, kết quả)                            |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 1    | Hoàn thiện logic bảng, form, modal và gọi API qua `axiosClient`                                                                 | Cập nhật `ProductTable.jsx`, `ProductRow.jsx`, `ProductForm.jsx`, `ProductFormPage.jsx` dùng `api` từ `src/api/axiosClient.js` và gắn đủ `data-testid` | Giữ và sửa thêm validate        | Đảm bảo đúng quy ước dùng `axiosClient.js` thay cho `axios` trực tiếp, đồng thời bổ sung kiểm tra chuỗi khoảng trắng cho `price`, `stock`                | Chạy `npm.cmd run tu-kiem-tra` đạt `3 passed (3)`                         |
| 2    | Viết hook `useProductSearch.js` có `AbortController`, tích hợp tìm kiếm debounce 500ms, lọc, phân trang và đồng bộ URL | Tạo `src/hooks/useProductSearch.js`, `src/hooks/useDebounce.js`, cập nhật `src/pages/Page1.jsx` và `src/App.jsx`                                                 | Giữ                                | Dùng `AbortController` huỷ request cũ khi params đổi và kiểm tra `controller.signal.aborted` trước khi `setLoading(false)` giúp tránh race condition và nháy UI | Chạy `npx.cmd vite build` biên dịch thành công `96 modules` không lỗi |

## Ghi chú (không tính điểm)

- **Từ khoá chỉ có khoảng trắng:** Dùng `.trim()` trước khi cập nhật query `q` trên URL và gửi API; nếu người dùng chỉ gõ dấu cách thì không gọi lại API hay thay đổi URL.
- **Tham số `page` không hợp lệ trên URL:** Dùng `parsePositivePage` ép các giá trị âm/chữ (`page=-3`, `page=abc`) về `1`; nếu `page` lớn hơn tổng số trang thực tế (ví dụ `page=999` khi `total > 0`), tự động điều hướng thay thế (`replace: true`) về trang cuối hợp lệ `totalPages`.
