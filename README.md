# Dat's Sandbox

Trang sandbox cá nhân, theme Hà Nội mùa thu: Hồ Gươm với Tháp Rùa, cầu Thê Húc, phố cổ tường vàng mái ngói, lá vàng rơi; ban đêm hồ tối, đèn đường và cửa sổ sáng đèn.
Site tĩnh thuần HTML/CSS/JS, không cần build.

## Cấu trúc

```
public/                         Toàn bộ site (thư mục được deploy)
  index.html                    Trang chủ "góc phố": mỗi chủ đề là một "con phố"
  game-producer/index.html      Học viện Game Producer: 39 bài, đánh dấu đã đọc, tìm kiếm, 8 máy tính số liệu
  lam-phim/index.html           Xưởng phim nhỏ: 22 bài làm phim và dựng phim, 4 máy tính kỹ thuật
  chup-anh/index.html           Tiệm ảnh nhỏ: 17 bài chụp ảnh và chỉnh sửa ảnh, 4 máy tính kỹ thuật
  assets/theme.css              Theme dùng chung (màu, mây, cảnh hồ, giấy dó, nút, chế độ ngày/đêm)
  assets/sandbox.js             Nút đổi ngày/đêm, lá vàng rơi, ánh đèn đêm
serve.mjs                       Server tĩnh bằng Node để chạy thử trên máy
```

## Chạy thử

```powershell
node serve.mjs
```

Mở http://localhost:5173. Cần Node (bất kỳ bản 18 trở lên), không cần cài gói nào. `serve.mjs` nằm ngoài `public/` nên không bị deploy.

## Deploy

Cloudflare Pages (project `datsandbox`) nối với repo GitHub: mỗi lần push lên `main` sẽ tự deploy lên https://datsandbox.pages.dev. Không có lệnh build, thư mục xuất là `public`.

## Thêm nội dung mới

1. Tạo thư mục mới trong `public/` (ví dụ `public/notes/`) với `index.html`, nhúng `../assets/theme.css` và `../assets/sandbox.js`.
2. Trong `public/index.html`, copy một thẻ `<a class="shop paper">` trong khối `.shops` và đổi link, tiêu đề, mô tả.
