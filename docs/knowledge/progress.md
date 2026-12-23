# Tiến độ tính năng

## 2026-11-15 — Màn giới thiệu LAMVI + font phong thư (feat/letter-interlude, D-144, T-110)

| Việc | Trạng thái | Ở đâu | Còn lại |
| --- | --- | --- | --- |
| Hai video → màn "LAMVI đem đến cho bạn chiếc đèn giấy dó…" → bật đèn | ✅ | `src/letters/Interlude.jsx`, `src/pages/LetterPage.jsx` | QA điện thoại thật |
| Lời mời "Hãy cùng thắp sáng chiếc đèn của bạn" | ✅ | `src/letter-web/LetterWeb.jsx`, `web.css` | — |
| Đồng bộ font, sửa tiêu đề video vô hình | ✅ | `src/letters/letters.css` | — |
| Màn "Cùng xem cách chiếc đèn được làm ra nhé", video toàn màn hình tự phát + nối tiếp (D-145) | ✅ | `src/letters/IntroFilms.jsx` | QA iPhone/Android thật |
| Tờ thư tự cuộn theo chữ đang hiện (D-155) | ✅ | `src/letter-web/LetterWeb.jsx` | QA máy thật |
| Ngôn ngữ phong thư vi/en/zh (D-157) | ✅ | `src/letter-web/i18n.js`, admin soạn thư | Phòng thư 3D, mẫu lời chúc chưa dịch |
| Outro "Câu chuyện của LAMVI": thẻ mời sau 5 giây → lời dẫn → phim → màn kết (D-158…D-161) | ✅ | `src/letter-web/LetterFilms.jsx` | QA máy thật |
| Thắp nhiều đèn xếp cung parabol (D-162) | ✅ | `src/letter-web/themes.js`, `LetterWeb.jsx`, admin soạn thư | QA máy thật |
| Lời kết Thương mến/Trân trọng (D-163); bật/tắt dòng "Gửi …" và lời kết + ký tên (D-164) | ✅ | `src/letter-web/LetterWeb.jsx`, `server/domain/letter.js`, admin soạn thư | Phòng thư 3D chưa áp dụng |
| Vào đèn luôn (D-153); thư doanh nghiệp có logo (D-154) | ✅ | `src/letter-web/*`, `src/admin/LetterEditorPage.jsx`, `server/routes/letters.js` | Thử tải logo trên Production |
| Tắt video mở đầu + nút video cuối thư, cho xem dọc (D-150) | ✅ | `src/letters/films.js` (`LETTER_FLOW`), `src/pages/LetterPage.jsx` | — |
| Mọi pha vừa một màn hình, tờ thư cuộn trong khung (D-149) | ✅ | `src/letter-web/web.css`, `LetterWeb.jsx`, `src/letters/letters.css` | QA máy thật |
| Thiết bị đã quét → bỏ qua video; bố cục điện thoại nằm ngang (D-148) | ✅ | `src/letters/films.js`, `src/pages/LetterPage.jsx`, `src/letter-web/web.css` | QA máy thật |
| Tên người nhận/người gửi tuỳ chọn (D-147) | ✅ | `server/domain/letter.js`, `src/letters/names.js` | — |
| Luôn yêu cầu xoay ngang điện thoại (D-146) | ✅ | `src/letters/RotateGate.jsx` | QA khoá xoay |

## 2026-11-15 — Phong thư lẻ không cần đơn (feat/letter-standalone, D-142, T-109)

| Việc | Trạng thái | Ở đâu | Còn lại |
| --- | --- | --- | --- |
| Migration `order_id` tuỳ chọn + `label` | ✅ | `supabase/migrations/20261115000026_standalone_letters.sql` | **Người dùng chạy trên Supabase** |
| API thư lẻ (`POST /admin/letters`, `/admin/letters/:id/*`) | ✅ | `server/routes/letters.js`, repo memory/supabase | — |
| Admin: nút tạo, trang soạn thư lẻ, thư viện liệt kê thư lẻ | ✅ | `LetterEditorPage.jsx`, `LettersGalleryPage.jsx` | — |

## 2026-11-14 — Web 2D là bản chính (feat/phong-thu-web-main, D-141, T-108)

| Việc | Trạng thái | Ở đâu | Còn lại |
| --- | --- | --- | --- |
| Mặc định `template: 'web'`; `/phong-thu` = web 2D, 3D ở `/phong-thu/3d` | ✅ | `server/domain/letter.js`, `src/routes.jsx`, `LetterPage.jsx`, `LetterRoomPreview.jsx` | — |
| Đốm sáng + sparkle khi đọc, handwriting reveal thân thư | ✅ | `src/letter-web/LetterWeb.jsx`, `web.css` | QA điện thoại thật |
| Font viết tay có dấu tiếng Việt (Dancing Script, Patrick Hand) | ✅ | `@fontsource/*`, `web.css` | — |
| Admin: mặc định web 2D, ảnh đèn + link xem mẫu, thư viện QR hiện kiểu/đèn | ✅ | `LetterEditorPage.jsx`, `LettersGalleryPage.jsx`, `server/routes/letters.js` | — |

## 2026-11-14 — Phong thư web 2D (feat/phong-thu-web, D-140, T-107)

| Mục | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Bản web 2D: bật đèn → phong bì vintage trồi lên → thư trồi ra → đọc | ✅ | `src/letter-web/LetterWeb.jsx`, `Envelope.jsx`, `web.css` | Đối chiếu Aceternity UI khi có proxy |
| Hiệu ứng 7 dịp (canvas-confetti) + bánh thổi nến | ✅ | `src/letter-web/effects.js`, `Surprise.jsx` | QA trên điện thoại thật |
| Admin chọn kiểu + đèn, xem thử đúng kiểu; `/thu` chọn theo `template` | ✅ | `src/admin/LetterEditorPage.jsx`, `src/pages/LetterPage.jsx`, `server/domain/letter.js` | — |
| Demo `/phong-thu/web` | ✅ | `src/letter-web/LetterWebRoute.jsx` | — |
| Test | ✅ | `src/letter-web/LetterWeb.test.jsx` + kiểm thử độc lập (T-11) | — |

## 2026-11-14 — Phòng thư 3D vào web + mẫu/xem thử admin (feat/phong-thu-room, D-139)

| Mục | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Merge `letter-room` bản mới nhất (c5316e5), gỡ `wishroom` | ✅ | `src/letter-room/*`, `src/routes.jsx` | — |
| `/thu/<slug>`: 2 video → Phòng thư 3D → tiêu đề viết tay → nút xem lại | ✅ | `src/pages/LetterPage.jsx`, `src/letter-room/LetterReader.jsx` | QA trên điện thoại thật (xoay ngang, WebGL) |
| Admin: mẫu lời chúc theo dịp + xem thử trong Phòng thư | ✅ | `src/admin/LetterEditorPage.jsx`, `src/admin/LetterRoomPreview.jsx` | — |
| Test | ✅ | `src/admin/Letters.test.jsx`, `src/letters/*.test.jsx`, `src/letter-room/*.test.*` + kiểm thử độc lập (T-11) | — |

## 2026-11-13 — Phong thư: video mở đầu, phòng bật đèn, bỏ subdomain (feat/phong-thu-intro, D-138)

| Mục | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Bỏ subdomain, QR `{PUBLIC_SITE_URL}/thu/<slug>#<token>` | ✅ | `server/domain/letter.js` (gỡ `letterHost`, `LETTER_BASE_DOMAIN`) | — |
| Hai video LAMVI mở đầu, xem hết mới vào phòng | ✅ | `src/letters/IntroFilms.jsx`, `src/letters/films.js` | Marketing duyệt thứ tự/tiêu đề video |
| Căn phòng tối → bật đèn → phong bì | ✅ 3D (D-139) | `src/letter-room/LetterRoom.jsx` | — |
| Nút cuối thư: xem lại cách làm đèn, lịch sử văn hoá | ✅ | `src/letters/LetterExtras.jsx` | — |
| Tiêu đề thư viết tay (stroke write-on), nội dung fade in sau | ✅ | `src/letters/HandwrittenTitle.jsx`, `HandwrittenTitle.test.jsx` | Xem thử trên iOS thật |
| Test | ✅ | `src/admin/Letters.test.jsx`, `src/letters/letters.independent.test.jsx`, `server/letters*.test.js` | — |

## 2026-11-13 — Phong thư riêng từng đơn + QR subdomain (feat/phong-thu-qr, D-134, D-135, T-106)

| Mục | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Admin soạn phong thư (nháp/xuất bản/gỡ/tạo QR mới), xem trước | ✅ | `src/admin/LetterEditorPage.jsx`, `server/routes/letters.js`, `server/domain/letter.js` | Tải video/ảnh lên (G-123) |
| QR subdomain ngẫu nhiên + token sau `#`, chặn site chính dưới subdomain | ✅ code | `server/middleware/letterHost.js`, `config.letterBaseDomain` | Wildcard domain Vercel + `LETTER_BASE_DOMAIN` (G-122) |
| Thư viện QR (in lại đúng QR cũ) | ✅ | `src/admin/LettersGalleryPage.jsx`, `GET /api/admin/letters` | — |
| Trang người nhận `/thu/:slug` | ✅ 3D (D-139) | `src/pages/LetterPage.jsx`, `src/letter-room/LetterRoom.jsx` | — |
| Bảng `order_letters` | ✅ migration | `supabase/migrations/20261113000025_order_letters.sql` | Chạy migration trên Supabase |
| Test | ✅ | `server/letters.test.js`, `src/admin/Letters.test.jsx` + kiểm thử độc lập (T-11) | — |

## 2026-11-13 — Prototype "Phòng thư LAMVI" (feat/phong-thu-lamvi, D-133, T-104)

| Mục | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Phòng isometric 3D, bật đèn, camera áp sát phong bì, kéo thư, nét mực, đọc chữ/video, tái bút | ✅ prototype, dữ liệu mẫu | `src/wishroom/*`, route `/phong-thu` (`routes.jsx`, `IMMERSIVE_PAGES` ở `LocaleLayout.jsx`) | Nối vào `/qr/:token` thật (G-121, Q-44); texture ảnh thật (giấy/gỗ/giấy dó) |
| Lối 2D khi không có WebGL (cùng máy trạng thái) | ✅ | `src/wishroom/Fallback2D.jsx` | — |
| Cảnh E — bất ngờ theo dịp: sinh nhật, kỷ niệm, tặng bất chợt (hình bóng qua giấy đèn) | ✅ 3/7 dịp (đợt 1 theo PO) | `src/wishroom/OccasionSurprise.jsx`, bake silhouette ở `sceneEngine.js` | 4 dịp còn lại (thankYou, milestone, encouragement, longDistance) |
| Test: máy trạng thái, toán kéo/easing, luồng 2D đầy đủ (bật đèn→đọc→P.S./Cảnh E), mẫu video | ✅ 28 test mới | `src/wishroom/*.test.{js,jsx}` | — |
| Kiểm thử độc lập (T-11) | ✅ | agent fork tự chạy `npm test`/`npm run lint`, không có finding ảnh hưởng tới nghiệp vụ hiện có | — |

Toàn bộ 264 file / 3988 test (+1 skip) xanh; `npm run lint` sạch; `npm run build` xanh. Không đổi hành vi trang `/qr/:token` thật hay dữ liệu lời chúc trong DB.

## 2026-10-23 — Video khung điện thoại + motion chậm (feat/qr-video-slow-motion, D-120)

| Mục | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Clip hành trình mẻ đèn trong khung điện thoại mục QR | ✅ | `public/videos/hanh-trinh-me-den*`, `src/components/CraftFilms.jsx` (`PhoneVideo`), `src/lib/useAutoplayInView.js` (T-91); `src/components/CraftFilms.test.jsx` | Thử trên trình duyệt thật |
| Motion cuộn chậm hơn | ✅ | `src/lib/motion.js`, `src/pages/HomePage.jsx` | PO duyệt cảm giác nhịp trên máy thật |

## 2026-10-23 — Tự phát video + ảnh đèn thật (feat/lamp-photos-autoplay, D-119)

| Mục | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Video tự phát (tắt tiếng) khi cuộn tới | ✅ | `src/components/CraftFilms.jsx`; `src/components/CraftFilms.test.jsx` (IO giả lập) | Thử trên trình duyệt thật (Playwright Chromium không có H.264) |
| Ảnh chụp thật 5/5 mẫu đèn | ✅ | `public/images/lamps/*`, `scripts/gen_lamp_photos.py` (T-90); Lợn Đàn thêm ở v0.65 | — |

## 2026-10-23 — Video làng nghề trên trang chủ (feat/craft-videos, D-118)

| Mục | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Video Đông Hồ thay chân dung Nghệ nhân + mục `#films` (giấy dó), tự host | ✅ | `public/videos/*`, `src/components/CraftFilms.jsx`, `src/data/craftFilms.js`, `src/pages/HomePage.jsx`, i18n `films.*`/`artisan.video*`, `vite.config.js` + `vercel.json` (T-89); `src/components/CraftFilms*.test.jsx` | G-118: phụ đề sai "Beijing", quyền chia sẻ Drive, `[LEGAL]` hình ảnh người trong video; thử phát trên Preview thật |

## 2026-10-21 — Giám sát chủ động (feat/ops-monitoring)

| Mục | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Uptime / smoke production (T-83) | ✅ | `scripts/prod-smoke.js`, `.github/workflows/uptime.yml`; 13/13 đạt trên www.lamvi.com.vn ngày 21/10 | Sentry/Log Drain; monitor 1 phút ngoài GitHub |
| Preflight schema 021–023 | ✅ code | `scripts/check-schema.js` | Chạy với binding production |
| Email giao dịch | 🟡 | DNS Resend (DKIM, SPF/MX `send.`) có; DMARC `p=none` | Gửi thư thật qua form liên hệ/đơn thử; xác minh khoá Resend ở dashboard IT |

## 2026-10-08 — Feedback kiểm thử (feat/feedback-2026-10-08)

| Mục feedback | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| P0-1 Site sập 500 | 🟡 hướng chịu lỗi xong, nguyên nhân gốc chưa rõ | `server/degraded.js`, `errorPage.js`, `index.js`/`main.js`, `scripts/sync-cdn-assets.js`; `degraded.test.js` | Đọc Runtime Logs 08/10 + postmortem; uptime monitor, Sentry/log drain, promotion (G-94, G-99) — việc vận hành; xác minh trên Vercel thật |
| P0-2 Menu di động | ✅ | `SiteHeader.jsx` (ngăn kéo), `FeedbackP0.test.jsx`, kiểm bằng Chromium 390px | `AuthHeader` có menu riêng (variant auth, v0.47) |
| P0-3 Bắt buộc đăng nhập | 🟡 phương án "buộc đăng nhập" | `LoginPage` chú thích + tóm tắt giỏ, GA `login_view` | Guest checkout chờ PO (Q-41) |
| P0-4 Kênh liên hệ | ✅ code | `/contact`, `routes/contact.js`, footer/404/Mây; `contact.test.js` | Vận hành đặt `MAIL_*` thật; form đổi trả online |
| P0-5 Pháp lý | ✅ code | footer pháp lý, `/terms` `/shipping` `/payment`, sitemap | Dữ liệu thật + `[LEGAL]` Q-42 + thông báo Bộ Công Thương |

## 2026-10-07 — QA/QC vòng hai (feat/production-commerce-readiness)

Kết quả cuối: 3.150/3.150 tests, lint/build pass; PostgreSQL 001–020 + 10 SQL regressions/concurrency pass; browser recovery mất response/COD/cancel và 8 mẫu axe không có finding; local smoke 1.000 requests, 0 lỗi; production dependency audit 0 known advisory.

Review độc lập tìm và sửa race payment/cancel/refund, signed webhook trust, atomic cart/reload recovery, cart lookup >1.000, returns response-loss replay, outbox settlement/fencing/payload cleanup, telemetry PII và bounded media cleanup. Không đổi nghiệp vụ đang chờ PO. Bằng chứng và gate còn thiếu: [báo cáo QA](../qa-qc-2026-10-07-round2.md).

Không merge master/deploy khi chưa schema preflight và Preview integration T-59; cloud hiện thiếu binding thật.


## 2026-10-07 — Tiến độ triển khai (feat/production-commerce-readiness)

Đã triển khai checkout idempotency/UX, collection admin, outbox email, metrics serverless và đổi trả gate-off; runtime fail-closed, footer cấu hình thật, private lazy routes và hydration fixes. Không thay quyết định PO/LEGAL. Bộ test đầy đủ 3.070/3.070 qua; build qua; PostgreSQL 001–018 và concurrency được kiểm thật trên container tạm. Browser mobile/axe và local load smoke được ghi trong [runbook](../production-release-1m.md).

Chưa deploy hoặc nghiệm thu 1M: thiếu production bindings/schema preflight/Preview integration; cần PO chốt video/retention/phạm vi quốc tế, nội dung sản phẩm và doanh nghiệp thật. Giữ master theo gate T-59.


## Audit production và kế hoạch — 2026-10-07

Đã đối chiếu public production `www.lamvi.com.vn` với BA v0.37 và source; xem [ma trận và 9 ticket hoàn thiện](../production-feature-plan-2026-10-07.md). Đây là bằng chứng GET công khai và kế hoạch, không phải xác nhận các integration đã nghiệm thu. Collections 200 nhưng rỗng; 3 SKU chưa có ảnh API; checkout fix đã merge master nhưng deployment/migration 013 chưa xác minh. Không thay trạng thái FR thành production done.

Cập nhật 2026-10-06 (v0.37). Cập nhật cuối mỗi tính năng. Trạng thái: ✅ xong · 🟡 một phần · ⛔ bị chặn (chờ quyết định) · ⬜ chưa làm.

| Nhóm | FR | Trạng thái | Code chính | Test | Chặn bởi |
|---|---|---|---|---|---|
| Catalog | FR-CAT-001 | ✅ | `server/routes/catalog.js`, `src/pages/HomePage.jsx`, `src/pages/ProductPage.jsx` | `server/catalog*.test.js`, `src/pages/HomePage.test.jsx`, `src/pages/Routing.extra.test.jsx` | — |
| Catalog | FR-CAT-002 (bán lẻ đèn trong bộ) | ⛔ | `products.kind = 'set'` | — | Q-05, Q-06 |
| Catalog | FR-CAT-003 (giá đã gồm VAT, D-68) | ✅ | `src/components/Price.jsx`, `server/domain/pricing.js` | `server/pricing*.test.js`, `src/components/Components.extra.test.jsx` | — (I-04 đã chốt) |
| Catalog | FR-CAT-004 (admin sản phẩm + ảnh, D-77) | ✅ | `server/routes/admin.js`, `src/admin/ProductsPage.jsx`, `src/components/ProductImage.jsx` | `server/admin*.test.js`, `server/productImage.extra.test.js`, `src/admin/Admin*.test.jsx` | Ảnh sản phẩm **thật** chưa có (G-33) |
| Tài khoản | FR-ACC-001 (không xác nhận email, D-63) | ✅ | `server/routes/auth.js`, `server/adapters/*/auth.js`, `src/auth/*`, `src/pages/auth/*`, `src/pages/AccountPage.jsx` | `server/auth*.test.js`, `server/rateLimit.extra.test.js`, `src/pages/auth/Auth*.test.jsx` | Cấu hình Supabase URL (G-16) |
| Tài khoản | FR-ACC-001 (đăng nhập Google D-78, khung auth mới, đăng xuất ở header) | ✅ | `server/google.js`, `server/routes/auth.js`, `src/pages/auth/{AuthShell,GoogleButton,AuthCallbackPage}.jsx`, `src/components/SiteHeader.jsx` | `server/googleAuth.test.js`, `src/pages/auth/*.extra.test.jsx` |
| Tài khoản | FR-ACC-002 (đơn của tôi) | ✅ | `src/orders/useOrders.js`, `src/pages/AccountPage.jsx`, `src/pages/OrderPage.jsx` | `src/pages/AccountDashboard.extra.test.jsx`, `server/orders*.test.js` | — |
| Tài khoản | FR-ACC-003 (soạn lời chúc, D-88) | ✅ | `src/orders/GiftMessageEditor.jsx`, `src/pages/OrderPage.jsx`, `server/messages/service.js`, `server/routes/orders.js` | `server/messages.test.js`, `src/orders/GiftMessageEditor.test.jsx` | Migration 010 (G-55) |
| Tài khoản | FR-ACC-004 (lịch sử chat Mây) | ✅ | `src/pages/AccountPage.jsx` | `src/may/May.test.jsx` | Xoá lịch sử chờ `[LEGAL]` I-15 |
| Catalog | Tồn kho (D-100, G-44) | ✅ | `server/domain/stock.js`, `server/orders/service.js`, `server/cart/service.js`, `supabase/migrations/20261005000012_address_inventory.sql`, `src/admin/ProductsPage.jsx` | `server/stock*.test.js`, `src/cart/Stock*.test.jsx` | G-78 migration, G-79 cảnh báo |
| Checkout | Địa chỉ 2 cấp (D-99, G-46) | ✅ | `server/domain/address.js`, `server/routes/geo.js`, `server/data/vnAdmin.js`, `src/components/AddressSelect.jsx` | `server/address*.test.js`, `src/pages/CheckoutPage.extra.test.jsx` | G-78 migration |
| Giỏ hàng | FR-CART-001 | ✅ | `server/cart/*`, `server/routes/cart.js`, `src/cart/*`, `src/pages/CartPage.jsx` | `server/cart*.test.js`, `src/cart/Cart*.test.jsx` | — |
| Checkout | FR-CHK-001…008 | ✅ | `server/orders/service.js`, `server/routes/orders.js`, `server/domain/{order,pricing,coupon}.js`, `src/pages/CheckoutPage.jsx` | `server/orders.test.js`, `server/orders.extra.test.js`, `server/pricing*.test.js` | Q-12 (phí thiệp), G-44 (tồn kho), G-46 (danh mục địa chỉ) |
| Thanh toán | FR-PAY-001/002 | ✅ | `server/adapters/payos.js`, `server/orders/service.js` | `server/payos.extra.test.js`, `server/orders*.test.js` | Chưa thử với tài khoản payOS thật |
| Đơn | FR-ORD-001/002 | ✅ | `server/orders/service.js`, `src/admin/OrdersPage.jsx`, `src/pages/OrderPage.jsx` | `server/orders*.test.js`, `src/admin/AdminOrders.extra.test.jsx` | Q-20 (mức hoàn tiền), BR-ORD-002 không kiểm được (G-43) |
| Đổi trả | Chính sách `/returns` (D-98) | ✅ | `src/pages/PolicyPage.jsx`, `src/i18n/messages/*` (`policy.returns`) | `src/pages/PolicyPage*.test.jsx`, `server/ssr.policy.extra.test.js` | `[LEGAL]` Q-40 |
| Đổi trả | FR-RET-001/002 (luồng gửi yêu cầu, admin duyệt, xoá video sau 90 ngày — D-109) | ✅ code, chưa bật | `server/returns/*`, `src/returns/ReturnRequest.jsx`, `src/admin/ReturnsPage.jsx`, migration `…016`, `…0023` | `server/returns.test.js`, `server/returnsRetention.test.js`, `src/returns/ReturnRequest.test.jsx` | Đặt `RETURNS_VIDEO_MAX_MB=50` + chạy migration 023 (G-75) |
| Chính sách | Riêng tư `/privacy` (G-10) | 🟡 | `src/pages/PolicyPage.jsx` | `src/pages/PolicyPage*.test.jsx` | `[LEGAL]` Q-40 duyệt |
| Catalog | Bộ sưu tập (D-96) | ✅ | `supabase/migrations/20261005000011_collections.sql`, `server/services/catalog.js`, `src/pages/{ShopPage,CollectionPage}.jsx`, `src/components/CollectionCard.jsx` | `server/collections*.test.js`, `src/gallery/Gallery*.test.jsx` | G-69 chạy migration, G-70 admin bộ |
| Tài khoản | Gallery + chăn Đông Hồ (D-97) | ✅ | `server/services/gallery.js`, `src/gallery/*` | `server/gallery.test.js`, `src/gallery/Gallery*.test.jsx` | G-71 nội dung mẫu |
| Lời chúc & QR | FR-MSG-001, FR-QR-001…005 (D-88, D-89) | ✅ | `server/domain/message.js`, `server/messages/service.js`, `server/routes/qr.js`, `src/pages/GiftPage.jsx`, `supabase/migrations/20261005000010_*.sql` | `server/messages.test.js`, `src/pages/GiftPage.test.jsx` | Migration 010 (G-55); Q-14/27/29 tạm thời (D-89); G-56, G-58 |
| Lời chúc & QR | FR-QR-006 (trang QR lô) | ✅ | `src/pages/BatchPage.jsx`, `GET /api/batches/:code` | `src/pages/BatchPage*.test.jsx`, `server/catalog*.test.js` | — |
| Lời chúc & QR | FR-QR-007 (admin lô + video) | ✅ | `server/routes/admin.js`, `server/adapters/*/storage.js`, `src/admin/BatchesPage.jsx` | `server/admin*.test.js`, `src/admin/Admin*.test.jsx` | Thử với Supabase thật (G-22) |
| Admin | FAQ (G-07) | ✅ | `src/admin/FaqPage.jsx` | `server/admin*.test.js` | — |
| Admin | Đơn hàng, coupon | ✅ | `src/admin/OrdersPage.jsx`, `src/admin/CouponsPage.jsx` | `src/admin/AdminOrders.extra.test.jsx`, `server/orders.test.js` | — |
| Admin | Quản lý người dùng: tìm, khoá/mở khoá, đổi vai trò (D-90, G-19) | ✅ | `server/routes/adminUsers.js`, `server/security/lockedAccounts.js`, `src/admin/UsersPage.jsx` | `server/adminUsers.test.js`, `src/admin/AdminUsers.test.jsx` | Migration 010 (G-55) |
| Admin | Đổi trả | ⬜ | — | — | G-75 |
| Admin | Audit log sản phẩm/FAQ/lô (G-21) | ✅ | `server/routes/admin.js` | `server/admin.audit*.test.js` | — |
| IT | Nhật ký bảo trì (G-27) | ✅ | `server/routes/it.js` | `server/it.test.js`, `server/admin.audit.extra.test.js`, `src/it/It.test.jsx`, `src/it/ItDashboard.independent.test.jsx` | Giao diện `/it` xong (v0.47) |
| AI Mây | FR-AI-001…003, 005…007 | ✅ | `server/may/*`, `server/routes/may.js`, `src/may/*`, `src/admin/MayConfigPage.jsx` | `server/may*.test.js`, `src/may/May*.test.jsx` | Cần `OPENAI_API_KEY` + Supabase trên Vercel |
| AI Mây | FR-AI-004 (tra đơn, G-29) | ✅ | `server/may/{tools,guard,service}.js` | `server/may.orders*.test.js` | — |
| Coupon | FR-CPN-001/002 | ✅ | `server/domain/{coupon,couponValidate}.js`, `server/routes/admin.js`, `src/admin/CouponsPage.jsx` | `server/orders*.test.js`, `server/pricing*.test.js` | — |
| Nền tảng | FR-I18N-001 | ✅ | `src/i18n/*`, `server/i18n.js` | `src/i18n/core.test.js`, `src/pages/Routing.extra.test.jsx` | Duyệt bản dịch (G-14) |
| Nền tảng | FR-SEO-001 | ✅ | `server/ssr.js`, `server/routes/seo.js`, `src/seo/*`, `public/images/og` | `server/seo*.test.js`, `server/analytics.seo.extra.test.js`, `src/seo/*.test.js*` | Ảnh sản phẩm thật (G-33) |
| Nền tảng | FR-GA-001 | ✅ | `src/analytics/*`, nhúng ở `server/ssr.js` | `src/analytics/*.test.js*`, `server/analytics.seo.extra.test.js` | — (đủ 11/11 sự kiện từ v0.31) |
| Nền tảng | FR-GA-001 (báo cáo realtime trong admin, T-43) | ✅ | `server/adapters/gaRealtime.js`, `server/routes/admin.js`, `src/admin/AnalyticsPage.jsx` | `server/gaRealtime*.test.js`, `src/admin/Analytics*.test.jsx` | Cần property + service account GA thật (G-50) |
| Giao diện | NFR-A11Y-001, giao diện dân gian cổ + motion (T-21…T-23) | ✅ | `src/index.css`, `src/styles/*`, `src/components/*`, `public/images/scene` (T-36) | `src/components/{Motion,Effects,Classic,FolkGallery,Folk}*.test.jsx`, `server/ssr.*.extra.test.js` | NFR-PERF-001 chưa có mục tiêu (`[ASSUMPTION]` §31.4) |
| Giao diện | Bo góc, kính mờ, chuyển trang (D-79, T-45) | ✅ | `src/index.css`, `src/styles/App.css`, `src/components/PageTransition.jsx`, `src/components/LocaleLayout.jsx` | `src/components/PageTransition.test.jsx` |
| Giao diện | Header kính mờ, header/footer riêng cho auth, nền auth trơn, ảnh phủ mảng navy (D-80, T-46) | ✅ | `src/components/AuthHeader.jsx`, `AuthFooter.jsx`, `Scene.jsx`, `src/styles/App.css` | `src/pages/auth/Auth.extra.test.jsx` |
| Giao diện | Chi tiết sản phẩm v2 cùng phong cách Cửa hàng (D-87, T-53) | ✅ | `src/pages/ProductPage.jsx`, `src/styles/pages.css` | `src/pages/ProductPageV2.extra.test.jsx` |
| Giao diện | Trang Cửa hàng `/shop`, "Xem thêm" ở landing, navbar thu nhỏ khi cuộn (D-86, T-52) | ✅ | `src/pages/ShopPage.jsx`, `src/components/ProductCards.jsx`, `src/components/SiteHeader.jsx`, `server/routes/seo.js` | `src/pages/ShopPage.extra.test.jsx` |
| Giao diện | Giỏ hàng v2, tooltip giỏ trên navbar, bộ sưu tập một mạch, dashboard v2, chat Mây v2 (D-83, D-84, T-48) | ✅ | `src/pages/CartPage.jsx`, `src/cart/CartBubble.jsx`, `src/components/SiteHeader.jsx`, `src/may/MayChat.jsx`, `src/styles/pages.css` | `src/cart/Cart*.test.jsx`, `src/cart/CartBubble.extra.test.jsx`, `src/may/MayChatV2.extra.test.jsx` |
| Giao diện | Trang auth v2: sân khấu ảnh, thẻ kính, tab, hiện/ẩn mật khẩu (D-82, T-47) | ✅ | `src/pages/auth/AuthShell.jsx`, `src/components/Field.jsx`, `src/styles/App.css` | `src/pages/auth/AuthRedesign.extra.test.jsx` |
| Giao diện | Header/footer trang auth kính mờ phủ ảnh sân khấu (D-80, T-55) | ✅ | `src/components/LocaleLayout.jsx`, `src/styles/App.css` | `src/components/AuthGlass.extra.test.jsx`, `src/pages/AccountTheme.extra.test.jsx` | — |
| Giao diện | Ảnh riêng cho trang auth (D-81) | ✅ | `src/pages/auth/AuthShell.jsx`, `public/images/auth/*` | `src/pages/auth/AuthPhoto.extra.test.jsx` |
| Bảo mật | Auth production không cần Supabase Pro/Twilio (T-49): thư do server gửi, token đặt lại một lần, refresh token cookie HttpOnly (G-17), chặn mật khẩu đã lộ, CSRF Origin | ✅ | `server/mail/*`, `server/security/pwned.js`, `server/middleware/sessionCookie.js`, `server/routes/auth.js`, `server/adapters/*/auth.js`, `src/auth/AuthProvider.jsx`, `src/pages/auth/{ResetPassword,AuthCallback}Page.jsx` | `server/auth*.test.js`, `server/mail/*.test.js`, `server/security/*.test.js`, `server/middleware/sessionCookie.test.js`, `server/**/*.t49.extra.test.js`, `src/pages/auth/*.test.jsx` | G-52 (cấu hình Resend/Brevo + DNS) |
| Tài khoản | Quy tắc mật khẩu cơ bản + nhập lại mật khẩu mới (D-91); quên mật khẩu chỉ cho email đã đăng ký (D-92); admin/IT vào thẳng /admin (D-94) | ✅ | `src/lib/password.js`, `src/components/PasswordRules.jsx`, `src/pages/auth/{ResetPassword,ForgotPassword,Login,AuthCallback}Page.jsx`, `src/auth/landing.js`, `server/routes/auth.js` | `src/lib/password.test.js`, `server/passwordPolicy.test.js`, `src/pages/auth/PasswordConfirm.test.jsx`, `src/auth/landing.test.jsx` | G-65 (dò email, chấp nhận) |
| Bảo mật | Security headers, chống dò/spam, G-18, G-28 | ✅ | `server/middleware/{security,rateLimit}.js`, `server/routes/auth.js`, `server/monitoring/metrics.js` | `server/security.cache.extra.test.js`, `server/rateLimit.extra.test.js`, `server/it.extra.test.js` | G-17 (token ở localStorage) vẫn mở |
| Vận hành | Deploy Vercel (T-33) | 🟡 | `api/index.js`, `vercel.json`, `docs/knowledge/deploy-vercel.md` | `lamvi.vercel.app` chạy (200) nhưng bằng dữ liệu bộ nhớ | Chưa có bảng trên Supabase + biến `SUPABASE_*` ở Vercel (G-36); cron chưa kiểm chứng (G-47) |
| Vận hành | Dashboard IT kiểm tra thật Resend (T-54): khoá, tên miền gửi; payOS "đã cấu hình" | ✅ | `server/mail/mailer.js` (`ping`), `server/monitoring/health.js`, `src/it/ItDashboard.jsx` | `server/mail/mailer.test.js`, `server/it.extra.test.js` | Cần `MAIL_FROM` + `RESEND_API_KEY` ở Vercel |
| Vận hành | FR-IT-001…004 (dashboard IT) | ✅ | `server/routes/it.js`, `server/monitoring/*`, `src/it/*` | `server/it*.test.js`, `src/it/It*.test.jsx` | Cảnh báo chủ động (G-25) chờ Q-24 |
| Vận hành | Thông báo đơn hàng qua email Resend (§20, D-93): xác nhận, hết hạn thanh toán, đã gửi, huỷ, hoàn tiền; khung thư + banner + chân thư doanh nghiệp (`MAIL_*`) | ✅ | `server/orders/notify.js`, `server/mail/templates.js`, `scripts/gen_mail_banner.py`, `public/images/mail/banner.jpg` | `server/orderNotify.test.js`, `server/mail/layout.test.js` | Nhắc lời chúc, cảnh báo ngân sách Mây, đổi trả chưa làm (G-45); chưa thử trên hộp thư thật (G-66) |

## Việc có thể làm tiếp mà không bị chặn

1. **Chạy migration `20261005000010` trên Supabase TRƯỚC khi deploy** (G-55) rồi thử luồng lời chúc thật: tải media, quét QR, xác nhận, dịch (G-59, G-61).
5. **Đưa lên Supabase thật** (G-36): chạy migration 001→008 + seed, đặt biến môi trường, kiểm luồng đặt hàng thật.

## Còn chờ người dùng / bên ngoài

- Q-05 (giá lẻ đèn trong bộ Sum Vầy), Q-12, Q-20, Q-24, Q-25, Q-27, Q-29, Q-33, Q-35, Q-37, Q-38.
- `[LEGAL]` Q-40 (duyệt chính sách riêng tư/đổi trả), Q-36 (ảnh tư liệu CC0), I-15 (xoá lịch sử chat).
- Tài khoản payOS thật (`PAYOS_*`) và khoá GA (`GA_MEASUREMENT_ID`).
- Ảnh sản phẩm thật (G-33, G-23).

- Vercel Web Analytics (T-42): `@vercel/analytics` nhúng ở `src/main.jsx`, URL đã làm sạch. Cần bật Analytics trên dashboard Vercel.


| Đợt v0.37 | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Checkout transaction + cart consumption | ✅ code, chưa deploy | RPC/migration 013; checkoutAtomic.extra.test.js; Supabase checkout.extra.test.js; SQL PostgreSQL regressions | Chạy migration trước deploy |
| Ledger giữ kho và huỷ atomic | ✅ cho đơn mới; legacy một phần | stock_reserved, atomic_cancellation; HTTP + SQL rollback/concurrency | Đối soát đơn legacy NULL |
| Collections production 500 | 🟡 chẩn đoán/giảm lỗi thiếu schema | check-schema.js; lỗi 503; sản phẩm vẫn duyệt được | Cần quyền DB/log production, migration/content thật và xác minh deployment |
| Tạm tắt payOS | ✅ code | `server/main.js`: client payOS chỉ tạo khi `PAYOS_ENABLED=1`; mặc định null → chỉ COD (checkout `payos` trả 503) | Bật lại sau khi tìm ra nguyên nhân function crash |
| Sửa crash react-router trên Vercel | ✅ code, chưa xác minh deploy | `vercel.json` includeFiles thêm `node_modules/react-router{,-dom}/dist/**` | Xem log sau deploy; nếu còn thiếu module khác thì thêm tương tự |

| Đợt v0.41 (feedback 08/10, đợt 2) | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Lỗi thiếu schema → 503 `SCHEMA_OUTDATED`; gộp giỏ giữ giỏ local + thông báo (G-100) | ✅ code | `server/errors.js`, `src/cart/CartProvider.jsx`, `src/pages/CartPage.jsx`; `server/errors.test.js` | Chạy migration 016/017/019 trên production, xem log |
| Banner đồng ý cookie + GA Consent Mode v2 (D-102, G-101) | ✅ code | `src/analytics/consent.js`, `src/components/ConsentBanner.jsx`, `src/analytics/ga.js`; `ConsentBanner.test.jsx` | `[LEGAL]` Q-43 |
| payOS ẩn khi chưa cấu hình; trạng thái tổng "Cần xử lý"; kênh Mây mặc định (G-102) | ✅ code | `server/config.js`, `server/monitoring/health.js`, `src/pages/CheckoutPage.jsx`, `server/may/service.js`; `CheckoutPayos.test.jsx`, `server/it.test.js` | Khoá payOS, email + DNS (vận hành) |
| Phí ship công khai, lời chúc chữ trong checkout, tự điền hồ sơ, thanh mua/đặt hàng cố định, tour không tự bật, reveal hiển thị sẵn, gỡ đánh giá (G-103, D-103) | ✅ code | `ShippingNote.jsx`, `ProductPage.jsx`, `CheckoutPage.jsx`, `Reveal.jsx`, `May.jsx`; `MobileBars.test.jsx`, `RevealVisible.test.jsx`, `server/shippingPolicy.test.js` | 7.3, 7.6, 7.8 |
| Hiệu năng: LCP ưu tiên, font, khói mobile, cache API, region `sin1`, HSTS (G-104) | ✅ code | `Scene.jsx`, `index.html`, `vercel.json`, `server/routes/catalog.js`, `server/middleware/security.js` | Đo lại Lighthouse sau deploy; subset font, AVIF |
| Thông số sản phẩm (T-81, G-105) | ✅ code | migration `…021`, `server/domain/admin.js`, `ProductPage.jsx`, `ProductsPage.jsx`; `server/productSpecs.test.js`, `ProductTabs.test.jsx` | Chạy migration, nhập dữ liệu thật |
| Quản trị: khoá slug, không xoá sản phẩm có đơn, bỏ mã đặc tả khỏi UI, `/it/notifications` (G-106) | ✅ code | `server/routes/admin.js`, `notificationOperations.js`, `src/admin/*`; `server/admin.extra.test.js`, `AdminStrings.test.js` | 33.1, 33.3, 33.9–33.11 |

| Đợt v0.42 (đồng bộ tài liệu nhóm, D-104) | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Danh mục thật 5 đèn + bộ sưu tập đầu tiên + thông số + FAQ 9 câu (D-104, G-109, G-110, G-112) | ✅ code | `server/data/seed.js`, `supabase/seed.sql`, `scripts/gen-seed-sql.js` (cột `specs`); `server/realCatalog.test.js` | Giá thật, ảnh thật, cân nặng/bảo quản; ẩn demo cũ trên DB thật |
| QR chỉ ở thiệp cảm ơn, trang lời chúc luôn có nút video mẻ đèn (D-104) | ✅ code | `server/messages/service.js`, `src/pages/GiftPage.jsx`, i18n vi/en/zh; `messages.batchLink.test.js`, `GiftPage.test.jsx` | G-108: trang kể chuyện theo từng mẫu đèn |
| Nội dung trang chủ: nghệ nhân, quy trình, lookbook, số liệu (G-111, G-114) | ✅ code | `HomePage.jsx`, i18n; `ssr.design.extra.test.js`, `Motion.extra.test.jsx` | Ảnh nghệ nhân thật + đồng ý; duyệt bản en/zh |
| Test chạy trên danh mục demo (T-83) | ✅ | `server/data/demoCatalog.js`, `vitest.setup.js`, `server/adapters/memory/repo.js` | — |

| Đợt v0.43 (trang kể chuyện từng mẫu đèn, D-105, G-108) | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Cột `products.story` + admin nhập + API chi tiết + seed 5 câu chuyện vi/en/zh (T-89) | ✅ code, chưa chạy migration trên Supabase | migration `…0022`, `server/domain/{admin,catalog}.js`, `ProductsPage.jsx`; `server/lampStory.test.js`, `src/admin/ProductStory.test.jsx` | Chạy migration 022; duyệt nội dung/bản dịch |
| Trang lời chúc hiện câu chuyện trước lời chúc; tab "Câu chuyện" ở trang sản phẩm | ✅ code | `server/messages/service.js` (`lamps`), `LampStory.jsx`, `GiftPage.jsx`, `ProductPage.jsx`; `src/pages/LampStory.test.jsx` | Ảnh riêng từng mẫu (G-110) |
| Ảnh thương hiệu từ fanpage: logo → favicon/apple-touch-icon, ảnh bìa lưu `public/images/brand/` (G-116) | ✅ code | `index.html`, `vercel.json`, `public/*` | Logo vector gốc; ảnh sản phẩm gốc (fanpage chỉ cho ≤206 px khi chưa đăng nhập); xác nhận thông tin liên hệ (G-115) |

| Đợt v0.44 (D-106) | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Bảo vệ route phía client (T-85) | ✅ code | `src/auth/ProtectedRoute.jsx`, `AuthProvider.jsx` (`ready`), `routes.jsx`; `src/auth/ProtectedRoute.test.jsx` (21 test) | — |
| Ảnh fanpage vào web: logo, ảnh bìa, ảnh 5 đèn, og:image (T-86, G-116) | ✅ code | `Logo.jsx`, `HomePage.jsx`, `ProductImage.jsx`, `server/domain/photos.js`, `scripts/gen_og_from_cover.py`; `server/fanpagePhotos.test.js` | Ảnh gốc độ phân giải cao + xác nhận quyền dùng poster làm ảnh sản phẩm (G-110) |

| Đợt v0.45 (D-107) | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Bỏ chú thích nguồn ảnh; tách nền đèn (hero, lookbook, thẻ nhỏ) (T-87) | ✅ code | `scripts/gen_lamp_cutouts.py`, `photos.js`, `ProductImage.jsx`, `HomePage.jsx`; `fanpagePhotos.test.js`, `ProductImage.test.jsx` | Ảnh gốc/ảnh tách nền chuẩn (G-110) |

| Đợt v0.46 (D-108) | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Thiết kế lại trang bộ sưu tập: sân khấu + danh sách biên tập | ✅ code | `src/pages/CollectionPage.jsx`, `src/styles/gallery.css` (`.cp-*`); `src/pages/CollectionPage.test.jsx` | Ảnh gốc từng đèn (G-110) |

| Đợt v0.67 (D-121) | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Bảng màu theo brand guideline (T-92) | ✅ code | `src/index.css`, `App.css`, `pages.css`, `server/mail/layout.js`; `Palette.extra.test.jsx` | og:image, minh hoạ đèn/mẫu (G-119) |
| Font Cormorant Garamond | ✅ code | `src/main.jsx`, `index.html` | gỡ gói Fraunces |
| Video giới thiệu đầu trang chủ | ✅ code | `IntroFilm` ở `CraftFilms.jsx`, `HomePage.jsx`; `server/craftFilms.independent.test.js` | bản mobile nhẹ, video không phụ đề (G-119) |

| Đợt v0.68 (D-122) | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Gỡ hoạ tiết trang chủ, nền phẳng, nhịp section (T-93) | ✅ code | `HomePage.jsx`, `Scene.jsx`, cuối `pages.css`; test `ssr.*.extra`, `Folk.extra` đã cập nhật | trang con (shop, giỏ, đơn, tài khoản) |



| Đợt v0.69 (D-123) | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Carousel tự chạy | ✅ code | `Carousel.jsx`, `ProductCards.jsx`, `HomePage.jsx` | test riêng cho Carousel |
| Hero video đúng tỉ lệ + chữ bên dưới ở mobile | ✅ code | `IntroFilm`, cuối `pages.css`; `craftFilms.independent.test.js` | bản video nhẹ cho mobile |
| Hình minh hoạ trang con | ✅ code | `PageArt.jsx` | trang giỏ, đơn |
| Bỏ dấu gạch dài khỏi nội dung | ✅ code | i18n, seed, mail, Mây | |
| Thiết kế lại dashboard | 📝 đề xuất | `docs/knowledge/dashboard-ux.md` | PO duyệt, rồi triển khai |

| Đợt v0.70 (D-124) | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Admin: điều hướng nhóm + trang Hôm nay + đơn hàng tách đôi | ✅ code | `AdminLayout.jsx`, `OverviewPage.jsx`, `OrdersPage.jsx`, `useAdminCounts.js` | B3 đến B10 (dashboard-ux.md), endpoint tổng hợp |
| Phòng tranh tự chuyển + khung xem trước đèn | ✅ code | `FolkGallery.jsx`, `HoverPreview.jsx`, `HomePage.jsx` | |

| Đợt v0.71 (D-125) | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Responsive điện thoại 320 đến 430 px | ✅ code | cuối `pages.css`; script đo tràn và vùng chạm (16 trang x 4 cỡ) | iOS Safari thật, nằm ngang, tablet |

| Đợt v0.72 (D-126) | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Admin Đổi trả (B3) hai cột, video tự phát, hai nút quyết định | ✅ code | `ReturnsPage.jsx`, `returns.css` | test đang cập nhật |
| Hero dùng ảnh cover fanpage | ✅ code | `HomePage.jsx`, `public/images/brand/cover-*.webp` | |
| Trang `/welcome` (QR dán đèn), xoay ngang, dạng truyện kể dân gian (D-132, T-102) | ✅ code | `WelcomePage.jsx`, cuối `pages.css`; i18n `welcome.*`; video bản nhẹ 360p (T-103, `lib/filmSrc.js`) | PO/BA chốt G-120, đo lượt quét |

| Đợt v0.73 (D-127) | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Ảnh cover thay video đầu trang; hero đèn khôi phục | ✅ code | `IntroCover.jsx`, `HomePage.jsx` | |
| Dashboard khách A1 đến A3, A5 | ✅ code | `AccountPage.jsx`, cuối `pages.css` | sổ địa chỉ, video mẻ đèn theo đơn |

| Đợt v0.74 (D-128) | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Admin B4, B5, B6, B7, B9 theo bố cục `Split` | ✅ code | `Split.jsx`, `Coupons/Products/Collections/Batches/UsersPage.jsx` | test đang cập nhật |
| Admin B8 (Hỏi đáp, Mây), B10 (Analytics) | ⏳ chưa | | làm ở đợt sau |

| Đợt v0.75 (D-129) | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Admin Hỏi đáp (thứ tự, công tắc, chip) và Mây (tab, thanh lưu) | ✅ code | `FaqPage.jsx`, `MayConfigPage.jsx`; `FaqMay.test.jsx` | Analytics (B10), kéo thả bộ sưu tập |

| Đợt v0.76 (D-130) | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Admin Analytics theo kỳ + phễu; đổi thứ tự bộ sưu tập | ✅ code | `AnalyticsPage.jsx`, `gaRealtime.js`, `admin.js`; `gaPeriod.test.js`, `AnalyticsPeriod.test.jsx` | kiểm với GA thật (cần khoá service account) |

| Đợt v0.77 (D-131) | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| Landing: lớp họa tiết dân gian Việt | ✅ code | `Folk.jsx`, cuối `pages.css`; `Folk.test.jsx` | Marketing duyệt chữ lạc khoản; ảnh Đông Hồ thêm ở các mục khác |


| Prototype Phòng thư (2026-11-13) | Trạng thái | Code / kiểm tra | Còn lại |
|---|---|---|---|
| `/phong-thu`: phòng Three.js, thư chữ/video, bảy dịp, fallback 2D | ✅ prototype cục bộ | `src/letter-room/`; 49 test độc lập đạt; hướng dẫn `docs/phong-thu.md` | đối chiếu đèn thật, tích hợp QR sau, nghiệm thu iOS/GPU thật; quà giấy dùng DOM/CSS |

Phòng thư `feat/phong-thu`: xác nhận toàn repo 262 tệp / 4008 ca đạt, 2 bỏ qua; lint + build đạt. Chờ chọn cách phối hợp với bản `wishroom` trên master trước tích hợp.

| Phòng thư POV D-136 / T-105 | ✅ prototype nhánh riêng | Fade phòng → pulse đèn → tự nâng/mở bì vintage → giấy caro → chữ Itim; rounded geometry, PBR 512px, PMREM và soft contact shadow | Full 4011 đạt, 2 bỏ qua; cần Pinterest proxy và GPU thiết bị thật; chờ phối hợp master |

| D-137: game landscape 16:9 | ✅ code | OrientationGate, portrait overlay 80%, lazy WebGL, pause/resume phase/render, video pause | QA portrait → landscape → portrait → resume, test độc lập orientation |


### Phòng thư — cập nhật D-136 (2026-11-13)
Mở đầu POV Perspective, giữ nền Việt gen; sáu góc theo thao tác chủ động. Tách CameraRig/LetterReader/PaperSurprise; reducer khóa bước chuyển và kéo 40%. Bì vẫn trên bàn, giấy mới nâng lên; reader mở rộng. Dùng camera-controls MIT và bàn KayKit CC0 qua GLTFLoader, giữ stack/brand/ánh sáng. Không tích hợp bộ surfaceMaterials bị từ chối. Chi tiết triển khai/nguồn/QA: `docs/phong-thu.md`, `docs/art/model-sources.md`, `docs/qa/phong-thu/README.md`. Ghi chú này thay mô tả tự mở thư trước đó, không thay API QR/backend.


Cập nhật PO 2026-11-14 (điều chỉnh D-136): camera POV gần bàn hơn; cảnh bật đèn giữ nguyên camera, không cận công tắc. Sau đèn sáng, chạm vùng cảnh đưa bì từ bàn lên chính diện lơ lửng (vật thể di chuyển, camera đứng); kéo dùng mặt phẳng và trục local của bì. Nền gen modern-v4 thay bản rustic v3: cửa gỗ gọn, rèm sáng, tường kem, bàn sát góc phòng. Chụp đèn có đôi gà minh họa tự vẽ cảm hứng Đông Hồ; cần thay artwork thật. Nội dung thư reveal theo grapheme tiếng Việt, có hiện toàn bộ ngay và reduced motion; không tuyên bố thứ tự stroke của font là nét viết thật. Nguồn/prompt: docs/art/room-modern-v4.prompt.md.


### Phòng thư — yêu cầu PO 2026-11-14, vòng title/Đông Hồ/review (D-136, T-105)

`TitleInk.jsx` dùng các đường nét SVG tự vẽ cho “Gửi Linh,”: viết chậm ở giữa giấy, giữ một nhịp, dock góc trái rồi mới gọi ready để hiện body/video. Chờ cả clock tối thiểu và CSS transition kết thúc thực tế; pause khi quay dọc, reduced motion hoàn tất ngay. Tên động khác Linh dùng font Itim + mask reveal, chưa có stroke vector cho mọi tên. Không dùng font/mã Apple.

Thân thư hiện theo từ với alpha đồng đều, không cắt qua dấu tiếng Việt; có hiện toàn bộ. Đốm sáng DOM thưa hai bên giấy, không nhận pointer và ẩn khi giảm chuyển động. Gợi ý cuộn nằm dưới mặt giấy; dock compact thu nhỏ để đọc được nhiều dòng. `LamviWishes.jsx` + `wishes.css`: 21 câu nguyên bản do dự án biên tập, chia bảy dịp; người đọc tự bấm câu tiếp, không gán nhầm tác giả nổi tiếng.

Artwork đôi gà gen riêng: `docs/art/dong-ho-roosters-v5-source.png`, prompt cùng thư mục; runtime WebP alpha 1024×550 được compositing lên UV giấy trụ và emissive. Là minh họa lấy cảm hứng Đông Hồ, không phải scan tranh cổ hoặc artwork chính thức của LAMVI. Nâng/rút giấy theo trục local 0,9 đơn vị, bì trở về bàn trong lúc nâng thư; reader giữ nền đục. Góc bánh và cụm giấy được dọn sau review. API `letter/onExit/preview/afterLetter` giữ nguyên.

Đã có năm vòng reviewer UI khó tính dựa trên ảnh thực tế và sửa giữa các vòng. Xem `docs/qa/phong-thu/v5/README.md`, báo cáo từng vòng, frame có timestamp, clip và proof timing để phân biệt phần đã kiểm với giới hạn SwiftShader.


Cập nhật PO 2026-11-14 (font title và khởi động): title mọi tên chuyển sang font Dancing Script 400 self-host (Latin + Vietnamese, OFL), reveal bằng mask CSS, giữ center → dock → body và transition guard; bỏ đường nét SVG riêng Linh. Chặn toàn bộ scene/controls bằng visibility + inert + aria-busy khi chưa sẵn sàng; placeholder SSR và loader cùng nền đen. Chờ nền, model, artwork, sáu PBR maps và font; engine chỉ báo ready sau render frame hoàn chỉnh đầu tiên. Đã bỏ opacity !important khiến canvas hiện sớm. QA cố tình giữ request nền: sân khấu vẫn hidden/inert tới lúc tải xong; ảnh và result.json tại docs/qa/phong-thu/font-loading/.


## 2026-11-15 — Hợp nhất Phòng thư theo xác nhận PO
PO cho phép xử lý conflict và merge `feat/phong-thu` vào master. Giữ title font Dancing Script, ready gate/black loading, artwork gen và LAMVI quotes mới; giữ postscript ở reader/cảnh cuối, điều kiện dữ liệu bất ngờ thật từ master. Không đổi mặc định web 2D hoặc `/phong-thu/3d`, API/template/lamp, intro films, afterLetter và phong thư lẻ. Cập nhật dependency giữ Patrick Hand và canvas-confetti; không đổi deploy/schema. Xác minh tại docs/qa/phong-thu/merge-master/.

### Minh hoạ theo dịp — D-143 (2026-11-15)

Đã ghép bộ 7 tranh gốc AI chất giấy dó/gouache vào thiệp bất ngờ web 2D. Bánh kem hoa mơ với nến CSS thổi tắt được; các dịp còn lại có hình riêng, giữ nội dung cá nhân. WebP 480/960, ảnh 15–21 KB ở bản nhỏ, chỉ tải khi mở thiệp, có alt và khung cố định. Nguồn/prompt: `public/images/occasions/`. QA: 21 lượt reduced motion trên desktop/360/320 + sinh nhật motion mặc định 390 px; T-11 12/12, bộ phong thư cũ 91/91. Lint + client/SSR build đạt. Full regression: 4.330 đạt, 2 skipped; 1 ca đổi ngôn ngữ lỗi do assertion đọc DOM trong lúc chuyển trang. Đã sửa test chờ đúng nội dung (không đổi routing sản phẩm), review độc lập xác nhận giữ nguyên kỳ vọng; rerun toàn tệp Routing.extra đạt 26/26, không còn ca lỗi chưa xử lý.

### Trang /bvda — D-165 (2026-12-14)

QR → thư chào Hội đồng → video làng giấy dó rồi tranh Đông Hồ tự chiếu liền (một thẻ `<video>`, đổi `src` khi `ended`). Visual theo phong thư web (nền đêm ấm, giấy ivory, Dancing Script/Patrick Hand). File: `src/bvda/` (đặt ngoài `src/pages` vì quy tắc G-08 cấm chữ Việt trong JSX), route `/bvda` ở `src/routes.jsx`. Test: `src/bvda/BvdaPage.test.jsx`. Lời thư chính thức đã có (D-168).

### /bvda — hình dán Đông Hồ (D-166, 2026-12-14)

Thẻ QR có 2 sticker die-cut (`public/images/bvda/sticker-trau.webp` trên-trái, `sticker-ga.webp` (bé ôm gà trống) dưới-phải), CSS `.bvda-sticker*` trong `src/bvda/bvda.css`, có hiệu ứng dán vào và tôn trọng `prefers-reduced-motion`. Gỡ mặt trống đồng SVG. Đã đo 390×844, 360×640, 1280×800: sticker nằm trong màn hình, trang không cuộn.

### /bvda — video 1080p khi mạng tốt (D-167, 2026-12-14)

`public/videos/{tranh-dong-ho,lang-giay-do}-1080.mp4` (x264 CRF 25, tối đa 4 Mbps, 37 và 50 MB, dưới giới hạn 100 MB/tệp tĩnh của Vercel) phóng từ bản 720p bằng ffmpeg (`hqdn3d,deband,scale lanczos,cas,unsharp`). `CRAFT_FILMS.*.srcHd`; `pickFilmSrcHd`/`wantsHdFilm` trong `src/lib/filmSrc.js`; chỉ `src/bvda/BvdaPage.jsx` dùng. Test: `src/lib/filmSrc.test.jsx`.

### /bvda — nội dung thư chính thức (D-168, 2026-12-16)

`BVDA_LETTER` trong `src/bvda/BvdaPage.jsx` thay bằng lời cảm ơn Hội đồng do người dùng cung cấp (hai đoạn + "Trân trọng, / Tập thể LAMVI"). Đo 390×844, 360×640, 320×568, 667×375, 1280×800: thư vừa một màn hình, không cuộn. Giọng đọc OpenAI TTS đang thử mẫu (gpt-4o-mini-tts, tts-1-hd), chưa chọn giọng, chưa tích hợp.

### /bvda — thư mới và QR bấm được (D-169, 2026-12-19)

`BVDA_LETTER` thay bằng lời tri ân mới (lời chào + 3 đoạn + lời kết + ký tên). `Letter` tự đo và co cỡ chữ qua biến CSS `--fit` (tối thiểu 0,5) đến khi không tràn thẻ; chạy lại khi đổi cỡ màn hình và khi font tải xong. Đo 390×844, 360×640, 320×568, 667×375, 1280×800: nút nằm trong thẻ, trang không cuộn (320×568: `--fit` 0,76). QR có hiệu ứng hover/active/nhịp sáng; bấm QR đổi URL sang `?xem=1` và mở thư (kiểm bằng Playwright). Còn lại: nhãn "Hội đồng", giọng đọc theo thư mới.

### /bvda — giọng đọc thư (D-170, 2026-12-20)

`public/audio/bvda-letter.mp3` (+ `CREDITS.md` ghi cách tạo). `Letter` (`src/bvda/BvdaPage.jsx`): thẻ `<audio>`, trạng thái `voice` idle/playing/blocked; đang phát thì chữ theo `currentTime/duration` qua `WORD_MARKS` (trọng số độ dài từ + dấu câu + cuối đoạn); bị chặn thì chạy 275 ms/từ và nút "Nghe giọng đọc". Vòng co chữ `--fit` đo lại khi nút giọng đọc hiện, và dừng sớm nếu co chữ không giảm phần tràn (tránh chữ 50% vô ích ở màn ngang). Test: `src/bvda/BvdaPage.test.jsx` (5 test). Đo 5 cỡ: nút nằm trong thẻ, không cuộn.

- 2026-12-21 — D-171: giọng đọc /bvda đổi sang bản ghi giọng người thật (tin nhắn thoại), mốc chữ đo lại ở `src/bvda/voiceMarks.js`.
- 2026-12-21 — D-172: /bvda tự bật tiếng cho giọng đọc và video; bị trình duyệt chặn thì chạm lần đầu để bật.
- 2026-12-21 — D-173: /bvda chỉ chiếu video câu chuyện LAMVI (ba bản 1080/720/360).
- 2026-12-21 — D-174: màn bật đèn /bvda chạy đủ kể cả giảm chuyển động.
- 2026-12-21 — D-175: tên thư /bvda = "Tâm Tình của LAMVI".
- 2026-12-21 — D-176: bỏ thẻ kết /bvda.
- 2026-12-21 — D-177: tối ưu animation /bvda (chờ người dùng thử trên Windows).
- 2026-12-21 — D-178: đợt 2 tối ưu đèn bay /bvda (chờ thử lại trên Windows).
- 2026-12-21 — D-179: video dự phòng đèn bay /bvda đã dựng, chưa nối vào trang.
- 2026-12-23 — D-180: màn mở đầu /bvda.
- 2026-12-23 — D-181: màn mở đầu /bvda = ảnh slide nguyên bản.
- 2026-12-23 — D-182: slide mở đầu /bvda dựng HTML/SVG nét; chờ logo FPT chính thức.
- 2026-12-23 — D-183: ánh bạc cho chữ LAMVI ở slide mở đầu.
- 2026-12-23 — D-184: ánh bạc sáng hơn; logo FPT thật; chờ file logo chính thức.
- 2026-12-23 — D-185: logo bạc theo ảnh, nền be glow.
- 2026-12-23 — D-186: texture bạc cho logo.
- 2026-12-23 — D-187: căn logo LAMVI ngang FPT, tăng sáng.
