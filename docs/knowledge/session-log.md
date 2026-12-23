# Nhật ký phiên

## 2026-11-13 — Prototype "Phòng thư LAMVI" (nhánh `feat/phong-thu-lamvi`, D-133, T-104)

Người dùng đưa đặc tả chi tiết (không phải từ ba-spec.md có sẵn — tự dán trực tiếp vào hội thoại) cho một microsite 3D isometric ở trang nhận lời chúc: bật đèn → chạm phong bì → kéo thư → nét mực → đọc chữ/video → P.S., sau đó mở rộng thêm "Cảnh E" (bất ngờ theo dịp tặng quà, 7 dịp, PO chọn dựng trước 3 dịp: sinh nhật, kỷ niệm, tặng bất chợt). Vì chưa có trong `ba-spec.md`, đã ghi nhận là D-133 (§21.9) thay vì tự quyết định phạm vi nghiệp vụ — giữ đúng scope người dùng nói rõ là **prototype + dữ liệu mẫu cục bộ**, không nối API thật.

Đã dựng: `src/wishroom/*` (engine Three.js thuần, máy trạng thái 6 bước, lớp đọc HTML, lối 2D dự phòng), route `/phong-thu` toàn màn hình (`IMMERSIVE_PAGES` mới ở `LocaleLayout.jsx`, bỏ hết header/footer/May/banner cookie — khác hẳn các route khác của site). 5 dữ liệu mẫu (`?mau=chu|video|sinhnhat|kyniem|batchot`).

**Bài học/bug đáng nhớ** (chi tiết ở `decisions.md` T-104): (1) trộn hai trục local sau khi xoay phong bì nằm phẳng (Y=trục kéo thư, Z=trục chồng lớp) làm vỡ hình học hoàn toàn — soát lại bằng tay từng phép quay; (2) đơn vị `zoom` của `OrthographicCamera` không phải pixel, đặt nhầm làm khung nhìn còn 0,004 đơn vị (đen toàn bộ); (3) `request()` của máy trạng thái đọc `state` qua closure — an toàn khi gọi trực tiếp từ sự kiện nhưng SAI khi gọi nối tiếp trong một callback đã lưu lại (onDone của tween bất đồng bộ), phải tách riêng `advance()` không qua cổng closure cho đúng trường hợp đó; (4) `aria-hidden="true"` đặt nhầm lên cả khối chứa một nút bấm thật (nến sinh nhật) làm nút biến mất khỏi cây hỗ trợ tiếp cận lẫn test — bài học: `aria-hidden` chỉ đặt trên phần tử THUẦN trang trí, không bọc lên bất cứ gì có thể focus; (5) thử `ACESFilmicToneMapping` + `HemisphereLight` + `Fog` để "đẹp hơn, giống game" theo yêu cầu người dùng nhưng làm phẳng/nhạt đúng tương phản ấm/lạnh mà bảng màu đặc tả cố tình giữ — bỏ, chỉ giữ lại rim light tĩnh + hình học rèm có nếp gấp thật (không tốn thêm chi phí render).

Quy trình: chạy Playwright thật (desktop + 390/420px) để tự chụp và soát từng cảnh thay vì chỉ tin test — phát hiện mọi bug hình học/ánh sáng ở trên qua ảnh chụp, không phải qua đọc code. Subagent kiểm thử độc lập (T-11) chạy sau khi code xong, trước khi commit — xem báo cáo ở cuối phiên này trong code review hoặc hỏi lại nếu cần.

Toàn bộ 264 file / 3988 test xanh, lint sạch, build (client + SSR) qua. Không đổi hành vi `/qr/:token` thật. Còn mở (G-121, Q-44): có đưa trải nghiệm này vào luồng QR thật không, và theo cách nào; texture ảnh thật (giấy/gỗ/giấy dó) — nguồn CC0 đã ghi chú ngay trong `sceneEngine.js`.

---

## 2026-10-27 (phiên 3) — Admin còn lại + sửa layout thẻ sản phẩm (nhánh `ccr-f7654e08-wqcdp4`, D-128)

PO báo lỗi layout thẻ sản phẩm trong carousel (chân thẻ co lại) và yêu cầu carousel 2 giây: đã sửa và merge. Admin: B4 (mã giảm giá), B5 (sản phẩm), B6 (bộ sưu tập, chưa kéo thả), B7 (lô đèn), B9 (người dùng) theo bố cục `Split`. Chưa làm: B8 (Hỏi đáp, Mây), B10 (Analytics), kéo thả bộ sưu tập, xuất CSV và in phiếu. Lưu ý: lần merge sửa layout chỉ chạy test component, chưa chạy cả bộ.

---

## 2026-10-27 (phiên 2) — Dashboard khách + sửa hiểu lầm ảnh cover (nhánh `feat/customer-dashboard`, D-127)

PO làm rõ: ảnh cover thay cho VIDEO đầu trang (không thay ảnh đèn của hero); cover đã ở hero thì bỏ ở nơi khác. Đã sửa: IntroCover thay IntroFilm, khôi phục hero đèn, bỏ cover ở Di sản và /welcome. Dashboard khách: Cần làm, Đơn hàng hai cột, Lời chúc & video, Bảo mật. Bài học: câu "ảnh hero" mơ hồ, nên hỏi lại khi có hai cách hiểu. Chưa làm: sổ địa chỉ, video mẻ đèn theo đơn, các tab admin B4 đến B10.

---

## 2026-10-27 — Đổi trả admin, hero cover, trang /welcome (nhánh `feat/welcome-returns`, D-126)

PO: làm tab Đổi trả admin (B3), đổi ảnh hero sang ảnh cover fanpage, thêm trang thông điệp tự chạy để in QR dán lên đèn cho đơn không có lời chúc, thêm xoay ngang, tinh tế và liền mạch hơn. Đã làm tất cả; tìm thêm và bỏ nốt dấu gạch trong `returns/strings.js`, `CartPage`, `seo/head.js`, email. Cần PO/BA: D-126 thay D-104 một phần (QR trên đèn), G-120 (vật lý tem, một QR chung, đo lượt quét, video nặng khi 4G). Chưa làm: B4 đến B10 admin, dashboard khách, bản video nhẹ cho mobile.

---

## 2026-10-26 (phiên 5) — Responsive điện thoại (nhánh `fix/mobile-responsive-2`, D-125)

PO: làm lại một lượt responsive ở nhiều cỡ điện thoại. Đã làm: kiểm tự động 16 trang x 4 cỡ, sửa tràn ngang ở chi tiết đơn admin, thanh bên admin, bảng đơn admin, tab tài khoản, tổng tiền, chip, vùng chạm. Chưa làm: kiểm trên thiết bị thật (iOS Safari, thanh địa chỉ co giãn, bàn phím ảo che ô nhập), điện thoại nằm ngang, máy tính bảng 768 đến 1024 px; poster video giới thiệu ở khung nhỏ trông mờ (do ảnh nguồn 16:9 thấp).

---

## 2026-10-26 (phiên 4) — Admin Hôm nay + phòng tranh tương tác (nhánh `feat/admin-today`, D-124)

PO duyệt làm admin trước. Đã làm B1 (Hôm nay), B2 (Đơn hàng: chip, tìm kiếm, nút bước kế, chi tiết bên phải), điều hướng nhóm có huy hiệu. Thêm: phòng tranh tự chuyển (không cuộn ngang) và khung xem trước đèn ở lookbook. Chưa làm: B3 đến B10 (đổi trả có trình phát, sản phẩm dạng lưới, v.v.), dashboard khách (A1 đến A5), điểm cần BA (CSV, in phiếu, quyền nhân viên), endpoint tổng hợp cho trang Hôm nay.

---

## 2026-10-26 (phiên 3) — Carousel, hero video, bỏ dấu gạch, thiết kế lại dashboard (nhánh `feat/motion-carousel`, D-123)

PO: hình minh hoạ, hero ngắn và sống động, carousel, motion tự động, bỏ dấu gạch dài, video hero bị phóng to, tư duy lại dashboard khách và admin. Đã làm: toàn bộ trừ triển khai dashboard (mới có đề xuất ở `dashboard-ux.md`, cần PO duyệt thứ tự và 3 điểm cần BA). Thanh toán/đơn hàng/tài khoản: bước đánh số, tóm tắt đơn nền nâu đậm, dashboard sáng bỏ ảnh trời/đèn bay. Chưa làm: trang đơn cảm ơn mới chỉ chỉnh CSS (chưa kiểm ảnh), ảnh og:image.

---

## 2026-10-26 (phiên 2) — Đợt chống AI slop (nhánh `feat/calm-ui`, D-122)

PO: gỡ bớt hoạ tiết, căn section chuẩn hơn; hỏi có cần quyền crawl Behance/Pinterest → không (đăng nhập + cấm bot), dùng web công khai. Lần 1 gỡ quá tay → PO: "các trang bị đơn điệu quá, chỉnh cho thẩm mĩ hơn chứ không phải tối giản". Đọc kỹ các bài về nguyên nhân AI slop (xem T-93) rồi làm lại theo hướng biên tập có chủ đích: tiêu đề mục lớn đánh số, vòm cửa sổ, thẻ so le, chữ số lớn, nền xen kẽ, trang con đồng bộ, 404. Sửa lỗi hero mờ do cuộn tính từ đầu trang. Chưa làm: tài khoản, đơn hàng, checkout, admin; og:image.

---

## 2026-10-26 — Màu theo guideline + video giới thiệu đầu trang (nhánh `feat/brand-colors-intro-video`, D-121)

PO gửi brand guideline (5 màu, Cormorant Garamond + Be Vietnam Pro) và báo client chê UI "AI slop"; yêu cầu đưa video giới thiệu lên đầu trang cho người quét QR. PO chọn video làng giấy dó, thay hero ở trang chủ `/`. Đã làm: đổi toàn bộ token màu (T-92), font tiêu đề, `IntroFilm`, cập nhật test (Palette, AccountTheme, SSR craftFilms). Tham khảo thiết kế bằng WebSearch (Behance/Pinterest không crawl được — cần đăng nhập, cấm bot): hero video im lặng + poster, bản dọc 3:4 cho điện thoại, ít trang trí hơn. **Chưa làm**: gỡ bớt hoạ tiết/kính mờ/vân giấy (nguồn gốc cảm giác "AI slop"), dựng lại og:image, bản video nhẹ cho mobile (G-119).

---

## 2026-10-23 (phiên 3) — Mây trả lời "chưa biết" quá nhiều (nhánh `fix/may-knowledge`, G-118)

PO: "chưa bật OpenAI cho Mây hay sao, hỏi gì cũng không biết, trả lời liên hệ email". Gọi thử `POST /api/may/chat` trên production: OpenAI **đang bật** (câu về giá, mẫu đèn, "giấy dó là gì" trả lời được); câu "ship bao lâu", "đặt hàng thế nào", "Tứ Linh gồm linh vật nào" trả về câu "chưa biết". Nguyên nhân trong code: Mây không có nguồn về chính sách; bộ chặn BR-AI-003/005 trả ngay "chưa biết" khi câu đầu vướng. Sửa: `get_policies`, thử lại một lần có nhắc luật, prompt. Không có khoá OpenAI trong phiên nên kiểm bằng OpenAI giả; **sau deploy cần gọi lại 5 câu trên production để xác nhận**. PO thêm: "đừng strict quá, để Mây thú vị" → D-118: prompt có tính cách, cho phép kiến thức văn hoá chung, câu mẫu thân thiện, nhiệt độ 0,7; giữ nguyên BR-AI-003/005/006.

---
## 2026-10-23 (phiên 5) — Video khung điện thoại + motion chậm (nhánh `feat/qr-video-slow-motion`, D-120)

PO: thay ô video giả trong khung điện thoại mục QR bằng video; motion chậm hơn khi cuộn. Không có video riêng cho mẻ đèn → ghép clip 15 s từ hai video làng nghề (cắt dọc 3:4, bỏ phụ đề). Phát hiện prop `muted` gây lệch hydrate (15 test SSR đỏ) → đặt bằng effect. Motion: pha hiện ~1,6×, lò xo mềm hơn, pha rời đi 0,6 s. Trước đó cùng phiên: ảnh thật Lợn Đàn (v0.65).

---

## 2026-10-23 (phiên 4) — Tự phát video + ảnh đèn thật (nhánh `feat/lamp-photos-autoplay`, D-119)

PO: tự phát video khi cuộn tới; ảnh đèn trông giả → dùng ảnh chụp thật PO gửi. Video tự phát tắt tiếng (chính sách trình duyệt), dừng khi cuộn qua. 5 ảnh đầu lưu được thành tệp: 4 mẫu khớp catalog (ảnh lợn mẹ–lợn con không phải mẫu Lợn Đàn). 4 ảnh gửi sau (có Lợn Đàn) không có tệp trong môi trường → Lợn Đàn giữ ảnh cũ, chờ PO gửi lại tệp. PO gửi lại tệp → v0.65 (nhánh `feat/lamp-photo-lon-dan`) đủ 5/5 ảnh thật.

---

## 2026-10-23 (phiên 3) — Video làng nghề trên trang chủ (nhánh `feat/craft-videos`, D-118)

PO gửi thư mục Drive 2 video (Tranh Đông Hồ 154 MB, làng nghề giấy dó 182 MB). Bản đầu nhúng trình phát Drive; PO yêu cầu tự host và thay chân dung minh hoạ nghệ nhân bằng video → `CraftVideo` (`preload="none"`), video Đông Hồ ở khối Nghệ nhân, giấy dó ở mục `#films`. PO mở mạng (`drive.google.com`, `drive.usercontent.google.com`) → tải, nén 720p H.264 (15 MB, 20 MB), poster webp từ khung hình thật. Phát hiện SSR build chép cả `public/` vào `dist/server` → `publicDir: false` cho SSR, `excludeFiles` video (T-89). Xem nội dung video: phụ đề Đông Hồ ghi sai "ancient Beijing" (G-118). Tệp Drive chia sẻ quyền "Người chỉnh sửa" cho mọi người — đã báo PO.

---

## 2026-10-23 (phiên 2) — Giao diện điện thoại đợt 3 (nhánh `feat/mobile-ux3`, D-117)

Đo từng khối trong các mục dài: số liệu 5/3/1 xếp 3 tầng 352px → lưới 3 cột; timeline 751px, hỏi đáp 1.015px → bớt padding. Trang chủ 11.156 → 10.495px. Không rút thêm: phần còn lại là chữ và ảnh nội dung. Thử trên máy thật là bước còn thiếu.

---
## 2026-10-23 — Giao diện điện thoại đợt 2 (nhánh `feat/mobile-ux2`, D-116)

Đo từng mục trang chủ ở 390 px: sản phẩm 3.103 px, story 1.907, faq 1.405… → giảm padding mục (110–120 → 64), dải vuốt ngang cho thẻ đèn, đưa nút mua lên trước mô tả, gọn giỏ hàng. Chụp giỏ/thanh toán bằng tài khoản thử tạo qua API (`/api/auth/register` + `/login`, `PUT /api/cart/items/:slug`). **Lỗi tự gây ra ở đợt 1 và đã sửa**: hàng chip `.shop-perks` (nowrap, cuộn ngang) làm cột lưới trang sản phẩm rộng hơn màn hình → nội dung bị cắt mép phải; sửa bằng `min-width: 0` trên `.pdp-grid > *`. **Còn lại (đợt 3 nếu cần)**: trang chủ còn ~11.100 px (story 1.860, qr 1.420, faq 1.310), thanh toán trên điện thoại, kiểm bằng máy thật.

---
## 2026-10-22 (phiên 5) — Giao diện điện thoại đợt 1 (nhánh `feat/mobile-ux`, D-115)

PO: thiết kế kĩ hơn UI điện thoại, ưu tiên trải nghiệm. Kiểm toán bằng Playwright ở 390×844@2x (đo vùng chạm < 40 px, chữ < 12 px, tràn ngang): nút Mây nổi đè nút "Đăng nhập", 12+ liên kết chân trang cao 25 px, bộ chọn số lượng 34 px, trang chủ dài 13.600 px, không có điều hướng vùng ngón cái. Làm: `MobileTabBar` + `tabbarRoutes.js`, CSS ở cuối `pages.css`, `May.jsx` ẩn nút nổi ở trang auth. Bài học: `AccountTheme.extra.test` cấm `backdrop-filter` trên phần tử `position: fixed` → thanh đáy dùng nền đặc; hai liên kết trùng tên (header + thanh đáy) nên test cũ của giỏ/auth phải khoanh vùng `header.nav`. **Còn lại (đợt 2)**: rút ngắn trang chủ trên điện thoại (khoảng cách mục), bố cục trang sản phẩm (CTA lên trước mô tả), checkout/giỏ trên điện thoại, kiểm bằng thiết bị thật.

---
## 2026-10-22 (phiên 4) — Chuyển trạng thái đơn thủ công + thu tiền COD (nhánh `feat/admin-order-status`, D-114)

PO: "thêm mục chuyển trạng thái đơn hàng thủ công trong admin để phòng trường hợp COD xong admin phải chuyển trạng thái". Đã có sẵn chọn trạng thái kế tiếp (từng bước). Thêm: nhảy cóc về phía trước (`ADMIN_TRANSITIONS`), COD → DELIVERED tự `paymentStatus='paid'`, `markCodCollected` + route `cod-collected`, UI khối "Chuyển nhanh" và thẻ "Thu tiền khi nhận hàng (COD)", lỗi `COD_NOT_COLLECTABLE` (vi/en/zh). Cập nhật test §16 theo bảng mới. Không cần migration.

---
## 2026-10-22 (phiên 3) — Ảnh banner landing (nhánh `fix/hero-images`)

PO: "các ảnh ở banner landing nữa". Đo hero (1920@1x và 1440@2x): đèn hero cutout 440×1000 hiển thị 172×391 nên sắc nét; phần mềm là nền phong cảnh `mist-terraces` (phóng 1,3× ở retina) và lớp khói `smoke-ink` 720 px (phóng 1,6×). Làm: bản `-2560` cho 13 ảnh nền (từ bản gốc nhỏ, x4v3), khói ×2 (RGB nâng AI, alpha Lanczos). Nặng thêm chỉ với màn hình lớn/retina (srcset `2560w`); khói tăng ~100 KB/ảnh nên giảm quality 48–55.

---
## 2026-10-22 (phiên 2) — Duyệt lại ảnh desktop (nhánh `fix/lamp-hero-no-garbled-text`)

PO: "duyệt lại một lượt ảnh trên desktop, vẫn bị vỡ". Đo kích thước tệp thật (tạo `Image()` từ `currentSrc`, tránh sai số của `srcset`) ở 1920×1080@1x và 1440×900@2x. Nguyên nhân thật: chữ trên poster đèn bị Real-ESRGAN vẽ méo, thấy rõ ở trang sản phẩm. Dựng lại ảnh chính (`gen_lamp_heroes.py`). Ảnh nền phong cảnh phóng 1,3–2,7× nhưng chỉ ở độ mờ 20–40% nên giữ.

---
## 2026-10-22 — Checkout chỉ COD (nhánh `feat/checkout-cod-only`, D-113)

PO: "checkout tạm thời chỉ ship COD, không có thanh toán trước". Hỏi lại PO về đơn tặng (BR-PAY-004 cấm COD cho đơn tặng) → PO chọn **cho phép COD cả đơn tặng** và **ẩn payOS, giữ code**. Làm: `validateCheckout(body,{onlinePayment})` + route truyền `Boolean(payos)`; `CheckoutPage` ẩn radio payOS khi `/site.payosEnabled≠true`, ép `paymentMethod:'cod'`; i18n `checkout.codOnlyHint`; viết lại trang `/payment` (vi/en/zh) theo COD; migration `…0024` bỏ `orders_cod_self_only`. Test: `orders*.test.js`, `CheckoutPage.extra`, `CheckoutPayos`. **Còn lại**: chạy migration 024 trên Supabase trước khi deploy; câu hỏi về mail/xác nhận đơn COD tặng (G-?).

---
## 2026-10-21 (phiên 8) — Hạt nhiễu không đè lên đèn (nhánh `fix/card-noise-over-lamp`)

PO: "đừng để hiệu ứng noise đè lên ảnh đèn". Nguyên nhân: `.worn::before` (hạt nhiễu `--tex-worn`, `z-index:1`) phủ cả ô `.product-art` gồm ảnh đèn. Sửa: `.product-art.worn::before { z-index: 0 }` và `.product-art > .lift { position: relative; z-index: 1 }` — nhiễu chỉ còn ở nền, nằm dưới đèn. PO cũng gợi ý lấy nền thẻ theo ảnh đèn nền đỏ đã gửi: **chờ tệp ảnh gốc** (ảnh dán trong chat không có trên đĩa).

---
## 2026-10-21 (phiên 7) — Ấn triện nâu be (nhánh `feat/seal-brown`, D-112)

PO: "Đổi màu ấn triện từ đỏ sang nâu be". Thêm token `--nau-be` (#8a6a4b) và `--nau-be-light` (#a98763) ở `src/index.css`; `.seal`, `.vseal` (+ viền trong) và dấu ở giao diện tối dùng token mới. Chữ kem trên nền #8a6a4b đạt tương phản ≥ 4,5:1. Không đổi nút/chữ đỏ khác.

---
## 2026-10-21 (phiên 6) — Nâng chất lượng ảnh (nhánh `feat/image-enhance`)

PO: "Enhance quality để không ảnh nào bị vỡ". Quét bằng Playwright (so `naturalWidth` với kích thước hiển thị × DPR) rồi nâng cấp bằng **Real-ESRGAN** chạy cục bộ (venv torch CPU + spandrel, không thêm dependency vào dự án): ảnh 5 đèn (x4plus trên bản 206 px → 824 px), cutout dựng lại (`scripts/gen_lamp_cutouts.py` nay có hệ số `k` theo cỡ ảnh, cao 1000 px), logo tròn → `logo-round-400.jpg` + favicon/apple-touch, ảnh nền `scene/` + `auth/` (x4v3; bản "-640" thành 1280 px, "-1280" thành 1920 px, `srcSet` đổi sang 1280w/1920w). Test `server/imageQuality.test.js`. Ảnh nền phong cảnh chỉ hiện ở độ mờ 20–34% nên đã đủ.

**Giới hạn**: AI suy diễn chi tiết, không phải ảnh thật — vẫn cần ảnh gốc 5 đèn (G-110). Ảnh Đông Hồ trong `folk/` (330–960 px) chưa đổi: hiển thị ≤ cỡ thật ở DPR 2, chỉ hơi mềm trên điện thoại DPR 3.

---
## 2026-10-21 (phiên 5) — Ảnh bìa full HD (nhánh `feat/cover-fullhd`)

PO: "đổi ảnh trên web sang các ảnh full hd đã gửi hôm nay". Trên đĩa chỉ có banner 1672×941 (2.jpg); 9 ảnh đèn full HD chỉ có trong khung chat, không có tệp. Đã thay ảnh bìa mục Di sản + dựng lại `og/default.png` từ `cover-1672x800.jpg` (cắt dải liên hệ từ y=803). **Còn lại**: ảnh 5 đèn full HD — cần gửi dạng tệp/zip kèm ghi chú đèn nào.

---
## 2026-10-21 (phiên 4) — Xác nhận thông tin liên hệ (nhánh `docs/contact-info-d111`, D-111)

**PO** gửi lại banner làm nguồn thông tin liên hệ. Ghi D-111; email giữ `lamvi6886@` (D-110) dù banner in `6866@`; địa chỉ vào `MAIL_WORKSHOP_ADDRESS` (không phải địa chỉ đăng ký kinh doanh); Facebook dùng URL fanpage thật. Chỉ đổi tài liệu — giá trị đặt ở Vercel. **Còn lại** `[LEGAL]`: pháp nhân, MST, giờ hỗ trợ.

---
## 2026-10-21 (phiên 4) — Giám sát và đánh giá production (nhánh `feat/ops-monitoring`, T-83)

**Đầu vào**: đánh giá mức production của lamvi.com.vn; làm các mục giám sát, xác minh migration, kiểm tra email (pháp lý chưa cần).

**Postmortem 500 ngày 08/10 (suy luận từ git, chưa đối chiếu Runtime Logs)**: có hai nguyên nhân khớp lịch sử commit — `dfe8e9b` (bundle Vercel function thiếu `react-router/dist/dom-export.js` => `FUNCTION_INVOCATION_FAILED`) và `9387878` (khởi tạo client payOS làm function crash). Cả hai đã sửa (`includeFiles`, `PAYOS_ENABLED`) và `4d36a89` thêm app dự phòng 503. Còn thiếu: cảnh báo chủ động — nay có `uptime.yml`.

**Kiểm tra production 21/10 (chỉ GET)**: 13/13 smoke đạt; `/api/health?deep=1` => `{"ok":true,"db":true}`; sản phẩm có `specs` (migration 021 đã chạy), bộ sưu tập 5 đèn, 1.499.000đ. DNS: DKIM `resend._domainkey` và SPF/MX ở `send.` có; DMARC `p=none` (chưa có `rua`). Không xác minh được: migration 013–020/022–023 (ghi), khoá Resend, `payosEnabled:false`.

**Còn lại**: chạy `node scripts/check-schema.js` với binding production; thử đơn COD thật và thư thật (cần người dùng đồng ý vì ghi dữ liệu/gửi thư); Sentry/Log Drain; DMARC `rua`.

---
## 2026-10-21 (phiên 3) — Mascot Mây (nhánh `feat/may-mascot`, G-117)

**Đầu vào**: gói `MASCOT` (7 tư thế PNG 1254² nền trong suốt, 4 bong bóng thoại, 2 trang tham khảo) và bản docx mới của "Nội dung tranh Đông Hồ" (chỉ đổi cấu trúc tiêu đề, nội dung trùng bản cũ → không cần đồng bộ lại).

**Đã làm**: cắt sát viền + WebP ≤ 560 px (~50–70 KB/tư thế) ở `public/images/may/`; `MayAvatar` nhận `pose` (hình SVG cũ vẫn dùng cho `mood="sleepy"`); nút Mây nổi/chat = `chat`, tour = `welcome`, giỏ hàng = `gift`; Mây `qr` đứng cạnh điện thoại ở mục QR trang chủ (trang trí, `aria-hidden`).

**Còn lại**: thiếu tư thế thinking/loading; bong bóng thoại dựng HTML/CSS; gắn `paper`/`dongho`/`memory` vào trang (câu chuyện, lời chúc).

---
## 2026-10-21 (phiên 2) — Logotype vector (nhánh `feat/logo-vector`)

**Đầu vào**: `LAMVI_logotype_vector_chuan.pdf` (nhóm gửi) và 9 ảnh đèn chất lượng cao dán thẳng vào khung chat.

**Đã làm**: PDF → `public/images/brand/logotype.svg` (`pdftocairo -svg`, 444 đường nét vector, làm tròn 2 chữ số, ~134 KB); `Wordmark.jsx` dùng ở `SiteHeader` (thanh + ngăn kéo) và `AuthHeader`; header đăng nhập/đăng ký đổi sang màu kem bằng CSS filter vì nằm trên ảnh tối. Logo tròn giữ ở favicon, chân trang, khung đăng nhập, tài khoản. Test: `Wordmark.test.jsx`, `Wordmark.independent.test.jsx`.

**Chưa làm được**: 9 ảnh đèn chỉ có trong khung chat, **không có tệp trên đĩa** nên không đưa vào web được — cần gửi lại dạng tệp đính kèm (hoặc zip). Logo tròn vector vẫn chưa có.

---
## 2026-10-21 — Giá 1.499.000 đ và email liên hệ (nhánh `feat/price-contact-email`, D-110)

**Quyết định PO**: giá 5 đèn 1.499.000 đ (gồm VAT); email lamvi6886@gmail.com.

**Đã làm**: `server/data/seed.js` `PRICE=1499000`, `supabase/seed.sql` sinh lại, `supabase/set-lamp-price.sql` để cập nhật DB production (seed `on conflict do nothing` không ghi đè giá), test `realCatalog*`. Email đặt qua `MAIL_SUPPORT_EMAIL` ở Vercel (không hard-code vào code).

**Còn lại**: chạy `set-lamp-price.sql` trên Supabase; đặt `MAIL_SUPPORT_EMAIL` + redeploy.

---
## 2026-10-20 (phiên 2) — Chốt gate đổi trả (nhánh `feat/returns-retention`, D-109)

**Quyết định PO**: video đổi trả tối đa 50 MB; lưu 90 ngày sau khi xử lý xong.

**Đã làm**: migration `…0023` (`video_purged_at`), `purgeExpiredVideos` + repo (memory/Supabase), gắn vào cron, admin hiện "Video đã xoá", `adminVideo` 410; `RETURNS_VIDEO_MAX_MB` vẫn là biến môi trường (đặt 50 ở Vercel).

**Còn lại**: chạy migration 023 và đặt biến trên Vercel; thử luồng đổi trả trên Preview.

---
## 2026-10-20 — Menu di động header auth, nhật ký bảo trì (nhánh `feat/returns-maintenance-authmenu`)

**Yêu cầu PO**: hoàn thiện menu di động, nhật ký bảo trì, giao diện luồng đổi trả (Resend đã cấu hình).

**Đã làm**: `AuthHeader` có nút menu + `MobileMenu variant="auth"` (trang chủ, cửa hàng, liên hệ, ngôn ngữ, nút chuyển đăng nhập ↔ đăng ký) — trước đó dưới 960px ngôn ngữ biến mất vì không có ngăn kéo; thẻ "Nhật ký bảo trì" ở `/it` (20 dòng mới nhất từ `GET /api/it/maintenance/log`, G-27 xong). Test độc lập: `AuthHeader.independent.test.jsx`, `ItDashboard.independent.test.jsx`.

**Phát hiện**: giao diện đổi trả (`src/returns/ReturnRequest.jsx` ở trang đơn, `/admin/returns`) **đã có sẵn** từ v0.38; thứ chặn là gate `RETURNS_VIDEO_MAX_MB=0`, chờ PO chốt dung lượng/định dạng video và thời hạn lưu (không tự quyết).

**Còn lại**: PO chốt giới hạn video đổi trả để bật tính năng.

---
## 2026-10-14 (phiên 3) — Bỏ chú thích ảnh, tách nền đèn, thiết kế lại trang bộ sưu tập (D-107, D-108)

**Yêu cầu PO**: bỏ dòng caption nguồn ảnh fanpage; tách nền ảnh đèn (hoặc ảnh phủ khung) để giữ hiệu ứng; thiết kế lại trang bộ sưu tập.

**Đã làm**: xoá `story.coverCaption`; `scripts/gen_lamp_cutouts.py` + `*-cutout.webp` dùng ở hero, lookbook, thẻ nhỏ, thẻ bộ sưu tập (`image.cutout`, T-87); trang chi tiết ảnh phủ khung; trang `/collections/:slug` mới (sân khấu + danh sách biên tập).

---

## 2026-10-14 (phiên 2) — Protect router + ảnh fanpage (nhánh `feat/protected-routes-fanpage-images`)

**Yêu cầu PO**: "thêm protect router, và thay ảnh fanpage vào trong web" → D-106.

**Đã làm**: `ProtectedRoute`/`GuestRoute` + cờ `ready` (T-85); logo fanpage thay con dấu chữ ở header/footer/đăng nhập/dashboard, ảnh bìa ở mục Di sản, og:image dựng từ ảnh bìa, poster 5 đèn làm ảnh mặc định (hero, lookbook, trang sản phẩm…) (T-86). Subagent kiểm thử độc lập (T-11).

**Còn lại / cần người dùng**: ảnh gốc độ phân giải cao (ảnh nguồn chỉ 206 px, phóng lên nên mềm); xác nhận poster dùng được làm ảnh sản phẩm; logo vector; thông tin liên hệ (G-115).

---

## 2026-10-14 — Trang kể chuyện từng mẫu đèn + ảnh fanpage (nhánh `feat/lamp-story-pages`)

**Mục tiêu**: G-108 (QR thiệp → câu chuyện mẫu đèn → lời chúc) và lấy ảnh từ fanpage chính thức.

**Đã làm**: `products.story` (migration 022, admin nhập, seed 5 câu chuyện vi/en/zh), `lamps[]` ở `/api/qr/:token`, `LampStory` + tab "Câu chuyện", Mây dùng story; spec v0.43 (D-105, §21.8, G-108 đã xử lý, G-115, G-116). Fanpage: chỉ lấy được phần công khai khi chưa đăng nhập — logo 200 px (đã làm favicon/apple-touch-icon thay logo Vite), ảnh bìa 960×540, thumbnail poster ≤ 206 px (không dùng được). Không đăng nhập, không vượt lớp chặn đăng nhập của Facebook.

**Còn lại / cần người dùng**: ảnh sản phẩm gốc + logo vector; xác nhận thông tin liên hệ (email 6866 ≠ 6886); duyệt 5 câu chuyện và bản en/zh; chạy migration 022.

---

## 2026-10-13 — Đồng bộ web với tài liệu nhóm (nhánh `feat/sync-real-content`)

**Mục tiêu**: đưa nội dung thật từ tài liệu nhóm G30 (Content Plan, báo cáo đồ án, nội dung tranh Đông Hồ) vào web; cập nhật docs/checklist client/task tracker theo.

**Quyết định từ người dùng (D-104)**: QR theo content plan (chỉ ở thiệp cảm ơn, không khắc trên đèn); giá tạm 1.400.000 đ cả 5 đèn; thay seed demo bằng 5 đèn thật.

**Đã làm**: seed thật (1 bộ + 5 đèn + thông số + FAQ 9), sửa chữ i18n vi/en/zh (nghệ nhân, quy trình, lookbook, QR, số liệu), trang lời chúc luôn có nút video mẻ đèn, test chạy trên `demoCatalog` (T-83), test mới `realCatalog`, `messages.batchLink`, GiftPage. Spec v0.42: D-104, G-108…G-114, §9, §21.6, §31.3.

**Còn lại / cần người dùng**: giá thật, ảnh sản phẩm thật, ảnh + đồng ý của nghệ nhân, duyệt bản en/zh, trang kể chuyện theo mẫu đèn (G-108), ẩn sản phẩm demo cũ trên DB thật (G-112), pháp lý ảnh/tư liệu (Q-36, G-113).

---

## 2026-10-12 — Checklist việc cho bên business (nhánh `docs/client-checklist`)

**Mục tiêu**: liệt kê mọi thứ client cần gửi/duyệt/quyết (logo, sản phẩm, category, nội dung từng section web, Mây, pháp lý, tài khoản dịch vụ…), kèm ảnh chụp web có nhãn mã khối.

**Đã làm**: `docs/client-checklist/README.md` + `docs/client-checklist/screenshots/` (chụp bằng Playwright từ bản chạy local, dữ liệu mẫu). Không đổi code, không có quyết định nghiệp vụ mới.

**Phát hiện đáng chú ý**: `public/favicon.svg` vẫn là logo mặc định của Vite; khối Nghệ nhân (`HOME-05`) và số liệu `HOME-04` là dữ liệu mẫu chưa kiểm chứng; chân trang/Liên hệ trống vì thiếu `MAIL_*`; trang đơn hàng và trang lời chúc chưa có ảnh chụp (cần đơn đã thanh toán).

---

## 2026-10-08 (phiên 2) — Feedback kiểm thử, đợt 2 (nhánh `fix/feedback-2026-10-08`)

**Mục tiêu**: sửa các mục còn mở của feedback kiểm thử 08/10 (P0 → P2) trong phạm vi làm được bằng mã.

**Quyết định từ người dùng**: "Sửa theo feedback trên" (PO @linhphuong). D-102 (banner cookie, thay D-72) và D-103 (tour không tự bật, gỡ đánh giá, reveal hiển thị sẵn…) ghi theo yêu cầu đó; Q-43 `[LEGAL]` chờ pháp chế.

**Đã làm**: xem `progress.md` (đợt v0.41) và `ba-spec.md` G-100…G-107. Subagent kiểm thử độc lập (T-11) rà toàn bộ thay đổi; kết quả ghi ở mục "Subagent" bên dưới.

**Không tự quyết**: mua không tài khoản (Q-41 `[BA DECISION REQUIRED]`), thông tin pháp lý/liên hệ thật (dữ liệu vận hành), khoá payOS/Resend, Sentry/uptime (cần tài khoản dịch vụ).

**Còn lại / cần người dùng**: chạy migration (016, 017, 019, 021) trên production rồi xem log `/api/cart/merge`; cấu hình payOS + email + DNS; điền `MAIL_*`/`MOIT_NOTICE_URL`; nhập thông số sản phẩm; đo lại Lighthouse sau deploy.

---

## 2026-10-08 — Xử lý feedback kiểm thử (feat/feedback-2026-10-08)

**Đầu vào**: tài liệu feedback 08/10 của @linhphuong, 5 mục P0.

**Đã làm**

1. Chống sập: tách `server/main.js`, app dự phòng + trang lỗi thương hiệu (T-73), chép `/assets` cho CDN và `health?deep=1` (T-74).
2. Menu di động: ngăn kéo qua portal, a11y (Esc, nền, khoá cuộn, giữ Tab, trả focus).
3. Đăng nhập từ checkout: chú thích + tóm tắt giỏ + GA `login_view`.
4. Liên hệ: `/contact`, `POST /api/contact` (T-75), footer, 404, nút chuyển sang người thật ở Mây, sửa chữ trang đổi trả.
5. Pháp lý: footer (`registration`, `moitUrl`…), `/terms` `/shipping` `/payment` vi/en/zh, sitemap (T-76).
6. Spec v0.40: D-101, Q-41, Q-42, G-94…G-99.

**Quyết định / không làm**

- Không làm guest checkout: thay đổi lớn (mọi bảng gắn `user_id`), đảo D-36 → hỏi PO (Q-41). Đã làm phương án thay thế trong chính feedback.
- Không bịa hotline/Zalo/MST/địa chỉ: chỉ hiện khi vận hành đặt biến môi trường.
- Không cài Sentry (cần tài khoản dịch vụ); không đoán số ngày giao/hoàn tiền (Q-42).

**Cần người dùng / vận hành**: đặt `MAIL_SUPPORT_PHONE`, `MAIL_SUPPORT_EMAIL`, `MAIL_ZALO_URL`, `MAIL_COMPANY_LEGAL`, `MAIL_COMPANY_REGISTRATION`, `MAIL_COMPANY_ADDRESS`, `MAIL_WORKSHOP_ADDRESS`, `MAIL_SUPPORT_HOURS`, `MOIT_NOTICE_URL` ở Vercel Production; đọc Runtime Logs sự cố 08/10; bật monitor; trả lời Q-41, Q-42; pháp chế duyệt ba trang chính sách.

---

## 2026-10-07 — Merge theo yêu cầu trực tiếp của người dùng

Người dùng yêu cầu “commit và push, merge vào master” sau vòng QA 3.150/3.150 tests, lint/build và PostgreSQL 001–020 đạt. Yêu cầu này cho phép merge trực tiếp cho đợt này dù gate preflight/Preview T-59 chưa được xác minh. Không coi merge hoặc deploy trigger là bằng chứng migration/integration production đạt; runbook rollout và các prerequisite còn nguyên.


## 2026-10-07 — QA/QC vòng hai (feat/production-commerce-readiness)

Kết quả cuối: 3.150/3.150 tests, lint/build pass; PostgreSQL 001–020 + 10 SQL regressions/concurrency pass; browser recovery mất response/COD/cancel và 8 mẫu axe không có finding; local smoke 1.000 requests, 0 lỗi; production dependency audit 0 known advisory.

Review độc lập tìm và sửa race payment/cancel/refund, signed webhook trust, atomic cart/reload recovery, cart lookup >1.000, returns response-loss replay, outbox settlement/fencing/payload cleanup, telemetry PII và bounded media cleanup. Không đổi nghiệp vụ đang chờ PO. Bằng chứng và gate còn thiếu: [báo cáo QA](../qa-qc-2026-10-07-round2.md).

Không merge master/deploy khi chưa schema preflight và Preview integration T-59; cloud hiện thiếu binding thật.


## 2026-10-07 — Triển khai commerce readiness (feat/production-commerce-readiness)

Đã triển khai checkout idempotency/UX, collection admin, outbox email, metrics serverless và đổi trả gate-off; runtime fail-closed, footer cấu hình thật, private lazy routes và hydration fixes. Không thay quyết định PO/LEGAL. Bộ test đầy đủ 3.070/3.070 qua; build qua; PostgreSQL 001–018 và concurrency được kiểm thật trên container tạm. Kiểm cuối: thêm 29 tests messages/TTL qua; browser mobile 7 samples, 0 JS errors/axe findings, keyboard xã PASS; local public-read smoke 1.000 requests/20 concurrency, 0 lỗi (memory adapter, không chứng nhận 1M). Browser mobile/axe và local load smoke được ghi trong [runbook](../production-release-1m.md).

Chưa deploy hoặc nghiệm thu 1M: thiếu production bindings/schema preflight/Preview integration; cần PO chốt video/retention/phạm vi quốc tế, nội dung sản phẩm và doanh nghiệp thật. Giữ master theo gate T-59.


## 2026-10-07 — Audit production và kế hoạch hoàn thiện

- Nhánh `docs/production-feature-plan-2026-10-07`; không sửa application/schema hay quyết định BA.
- Đối chiếu GET công khai production, BA v0.37, source; ghi rõ guard/app shell không chứng minh flow hoạt động.
- Đọc 12 nguồn chính chủ Shopify Hydrogen, Stripe examples, W3C ARIA và Google web-vitals; website benchmark trực tiếp bị proxy chặn. Network draft save bị `stale_base`, chưa lưu; proposal bảo toàn ngoài repo.
- Tạo [kế hoạch P00–P08](../production-feature-plan-2026-10-07.md), có schema/API đề xuất, acceptance, dependency PO/legal và rollout gate. Chưa triển khai/code các ticket.
- Kiểm tra link nội bộ và số evidence; không chạy lại suite application cho thay đổi tài liệu. Tài liệu hiện lưu trong workspace trên nhánh docs; chưa push/merge.

## 2026-10-06 — Checkout nguyên tử và dấu vết giữ kho (nhánh `fix/checkout-atomic-inventory`)

**Yêu cầu**: bắt đầu sửa theo đề xuất rà soát BA/production, ưu tiên bộ sưu tập và an toàn đơn/kho.

**Đã làm (T-59)**: migration 013 + RPC transaction cho giữ kho/coupon, tạo đơn/dòng hàng và dọn giỏ; kiểm lại giá/status/coupon và per-user limit dưới lock; `stock_reserved` phân biệt không theo dõi với số thực giữ. Huỷ mới opt-in `atomic_cancellation` để trạng thái và trả tài nguyên cùng commit; flag bảo vệ migrate-before-deploy khỏi double release với code cũ. Legacy ledger NULL không tự suy đoán stock; cần đối soát. Supabase adapter gọi một RPC, không bù trừ sau timeout không rõ commit. Collections thiếu schema nhận mã 503 riêng; thêm `scripts/check-schema.js` đọc-only.

**Kiểm tra**: subagent độc lập T-11 thêm 12 regression HTTP; PostgreSQL 17 Docker chạy toàn bộ migrations, chạy lại 013, lỗi giữa order/items, rollback cancellation, legacy và compatibility, tranh hàng cuối/coupon, giới hạn coupon theo khách, double checkout, đảo thứ tự sản phẩm. Toàn suite: 150 file/2.979 test qua; sau bổ sung hai test marker rollout, nhóm Supabase/checkout độc lập 23/23 qua. Lint + build qua; bản SSR build local trả 200 ở `/`, `/en`, `/zh`, `/shop`, `/collections/sum-vay` và API sản phẩm/bộ sưu tập.

**Còn lại**: production `lamvi.com.vn` chưa được sửa/deploy. API collections 500 chỉ có lỗi chung, không thể kết luận thiếu migration từ response đó. Chạy preflight với binding production qua kênh an toàn, áp dụng migration theo runbook và kiểm Preview trước merge master. Không đổ seed mẫu vào DB thật. Outbox mail, gắn lô, đổi trả và các mục UX là các đợt tiếp theo.

---

## 2026-10-05 (phiên 5) — Địa chỉ 2 cấp và tồn kho (nhánh `feat/address-inventory`)

**Yêu cầu người dùng**: "làm tiếp G-46 địa chỉ VN và tồn kho".

**Quyết định từ người dùng**: D-99 (địa chỉ 2 cấp mới: tỉnh/thành → phường/xã, thay phần quận/huyện của D-41 vì cấp quận/huyện đã bỏ từ 01/07/2025); D-100 (tồn kho theo số lượng từng đèn, trừ khi đặt đơn — chốt Q-07).

**Đã làm**: T-58. Danh mục 34 tỉnh/3.321 phường-xã đóng gói trong repo; checkout chọn từ hai ô, server tra tên; tồn kho giữ chỗ nguyên tử (hàm SQL), trả khi huỷ/hết hạn, UI "Tạm hết hàng", giỏ/checkout chặn, admin chỉnh tồn.

**Bẫy**: nhiều test checkout/đơn cũ gửi `province` dạng chữ → đổi sang `provinceCode`/`wardCode`; test thương hiệu cấm "Mộc" nên loại file danh mục địa danh; memory adapter phải mặc định `stock: null` cho khớp Supabase.

**Còn lại / cần người dùng**: chạy migration `20261005000012` trước khi deploy (G-78) rồi nhập tồn kho ở `/admin/products`; cảnh báo sắp hết hàng (G-79) cần chốt ngưỡng/kênh.

---

## 2026-10-05 (phiên 3) — Mây tra đơn, chính sách, audit log, bộ sưu tập, gallery + chăn Đông Hồ (nhánh `feat/may-orders-policy-audit`)

**Yêu cầu người dùng**: danh sách khoảng trống (Mây tra đơn; chính sách riêng tư/đổi trả; audit log sản phẩm/FAQ/lô; thông báo đơn; khoá tài khoản admin; phần nhỏ) + (8) thiết kế lại catalog: bộ sưu tập khác đèn lẻ, mua lẻ đèn trong bộ; (9) gallery đèn, video lời chúc, chăn Đông Hồ mở mảnh khi đủ bộ với hiệu ứng như game.

**Quyết định từ người dùng**: D-98 (đổi trả 7 ngày từ DELIVERED, đổi/hoàn khi lỗi-vỡ-sai hàng); gallery lấy từ đơn DELIVERED; đèn sở hữu = mảnh nhỏ, đủ bộ = mảnh lớn; dev dựng khung + nội dung mẫu (D-96, D-97).

**Đã làm** (mỗi tính năng có subagent kiểm thử độc lập, T-11)

1. Mây tra đơn (G-29). Subagent: không lỗi bảo mật; sửa `String(code)` ép mảng thành mã hợp lệ.
2. Trang `/privacy`, `/returns` + footer + sitemap (G-10). Subagent: nhãn footer en/zh lệch tiêu đề → đã đồng bộ; nhắc Q-19/Q-22 chưa có D-xx → đã ghi D-98.
3. Audit log sản phẩm/FAQ/lô (G-21), rollback đăng ký (G-38), nhật ký bảo trì (G-27).
4. Bộ sưu tập, gallery, chăn Đông Hồ (D-96, D-97).

**Đã có từ trước (không làm lại)**: thông báo đơn qua Resend (v0.33, G-45 còn nhắc soạn/khoá lời chúc), khoá tài khoản (v0.31, G-19).

**Chưa làm**: G-46 (địa chỉ VN), G-44 (tồn kho), G-25 (cảnh báo IT chủ động) — mỗi mục cần quyết định riêng (G-77); luồng gửi yêu cầu đổi trả (G-75); admin quản lý bộ sưu tập (G-70).

**Còn lại / cần người dùng**: chạy migration 011 + seed bộ mẫu (G-69); thay nội dung mẫu (G-71); pháp chế duyệt chính sách (Q-40); xem hiệu ứng chăn trên thiết bị thật (G-72).
## 2026-10-05 (phiên 3) — Chân thư doanh nghiệp (nhánh `feat/mail-business-footer`)

**Mục tiêu người dùng**: thư thật đã có banner nhưng muốn đẹp và chuyên nghiệp hơn, thêm footer và thông tin như email doanh nghiệp chuẩn mực.

**Đã làm**: D-95, T-56 (bổ sung). `server/mail/layout.js` (tách khung thư khỏi `templates.js`): nhãn phân loại, vạch son, hộp lưu ý, khối đơn hàng có mã đơn, chân thư doanh nghiệp đọc từ `MAIL_*`. Đã xem bằng Chromium với dữ liệu mẫu.

**Bẫy**: website không có thông tin công ty thật nên KHÔNG điền bừa địa chỉ/hotline/MST — mục nào trống thì không hiện. Thư báo đổi mật khẩu vẫn không có link nào, kể cả `mailto:`/mạng xã hội (giữ chữ thuần).

**Còn lại / cần người dùng**: cung cấp thông tin công ty (tên pháp nhân + MST, địa chỉ, hotline, email hỗ trợ, giờ làm việc, link mạng xã hội) để đặt `MAIL_*` ở Vercel rồi redeploy; quyết có hộp thư hỗ trợ trả lời được không (G-68).

---

## 2026-10-05 (phiên 2) — Header/footer auth kính mờ (nhánh `fix/glass-header-footer`, `docs/glass-auth-header-footer`)

**Mục tiêu người dùng**: "sửa các phần banner và footer thành dạng glass morphism" (ảnh chụp trang đặt lại mật khẩu).

**Đã làm**: T-55. Thêm class `page-auth`; ảnh sân khấu phủ sau header/footer; kính tối cho `.nav-auth` và `.auth-foot`. Không đổi nghiệp vụ nên không thêm `D-xx` (thuộc D-80).

**Bẫy**: bản đầu dùng `position: fixed` + `backdrop-filter` cho `.nav-auth` → `AccountTheme.extra.test.jsx` hỏng (chỉ `.nav` được miễn). Sửa bằng sticky + `margin-bottom: -56px`, không nới test. Lần chạy `npm test` đầu chỉ thấy 1 test hỏng; chạy lại nguyên bộ mới ra tên.

**Kiểm thử độc lập (T-11)**: subagent đọc diff, thêm `src/components/AuthGlass.extra.test.jsx`.

**Còn lại**: chưa xem bằng mắt trên trình duyệt thật (mobile, trình duyệt không có `backdrop-filter`).

## 2026-10-05 (tiếp) — Thông báo đơn hàng, khung thư, mật khẩu, quên mật khẩu, trang đích admin (nhánh `feat/order-notifications`)

**Mục tiêu người dùng**: gửi thông báo đơn hàng qua Resend; thiết kế banner và layout cho thư; đặt lại mật khẩu cần ô nhập lại + quy tắc mật khẩu (sau đó rút gọn: chỉ cần quy tắc cơ bản, không chặn mật khẩu phổ biến/đã lộ); "quên mật khẩu" phải từ chối email chưa từng đăng ký; admin đăng nhập vào thẳng /admin.

**Đã làm**: D-91…D-94, T-56. Notifier + 5 loại thư; `layout()` dùng chung + banner (`npm run gen:mail-banner`) đã xem bằng Chromium desktop/di động ở vi/en/zh; `src/lib/password.js` + `PasswordRules` + ô nhập lại; `EMAIL_NOT_REGISTERED` + link tạo tài khoản; `landingPath` cho đăng nhập và Google callback.

**Bẫy**: (1) Đã làm bản mật khẩu khắt khe (danh sách phổ biến, leetspeak, dãy liên tiếp, thông tin cá nhân; 118 test cũ phải đổi mật khẩu thử) rồi PO bảo bỏ — chỉ giữ quy tắc cơ bản; mật khẩu thử trong test nay là `Gio-Hoa#Sen2026` và họ hàng. (2) `useSubmit().run` trả giá trị của hàm truyền vào — viết `run(async () => { x = … })` làm đăng nhập luôn bị coi là thất bại. (3) Test cũ khẳng định đúng hành vi cũ (quên mật khẩu luôn 202, đo thời gian) phải đổi/xoá theo D-92. (4) Banner xem thử bằng `file://` dễ sai đường dẫn: ô tiêu đề hiện chữ `alt` nên lỗi lộ ngay.

**Còn lại / cần người dùng**: xem thư thật trên Gmail/Outlook (G-66); nhắc soạn/khoá lời chúc và cảnh báo ngân sách Mây qua email chưa làm (cần lịch chạy); PO xác nhận IT cũng vào /admin thay vì /it (D-94 `[ASSUMPTION]`); Resend miễn phí 100 thư/ngày.

---

## 2026-10-05 — Lời chúc & QR, quản lý người dùng, Resend (nhánh `feat/gift-message-admin-users`)

**Mục tiêu người dùng**: kiểm tra production so với BA; rồi "thêm quản lý user vào admin, làm lời chúc và trang QR lời chúc"; "tích hợp luôn Resend, dashboard IT đang báo có config nhưng chưa tích hợp". Người dùng báo đã gắn Supabase thật, Resend, OAuth, OpenAI cho Mây, GA4, Vercel Web Analytics.

**Quyết định từ người dùng**: D-88 (chữ + giọng nói + video, 300 ký tự, 20/100 MB), D-89 (Q-14/27/29 tạm thời theo "mặc định an toàn"), D-90 (quản lý người dùng đầy đủ: khoá/mở khoá + đổi vai trò).

**Đã làm**: T-54. Migration `20261005000010`; `server/domain/message.js`, `server/messages/service.js`, `server/routes/qr.js`, mở rộng `routes/orders.js`/`admin.js`; `server/routes/adminUsers.js` + `server/security/lockedAccounts.js`; `may.translate`; trang `GiftPage`, khung soạn `GiftMessageEditor`, `UsersPage`, khối QR ở chi tiết đơn admin (thư viện `qrcode`, chỉ nạp khi mở chi tiết đơn); i18n vi/en/zh; `mailer.ping()` + health thật cho Resend; sửa dashboard IT không còn báo "Chưa tích hợp" sai cho thư và payOS.

**Bẫy**: (1) `tool_choice` không được gửi khi không có `tools` (OpenAI báo lỗi) → tách `completeText`. (2) Test cũ khẳng định đúng hành vi sai ("payos not_integrated") nên phải đổi theo. (3) Test cron khẳng định body `{ cancelled }` chính xác → thêm `mediaPurged`. (4) Memory `upsertProfile` phải còn nhận `role` vì test dùng nó để cấp quyền, nhưng không được ghi đè `lockedAt`.

**Còn lại / cần người dùng**: **chạy migration 010 trên Supabase TRƯỚC khi deploy** (G-55) — vì vậy nhánh chưa được gộp vào `master` dù CLAUDE.md cho phép tự gộp; gộp sau khi migration đã chạy. Thử luồng thật: tải media, quét QR, dịch (G-59, G-61). PO chốt Q-14 (G-56: admin chưa có chữ để viết thiệp tay), Q-27, Q-29, Q-25. Thông báo đơn hàng qua Resend (G-45) vẫn chờ Q-24 (kênh) và nội dung thư.

---

## 2026-10-02 — Chi tiết sản phẩm v2 (nhánh `feat/product-detail-v2`)

**Mục tiêu người dùng**: thiết kế lại trang sản phẩm chi tiết giống phong cách shop.

**Đã làm**: D-87, T-53 — tấm tranh lớn + khung mua hàng kính + "Có thể bạn cũng thích"; breadcrumb có "Cửa hàng"; sửa 2 test.

**Bẫy**: con dấu nhãn bị kéo giãn cả chiều rộng khi chỉ đặt `left` (class gốc có `right: 26px`).

## 2026-10-02 — Rà RLS và độ trễ Mây (nhánh `fix/rls-openai-latency`)

**Đã làm**: T-51 — migration `20261002000009_harden_rls.sql`; song song hoá DB/tool trong `server/may/service.js`; `max_tokens` 350; test `server/may.latency.extra.test.js`.

**Còn lại / cần người dùng**: chạy migration trên Supabase; uỷ quyền Supabase MCP để chạy advisor và đối chiếu RLS thật; đo p50/p95 `/api/may/chat` trước/sau ở dashboard IT.

## 2026-10-02 — Trang Cửa hàng và navbar thu nhỏ (nhánh `feat/shop-navbar`)

**Mục tiêu người dùng**: thiết kế trang shop riêng, mọi nút xem đèn đi tới shop thay vì section; thêm "Xem thêm" ở bộ sưu tập; navbar luôn ở đầu trang, cuộn xuống thì thu nhỏ 20% và bo góc.

**Đã làm**: D-86, T-52. `/shop` (lọc, sắp xếp, SSR, sitemap), `ProductCards` dùng chung, đổi link `#products` → `/shop`, nút "Xem thêm", navbar `scale(0.8)` + viên thuốc, bỏ tự ẩn khi cuộn. Sửa test sitemap, header tự ẩn, link `#products`.

**Diễn giải**: "bo góc 50%" làm thành bo tròn hoàn toàn (9999px) — bo 50% theo chiều rộng sẽ thành hình elip. PO xem lại nếu muốn khác.

## 2026-10-02 — Giỏ hàng, bộ sưu tập, tooltip giỏ, dashboard, chat Mây (nhánh `feat/cart-collection-may-dashboard`)

**Mục tiêu người dùng**: thiết kế lại trang giỏ hàng; bỏ hai tab Mua tặng/Mua cho mình ở bộ sưu tập; thay dòng link giỏ hàng trên thẻ sản phẩm bằng phản hồi tốt hơn; thiết kế lại dashboard và khung chat Mây. Giữa chừng PO đổi ý về vị trí phản hồi: không gắn vào Mây, mà ở navbar có huy hiệu + tooltip.

**Đã làm**: D-83, D-84, T-48. Tooltip + huy hiệu trên navbar; giỏ hàng v2; dashboard v2; chat Mây v2 (chip gợi ý, bong bóng, ô soạn). Sửa/xoá các test gắn với tab intent, link "Xem giỏ hàng" trên thẻ, văn bản "Giỏ hàng (n)".

**Hạn chế**: Behance/Pinterest vẫn không xem được ảnh mẫu. Dark theme của dashboard chưa kiểm tra bằng mắt sau khi đổi thanh bên/tab.

## 2026-10-02 — Auth chuẩn production không cần Supabase Pro/Twilio (nhánh `feat/auth-production`)

**Yêu cầu**: thiết kế phần auth chuẩn production cho web không có Supabase Pro và Twilio.

**Phát hiện**: auth đã có nhiều thứ (email+mật khẩu, Google, rate limit, đổi mật khẩu). Lỗ hổng thật khi không có gói trả phí: (1) thư đặt lại mật khẩu đi qua SMTP dùng chung của Supabase Free — chỉ tới thành viên nhóm, vài thư/giờ → "Quên mật khẩu" hỏng ở production; (2) refresh token ở `localStorage` (G-17); (3) bộ giới hạn `reset`/`change` mật khẩu truyền `keys = () => []` nên không đếm gì; (4) không chặn mật khẩu đã lộ.

**Đã làm** (T-49): mailer HTTPS Resend/Brevo + mẫu thư vi/en/zh; đặt lại mật khẩu bằng token một lần (`generateLink` + `verifyOtp`), link `#t=`; refresh token cookie HttpOnly + `sameOriginOnly`; Google callback không để token trên URL; HIBP k-anonymity (fail-open); thư báo đổi mật khẩu + `audit_log`; sửa giới hạn tốc độ; thêm `mail` vào health IT. Cập nhật test cũ theo cơ chế mới, thêm test mailer/pwned/sessionCookie; subagent kiểm thử độc lập (T-11).

**Quyết định không tự đưa ra**: xác minh email khi đăng ký (đảo D-63) → Q-39; PO chốt giữ D-63 (D-85, phiên sau). Không làm SMS/OTP điện thoại, không làm TOTP admin (chưa có yêu cầu).

**Còn lại / cần người dùng**: đặt `MAIL_FROM` + `RESEND_API_KEY`/`BREVO_API_KEY` (và DNS SPF/DKIM nếu dùng Resend) ở Vercel (G-52); thử luồng quên mật khẩu trên Supabase thật; rủi ro G-53, G-54.

## 2026-10-02 — Rà soát CI/CD, bảo mật, hiệu năng (nhánh `fix/devops-hardening`)

**Phát hiện**: repo chưa có CI; `npm audit` sạch; header bảo mật/CSP/rate limit đã đủ; `immutable 1 năm` áp cho cả tệp không băm; ảnh `public/` chỉ có cache mặc định của Vercel; `CRON_SECRET` so sánh bằng `!==`; `probe2.tmp.mjs` bị commit; `deploy-vercel.md` ghi CSP nonce trong khi code dùng hash.

**Đã làm**: T-50 — CI + Dependabot, cache tĩnh đúng loại, `timingSafeEqual`, xoá tệp tạm, sửa tài liệu.

**Còn lại / cần người dùng**: bật branch protection yêu cầu job `lint · test · build`; xem xét RLS Supabase bằng `supabase` MCP khi đã uỷ quyền (phiên này chưa xác thực được).

## 2026-10-01 — Trang auth v2 (nhánh `feat/auth-redesign-v2`)

**Mục tiêu người dùng**: thiết kế lại trang auth cho đẹp hơn, tham khảo Pinterest/Behance.

**Đã làm**: D-82, T-47 — sân khấu ảnh toàn màn hình, thẻ kính, lời dẫn serif lớn, viên thuốc chuyển tab, hiện/ẩn mật khẩu, quầng bokeh. Sửa 3 test gắn với link cuối form cũ.

**Hạn chế**: Behance trả 403 và Pinterest không tải được, chỉ đọc được bài tổng hợp xu hướng 2026 (Liquid Glass, heritage, chữ serif biểu cảm) — chưa tham khảo trực tiếp ảnh mẫu. Cần PO xem lại và gửi ảnh mẫu nếu muốn sát hơn.

## 2026-10-01 — Ảnh riêng cho trang auth (nhánh `feat/auth-photo`)

**Mục tiêu người dùng**: đổi ảnh ở phần auth sang ảnh đẹp hơn, không dùng ảnh của landing.

**Đã làm**: D-81. Tải 1 ảnh CC0 (Openverse/rawpixel): đèn lụa Hội An phản chiếu trên sông đêm; đặt ở nửa trái thiếp đăng nhập, mask tan về chàm; bộ `public/images/auth` có CREDITS riêng.

**Lưu ý**: ảnh gốc 1024px (không phóng to). Nửa trái chỉ dùng một ảnh cho cả 4 trang auth.

## 2026-10-01 — Header kính mờ, header auth riêng, nền mới (nhánh `feat/header-glass-backgrounds`)

**Mục tiêu người dùng**: header cũng kính mờ; trang auth có header khác (không link sang landing); đổi background, tải asset đẹp hơn hoặc nền trơn; mảng navy phủ ảnh cảnh vật độ đậm thấp.

**Đã làm**: T-46, D-80. Tải 2 ảnh CC0 qua Openverse (Hạ Long, đồi sương) — ghi CREDITS; nền auth bằng CSS; sửa 5 test mã hoá hành vi cũ (header auth, `.nav` blur, link trùng tên).

**Lưu ý**: ảnh `hills-gold` gốc 1024px. Các phần nền giấy khác của trang chủ (hero, sản phẩm…) vẫn dùng ảnh cũ — PO chưa yêu cầu đổi.

## 2026-10-01 — Bo góc, kính mờ, chuyển trang (nhánh `feat/ui-glass-transitions`)

**Mục tiêu người dùng**: "bo góc các component, làm kiểu glass morphism, làm motion khi chuyển tiếp giữa các trang".

**Đã làm**: token `--r-*` và `--g-*`; bo góc nút/ô nhập/thẻ/khung; kính mờ cho thẻ công khai; `PageTransition` (T-45); design-rules cập nhật (thay quy tắc góc 2–3px).

**Phát hiện khi viết**: trang đang thoát đọc location mới của router → `<Navigate>` lặp vô hạn (cả bộ test treo); sửa bằng `Frozen`. Test cấp ứng dụng phải chờ qua thời gian thoát.

**Còn lại**: thanh điều hướng dính chưa có kính (giữ nền đặc theo design-rules §9) — PO quyết nếu muốn đổi; góc lõm ở ảnh sản phẩm (`.product-art::after`) chưa bo theo.

## 2026-10-01 — Làm lại auth + đăng nhập Google (nhánh `feat/auth-redesign-google`)

**Mục tiêu người dùng**: khảo sát mẫu Behance/Pinterest cùng vibe LAMVI, chỉnh lại layout đăng nhập/đăng ký/đăng xuất, thêm đăng nhập Google; sau đó yêu cầu dùng cấu hình OAuth của Google Cloud, không dùng Google provider của Supabase.

**Đã làm**: khung `AuthShell` thiếp thư hai nửa (mảng chàm đêm + giấy điệp) cho 4 trang auth; nút Google + dải "hoặc" kẻ đôi; luồng OAuth trực tiếp (T-44, D-78); `/auth/callback`; nút đăng xuất ở header; i18n vi/en/zh.

**Lưu ý**: không xem trực tiếp được ảnh Behance/Pinterest (trang chặn/không tải được) — bố cục dựa trên design-rules (thiếp thư, tranh bồi) và mẫu split-card phổ biến; cần PO xem lại.

**Còn lại / cần người dùng**: tạo OAuth client ở Google Cloud, đặt `GOOGLE_CLIENT_ID/SECRET` + redirect URI (G-51); `[LEGAL]` nội dung quyền riêng tư cho dữ liệu Google.

## 2026-10-01 — Báo cáo GA realtime trong admin (nhánh `feat/admin-ga-realtime`)

**Mục tiêu người dùng**: "thêm báo cáo GA xem realtime vào Admin dashboard".

**Đã làm**: `GET /api/admin/analytics/realtime` (GA4 Data API, service account, T-43), trang `/admin/analytics` (người online, biểu đồ 30 phút, top trang/quốc gia/thiết bị, tự làm mới 30 giây), mục điều hướng mới. Subagent kiểm thử độc lập (T-11). Spec v0.20: `[ASSUMPTION]` §23.3, G-50.

**Phát hiện khi viết**: 5 báo cáo chạy song song đổi token 5 lần → dùng chung một promise.

**Còn lại / cần người dùng**: tạo service account + bật Data API + thêm làm Viewer của property GA, đặt `GA_PROPERTY_ID` và `GA_SERVICE_ACCOUNT_JSON` ở Vercel; thử với property thật (chưa kiểm chứng). Nhánh theo CLAUDE.md là `feat/…`, không phải `claude/…` như môi trường gợi ý.

## 2026-09-30 — Production: giá đã gồm VAT, checkout/đơn/thanh toán, GA + SEO, gia cố (nhánh `feat/production-checkout-seo-ga`)

**Mục tiêu người dùng**: "tiếp tục build theo BA document nhưng theo level production, thêm cả analysis gg và seo cho web".

**Quyết định từ người dùng** (chốt toàn bộ P0 còn lại — spec v0.19, D-68…D-77)

- D-68 (chốt `[LEGAL]` I-04): **giá niêm yết đã gồm VAT** — thay D-03 và D-50.
- D-69 (Q-09): VAT 10%, tính cả trên phí ship, làm tròn một lần ở tổng đơn.
- D-70 (Q-11): phí ship đồng giá 30.000đ, miễn phí từ 1.000.000đ.
- D-71 (C-1…C-3, C-5, C-6, C-8): coupon 3 loại, giảm trước VAT, áp được cho sản phẩm cụ thể, có trần giảm và giới hạn lượt; huỷ đơn trả lượt.
- D-72 (chốt `[LEGAL]` Q-32): **không banner đồng ý cookie**, GA chạy ngay.
- D-73 (Q-15): link payOS 15 phút. D-74 (Q-16): hoàn tiền thủ công.
- D-75 (Q-26): media lời chúc xoá sau 90 ngày kể từ khi giao xong. D-76 (Q-08): soạn lời chúc sau khi đặt; chưa soạn thì thiệp để trống.
- D-77 (G-23): ảnh sản phẩm tải trong admin, ảnh OG tạo trước.

**Đã làm** (mỗi tính năng có subagent kiểm thử độc lập, T-11)

1. **Giá đã gồm VAT**: đổi `price_excl_vat` → `price`, `server/domain/pricing.js` làm nguồn sự thật duy nhất về tiền, cấu hình thuế/ship ở `app_settings`, sửa câu chữ vi/en/zh và JSON-LD. *Subagent phát hiện*: Mây vẫn báo `priceNote: 'excl. VAT'` cho OpenAI (ngược với D-68 vừa chốt, và test cũ đang khoá hành vi sai này); coupon có `type` lạ bị hiểu thành "giảm số tiền"; coupon thiếu `value` làm cả bảng giá thành `NaN`.
2. **GA4 + SEO production + security headers (T-37)**: danh sách sự kiện đóng, làm sạch đường dẫn/tham số; og:image 1200×630, JSON-LD Organization/WebSite/Breadcrumb; CSP, HSTS, cache CDN. *Subagent phát hiện*: `classifyPath`/`isInternalPath` phân biệt hoa/thường trong khi React Router thì không → `/ADMIN`, `/Account` lọt index, lọt cache CDN dùng chung và bị nhúng GA; **CSP nonce vô nghĩa khi response được CDN phát lại cho nhiều người** → chuyển sang hash (T-37); `sanitizePath` lọt token với `/QR/…` và `//qr/…`; `PUBLIC_SITE_URL` có `/` cuối sinh URL hai gạch chéo.
3. **Ảnh sản phẩm trong admin** (D-77): bucket riêng, signed upload URL, kiểm kiểu file thật, không nhận SVG.
4. **Checkout → đơn hàng → thanh toán** (backend + giao diện): bảng giá một nguồn (T-40), khoá lạc quan cho chuyển trạng thái (T-41), webhook payOS xác minh chữ ký, lượt coupon nguyên tử trong DB, nhật ký kiểm toán. *Subagent phát hiện*: **huỷ đơn chỉ trả lượt coupon tổng, không xoá bản ghi lượt theo khách** → `per_user_limit` bị tiêu vĩnh viễn dù đơn đã huỷ; webhook về sau hạn cho kết quả khác nhau tuỳ cron đã chạy hay chưa; admin huỷ đơn không huỷ link payOS; `expectedTotal` sai kiểu âm thầm bỏ bước chốt giá; mã đơn 6 ký tự va chạm ở quy mô ~20.000 mã (đã nâng lên 7 và bỏ lệch modulo).
5. **Admin đơn hàng và coupon**; thêm `POST /orders/:code/payment` để lấy lại liên kết thanh toán (trước đó lỗi cổng payOS làm khách kẹt với đơn không trả được).
6. **Gia cố trước go-live**: G-18 (đặt lại mật khẩu chỉ nhận token khôi phục + đổi mật khẩu có xác minh mật khẩu cũ), G-20 (chống dò/spam đếm trong DB — T-38), G-28 (che dữ liệu cá nhân trong nhật ký lỗi 5xx).
7. **Hạ tầng test**: nới timeout vitest và testing-library, giới hạn số worker (`maxWorkers: '50%'`) — trước đó bộ test fail giả và OOM khi chạy song song.

**Kiểm chứng thật**: chạy bản build production trong trình duyệt — đặt đơn COD hoàn chỉnh từ giỏ → checkout → trang cảm ơn; GA bắn đúng `view_item`, `begin_checkout`, `purchase`; CSP hash không chặn script nào; admin đổi trạng thái đơn và ghi nhật ký; tải ảnh sản phẩm hiện trên trang chi tiết.

**Còn lại / cần người dùng**

- **Lời chúc & trang QR lời chúc (G-42)** là phần nghiệp vụ lớn nhất chưa làm; quyết định đã đủ để làm ngay.
- Mây tra đơn (G-29); nội dung Chính sách riêng tư + đổi trả (G-10, bắt buộc vì D-72 nêu GA ở đó).
- Chưa thử với **payOS thật** và **Supabase thật** (G-36): cần chạy migration 001→008 + seed, đặt `SUPABASE_*`, `PAYOS_*`, `GA_MEASUREMENT_ID`, `CRON_SECRET`, `MAY_HASH_SALT`, `TRUST_PROXY=1`.
- Khoảng trống mới ghi vào spec: G-42…G-47 (lời chúc, BR-ORD-002 không kiểm được, tồn kho, thông báo, danh mục địa chỉ, cron chưa kiểm chứng).
- Câu hỏi mới: Q-37 (giới hạn giá trị COD), Q-38 (ngưỡng chống dò/spam).

---

Mới nhất ở trên. Mỗi mục: mục tiêu · quyết định · đã làm · còn lại.

---

## 2026-09-29 (phiên 10) — Cân lại bố cục dashboard màn rộng (nhánh `fix/dashboard-layout`, từ `master`)

**Nhận xét người dùng**: cụm nội dung bên phải bị dồn trái, để lại khoảng trống lớn → layout lệch.

**Đã làm**: vùng nội dung dashboard rộng tối đa 1320px và căn giữa; tab một thẻ (Trò chuyện) trải hết cột, Hồ sơ 980px căn giữa; hai thẻ hàng dưới Tổng quan cao bằng nhau. Kiểm ở 1440/1812/2560px. Design rules §12.

---

## 2026-09-29 — Kiểm tra production sau khi nối Supabase; sửa link bịa của Mây (nhánh `fix/may-links`)

**Kiểm tra** (người dùng đã chạy migration và đặt biến Vercel): đủ 11 bảng + bucket `batch-videos`; seed 3 sản phẩm, 5 FAQ. `lamvi.vercel.app` `/`, `/en`, `/api/health`, `/api/products`, `/api/faq`, `/sitemap.xml` → 200; server ghi `api_metrics`, `profiles`, `chat_messages` vào Supabase (không còn dữ liệu bộ nhớ). 2 tài khoản đều đã xác nhận email (D-63 chạy đúng). Gửi 1 câu hỏi khách tới Mây → trả lời bằng OpenAI (`kind: answer`, ~7,8 giây), `may_usage` ghi 939 token / 0,000165 USD.

**Lỗi phát hiện**: câu trả lời của Mây chứa markdown `[tại đây](https://lamvi.com/products/den-nguyet)` — domain bịa, và khung chat hiển thị văn bản thuần nên lộ nguyên cú pháp. **Sửa**: `toPlainText` (`server/may/guard.js`) bỏ link/URL/đậm trước khi trả; system prompt cấm markdown/link. Test `server/may.links.extra.test.js`. Spec v0.18, G-41.

**Còn lại**: chưa có admin (cả 2 profile là `customer`); Supabase Auth URL Configuration chưa kiểm được từ phiên này.

---

## 2026-09-29 — Mây: OpenAI mặc định bật (nhánh `feat/may-openai-default`)

**Quyết định từ người dùng**: đồng ý `[LEGAL]` I-14, đổi mặc định bật OpenAI → D-67 (trên nhánh đánh D-64; khi gộp `master` đổi thành D-67 vì D-64…D-66 đã dùng).

**Đã làm**: `DEFAULT_MAY_CONFIG.openaiEnabled = true` (`server/may/config.js`); thiếu `OPENAI_API_KEY` vẫn chạy FAQ offline; admin vẫn tắt được ở `/admin/may`. Bỏ câu "chờ pháp chế" ở admin/IT/`.env.example`. Subagent kiểm thử (T-11): không có lỗi, thêm `server/may.default.extra.test.js` (12 test, gồm che SĐT/email trước khi gửi OpenAI). Spec v0.17.

**Còn lại / cần người dùng**: Vercel đã có `OPENAI_API_KEY`; cấu hình Mây lưu ở Supabase nên vẫn cần nối Supabase. Cấu hình đã lưu với `openaiEnabled: false` giữ nguyên.

---

## 2026-09-29 (phiên 9) — Dashboard kính mờ, nền mây khói, giao diện tối (nhánh `feat/account-glass`, từ `master`)

**Quyết định từ người dùng**: D-65 — glassmorphism, nền dải mây khói/đèn trời bay lên khi vào trang, dark mode.

**Đã làm**

1. Kính mờ cho thẻ, dải số liệu, khung đầu trang, thẻ gợi ý; thanh bên nền trong (T-35).
2. `DashSky`: dải khói màu trôi, hoạ tiết preset `dash`, 8 đèn trời bay lên một lượt.
3. Giao diện tối trong phạm vi dashboard (`data-theme`, nút chuyển ở hàng logo, lưu trình duyệt, mặc định theo thiết bị); đo tương phản ≥ 5,3:1 cho chữ.
4. Test: nhóm "Giao diện sáng/tối và nền" trong `AccountDashboard.extra.test.jsx`; subagent kiểm thử độc lập (T-11) thêm `AccountTheme.extra.test.jsx` (21 test), phát hiện nút chính khi hover ở chế độ tối chỉ 4,33:1 → đổi sang son đậm #9f3a27 (6,3:1).
5. Spec v0.14 (D-65, `[ASSUMPTION]` phạm vi dark mode), design rules §9/§12, T-35.

6. Theo yêu cầu "tìm asset trên mạng/Canva, không tự vẽ SVG ở background": thay nền bằng ảnh thật CC0 (Openverse: rawpixel, StockSnap) — trời sương/trời đêm, khói tách nền, đèn trời tách nền; cảnh đầu trang cũng dùng ảnh. Bỏ preset hoạ tiết `dash` và dải khói gradient. `public/images/dash/CREDITS.md`. Canva không dùng (giấy phép + không có kết nối). Test nền cập nhật (chỉ ảnh thật, có dòng nguồn CC0). Spec v0.15, Q-36 mở rộng.

7. Theo yêu cầu "mobile chưa tốt; thêm ảnh như vậy vào trang chủ và các trang khác — cùng keyword nhưng tìm khác": bộ ảnh mới `public/images/scene` (15 ảnh CC0 qua Openverse: ruộng bậc thang sương, Hạ Long sương, trời đêm đầy đèn trời, biển mây, hồ sương, khói…); `Scene` thay `FloatingMotifs` ở 9 phần trang chủ; cảnh đầu trang cho đăng nhập/đăng ký (thẻ kính mờ), sản phẩm, giỏ, trang lô; 404 khung trời sao; đèn trời lookbook là ảnh thật. Dashboard mobile: thanh điều hướng đáy, 3 ô số liệu một hàng. D-66, T-36, spec v0.16. Người dùng yêu cầu bỏ qua kiểm thử độc lập (T-11) cho đợt này và gộp thẳng vào `master` — chỉ có test cập nhật trong `Folk.extra`/`ssr.folk.extra` + lint/test/build.

**Còn lại**: dark mode cho trang công khai nếu người dùng muốn; pháp chế xác nhận ảnh nền (Q-36).

---

## 2026-09-29 (phiên 8) — Dashboard tài khoản khách (nhánh `feat/account-dashboard`, từ `master`)

**Quyết định từ người dùng**

- D-64: dashboard tài khoản dạng tab dọc, không dùng header (và footer) của trang giới thiệu, tối ưu trải nghiệm.

**Đã làm**

1. `LocaleLayout`: trang dạng ứng dụng (`/account`) không render `SiteHeader`/`SiteFooter` (class `.page-app`).
2. `AccountPage` thành dashboard: thanh bên chàm (logo, đổi ngôn ngữ, người dùng, tab dọc WAI-ARIA, về cửa hàng, giỏ, đăng xuất); tab lưu ở `?tab=`; Tổng quan (số liệu giỏ/đơn/Mây, chat gần đây, tóm tắt hồ sơ), Đơn hàng (chỗ chờ, không đơn giả — G-40), Trò chuyện với Mây (chia theo ngày giờ VN), Hồ sơ. Màn ≤960px: tab ngang dính đầu trang. Design rules §12.
3. Test cũ đổi sang `/account?tab=profile` / `?tab=may`.
4. Subagent kiểm thử độc lập (T-11): `src/pages/AccountDashboard.extra.test.jsx` (58 test) phát hiện: giờ tiếng Anh hiện 12h; tin không có thời điểm xen giữa làm lặp tiêu đề ngày; hai nút "Xem" trùng tên truy cập → đã sửa.
5. Spec v0.12: D-64, quy tắc dashboard §5.2 (`[ASSUMPTION]`), G-40 (khi gộp `master` đánh số lại từ D-63/G-37 vì trùng mã với nhánh `feat/signup-no-confirm`).

6. Theo nhận xét "chưa đủ thanh thoát, thanh lịch, tham khảo dashboard Trung Quốc": làm lại giao diện (T-34) — thanh bên giấy sáng, nét 1px thống nhất, bỏ bóng/khung trang trí, dải số liệu ngăn nét dọc với số chữ mảnh, vạch son trước tiêu đề mục, nhãn tab ngắn ("Trò chuyện"). Không đổi chức năng; bộ test độc lập vẫn xanh (cập nhật tên tab). Spec v0.12 (T-34).

7. Theo yêu cầu "bo các góc và thêm nhiều hình ảnh minh hoạ": bo góc toàn dashboard; minh hoạ SVG tự vẽ `DashArt.jsx` (cảnh dây đèn đầu trang, hình trong ô số liệu, 4 công đoạn ở tab đơn hàng, phong thư ở hồ sơ, thẻ gợi ý có đèn ở thanh bên). Test tab đơn hàng giới hạn vào danh sách tính năng + kiểm 4 công đoạn. Spec v0.13. Gộp vào `master`.

**Còn lại**: tab đơn hàng làm thật cùng FR-ACC-002/003 (chờ checkout, Q-08).

---

## 2026-09-29 — Bỏ xác nhận email + nối Supabase với lamvi.vercel.app (nhánh `feat/signup-no-confirm`)

**Quyết định từ người dùng**: bỏ xác nhận email sau khi đăng ký (Supabase gói Free) → D-63.

**Đã làm**: `server/adapters/supabase/auth.js` đăng ký bằng `auth.admin.createUser({ email_confirm: true })` — không gửi thư, không phụ thuộc cài đặt "Confirm email"; frontend đã sẵn nhánh tự đăng nhập khi `needsConfirmation: false`. Spec v0.11 (D-63, G-37, cập nhật G-16). `deploy-vercel.md`: quy trình nối Supabase với `lamvi.vercel.app`. Kiểm tra `lamvi.vercel.app/api/products` trả 200 bằng dữ liệu bộ nhớ → Vercel chưa có biến `SUPABASE_*`.

**Còn lại / cần người dùng**: chạy migration + seed trên Supabase; đặt biến ở Vercel và redeploy; đặt Site URL/Redirect URLs trong Supabase Auth (không có quyền Vercel/Supabase Management từ phiên này). G-20 (rate limit đăng ký) nên làm sớm vì G-37.

## 2026-09-29 — Supabase MCP + agent skills (nhánh `feat/supabase-mcp`)

**Mục tiêu**: cho Claude Code truy cập Supabase project `nufguvziuoekyqnuqphf` qua MCP.

**Đã làm**: `claude mcp add --scope project --transport http supabase …` → `.mcp.json` (features: docs, account, database, debugging, development, functions, branching). `npx skills add supabase/agent-skills --agent claude-code` → `.claude/skills/{supabase,supabase-postgres-best-practices}` + `skills-lock.json` (chỉ Markdown, không có script).

Kết nối DB: `server/config.js` nhận tên khoá mới `SUPABASE_PUBLISHABLE_KEY`/`SUPABASE_SECRET_KEY` (tên cũ anon/service_role vẫn nhận; test `server/config.keys.extra.test.js`); cập nhật `.env.example`, `deploy-vercel.md`, T-04 trong `decisions.md`. Chạy thử local với `.env` (không commit): server báo "Dùng Supabase", Auth trả 200, nhưng REST trả `PGRST205` — **chưa chạy migration** trên project.

**Còn lại / cần người dùng**: xác thực OAuth trên máy cá nhân: `claude /mcp` → chọn `supabase` → Authenticate. Chạy `supabase/migrations/*.sql` theo thứ tự rồi `supabase/seed.sql`. Đặt biến `SUPABASE_*` mới ở Vercel. Không commit token.

## 2026-09-29 — Đổi tên thương hiệu sang LAMVI (nhánh `feat/brand-lamvi`)

**Quyết định từ người dùng**: tên web và thương hiệu là **LAMVI** (viết liền, không dấu) ở mọi nơi; không dùng "MỘC", cũng không dùng "LÂM VỊ" → D-62.

**Đã làm**: logo/ấn triện/chữ lớn footer, trang admin, IT, trang bảo trì SSR, JSON-LD `brand`, prompt của Mây, i18n vi/en/zh (tiêu đề, bản quyền, lời chào tour, nhãn trợ lý) → LAMVI. Cập nhật test theo tên mới; spec v0.10 (D-62, bỏ giả định "giữ MỘC"), `BRAND_GUIDELINE.md`, `design-rules.md`, README.

**Còn lại**: favicon, ảnh chia sẻ mạng xã hội chưa có chữ thương hiệu (G-23); tên miền/Zalo/mạng xã hội thật chưa có.

---

## 2026-09-29 (phiên 7) — Gộp nhánh vào `master` + Vercel (nhánh `claude/relaxed-knuth-46vztf`)

**Đã làm**

1. Gộp vào `master`: `docs/branding-guideline`, `feat/folk-art-redesign` (giải xung đột; T-21…T-24 của Mây/giỏ hàng đánh số lại T-29…T-32, G-29/G-30 của redesign → G-33/G-34; test "Xem chi tiết" cập nhật theo nút giỏ hàng). `feat/landing-page` và `claude/folk-art-web-design-v3ice8` là nguyên mẫu cũ xung đột toàn bộ điểm vào app → gộp kiểu `-s ours` (chỉ ghi lịch sử, không lấy nội dung). `fix/web-copy-ba-spec` đã nằm trong `master`.
2. Vercel (T-33): `api/index.js`, `vercel.json`, `deploy-vercel.md`, quy tắc trong `CLAUDE.md`, `engines` Node 22.

**Còn lại**: deploy thử thật và kiểm quy tắc 4 (G-36); số liệu API trên serverless (G-35).

---

## 2026-09-29 (phiên 6) — Giỏ hàng (nhánh `feat/cart`, từ `master`), gộp vào `master`

**Quyết định từ người dùng**

- D-59 (Q-13): vãng lai có giỏ lưu trình duyệt, gộp khi đăng nhập.
- D-60: tối đa 10 mỗi dòng. D-61: nút Thanh toán bắt đăng nhập rồi báo sắp ra mắt.

**Đã làm**

1. Server: `server/cart/service.js`, `/api/cart/*`, migration `20260929000005_cart.sql`; bảo trì cho phép `/api/cart/quote`.
2. Frontend: `CartProvider`, nút thêm vào giỏ (thẻ + trang chi tiết), header đếm số lượng, `/cart`. Test cũ cập nhật theo hành vi mới (nút thẻ sản phẩm đổi từ "Xem chi tiết" sang thêm vào giỏ; test render routes cần `AuthProvider`). Sửa header xuống dòng ở 1280px.
3. Spec v0.7: D-59…D-61, gỡ Q-13, G-02 đã xử lý.
4. Subagent kiểm thử giỏ hàng (101 test mới) phát hiện: `/api/cart/quote` lộ tên sản phẩm nháp cho khách (D-39); quote chậm ghi đè giỏ vừa gộp khi đăng nhập; giỏ trình duyệt >100 dòng làm kẹt trang giỏ/gộp → đã sửa (quote bỏ nháp, ẩn tên sản phẩm đã ẩn; mã yêu cầu tăng dần trong `CartProvider`; `loadLocalCart` gộp trùng + cắt 50 dòng). Thêm: PUT sản phẩm nháp/ẩn chưa có trong giỏ trả cùng 404 như không tồn tại; gộp lỗi (bảo trì 503) vẫn hiện giỏ tài khoản. Rủi ro còn lại ghi G-32.

**Còn lại / cần người dùng**

- Chạy migration `20260929000005_cart.sql`.
- Checkout chờ P0: Q-09 (VAT), Q-11 (phí ship), coupon C-1…C-3/C-5, Q-08 (lời chúc), Q-15/Q-16 (payOS), Q-17 đã có (chặn COD khi giao người khác).

---

## 2026-09-28 (phiên 5) — AI Mây (nhánh `feat/may`, từ `master`), gộp vào `master`

**Quyết định từ người dùng**

- D-55: code đủ OpenAI nhưng tắt bằng cờ (mặc định tắt) tới khi pháp chế duyệt I-14.
- D-56: kênh hỗ trợ (Q-31) do admin nhập. D-57: timeout 15 giây. D-58: ngân sách 20 USD/tháng.

**Đã làm**

1. Server: `server/may/*`, `/api/may/chat`, `/api/may/history`, `/api/admin/may/*`, migration `20260928000004_may.sql`; dashboard IT hiện trạng thái OpenAI + % ngân sách.
2. Frontend: mascot, khung chat, tour trang chủ, lịch sử trên trang tài khoản, `/admin/may`.
3. Spec v0.6: D-55…D-58, gỡ Q-31, G-05 một phần, G-29…G-31.
4. Subagent kiểm thử Mây phát hiện: SĐT dạng `(+84) 912 345 678` không bị che → đã sửa. Rủi ro đã xử lý: lỗi DB khi đọc/ghi chi phí hoặc lưu lịch sử không còn làm hỏng câu trả lời (500/"ốm"); chặn câu nhắc giảm giá / số tiền viết tắt ở server; cắt lịch sử theo 500 ký tự/lượt; timeout cắt được cả tool treo; ngân sách 0 báo "đã hết".

**Còn lại / cần người dùng**

- Pháp chế duyệt I-14 → admin bật OpenAI ở `/admin/may` (cần `OPENAI_API_KEY` trên server).
- Nhập kênh hỗ trợ ở `/admin/may`. Duyệt nội dung tour + câu thông báo en/zh.
- Tra đơn (G-29) làm cùng đơn hàng.

---

## 2026-09-28 (phiên 5) — Giao diện dân gian cổ + motion (nhánh `feat/folk-art-redesign`)

**Quyết định từ người dùng**

- Web phải "thật nghệ thuật dân gian", thêm cảm giác cổ xưa hoài niệm; motion tốt cả khi xuất hiện và biến mất; hiệu năng tốt; màu tốt hơn.
- Làm trên nhánh mới từ `master` (bản thiết kế đầu tiên ở nhánh `claude/folk-art-web-design-v3ice8` dựa trên master cũ, không gộp).

**Đã làm**

1. Bảng màu Đông Hồ đã ngả màu thời gian + bí danh biến cũ cho `pages.css` (T-23); texture sợi dó, vết ố, mực mòn, viền tối kiểu ảnh cũ.
2. Hoạ tiết SVG (`Motifs.jsx`): trống đồng, mây, sen, con dấu son (logo), dấu bưu điện, ảnh cũ viền răng cưa; đèn vẽ lại theo lối khắc gỗ có tua rua.
3. Motion (T-22): `useViewState` + `Reveal` — xuất hiện khi cuộn tới, biến mất theo hướng cuộn; `CountUp`; đèn lookbook thắp/lịm; hero cuộn đi thì đèn bay lên; header ẩn/hiện theo hướng cuộn; FAQ mở như cuộn thư; `LazyMotion strict`.
4. Hiệu năng (T-21): font tự host + preload, bỏ Google Fonts. Đo local: LCP ~1,55 s → ~0,45 s, CLS 0.
5. Test `src/components/Motion.test.jsx`. Test phát hiện: `useReducedMotion` bỏ qua `MotionConfig` → đổi sang `useReducedMotionConfig`.
5a. Subagent kiểm thử độc lập (T-11): `Motion.extra.test.jsx`, `server/ssr.design.extra.test.js` — không có lỗi; lưu ý HTML SSR có 68 phần tử `opacity:0` (G-34) và cảnh báo lint `set-state-in-effect` → đã sửa: màn hình đầu chạy bằng CSS, `@media (scripting: none)`, `useFinePointer` dùng `useSyncExternalStore`.
5b. Theo yêu cầu "tham khảo Aceternity UI": 9 hiệu ứng tự viết lại (T-24) — Lamp, Spotlight, 3D Card, Text Generate, Tracing Beam, Moving Border, Focus Cards, Sparkles (đèn trời), Text Hover.
5e. Bảng màu cân lại (T-26); phòng tranh ảnh tư liệu Wikimedia Commons public domain/CC0 (T-27) — Commons giới hạn tần suất (429, Retry-After 600s), dùng User-Agent riêng + cỡ ảnh chuẩn 1280, tải chậm; loại ảnh có trẻ em. Design rules `docs/knowledge/design-rules.md`. Hoạ tiết lơ lửng tự vẽ (T-28) vì Commons không có SVG hoạ tiết Việt dùng được. Q-36 `[LEGAL]` chờ pháp chế. Subagent kiểm thử độc lập lần 4 (T-11): `Palette.extra`, `Folk.extra`, `ssr.folk.extra` (50 test) — không có lỗi; lưu ý phòng tranh vẫn `opacity:0` trong SSR (G-34), chữ nguồn ảnh 4,83:1 sát ngưỡng. Tự phát hiện: ảnh nguồn <480px bị phóng to → xuất theo `widths`.
5d. Theo nhận xét "khối có stroke chưa cổ điển": xem 6 web bảo tàng/di sản Trung Quốc, chuyển sang phong cách cổ điển (T-25) — nét mảnh, khung viền đôi, góc triện, mái đình, ấn triện dọc, tranh bồi, thiếp thư. Subagent kiểm thử độc lập lần 3 (T-11): `Classic.extra.test.jsx`, `server/ssr.classic.extra.test.js` (36 test) — không có lỗi.
5c. Subagent kiểm thử độc lập lần 2 (T-11): `Effects.extra.test.jsx`, `server/ssr.effects.extra.test.js` (31 test) — không có lỗi; rủi ro id gradient `brandInk` viết cứng (trùng nếu tái dùng) → đã sửa bằng `useId()`.
6. Spec v0.6: §31.4, G-33, G-34, `[ASSUMPTION]` ngưỡng NFR-PERF-001.

**Còn lại / cần người dùng**

- PO chốt NFR-PERF-001; thống nhất thương hiệu MỘC ↔ "LÂM VỊ" (nhánh `docs/branding-guideline`) trước khi gộp.
- Thay minh hoạ bằng ảnh thật khi có (G-23, G-33).

---

## 2026-09-28 (phiên 4) — Vai trò IT + dashboard IT (nhánh `feat/it-dashboard`), gộp vào `master`

**Quyết định từ người dùng**

- D-51: vai trò IT, dashboard riêng `/it`; IT có cả quyền admin.
- D-52: dashboard gồm số liệu API, trạng thái tích hợp, chế độ bảo trì.
- D-53: số liệu lưu Supabase. D-54: bảo trì = trang bảo trì + API ghi 503.
- Gộp chuỗi nhánh foundation → admin → seo → it-dashboard thẳng vào `master`.

**Đã làm**

1. Hoàn tất kiểm thử SEO còn dở (phiên 3): hai subagent (client + server) → sửa 5 lỗi (xem commit "Bổ sung test độc lập SEO phía server").
2. Vai trò IT, `/api/it/*`, `server/monitoring/*`, `/it`, migration `20260928000003_it.sql`. Lỗi tự phát hiện: nhãn route đọc ở sự kiện `finish` bị mất `req.route` → chụp lúc `writeHead` (T-19).
3. Spec v0.5: FR-IT-001…004, D-51…D-54, G-24…G-28.
4. Subagent kiểm thử IT phát hiện: route API lạ đưa nguyên đoạn URL vào nhãn (uuid/chuỗi tuỳ ý, bảng phình) → gộp `/api/*`. Rủi ro đã xử lý: bảo trì fail-open cả khi trước đó đang bật; flush từng bước độc lập, dọn dữ liệu chỉ đánh dấu khi thành công; revoke execute `record_api_metrics`; allowlist bảo trì không phân biệt hoa thường và chấp nhận `/` cuối.

**Còn lại / cần người dùng**

- Chạy migration `20260928000003_it.sql`; cấp vai trò `it` trong Supabase.
- Cảnh báo chủ động (G-25) chờ kênh thông báo Q-24.

---

## 2026-09-28 (phiên 3) — SEO (nhánh `feat/seo`, tách từ `feat/admin`)

**Quyết định từ người dùng**

- D-49: SSR trong Express (một server Node cho web + API).
- D-50: JSON-LD sản phẩm có giá chưa VAT, `valueAddedTaxIncluded: false` (I-04 vẫn chờ pháp chế).

**Đã làm**

1. Hoàn tất kiểm thử admin còn dở từ phiên 2: subagent phát hiện `contentType` `toString`/`__proto__` lọt kiểm tra → đã sửa; thêm các bản sửa rủi ro (xem commit trên `feat/admin`).
2. SSR: `server/ssr.js`, `src/entry-server.jsx`, `src/AppShell.jsx`, hydrate có dữ liệu nạp sẵn. Lỗi tự phát hiện khi chạy trình duyệt thật: trang chủ lệch hydrate vì trang chủ và footer dùng chung key `/products` mà key bị xoá sau lần đọc đầu → sửa bằng store xoá sau khi hydrate xong.
3. `<Seo>` cho mọi trang; canonical, hreflang, Open Graph, JSON-LD; 404 thật; `sitemap.xml`, `robots.txt`.
4. Spec v0.4: D-49, D-50, G-12/G-15 đã xử lý, G-23 mới.
5. Subagent kiểm thử SEO (client + server) phát hiện: `fill()` dùng chuỗi thay thế nên `$'`/`` $` ``/`$&` trong DB làm vỡ HTML; slug mã hoá hỏng trả 200 trang "đang tải"; dev server 500 với URL `%` hỏng; sitemap 500 khi `updatedAt` hỏng; robots `Disallow: /admin` chặn nhầm tiền tố → đã sửa. Còn mở: trang chủ khi DB lỗi vẫn trả 200 (chưa có yêu cầu).

**Còn lại / cần người dùng**

- Triển khai giờ cần server Node (không còn hosting tĩnh): `npm run build && npm start`, đặt `PUBLIC_SITE_URL` đúng tên miền.
- Ảnh sản phẩm/og:image (G-23). Google Analytics chờ `[LEGAL]` Q-32.

---

## 2026-09-28 (phiên 2) — Admin (nhánh `feat/admin`, tách từ `feat/foundation-web`)

**Mục tiêu**: admin sản phẩm, FAQ, lô & video lô.

**Quyết định từ người dùng**

- D-45: chốt câu "lời chúc riêng cho mỗi món quà", "Hành trình mẻ đèn của bạn".
- D-46: video lô tải file lên Supabase Storage.
- D-47: lô đã xuất bản được thay video, không gỡ/xoá/đổi mã.
- D-48: giao diện admin chỉ tiếng Việt.

**Đã làm**

1. Gộp `origin/master` (nhánh `fix/web-copy-ba-spec` — sửa câu chữ §31.3 đợt 1) vào `feat/foundation-web`: dùng câu chữ đợt 1 trong i18n, hợp nhất §31.2/§31.3; đổi Q-34 (409 đăng ký) của phiên trước thành Q-35 vì trùng mã với Q-34 trên master. Sửa dòng "Trạng thái" đầu spec bị thay nhãn nhầm ở phiên trước.
2. Admin: `/api/admin/*` + `/admin` (sản phẩm, FAQ, lô, tải video bằng signed URL, xuất bản). Subagent kiểm thử độc lập (T-11). Subagent phát hiện: `VIDEO_TYPES[contentType]` nhận cả `toString`/`__proto__` → đã sửa. Rủi ro đã xử lý: kiểm lại kiểu file thật khi gắn video, bucket chỉ nhận video, PATCH rỗng không gọi update, trigger chặn xoá video của lô đã xuất bản.
3. Spec v0.3: D-45…D-48, G-06 một phần, G-21, G-22, giả định mới.

**Còn lại / cần người dùng**

- Chạy migration `20260928000002_admin.sql`; cấp admin bằng `update public.profiles set role = 'admin' …`; thử tải video với Supabase thật (G-22).
- Nhánh khác trên origin (`docs/branding-guideline`, `feat/landing-page`) đổi thương hiệu sang "LÂM VỊ" + Tailwind — chưa gộp master; cần thống nhất trước khi gộp.

---

## 2026-09-28 — Nền tảng web (nhánh `feat/foundation-web`)

**Mục tiêu**: hiện thực phần của `ba-spec.md` không bị chặn bởi `[BA DECISION REQUIRED]`; lập knowledge base.

**Quyết định từ người dùng**

- Nhánh `feat/…` thay vì `claude/…` (CLAUDE.md).
- Stack: Supabase + Node + Express (T-02, T-03).
- Phạm vi: nền tảng chưa bị chặn — routing, i18n, catalog + FAQ từ DB, tài khoản, trang QR lô, sửa nội dung §31.3.
- Duyệt toàn bộ `[PROPOSAL]`/`[ASSUMPTION]` của spec v0.1 → D-41 (và D-37…D-40 cụ thể hoá).
- Q-30: QR đèn là mã chung của lô → D-43. Trang lô `noindex` → D-44.
- Đăng nhập email + mật khẩu → D-42.
- Có Supabase project; người dùng sẽ thêm biến môi trường.

**Đã làm** (mỗi tính năng có subagent kiểm thử độc lập, T-11)

1. Backend Express + adapter Supabase/bộ nhớ; API catalog, FAQ, lô; migration + seed. Subagent phát hiện: URL hỏng và body quá lớn trả 500 → đã sửa; ràng buộc `video_url` rỗng → đã sửa.
2. Frontend: router `/`, `/en`, `/zh`; i18n; sản phẩm/FAQ từ API; chú thích VAT; sửa nội dung §31.3. Subagent phát hiện: câu "lưu giữ bền bỉ" (D-26), framer-motion bỏ qua reduced-motion, client trả `null` với 200 không phải JSON → đã sửa.
3. Tài khoản: đăng ký, đăng nhập, đăng xuất, refresh, quên/đặt lại mật khẩu, hồ sơ.
3a. Subagent phát hiện: lỗi mạng khi refresh làm mất phiên; form hồ sơ không hiện giá trị đã chuẩn hoá; quên mật khẩu dò được email qua 429 của Supabase; đăng xuất Supabase chỉ thu hồi phiên hiện tại; đăng ký lại email chưa xác nhận ghi đè hồ sơ; mật khẩu > 72 byte → đã sửa. Còn mở: G-18 (reset nhận mọi access token), G-20 (rate limit), Q-35 (409 khi email đã đăng ký).
4. Trang QR lô đèn `/lo/:code`. Subagent phát hiện: tiêu đề "không tìm thấy" khi lỗi 500, ngày lệch theo múi giờ → đã sửa.
5. Spec v0.2: D-37…D-44, §31.2/§31.3, giả định mới `[ASSUMPTION]`.

**Còn lại / cần người dùng**

- Trả lời P0 ở `ba-spec.md` §30 để làm giỏ hàng → checkout → thanh toán → lời chúc.
- Duyệt câu thay thế §31.3 và bản dịch en/zh (G-14).
- Cấu hình Supabase: chạy migration + seed, Redirect URLs (G-16), thêm `.env`.
- Trả lời Q-35. Trước go-live: G-17, G-18, G-20.

**Tạm tắt payOS (fix)** — function crash trên Vercel; payOS giờ tắt mặc định, bật bằng `PAYOS_ENABLED=1`. Cập nhật `.env.example`, `deploy-vercel.md`. lint/test/build xanh.

## 2026-11-02 — /welcome dạng truyện kể dân gian (D-132)

**Đã làm**: làm lại `/welcome` theo hướng dân gian (chương + ấn đóng, tranh Đông Hồ đóng khung, trống đồng xoay, hai đường diềm) rồi thêm bốn đoạn kể (giấy dó, ván khắc và màu, lời chúc trong tranh, thắp đèn) xen giữa các video; 14 cảnh. Tra cứu nguồn công khai về giấy điệp, ván gỗ thị, màu tự nhiên. i18n vi/en/zh (`welcome.chapters`, `welcome.tales`). Test: `WelcomePage.test.jsx` cập nhật, `WelcomePage.folk.test.jsx` (subagent kiểm thử độc lập).

**Còn lại / cần người dùng**: Marketing/BA duyệt lời kể ba ngôn ngữ; tư liệu kiểm chứng cho làng giấy dó; G-120 (QR, tem, đo lượt quét); bản video mobile nhẹ.

## 2026-11-13 — Video làng nghề bản nhẹ cho điện thoại (T-103)

**Đã làm**: nén hai video làng nghề thành bản 360p (5,8 MB và 4,3 MB, giảm khoảng 70%), `srcLite` + `lib/filmSrc.js` chọn bản nhẹ trên màn hẹp, tiết kiệm dữ liệu, mạng ≤ 3G; áp dụng cho `/welcome` (cả video tải trước) và `CraftVideo` ở trang chủ. Test: `lib/filmSrc.test.jsx`, `WelcomePage.test.jsx`.

**Còn lại / cần người dùng**: đo tải thật bằng 4G; G-120 (QR, tem, đo lượt quét).

## 2026-11-13 — Phong thư riêng từng đơn + QR subdomain (D-134, D-135, T-106)

**Đã làm**: admin soạn toàn bộ phong thư mỗi đơn (`/admin/orders/:code/letter`, xem trước), xuất bản sinh subdomain ngẫu nhiên + token 256 bit (`https://<slug>.<LETTER_BASE_DOMAIN>/#<token>`), gỡ xuất bản/xuất bản lại giữ nguyên QR, "Tạo QR mới" khi lộ link; thư viện QR `/admin/letters` để in lại đúng QR cũ; trang người nhận `/thu/:slug` (2D, noindex, không GA); middleware chặn site chính dưới subdomain; bảng `order_letters`. Phối hợp với Codex qua bảng tin (`AGENTS.md`): bản 3D chọn `letter-room`, T-105 thuộc Codex.

**Còn lại / cần người dùng**: chọn domain + cấu hình wildcard trên Vercel rồi đặt `LETTER_BASE_DOMAIN` (G-122); chạy migration `…0025`; tải video/ảnh trong admin (G-123); ghép cảnh 3D khi `feat/phong-thu` merge (G-124).

## 2026-11-13 — Phong thư: video mở đầu, phòng bật đèn, bỏ subdomain (D-138)

**Đã làm**: bỏ subdomain (gỡ middleware `letterHost`, biến `LETTER_BASE_DOMAIN`) — QR là `{PUBLIC_SITE_URL}/thu/<slug>#<token>`; trang phong thư mở đầu bằng 2 video LAMVI (tranh Đông Hồ, làng giấy dó) phải xem hết, rồi căn phòng tối chạm bật đèn → phong bì → thư; cuối thư có nút "Xem lại cách làm đèn" và "Lịch sử văn hoá". Đã báo Codex qua bảng tin để giữ luồng này khi ghép `letter-room`.

**Còn lại / cần người dùng**: duyệt thứ tự/tiêu đề hai video; ghép cảnh 3D (G-124); tải video/ảnh trong admin (G-123); chạy migration `…0025`.


## 2026-11-13 — Phòng thư lamvi (`feat/phong-thu`)

Prototype riêng `/phong-thu`, giữ stack React/Vite/Express. Three.js tải động, orthographic camera chuyển phòng → mặt bàn, đèn giấy sợi procedural, bì/nắp/thư riêng, kéo ray-plane khóa trục; DOM reader/video và bảy bất ngờ. Fallback CSS 2D, keyboard và reduced motion; clip mẫu 6 giây tự tạo có audio Opus. Subagent kiểm thử độc lập 49 ca, phát hiện và sửa kiểm tra kiểu dữ liệu và NaN. Chrome headless kiểm tra mobile 360 px, desktop và giải mã audio thực. Chi tiết bàn giao/giới hạn tại `docs/phong-thu.md`. Không sửa luồng QR thật hoặc chính sách media.

Full suite đầu: 4007 đạt, 1 lỗi, 2 bỏ qua; lỗi `MobileBars.test.jsx` bắn callback trước khi passive effect gắn observer. Sửa riêng mock lưu target và chờ observer đúng nút mua; test sản phẩm + 49 test phòng thư chạy lại đạt 52/52, không sửa mã sản phẩm. Remote master đã có triển khai `wishroom` riêng của session khác (`e58872e`), nên giữ nguyên nhánh/worktree này để tránh ghi đè route và tài liệu.

Xác nhận cuối: full suite 262 tệp đạt; 4008 ca đạt, 2 bỏ qua (239,98 giây). Lint và build client/SSR đạt. Ảnh mobile/desktop và giấy phép phụ thuộc lưu kèm. Nhánh riêng không merge tự động do master có prototype khác cùng route.

## 2026-11-13 — Phòng thư POV và đồ họa liền khối (D-136, T-105)

Theo feedback, thay luồng isometric/kéo bằng POV game tự mở thư sau một lần bật đèn; fade/pulse, ánh vàng dịu theo palette D-121. Itim Vietnamese + fade/clip grapheme thay SVG, giấy caro, bì vintage có tem/seam. Khối rounded/lathe, cốc/rèm liên tục, tiếp xúc bàn, PMREM, soft occlusion, shadow theo nhu cầu. Đã xem docs/source các link yêu cầu, tải PBR giấy/gỗ CC0 sau mở proxy, resize 512 WebP và ghi nguồn. Pinterest vẫn bị proxy chặn; không giả nhận đã xem pin. 52 test độc lập đạt, full 262 tệp/4011 ca đạt + 2 skipped; lint/build đạt. Bản nhánh `feat/phong-thu`, chưa ghi đè triển khai `wishroom` trên master. Handoff: `docs/phong-thu.md`.

D-137 trong cùng phiên: cố định 16:9 ngang; portrait overlay đen 80% chữ trắng; chưa tạo scene trước khi ngang. Quay lại dọc pause phase/rAF và giữ reader/scroll, video pause. Dựng gate bằng useSyncExternalStore; không xin quyền khóa hướng hay fullscreen. Nghiệm thu đổi sang portrait gate + 800×360 landscape.


### Phòng thư — cập nhật D-136 (2026-11-13)
Mở đầu POV Perspective, giữ nền Việt gen; sáu góc theo thao tác chủ động. Tách CameraRig/LetterReader/PaperSurprise; reducer khóa bước chuyển và kéo 40%. Bì vẫn trên bàn, giấy mới nâng lên; reader mở rộng. Dùng camera-controls MIT và bàn KayKit CC0 qua GLTFLoader, giữ stack/brand/ánh sáng. Không tích hợp bộ surfaceMaterials bị từ chối. Chi tiết triển khai/nguồn/QA: `docs/phong-thu.md`, `docs/art/model-sources.md`, `docs/qa/phong-thu/README.md`. Ghi chú này thay mô tả tự mở thư trước đó, không thay API QR/backend.


Cập nhật PO 2026-11-14 (điều chỉnh D-136): camera POV gần bàn hơn; cảnh bật đèn giữ nguyên camera, không cận công tắc. Sau đèn sáng, chạm vùng cảnh đưa bì từ bàn lên chính diện lơ lửng (vật thể di chuyển, camera đứng); kéo dùng mặt phẳng và trục local của bì. Nền gen modern-v4 thay bản rustic v3: cửa gỗ gọn, rèm sáng, tường kem, bàn sát góc phòng. Chụp đèn có đôi gà minh họa tự vẽ cảm hứng Đông Hồ; cần thay artwork thật. Nội dung thư reveal theo grapheme tiếng Việt, có hiện toàn bộ ngay và reduced motion; không tuyên bố thứ tự stroke của font là nét viết thật. Nguồn/prompt: docs/art/room-modern-v4.prompt.md.


### Phòng thư — yêu cầu PO 2026-11-14, vòng title/Đông Hồ/review (D-136, T-105)

`TitleInk.jsx` dùng các đường nét SVG tự vẽ cho “Gửi Linh,”: viết chậm ở giữa giấy, giữ một nhịp, dock góc trái rồi mới gọi ready để hiện body/video. Chờ cả clock tối thiểu và CSS transition kết thúc thực tế; pause khi quay dọc, reduced motion hoàn tất ngay. Tên động khác Linh dùng font Itim + mask reveal, chưa có stroke vector cho mọi tên. Không dùng font/mã Apple.

Thân thư hiện theo từ với alpha đồng đều, không cắt qua dấu tiếng Việt; có hiện toàn bộ. Đốm sáng DOM thưa hai bên giấy, không nhận pointer và ẩn khi giảm chuyển động. Gợi ý cuộn nằm dưới mặt giấy; dock compact thu nhỏ để đọc được nhiều dòng. `LamviWishes.jsx` + `wishes.css`: 21 câu nguyên bản do dự án biên tập, chia bảy dịp; người đọc tự bấm câu tiếp, không gán nhầm tác giả nổi tiếng.

Artwork đôi gà gen riêng: `docs/art/dong-ho-roosters-v5-source.png`, prompt cùng thư mục; runtime WebP alpha 1024×550 được compositing lên UV giấy trụ và emissive. Là minh họa lấy cảm hứng Đông Hồ, không phải scan tranh cổ hoặc artwork chính thức của LAMVI. Nâng/rút giấy theo trục local 0,9 đơn vị, bì trở về bàn trong lúc nâng thư; reader giữ nền đục. Góc bánh và cụm giấy được dọn sau review. API `letter/onExit/preview/afterLetter` giữ nguyên.

Đã có năm vòng reviewer UI khó tính dựa trên ảnh thực tế và sửa giữa các vòng. Xem `docs/qa/phong-thu/v5/README.md`, báo cáo từng vòng, frame có timestamp, clip và proof timing để phân biệt phần đã kiểm với giới hạn SwiftShader.

Bàn giao vòng này: 5 báo cáo UI review có ảnh thật; sau audit cuối đã xử lý P1 về biên/độ đục giấy và glyph, bổ sung clip decode + trace CSS. Full suite 4084 pass/2 skip; focused cuối 126 pass; lint/build đạt. Source/title/timingproof trong docs/qa/phong-thu/v5. Phiên khác đã ghép c5316e5 vào master ef4539d trong lúc làm; bản title trung tâm mới ở feat/phong-thu, chưa giải quyết conflict master trong phiên này.


Cập nhật PO 2026-11-14 (font title và khởi động): title mọi tên chuyển sang font Dancing Script 400 self-host (Latin + Vietnamese, OFL), reveal bằng mask CSS, giữ center → dock → body và transition guard; bỏ đường nét SVG riêng Linh. Chặn toàn bộ scene/controls bằng visibility + inert + aria-busy khi chưa sẵn sàng; placeholder SSR và loader cùng nền đen. Chờ nền, model, artwork, sáu PBR maps và font; engine chỉ báo ready sau render frame hoàn chỉnh đầu tiên. Đã bỏ opacity !important khiến canvas hiện sớm. QA cố tình giữ request nền: sân khấu vẫn hidden/inert tới lúc tải xong; ảnh và result.json tại docs/qa/phong-thu/font-loading/.

## 2026-11-14 — Phòng thư 3D vào web, mẫu + xem thử admin (D-139)

**Đã làm**: merge `feat/phong-thu` (letter-room c5316e5) vào nhánh `feat/phong-thu-room`, giải conflict (package/lock theo letter-room, docs gộp hai phía, routes giữ `/thu/:slug` + `/phong-thu`); gỡ `src/wishroom` + Spectral. `/thu/<slug>`: hai video → `LetterRoom` (lazy, three.js chỉ tải sau video) → tiêu đề viết tay (`HandwrittenTitle` trong `LetterReader`) → thân thư → hai nút xem lại (overlay qua portal). Admin: chọn mẫu lời chúc theo dịp, "Xem thử trong Phòng thư" toàn màn hình. Xoá `LetterPaper` 2D + CSS chết. Migration `…0025` người dùng đã chạy.

Kiểm thử độc lập (T-11): 30 test (`src/letters/room-integration.independent.test.jsx`), phát hiện 4 lỗi đã sửa — tái bút không tới người nhận khi có lời nhắn bất ngờ, dialog xem thử không chuyển/trả focus, tên chỉ có khoảng trắng vẫn mở được xem thử; thêm: đổi mẫu hỏi xác nhận khi có bất kỳ dữ liệu bất ngờ, ẩn nút bất ngờ khi chỉ có `photos: []`. Full suite 274 tệp / 4195 đạt, lint + build xanh.

**Còn lại / cần người dùng**: QA trên điện thoại thật (xoay ngang, WebGL, hiệu ứng viết tay); tải video/ảnh trong admin (G-123).

## 2026-11-14 — Phong thư web 2D (D-140, T-107)

**Đã làm**: `src/letter-web/` — trang 2D sạch: bật đèn (ảnh thật 5 mẫu đèn), quầng/chùm/bụi sáng, phong bì vintage theo dịp (viền thư máy bay, tem Đông Hồ, dấu bưu điện, xi chữ cái đầu) trồi lên và mở, thư trồi ra; tiêu đề viết tay + thân thư hiện từng chữ; điều bất ngờ 7 dịp với canvas-confetti, bánh thổi nến. Server thêm `template`/`lamp`; admin chọn kiểu + đèn, xem thử đúng kiểu; `/thu` chọn theo `template`. Demo `/phong-thu/web`. QA bằng Chromium headless ở 1280×800 và 390×844 (ảnh trong scratchpad, không commit). Kiểm thử độc lập (T-11): 30 test (`src/letter-web/web.independent.test.jsx`), sửa 3 lỗi — Esc ở khung bất ngờ đóng luôn khung xem thử admin, focus rơi về `<body>` sau "Xem lại từ đầu"/bật đèn/thổi nến, `themeOf` đọc khoá prototype.

**Còn lại / cần người dùng**: mở proxy cho ui.aceternity.com nếu muốn đối chiếu sát component gốc; QA trên điện thoại thật.

**Cập nhật cùng ngày**: người dùng mở proxy → đối chiếu registry Aceternity UI (`lamp`, `spotlight-new`, `text-generate-effect`) và chuyển thể sang CSS ánh vàng (nhánh `fix/phong-thu-web-aceternity`); đọc giấy phép Aceternity (cho phép dùng/chỉnh sửa trong website). Demo trực tiếp: `https://www.lamvi.com.vn/phong-thu/web`, `https://www.lamvi.com.vn/phong-thu`.

## 2026-11-14 — Web 2D là bản chính (D-141, T-108)

**Đã làm**: `template` mặc định `web` (server, trang người nhận, xem thử admin — chỉ `room` mới mở 3D); `/phong-thu` = demo web 2D, 3D chuyển `/phong-thu/3d`. Pha đọc: đốm sáng bay + sparkle quanh tờ thư; thân thư handwriting reveal (mask gradient theo nhịp ký tự, ≤ 7 s). Font Dancing Script + Patrick Hand (có subset tiếng Việt; Playwrite VN bị loại vì Fontsource chỉ có Latin). Admin: mặc định Web 2D, ảnh đèn + link xem mẫu; thư viện QR hiện kiểu + đèn.

Kiểm thử độc lập (T-11): `src/letter-web/main.independent.test.jsx` (46 test), phát hiện 2 lỗi đã sửa — chữ cuối thư dài nhất viết xong ở ~7,19 s (vượt ngân sách 7 s), thư viện QR sập khi `template` là khoá prototype. Full suite 277 tệp / 4285 đạt (Routing.extra chập chờn, chạy riêng đạt); lint + build xanh.

**Còn lại / cần người dùng**: QA điện thoại thật; thư đã lưu rõ "Phòng thư 3D" trước v0.86 giữ 3D — đổi tay nếu muốn.

## 2026-11-15 — Phong thư lẻ không cần đơn (D-142, T-109)

**Đã làm**: migration `20261115000026` (`order_letters.order_id` tuỳ chọn + `label`); repo `getLetterById`/`createLetter`/`saveLetterById`; `POST /admin/letters` + `/admin/letters/:id/*` dùng chung handler với thư của đơn; admin có nút "Tạo phong thư mới", trang soạn `/admin/letters/new` → `/admin/letters/<id>`, ghi chú nội bộ; thư viện QR liệt kê thư lẻ (kể cả nháp).

Kiểm thử độc lập (T-11): `server/letters.standalone.independent.test.js` + `src/admin/LettersStandalone.independent.test.jsx` (33 test), phát hiện 4 lỗi đã sửa — người nhận mở thư lẻ trên Supabase lỗi 500 (`getOrderById(null)`), xuất bản thư mới có thể hiện "nháp"/mất thông báo lỗi do điều hướng trước khi xuất bản xong, thẻ thư lẻ trùng key trong thư viện. Full suite 279 tệp / 4318 đạt (Routing.extra chập chờn); lint + build xanh.

**Còn lại / cần người dùng**: chạy migration `20261115000026_standalone_letters.sql` trên Supabase.


## 2026-11-15 — Hợp nhất Phòng thư theo xác nhận PO
PO cho phép xử lý conflict và merge `feat/phong-thu` vào master. Giữ title font Dancing Script, ready gate/black loading, artwork gen và LAMVI quotes mới; giữ postscript ở reader/cảnh cuối, điều kiện dữ liệu bất ngờ thật từ master. Không đổi mặc định web 2D hoặc `/phong-thu/3d`, API/template/lamp, intro films, afterLetter và phong thư lẻ. Cập nhật dependency giữ Patrick Hand và canvas-confetti; không đổi deploy/schema. Xác minh tại docs/qa/phong-thu/merge-master/.

## 2026-11-15 — Làm đẹp minh hoạ theo dịp (D-143)

Người dùng yêu cầu ảnh minh hoạ cho các dịp đẹp hơn và cho phép tự generate. Tạo 7 tranh gốc bằng `image_gen`, chất giấy dó/gouache tông kem–nâu và điểm lá/hồng dịu. Ghép vào `Surprise.jsx` thay tem nhỏ ở thiệp bất ngờ; tem phong bì/tờ thư vẫn giữ bộ tư liệu. Bánh sinh nhật không vẽ sẵn nến; nến CSS tách lớp giữ thao tác thổi, thời điểm hiện lời chúc và focus. Xuất WebP 480/960, khung 3:2, alt tiếng Việt; nguồn/prompt đi cùng asset, không dùng ảnh tham chiếu ngoài, không thêm dependency/schema/cấu hình deploy.

Kiểm thử độc lập T-11: 12/12; bộ test phong thư hiện có 91/91. Browser trên build SSR thật: 21 lượt 7 dịp × 1440/360/320, giảm chuyển động; thêm sinh nhật mặc định 390 px: nến tắt, hiện lời chúc, Escape/nút quay lại hoạt động, không tràn ngang, không lỗi JavaScript. Ảnh QA và số đo: `docs/qa/occasion-illustrations/`. Lint/build đạt. Full regression: 4.330 đạt, 2 skipped; 1 ca đổi ngôn ngữ lỗi do assertion đọc DOM trong lúc chuyển trang. Đã sửa test chờ đúng nội dung (không đổi routing sản phẩm), review độc lập xác nhận giữ nguyên kỳ vọng; rerun toàn tệp Routing.extra đạt 26/26, không còn ca lỗi chưa xử lý.

Còn lại: chưa kiểm trên điện thoại vật lý. Không có migration hay biến môi trường mới.

Xác nhận merge 2026-11-15: cập nhật đến e3565ff (D-143), giữ ảnh minh họa và Routing.extra async fix; xử lý thêm ba assertions 3D cũ trong HandwrittenTitle.test, giữ bốn ca 2D. Full cuối 284 tệp/4370 đạt/2 skip; focused 169 đạt; lint/build và browser web mặc định + 3D font title đều đạt. Master được cập nhật qua merge commit có cùng Git tree với bản đã kiểm; `.mcp.json` ngoài phạm vi merge được bảo toàn.

## 2026-11-15 — Luồng QR: màn chào, video tự phát, giới thiệu LAMVI, xoay ngang (D-144…D-146, T-110)

**Đã làm**: `/thu/<slug>` = (xoay ngang) → màn "Cùng xem cách chiếc đèn được làm ra nhé" → hai video toàn màn hình tự phát nối tiếp → màn "LAMVI đem đến cho bạn chiếc đèn giấy dó với trải nghiệm độc nhất" → bật đèn (lời mời "Hãy cùng thắp sáng chiếc đèn của bạn") → phong thư. Font: Cormorant Garamond nghiêng (tiêu đề), Dancing Script (chữ viết tay), Be Vietnam Pro (giao diện); sửa tiêu đề video bị ăn màu nâu. CSS riêng cho điện thoại nằm ngang (màn thấp). Ảnh chụp kiểm ở 1280×800, 390×844 (dọc → lời nhắc xoay), 844×390, 667×375.

Kiểm thử độc lập (T-11) cho D-144: `src/letters/interlude.independent.test.jsx` (30 test), không phát hiện lỗi; ghi chú UX đã sửa (nút "Bước vào" không còn vô hình trước khi hiện rõ, không cướp focus nếu người dùng đã Tab đi). Test D-145/D-146: `src/letters/welcome-rotate.test.jsx`.

**Còn lại / cần người dùng**: QA trên iPhone/Android thật (tự phát có tiếng, toàn màn hình, khoá xoay).

**Cập nhật cùng ngày (D-147)**: tên người nhận/người gửi tuỳ chọn — server chỉ còn giới hạn độ dài; web 2D hiện "Gửi bạn," / chữ ký "Thương mến,"; Phòng thư 3D nhận chữ thay thế; test `src/letters/names.test.jsx`. Merge master (minh hoạ dịp của Codex, D-143) vào nhánh, đổi mã quyết định của nhánh thành D-144…D-147.

Master tiếp tục lên a33fb2a trong lúc push (đã bị Git từ chối an toàn); đã hợp nhất thêm D-144…D-147, không force push. Bản mới nhất lint/build đạt và 453 kiểm thử vùng bị ảnh hưởng đạt; test độc lập tên rỗng D147 đạt. Hồi quy đầy đủ 4370 pass/2 skip là trên head trước a33, không báo sai là full trên head cuối. Giữ nguyên mọi màn chào/video/RotateGate/names fallback.
**Cập nhật 2026-11-15 (D-145)**: bỏ dòng gợi ý "Hết video này sẽ tự chuyển sang video tiếp theo." ở video đầu (người dùng yêu cầu); video cuối vẫn nhắc "Xem hết video để bước vào căn phòng…", video lỗi vẫn báo lỗi.

**Cập nhật 2026-11-15 (D-148)**: dấu "thiết bị đã quét" → lần quét sau có "Bỏ qua" video; bố cục ngang hai cột cho web 2D (kiểm ảnh 844×390, 667×375: tối, phong bì, đọc thư — cột đèn sticky, thẻ bất ngờ); test `src/letters/device-skip.test.jsx`. Theo yêu cầu người dùng không chờ full suite: chạy lint, build và các test phong thư/admin.

**Cập nhật 2026-11-15 (D-149)**: phong thư vừa một màn hình ở mọi pha (đo `scrollHeight === innerHeight` tại 5 kích thước), tờ thư cuộn trong khung, đọc thư hai cột ở màn ngang; bỏ câu "Phong thư chỉ mở khi điện thoại nằm ngang".

**Cập nhật 2026-11-15 (D-150)**: tắt hai video mở đầu + hai nút video cuối thư, cho xem dọc (bỏ lời nhắc xoay ngang) — sau cờ `LETTER_FLOW`; kiểm một màn hình ở dọc 390×844, 360×740.

## 2026-11-15 — Ảnh đèn catalog ở thư và dashboard (T-111)

**Đã làm**: dựng lại banner thư bằng năm ảnh đèn catalog (nét, đúng màu), đúng bảng màu thương hiệu; thay ba hình đèn vẽ ở dashboard khách bằng ảnh đèn catalog. Test: `server/mailBanner.independent.test.js` (subagent).

**Còn lại / cần người dùng**: xác nhận "phong thư" là hình `LetterArt` (phong thư đóng ấn ở Hồ sơ) hay khung thư; xem thư thật ở Gmail/Outlook (ảnh banner chỉ hiện khi có `PUBLIC_SITE_URL` công khai).

## 2026-11-15 — Kiểm đèn trong phong thư, ghi quy tắc ảnh catalog (D-151, T-112)

**Đã làm**: kiểm toàn bộ chỗ hiển thị đèn trong thư và phong thư trên `master`; phong thư web 2D, admin và email đã dùng ảnh catalog; phòng 3D và `.lr-lamp` chưa. Ghi quy tắc vào D-151/T-112 và khoảng trống G-125. Gộp `master` (v0.93) vào nhánh; đổi mã T-104 của mình thành T-111 vì trùng T-104 "Phòng thư LAMVI".

**Còn lại / cần người dùng**: chọn hướng thay đèn trong phòng 3D (G-125).

## 2026-11-15 — Vào đèn luôn, thư doanh nghiệp có logo (D-153, D-154, T-113)

**Đã làm**: bỏ màn giới thiệu (mở QR vào đèn luôn); tuỳ chọn thư doanh nghiệp: admin bật, nhập tên + tải logo; người nhận thấy LAMVI × logo, logo trên xi phong bì, đầu tờ thư, chữ ký doanh nghiệp. Demo `/phong-thu?business=1`. Gộp master có ảnh đèn catalog (T-111, D-151/T-112 của phiên cloud) — mã của nhánh đổi thành D-153, D-154, T-113.

**Còn lại / cần người dùng**: thử tải logo thật trên Production (bucket `product-images`); Phòng thư 3D chưa hiện logo.

**Cập nhật 2026-11-15 (D-155)**: tờ thư tự cuộn theo dòng chữ đang hiện (đo `scrollTop` tăng dần ở 667×375, 390×700; tự cuộn dừng khi người dùng cuộn tay).

**Cập nhật 2026-11-16 (D-156, D-157)**: bỏ logo doanh nghiệp ở đầu trang; thêm chọn ngôn ngữ phong thư vi/en/zh (kiểm headless 1280×800 en/zh, 390×844 zh vừa một màn hình, font Ma Shan Zheng chỉ tải với thư tiếng Trung).

**Cập nhật 2026-11-16 (D-158)**: hai video LAMVI cuối lá thư web 2D (kiểm headless 1280×800 và 390×844, vẫn vừa một màn hình).

**Cập nhật 2026-11-16 (D-159)**: video LAMVI chuyển sang thẻ nổi hiện 5 giây sau khi thư viết xong (headless: chưa có lúc 4 s, có lúc 5,8 s; 1280×800 và 390×844 vẫn một màn hình).

**Cập nhật 2026-11-16 (D-160)**: video LAMVI phát toàn màn hình ngang trên thiết bị cảm ứng.

**Cập nhật 2026-11-16 (D-161)**: outro câu chuyện LAMVI (màn lời dẫn → hai phim liền toàn màn hình → màn kết), kiểm headless ba cỡ màn hình.

**Cập nhật 2026-11-16 (T-11 cho D-157…D-161)**: subagent kiểm thử độc lập viết 21 test, 3 lỗi thật (video thư không dừng khi mở outro, thoát toàn màn hình có thể bị bỏ qua, mất focus khi đóng thẻ mời) — đã sửa, thêm `inert` cho trang phía sau outro.

**Cập nhật 2026-11-16 (D-162)**: tuỳ chọn thắp 2–5 đèn xếp cung parabol, admin chọn đèn theo thứ tự (đèn đầu ở giữa).

**Cập nhật 2026-11-16 (D-163)**: ô chọn lời kết Thương mến/Trân trọng (`content.closing`, không cần migration).

- 2026-11-20 (claude-master, `feat/letter-toggle-lines`): D-164 — admin bật/tắt dòng "Gửi …" đầu thư và khối lời kết + ký tên; tắt dòng mở đầu thì thân thư viết ngay; test `src/letters/toggle-lines.test.jsx` + kiểm thử độc lập (T-11).

- 2026-12-14 (claude, `feat/bvda`): D-165 — trang `/bvda` (QR → thư chào Hội đồng → hai video liền). Test mới xanh; 3 test cũ (multi-lamps, toggle-lines, web.independent) đã đỏ sẵn trên nhánh gốc, không do thay đổi này. Chưa chạy subagent kiểm thử độc lập (T-11).

- 2026-12-14 (`feat/bvda-visual`): /bvda đẹp hơn — logotype, hai đèn catalog lơ lửng, góc thiệp, giấy kẻ dòng, đốm sáng, thư hiện từng đoạn (kiểm 1280×800, 390×844).
- 2026-12-14 (`feat/bvda-motion`): /bvda vừa một màn hình (đo 6 cỡ từ 360×640 đến 1366×640, kể cả ngang 667×375: không cuộn), năm đèn catalog bay lên khi mở thư, thư bung ra.
- 2026-12-14 (`feat/bvda-mobile`): /bvda cho điện thoại — đèn trời CSS bay lên rồi mới hiện thư (không chồng nhau), chữ chạy theo tốc độ đọc (330 ms/từ) rồi tự chiếu video ngang (toàn màn hình + khoá ngang, dự phòng CSS xoay 90°), tự phát tắt tiếng + nút Bật tiếng khi bị chặn, thư mở bằng clip-path + ấn + vệt sáng, hoạ tiết sen/mây/góc khung video. Đo chồng lấn bằng Playwright ở 390×844, 360×640, 667×375: không chồng, không cuộn. Test bắt được lỗi bộ đếm từ không dừng làm video không tự chiếu — đã sửa.
- 2026-12-14 (`feat/bvda-writing`): chữ thư /bvda đổi sang hiệu ứng viết (clip-path quét từng từ + đầu bút caramel), tốc độ 275 ms/từ (nhanh hơn 330 ms một hệ số 1,2).
- 2026-12-14 (`feat/bvda-may-van`): nền /bvda thêm mây vân (mây cuộn đầu xoắn, nét đôi, trôi chậm) và dải mây xoắn chân trang; logo header đổi từ CSS filter (đặc, trắng kem) sang mask tô caramel ánh kim để gần logo khắc trên đèn (logotype.svg không có stroke, chỉ một fill).
- 2026-12-14 (`feat/bvda-motif`): /bvda — chuỗi đèn khi quét (Tứ Linh tắt→bật, đốm sáng, 4 bộ dàn ra, cung parabol, thu vào đầu thư), thư hiện từ opacity 0, đốm sáng mượt/to hơn, logo ánh kim, sóng núi chân trang; mặt trống đồng vẽ SVG là tạm — người dùng yêu cầu thay bằng ảnh trống đồng thật tách nền (chờ nguồn/giấy phép, [LEGAL]).
- 2026-12-14 (`feat/bvda-motif`): thay mặt trống SVG bằng hai sticker Đông Hồ ở góc thẻ QR (D-166). Cắt nền bằng loại bỏ giấy nối với rìa ảnh + bỏ mảnh vụn + lấy màu viền từ bên trong hình. Lint, test (421) và build xanh.
- 2026-12-14 (`feat/bvda-hd`): người dùng mất tệp gốc video → lấy bản 720p trên web, phóng 1080p bằng ffmpeg (Real-ESRGAN không chạy được: không GPU) và cho `/bvda` dùng khi mạng tốt (D-167). Lint, build xanh; 3 test đỏ sẵn (multi-lamps, toggle-lines, web.independent) không liên quan.
- 2026-12-16 (`feat/bvda-letter-text`): thay nội dung thư /bvda bằng bản chính thức (D-168). Thử giọng đọc OpenAI TTS (coral, sage, marin, shimmer, ballad, nova, tts-1-hd), mp3 ~0,5 MB / 31 s; chưa chọn giọng; đề xuất lưu mp3 trong public/audio thay vì DB. Cho phép host api.openai.com và lưu khóa OpenAI ở môi trường phiên.
- 2026-12-19 (`feat/bvda-letter-v2`): thay nội dung thư /bvda bằng bản tri ân mới (D-169); thư dài làm nút tràn khỏi màn điện thoại nên thêm tự co cỡ chữ (`--fit`); QR thêm dấu hiệu bấm được. Giọng đọc OpenAI (cedar, B4) làm cho thư cũ, cần đọc lại theo thư mới.
- 2026-12-20 (`feat/bvda-voice`): chọn giọng G3 → S2 (shimmer, ấm ngọt), tích hợp vào /bvda (D-170): tệp mp3 tĩnh, chữ chạy theo giọng, nút giọng đọc. Lỗi tìm thấy khi đo: nút video đè viền thẻ vì vòng co chữ chỉ đo trước khi nút giọng đọc hiện; ở màn ngang dư 6px do căn baseline làm co chữ về 50% → sửa căn giữa + chốt dừng. Đã thử đủ 5 giọng nữ OpenAI; marin, coral, sage đọc sai nhiều chữ trên thư mới.


- 2026-12-21: thay giọng đọc /bvda bằng tệp người dùng gửi (D-171); căn mốc từng từ bằng whisper-1 word timestamps + difflib, lưu `voiceMarks.js`.
- 2026-12-21: fix /bvda — thêm khoảng cách giữa hàng đèn và dòng chào (margin-top dòng chào theo chiều cao màn).
- 2026-12-21: D-172 — /bvda tự bật tiếng; bị chặn thì chạm bất kỳ đâu để bật.
- 2026-12-21: D-173 — /bvda chiếu 1 video câu chuyện (1080/720/360 + poster) thay hai video cũ; slug `cau-chuyen` (không chứa 'lamvi' vì test thương hiệu).
- 2026-12-21: D-174 — /bvda luôn chạy màn bật đèn dù prefers-reduced-motion (lỗi Cốc Cốc vào thư luôn).
- 2026-12-21: D-175 — đổi tên thư /bvda thành "Tâm Tình của LAMVI".
- 2026-12-21: D-176 — bỏ màn kết /bvda; video xong thì dừng ở khung cuối.
- 2026-12-21: D-177 — tối ưu animation /bvda cho Windows (đèn Tứ Linh crossfade 2 lớp, will-change, bỏ multiply); chưa đo trên Windows thật.
- 2026-12-21: D-178 — đợt 2 tối ưu đèn bay /bvda: bỏ drop-shadow từng đèn (quầng gradient tĩnh), đốm sáng 30→16 không box-shadow.
- 2026-12-21: D-179 — video dự phòng chuỗi đèn bay /bvda (ngang 1080p, dọc 720×1600), script scripts/record-bvda-lamps.js; chưa nối vào trang.
- 2026-12-23: D-180 — màn mở đầu /bvda (mời ổn định chỗ ngồi), bấm thẻ sang QR; logo cắt từ ảnh slide.
- 2026-12-23: D-181 — màn mở đầu /bvda dùng nguyên ảnh slide người dùng gửi (thay bản dựng HTML).
- 2026-12-23: D-182 — dựng lại slide mở đầu /bvda bằng HTML/SVG (cqw), thay ảnh gắn; dấu FPT dựng gần đúng, chờ logo chính thức.
- 2026-12-23: D-183 — chữ LAMVI ở slide mở đầu /bvda ánh bạc (mask logotype + gradient quét).
- 2026-12-23: D-184 — bạc sáng hơn (ô nâu), logo FPT University thật (cắt từ slide) thay SVG tự dựng; tải logo chính thức bị chặn mạng.
- 2026-12-23: D-185 — logo LAMVI bạc (mark LV + wordmark) tách từ ảnh người dùng gửi; nền be full trang + glow ở màn mở đầu /bvda.
- 2026-12-23: D-186 — texture bạc (hạt, vân chải, lấp lánh) cho logo LAMVI bạc.
- 2026-12-23: D-187 — logo LAMVI cao bằng logo FPT, bạc sáng thêm.
