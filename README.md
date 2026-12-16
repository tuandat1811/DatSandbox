# Dat's Sandbox

Trang sandbox cá nhân, theme Hà Nội mùa thu: Hồ Gươm với Tháp Rùa, cầu Thê Húc, phố cổ tường vàng mái ngói, lá vàng rơi; ban đêm hồ tối, đèn đường và cửa sổ sáng đèn.
Site tĩnh thuần HTML/CSS/JS, không cần build.

## Cấu trúc

```
index.html              Trang chủ "góc phố": mỗi chủ đề là một "con phố"
game-producer/index.html Học viện Game Producer: 30 bài, đánh dấu đã đọc, tìm kiếm, 4 máy tính số liệu
assets/theme.css        Theme dùng chung (màu, mây, cảnh hồ, giấy dó, nút, chế độ ngày/đêm)
assets/sandbox.js       Nút đổi ngày/đêm, lá vàng rơi, ánh đèn đêm
```

## Chạy thử

```powershell
python -m http.server 5173
```

Mở http://localhost:5173.

## Thêm nội dung mới

1. Tạo thư mục mới (ví dụ `notes/`) với `index.html`, nhúng `../assets/theme.css` và `../assets/sandbox.js`.
2. Trong `index.html` ở gốc, copy một thẻ `<a class="shop paper">` trong khối `.shops` và đổi link, tiêu đề, mô tả.
