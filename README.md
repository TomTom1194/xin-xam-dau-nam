# Xin xăm đầu năm

Trò chơi rút xăm đầu năm, viết bằng React, Vite và Bootstrap. Không dùng cơ sở dữ liệu, mọi nội dung nằm trong tệp JSON.

## Chạy

```bash
npm install
npm run dev      # chạy thử trên máy
npm run build    # tạo thư mục dist để đưa lên máy chủ tĩnh
npm run preview  # xem thử bản build
```

## Sửa nội dung

| Tệp | Nội dung |
| --- | --- |
| `public/data/event.json` | Tên công ty, năm, lời giới thiệu, thời gian, địa điểm, cách chơi, lời kết, đường dẫn nhạc |
| `public/data/fortunes.json` | Các quẻ xăm. Thêm hoặc bớt tùy ý, `number` không được trùng |
| `public/data/gifts.json` | Các phần quà |

`time` và `place` trong `event.json` đang để trống nên chưa hiện. Điền vào là hiện ở trang giới thiệu.

Mỗi phần quà có:

- `quantity`: số lượng. `null` là không giới hạn, chỉ phát khi các quà khác đã hết. Luôn giữ một phần quà như vậy.
- `special`: `true` để hiện nổi bật.
- `art`: hình có sẵn (`headphones`, `voucher`, `sweets`, `banhchung`, `bottle`, `tea`, `envelope`). Muốn dùng ảnh thật, đặt ảnh vào `public/images` và thêm `"image": "images/ten-anh.jpg"`.

Quà còn càng nhiều thì càng dễ trúng.

## Khi tổ chức

- Số quà đã phát được nhớ trên từng trình duyệt. Nếu mỗi người dùng một máy, số lượng không được cộng chung, nên hãy cho mọi người chơi trên cùng một máy.
- Trước khi bắt đầu, bấm "Đặt lại quà" ở trang mở quà, hoặc mở trang với `?datlai=1` (ví dụ `http://localhost:5173/?datlai=1`) để trả kho quà về ban đầu.
- Người kế tiếp bấm "Lượt chơi mới" ở trang cuối.

## Nhạc

`public/audio/nhac-xuan.mp3` là bản nhạc không lời soạn riêng cho dự án. Muốn đổi bài, chép tệp MP3 đè lên, hoặc sửa `music` trong `event.json`. Hãy dùng bài mà công ty có quyền phát.

## Phông chữ

Phudu và Be Vietnam Pro, giấy phép SIL Open Font License 1.1.
