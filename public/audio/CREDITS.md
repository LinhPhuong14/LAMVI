# Giọng đọc thư — public/audio

`bvda-letter.mp3`: giọng đọc lời thư của trang `/bvda` (D-171), **bản ghi giọng người thật** do nhóm LAMVI cung cấp (tin nhắn thoại, tệp .ogg gốc 50,7 giây).

- Xử lý bằng ffmpeg: đổi sang MP3 mono 44,1 kHz, chuẩn hoá −16 LUFS, không chỉnh giọng. (Bản AI cũ của D-170, OpenAI `gpt-4o-mini-tts` giọng `shimmer`, đã được thay.)
- Mốc từng từ nằm ở `src/bvda/voiceMarks.js`, đo bằng nhận dạng giọng có mốc thời gian rồi căn với 168 từ của `BVDA_LETTER`. Thay giọng hoặc sửa lời thì phải đo lại mốc, nếu không chữ sẽ lệch nhịp.
