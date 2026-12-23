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
| `public/data/riddles.json` | Câu đố vòng 1. Người chơi ghép từng chữ cái |
| `public/data/idioms.json` | Thành ngữ vòng take risk. Người chơi ghép từng tiếng |
| `public/data/gifts.json` | Các phần quà |

`time` và `place` trong `event.json` đang để trống nên chưa hiện. Điền vào là hiện ở trang giới thiệu.

Mỗi phần quà có:

- `quantity`: số lượng. `null` là không giới hạn, chỉ phát khi các quà khác đã hết. Luôn giữ một phần quà như vậy.
- `special`: `true` để hiện nổi bật.
- `art`: hình có sẵn (`headphones`, `voucher`, `sweets`, `banhchung`, `bottle`, `tea`, `envelope`). Muốn dùng ảnh thật, đặt ảnh vào `public/images` và thêm `"image": "images/ten-anh.jpg"`.

Quà còn càng nhiều thì càng dễ trúng.

`envelopes` trong `event.json` là chữ trên 10 phong bao. Mỗi chữ nên từ 5 ký tự trở xuống.

## Luật chơi

1. Thẻ xăm rơi ra mang số của một câu đố. Giải đúng thì được mở 1 phong bao. Hết lần thử thì rút thẻ khác.
2. Giải đúng rồi có thể take risk. Giải đúng thành ngữ thì được mở 2 phong bao. Giải sai thì chỉ còn 1 phong bao chứa quà không giới hạn (`quantity: null`).

Chỉnh trong `rules` của `event.json`: `riddleTries` (số lần thử câu đố), `idiomTries` (số lần thử thành ngữ), `riskEnvelopes` (số phong bao khi thắng take risk), `riddleTiles` và `idiomTiles` (tổng số ô chữ trong khay, càng nhiều càng khó).

Khi người chơi hết lần thử, màn hình không tự hiện đáp án. Người dẫn game công bố, hoặc bấm "Hiện đáp án" để thầy đồ dê đọc.

### Trang đáp án cho người dẫn game

Mở `#/nguoi-dan`, ví dụ `http://localhost:5173/#/nguoi-dan`. Trang này không có trong thanh điều hướng và không có mật khẩu, nên đừng chia sẻ đường dẫn.

Mỗi câu đố và thành ngữ có:

- `number`: số thứ tự, không được trùng trong cùng một tệp.
- `clue`: các dòng câu đố.
- `answer`: đáp án, các tiếng cách nhau một dấu cách.
- `decoys`: các ô gây nhiễu luôn có mặt. Câu đố dùng chuỗi chữ cái, thành ngữ dùng danh sách tiếng. Trò chơi tự thêm ô ngẫu nhiên cho đủ số lượng.
- `wish`: câu chúc thầy đồ dê đọc cùng đáp án.

## Giọng đọc của thầy đồ dê

- Chú dê ưu tiên giọng tiếng Việt có sẵn trên máy (macOS có giọng Linh). Độ cao và tốc độ chỉnh ở `PITCH` và `RATE` đầu tệp `src/game/reader.js`.
- Máy không có giọng Việt sẽ phát bản thu sẵn trong `public/audio/que`. Nếu sửa `clue`, `answer` hoặc `wish`, bản thu của câu đó không còn khớp và sẽ không được phát. Giọng của máy thì luôn đọc theo lời mới.
- Bản thu sẵn tạo bằng Piper, giọng vais1000, huấn luyện từ VAIS-1000 Vietnamese Speech Synthesis Corpus (CC BY 4.0), đã nâng cao độ.

## Khi tổ chức

- Số quà đã phát được nhớ trên từng trình duyệt. Nếu mỗi người dùng một máy, số lượng không được cộng chung, nên hãy cho mọi người chơi trên cùng một máy.
- Trước khi bắt đầu, bấm "Đặt lại quà" ở trang mở quà, hoặc mở trang với `?datlai=1` (ví dụ `http://localhost:5173/?datlai=1`) để trả kho quà về ban đầu.
- Người kế tiếp bấm "Lượt chơi mới" ở trang cuối.

## Nhạc

`public/audio/nhac-xuan.mp3` là bản nhạc không lời soạn riêng cho dự án. Muốn đổi bài, chép tệp MP3 đè lên, hoặc sửa `music` trong `event.json`. Hãy dùng bài mà công ty có quyền phát.

## Phông chữ

Phudu và Be Vietnam Pro, giấy phép SIL Open Font License 1.1.
