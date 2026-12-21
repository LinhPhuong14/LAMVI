// Video làng nghề ở trang chủ (D-118), tự host trong public/videos/ → CDN Vercel phục vụ trực tiếp,
// không qua function. Tệp gốc ở Google Drive của nhóm (154–182 MB) được nén cho web bằng ffmpeg
// (720p H.264, `+faststart`, xem docs/knowledge/decisions.md T-89). Chữ ở i18n.

const film = (slug) => ({
  src: `/videos/${slug}-720.mp4`,
  // Bản 360p cho điện thoại và mạng chậm (lib/filmSrc.js, T-103)
  srcLite: `/videos/${slug}-360.mp4`,
  // Bản 1080p (hai video cũ phóng từ 720p, làm nét; ~37–50 MB; video story là 1080p thật) chỉ trang /bvda dùng khi mạng tốt (lib/filmSrc.js, D-167)
  srcHd: `/videos/${slug}-1080.mp4`,
  poster: `/videos/${slug}-poster.webp`,
})

export const CRAFT_FILMS = {
  // "Tranh Đông Hồ 2.mp4" — khối Nghệ nhân (thay chân dung minh hoạ)
  dongho: film('tranh-dong-ho'),
  // "làng nghề giấy dó 2.mp4" — mục #films (cách làm đèn, công đoạn giấy dó)
  paper: film('lang-giay-do'),
  // Video "câu chuyện LAMVI" 2:23 do nhóm cung cấp (D-173): trang /bvda chiếu duy nhất video này. Bản 1080p (~74 MB), 720p gọn (~33 MB), 360p (~11 MB)
  story: film('cau-chuyen'),
  // Khung điện thoại mục QR (D-120): 7 đoạn ~2,6 s ghép từ hai video trên, cắt dọc 3:4 (bỏ dải phụ đề), 480×640, không tiếng
  journey: { src: '/videos/hanh-trinh-me-den.mp4', poster: '/videos/hanh-trinh-me-den-poster.webp' },
}
