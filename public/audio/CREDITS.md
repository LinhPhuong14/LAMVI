# Giọng đọc thư — public/audio

`bvda-letter.mp3`: giọng đọc lời thư của trang `/bvda` (D-170), **giọng tổng hợp bằng AI** (không phải người thật).

- Tạo bằng OpenAI Text-to-Speech, mô hình `gpt-4o-mini-tts`, giọng `shimmer`, đọc đúng nguyên văn `BVDA_LETTER` trong `src/bvda/BvdaPage.jsx` (tên thương hiệu đọc là "Lam Vi"), hướng dẫn đọc: giọng nữ trẻ, nói thật từ trái tim, tha thiết và biết ơn, nhịp tự nhiên có lấy hơi.
- Chọn lần đọc "G3", sau đó xử lý âm thanh bằng ffmpeg (bản "S2"): cắt khoảng lặng đầu cuối, rút quãng nghỉ dài hơn 1 giây, tăng độ ấm dải trầm quanh 180 Hz, giảm mũi quanh 1 kHz và chói quanh 5,5 kHz, tăng nhẹ dải rất cao, nén nhẹ, vang phòng nhỏ, nhiễu phòng rất khẽ, chuẩn hoá −16 LUFS, MP3 44,1 kHz.
- Sửa lời thư thì phải tạo lại tệp này (đọc lại, kiểm chữ bằng chép lời, xử lý lại); chữ trên trang chạy theo tiến độ giọng đọc nên tệp lệch lời sẽ lệch nhịp.
