# Đặc tả nghiệp vụ — Web bán đèn giấy dó LAMVI

| Mục | Giá trị |
|---|---|
| Phiên bản | v1.11 (bản nháp) |
| Ngày | 2026-12-14 |
| Trạng thái | PO đã duyệt toàn bộ `[PROPOSAL]`/`[ASSUMPTION]` của v0.1 (D-41) và toàn bộ P0 còn lại ở v0.19 (D-68…D-77). Còn chờ PO: P1/P2 ở §30 và `[LEGAL]` Q-36 (ảnh tư liệu), I-15 (xoá lịch sử chat); giả định phát sinh gắn `[ASSUMPTION]` |
| Lịch sử | v1.28 (nhánh `feat/bvda-voice`): D-187 — logo LAMVI cao ngang logo FPT, bạc sáng hơn. v1.27 (nhánh `feat/bvda-voice`): D-186 — texture bạc cho logo LAMVI. v1.26 (nhánh `feat/bvda-voice`): D-185 — logo LAMVI bạc theo ảnh người dùng gửi, nền be full trang có glow ở màn mở đầu. v1.25 (nhánh `feat/bvda-voice`): D-184 — bạc sáng hơn trên ô nâu, logo FPT University là ảnh thật. v1.24 (nhánh `feat/bvda-voice`): D-183 — chữ LAMVI ở slide mở đầu có hiệu ứng ánh bạc. v1.23 (nhánh `feat/bvda-voice`): D-182 — dựng lại slide mở đầu `/bvda` bằng HTML/SVG cho nét. v1.22 (nhánh `feat/bvda-voice`): D-181 — màn mở đầu `/bvda` dùng nguyên ảnh slide. v1.21 (nhánh `feat/bvda-voice`): D-180 — màn mở đầu "mời ổn định chỗ ngồi" trước trang QR của `/bvda`. v1.20 (nhánh `feat/bvda-voice`): D-179 — video dự phòng chuỗi đèn bay của `/bvda`. v1.19 (nhánh `feat/bvda-voice`): D-178 — bỏ drop-shadow ở đèn bay trong `/bvda`. v1.18 (nhánh `feat/bvda-voice`): D-177 — tối ưu animation `/bvda` cho máy Windows. v1.17 (nhánh `feat/bvda-voice`): D-176 — bỏ thẻ "Xin cảm ơn Hội đồng" sau video. v1.16 (nhánh `feat/bvda-voice`): D-175 — đổi tên "Thư chào Hội đồng" thành "Tâm Tình của LAMVI". v1.15 (nhánh `feat/bvda-voice`): D-174 — màn bật đèn của `/bvda` luôn chạy đủ, kể cả khi bật giảm chuyển động. v1.14 (nhánh `feat/bvda-voice`): D-173 — `/bvda` chiếu một video "câu chuyện" của nhóm thay hai video cũ. v1.13 (nhánh `feat/bvda-voice`): D-172 — mọi phần có tiếng của `/bvda` tự bật tiếng. v1.12 (nhánh `feat/bvda-voice`): D-171 — thay giọng đọc bằng bản ghi giọng người thật do người dùng cung cấp. v1.11 (nhánh `feat/bvda-voice`): D-170 — giọng đọc thư cho `/bvda`. v1.10 (nhánh `feat/bvda-letter-v2`): D-169 — thư chính thức mới của `/bvda` (lời tri ân gửi thầy cô, gia đình, bạn bè), QR có dấu hiệu bấm được. v1.09 (nhánh `feat/bvda-letter-text`): D-168 — nội dung thư chính thức của `/bvda`. v1.08 (nhánh `feat/bvda-hd`): D-167 — `/bvda` dùng video 1080p khi mạng tốt. v1.07 (nhánh `feat/bvda-motif`): D-166 — hai hình dán tranh Đông Hồ ở góc trên-trái và dưới-phải thẻ QR của `/bvda`. v1.06 (nhánh `feat/bvda`): D-165 — trang `/bvda` (QR → thư chào Hội đồng → hai video giấy dó rồi Đông Hồ tự chiếu liền). v1.05 (nhánh `feat/letter-toggle-lines`): D-164 — bật/tắt dòng "Gửi …" đầu thư và khối lời kết + ký tên. v1.04 (nhánh `feat/letter-closing`): D-163 — ô chọn lời kết "Thương mến," / "Trân trọng,". v1.03 (nhánh `feat/letter-multi-lamps`): D-162 — tuỳ chọn thắp nhiều đèn (2–5 mẫu) xếp theo cung parabol. v1.02 (nhánh `feat/letter-outro`): D-161 — phần xem video thiết kế lại thành outro "Câu chuyện của LAMVI": màn lời dẫn → hai phim phát liền toàn màn hình → màn kết. v1.01 (nhánh `feat/letter-film-landscape`): D-160 — bấm video LAMVI trên điện thoại thì phát toàn màn hình nằm ngang. v1.00 (nhánh `feat/letter-films-card`): D-159 — hai video LAMVI chuyển từ cuối thư sang thẻ nổi "Xem tiếp câu chuyện của LAMVI", hiện 5 giây sau khi thư viết xong. v0.99 (nhánh `feat/letter-end-films`): D-158 — cuối lá thư web 2D có hai video LAMVI. v0.98 (sửa: chữ ký tiếng Anh "Best regards,"). v0.98 (nhánh `feat/letter-language`): D-157 — chọn **ngôn ngữ phong thư** (tiếng Việt / tiếng Anh / tiếng Trung) khi tạo thư. v0.97 (nhánh `fix/letter-no-cobrand`): D-156 — bỏ logo/tên doanh nghiệp cạnh chữ LAMVI ở đầu trang phong thư. v0.96 (nhánh `feat/letter-autoscroll`): D-155 — tờ thư tự cuộn theo dòng chữ đang hiện ra. v0.95 (nhánh `feat/letter-business`): D-153 — bỏ màn giới thiệu, mở QR là vào đèn luôn; D-154 — tuỳ chọn **thư doanh nghiệp có logo** để doanh nghiệp gửi tặng khách hàng. v0.94 (nhánh `ccr-f7654e08-wqcdp4`): D-151 — mọi đèn trong phong thư và thư dùng ảnh đèn catalog (kiểm toàn bộ, ghi quy tắc); banner thư dựng bằng năm ảnh đèn catalog, dashboard khách thay đèn vẽ bằng ảnh catalog (T-111, T-112). v0.93 (nhánh `feat/letter-only`): D-150 — tắt hai video mở đầu và hai nút video cuối thư, mở QR là vào màn giới thiệu LAMVI rồi tới lá thư; cho xem dọc màn hình (bỏ yêu cầu xoay ngang của D-146). v0.92 (nhánh `fix/letter-one-screen`): D-149 — mọi bước của phong thư (màn chào, giới thiệu, bật đèn, phong bì, đọc thư, điều bất ngờ) nằm gọn trong một chiều cao màn hình, trang không cuộn; lá thư cuộn bên trong khung; màn ngang đọc thư hai cột; bỏ câu "Phong thư chỉ mở khi điện thoại nằm ngang" ở lời nhắc xoay. v0.91 (nhánh `fix/intro-hint`): D-148 — thiết bị đã quét QR phong thư (bất kỳ thư nào) thì lần quét sau được "Bỏ qua" video giới thiệu; bố cục riêng cho điện thoại nằm ngang (đèn trái, lời mời/phong bì/lá thư phải); bỏ dòng gợi ý ở video đầu. v0.90 (nhánh `feat/letter-interlude`): D-147 — tên người nhận và người gửi của phong thư thành **tuỳ chọn** (vẫn lưu, xuất bản QR được); bỏ trống thì thư ghi "Gửi bạn," và chữ ký chỉ còn "Thương mến,". v0.89 (nhánh `feat/letter-interlude`): D-144, D-145, D-146 — màn "Cùng xem cách chiếc đèn được làm ra nhé" trước video, video toàn màn hình tự phát và tự nối tiếp; trang thư luôn yêu cầu xoay ngang điện thoại; D-144 — luồng QR: hai video → **màn "LAMVI đem đến cho bạn chiếc đèn giấy dó với trải nghiệm độc nhất"** → bật đèn + phong thư, có lời mời "Hãy cùng thắp sáng chiếc đèn của bạn"; đồng bộ font (Cormorant Garamond nghiêng cho tiêu đề, Dancing Script cho chữ viết tay, Be Vietnam Pro cho chữ giao diện). v0.88 (`feat/occasion-illustrations`): D-143 — bảy minh hoạ gốc theo dịp cho thiệp bất ngờ phong thư web 2D, tranh giấy dó tông ấm, ảnh responsive WebP; bánh sinh nhật dùng nến tương tác tách lớp. v0.87 (nhánh `feat/letter-standalone`): D-142 — admin tạo được **phong thư lẻ không cần đơn hàng** (`/admin/letters/new`), có ghi chú nội bộ, xuất bản/QR/gỡ/tạo QR mới như thư của đơn; thư viện QR liệt kê cả thư lẻ (kể cả nháp); migration `…0026`. v0.86 (nhánh `feat/phong-thu-web-main`): D-141 — phong thư **web 2D là bản chính** (thư mới và thư chưa chọn kiểu mở bằng web 2D; Phòng thư 3D chỉ khi admin chọn rõ, demo chuyển sang `/phong-thu/3d`, `/phong-thu` là demo web 2D); khi đọc thư có đốm sáng bay + sparkle quanh tờ thư; thân thư hiện kiểu viết tay (handwriting reveal); font viết tay có dấu tiếng Việt (Dancing Script, Patrick Hand); thư viện QR admin hiện kiểu + đèn. v0.85 (nhánh `feat/phong-thu-web`): D-140 — thêm kiểu phong thư **web 2D** (bấm bật đèn LAMVI, phong bì vintage trồi lên và mở, thư trồi ra, hiệu ứng theo dịp bằng canvas-confetti); admin chọn kiểu trải nghiệm + đèn cho từng thư; demo `/phong-thu/web`. v0.84 (nhánh `feat/phong-thu-room`): D-139 — đưa Phòng thư 3D bản mới nhất (`letter-room`, D-136/D-137) vào web: trang `/thu/<slug>` dùng căn phòng 3D sau hai video mở đầu, tiêu đề viết tay trong tờ thư caro, hai nút cuối thư; admin có mẫu lời chúc theo dịp và nút "Xem thử trong Phòng thư"; gỡ prototype `wishroom` (D-133), `/phong-thu` là bản demo `letter-room`; G-124 xong, G-121 cập nhật. v0.83 (nhánh `feat/phong-thu`): D-136, D-137 — Phòng thư POV, khung ngang. v0.82 (nhánh `feat/phong-thu-intro`): D-138 — bỏ subdomain (thay phần URL của D-135), phong thư chạy trên domain chính `/thu/<slug>#<token>`; mở đầu bằng 2 video LAMVI (xem hết mới vào phòng bật đèn), cuối thư có nút xem lại cách làm đèn và lịch sử văn hoá; G-122 bỏ. v0.81 (nhánh `feat/phong-thu-qr`): D-134, D-135 — phong thư riêng từng đơn do admin soạn toàn bộ (§21.10), xuất bản ra QR dẫn tới subdomain ngẫu nhiên riêng của đơn, thư viện QR để in lại đúng QR cũ; Q-14 chốt một phần, G-121 một phần, G-122…G-124 (T-106). v0.80 (nhánh `feat/phong-thu-lamvi`): D-133 — prototype "Phòng thư LAMVI" (§21.9), trải nghiệm 3D nhận lời chúc (đèn, phong bì, kéo thư, nét mực) + Cảnh E (bất ngờ theo dịp, đợt 1: sinh nhật/kỷ niệm/tặng bất chợt); dữ liệu mẫu cục bộ, chưa nối API thật (T-104). v0.79 (nhánh `ccr-f7654e08-wqcdp4`): bản video 360p nhẹ cho điện thoại và mạng chậm (T-103), cập nhật G-120; không có quyết định nghiệp vụ mới. v0.78 (nhánh `ccr-f7654e08-wqcdp4`): D-132 — `/welcome` làm lại theo hướng dân gian và dạng truyện kể (chương, ấn, tranh đóng khung, bốn đoạn kể). v0.77 (nhánh `ccr-f7654e08-wqcdp4`): D-131 — landing page thêm lớp họa tiết dân gian Việt. v0.76 (nhánh `ccr-f7654e08-wqcdp4`): D-130 — admin Analytics theo kỳ + phễu, đổi thứ tự bộ sưu tập; xong các tab admin của đề xuất dashboard. v0.75 (nhánh `ccr-f7654e08-wqcdp4`): D-129 — admin Hỏi đáp và Mây. v0.74 (nhánh `feat/admin-rest`): D-128 — admin: mã giảm giá, sản phẩm, bộ sưu tập, lô đèn, người dùng theo bố cục danh sách + ngăn bên phải; carousel 2 giây. v0.73 (nhánh `feat/customer-dashboard`): D-127 — dashboard khách thiết kế lại (việc cần làm, đơn hàng hai cột, lời chúc & video, đổi mật khẩu); ảnh cover thay video đầu trang, hero đèn khôi phục, cover chỉ xuất hiện một lần. v0.72 (nhánh `feat/welcome-returns`): D-126 — tab Đổi trả admin thiết kế lại, hero dùng ảnh cover fanpage, trang thông điệp `/welcome` cho QR dán trên đèn (thay D-104 một phần). v0.71 (nhánh `fix/mobile-responsive-2`): D-125 — responsive điện thoại đợt 4, kiểm ở 320, 360, 390, 430 px. v0.70 (nhánh `feat/admin-today`): D-124 — admin: điều hướng nhóm theo công việc, trang "Hôm nay", danh sách đơn có chip/tìm kiếm/chi tiết bên phải; phòng tranh thành sân khấu tự chuyển, khung xem trước phóng to ở lookbook. v0.69 (nhánh `feat/motion-carousel`): D-123 — hero video đúng tỉ lệ 16:9 (không phóng to), carousel tự chạy cho dải cuộn ngang, hình minh hoạ trang con, chuyển động nền, bỏ dấu gạch dài khỏi nội dung, thanh toán/đơn hàng/tài khoản theo ngôn ngữ biên tập; đề xuất dashboard mới ở `docs/knowledge/dashboard-ux.md`. v0.68 (nhánh `feat/calm-ui`): D-122 — đợt chống "AI slop": gỡ hoạ tiết trang trí, nền phẳng, nhịp section đều. v0.67 (nhánh `feat/brand-colors-intro-video`): D-121 — bảng màu theo brand guideline (Cream Ivory/Light Beige/Caramel/Warm Brown/Deep Brown, bỏ đỏ son và xanh chàm), font tiêu đề Cormorant Garamond, video giới thiệu (làng giấy dó) làm khối đầu trang chủ. v0.2 (nhánh `fix/web-copy-ba-spec`): sửa câu chữ web theo §31.3, đợt 1. v0.2 (nhánh `feat/foundation-web`): D-37…D-44, nền tảng (catalog, FAQ, i18n, tài khoản, trang QR lô). v0.3: gộp hai nhánh v0.2, D-45…D-48, admin sản phẩm/FAQ/lô. v0.4: D-49, D-50, SEO (SSR, hreflang, sitemap, JSON-LD). v0.5: D-51…D-54, vai trò IT + dashboard IT (sức khoẻ, số liệu API, bảo trì). v0.6: D-55…D-58, AI Mây (chat, FAQ offline, tour, cấu hình). v0.7: D-59…D-61, giỏ hàng. v0.8: gộp nhánh `feat/folk-art-redesign` (giao diện dân gian cổ + motion, bảng màu, phòng tranh ảnh tư liệu — Q-36 `[LEGAL]`, design rules — §31.4) và `docs/branding-guideline` vào `master`. v0.9: deploy Vercel (T-33), G-35, G-36. v0.10: D-62 — tên web và thương hiệu là LAMVI (nhánh `feat/brand-lamvi`). v0.11: D-63 — bỏ xác nhận email khi đăng ký; G-37…G-39 (nhánh `feat/signup-no-confirm`). v0.12: D-64 — dashboard tài khoản khách dạng tab dọc, phong cách thanh thoát (T-34) (nhánh `feat/account-dashboard`), G-40. v0.13: dashboard bo góc + minh hoạ; tab đơn hàng minh hoạ 4 công đoạn. v0.14: D-65 — dashboard kính mờ, nền mây khói + đèn trời khi vào trang, giao diện tối (nhánh `feat/account-glass`). v0.15: nền dashboard dùng ảnh thật CC0 thay hình tự vẽ. v0.16: D-66 — ảnh nền thật cho trang chủ và các trang công khai; dashboard mobile có thanh điều hướng đáy. v0.17: D-67 — PO duyệt I-14, OpenAI của Mây mặc định bật (nhánh `feat/may-openai-default`). v0.18: câu trả lời Mây là văn bản thuần, không link/URL; G-41 (nhánh `fix/may-links`). v0.19 (nhánh `feat/production-checkout-seo-ga`): PO chốt toàn bộ P0 còn lại → D-68…D-77. Giá niêm yết đã gồm VAT (D-68, thay D-03/D-50); checkout → thanh toán payOS/COD → đơn hàng → huỷ đơn (D-69, D-70, D-73, D-74, D-76); coupon đầy đủ (D-71); Google Analytics 4 không banner cookie (D-72); ảnh sản phẩm trong admin (D-77); SEO mức production (og:image, Organization/WebSite/Breadcrumb, cache CDN); security headers (T-37), chống dò/spam (T-38, G-20), G-18, G-28; admin đơn hàng và coupon. Khoảng trống mới: G-42…G-47. v0.20 (nhánh `feat/admin-ga-realtime`): báo cáo Google Analytics realtime trong admin (`/admin/analytics`), `[ASSUMPTION]` §23.3, G-50. v0.21 (nhánh `feat/auth-redesign-google`): D-78 — thêm đăng nhập/đăng ký bằng Google (OAuth trực tiếp, không dùng provider Google của Supabase); làm lại bố cục đăng nhập/đăng ký/quên/đặt lại mật khẩu; nút đăng xuất ở thanh điều hướng; G-51. v0.22 (nhánh `feat/ui-glass-transitions`): D-79 — bo góc toàn bộ component, kính mờ (glassmorphism) cho thẻ, hiệu ứng chuyển trang (T-45). v0.23 (nhánh `feat/header-glass-backgrounds`): D-80 — header kính mờ, header/footer riêng cho trang auth, nền auth trơn có quầng màu, ảnh phong cảnh phủ mảng navy (T-46). v0.24 (nhánh `feat/auth-photo`): D-81 — ảnh riêng cho trang auth (đèn lụa phản chiếu trên sông, Hội An), không dùng ảnh của landing. v0.25 (nhánh `feat/auth-redesign-v2`): D-82 — thiết kế lại trang auth: sân khấu ảnh toàn màn hình + thẻ kính, viên thuốc chuyển đăng nhập ↔ đăng ký, nút hiện/ẩn mật khẩu. v0.26 (nhánh `feat/cart-collection-may-dashboard`): D-83, D-84 — giỏ hàng thiết kế lại, bộ sưu tập một mạch (bỏ hai tab), huy hiệu + tooltip giỏ hàng trên navbar, dashboard và khung chat Mây thiết kế lại (T-48) v0.27: auth chuẩn production không cần Supabase Pro/Twilio — thư đặt lại mật khẩu do server gửi (Resend/Brevo), refresh token ở cookie HttpOnly, chặn mật khẩu đã lộ; G-17 xử lý, G-52…G-54, Q-39 (nhánh `feat/auth-production`). v0.28: D-85 — giữ D-63, không xác minh email khi đăng ký (chốt Q-39); G-37 là rủi ro được chấp nhận (nhánh `docs/q39-keep-d63`).. v0.29 (nhánh `feat/shop-navbar`): D-86 — trang Cửa hàng `/shop` riêng, mọi nút "xem đèn" dẫn tới đó, nút "Xem thêm" ở bộ sưu tập; thanh điều hướng luôn ghim đầu trang và thu nhỏ 20% dạng viên thuốc khi cuộn (T-52). v0.30 (nhánh `feat/product-detail-v2`): D-87 — trang chi tiết sản phẩm thiết kế lại theo phong cách Cửa hàng (T-53). v0.31 (nhánh `feat/gift-message-admin-users`): D-88…D-90 — lời chúc (chữ, giọng nói, video) và trang QR lời chúc (G-42), quản lý người dùng trong admin gồm khoá/mở khoá và đổi vai trò (G-19), dashboard IT kiểm tra thật Resend (T-54); G-55…G-64. v0.32 (nhánh `docs/glass-auth-header-footer`): header/footer trang auth kính mờ phủ ảnh sân khấu (thuộc D-80, T-55); không có quyết định nghiệp vụ mới. v0.33 (nhánh `feat/order-notifications`): D-91…D-94 — thông báo đơn hàng qua email Resend kèm banner/bố cục thư (Q-24, G-45), quy tắc mật khẩu cơ bản + ô nhập lại mật khẩu mới, "quên mật khẩu" chỉ cho email đã đăng ký, admin/IT đăng nhập vào thẳng `/admin`; G-65…G-67. v0.34 (nhánh `feat/mail-business-footer`): D-95 — thư giao dịch nâng cấp bố cục và chân thư doanh nghiệp chuẩn mực (T-56); G-68 v0.35 (nhánh `feat/may-orders-policy-audit`): D-96…D-98 — bộ sưu tập đèn (đèn lẻ trong bộ mua riêng được), gallery đèn + chăn Đông Hồ có mảnh ghép và phần thưởng cốt truyện, chính sách đổi trả (7 ngày từ DELIVERED); Mây tra đơn (FR-AI-004, G-29), trang Chính sách riêng tư và đổi trả (G-10), audit log cho sản phẩm/FAQ/lô (G-21), rollback đăng ký (G-38), nhật ký bảo trì (G-27); G-69…G-76 v0.36 (nhánh `feat/address-inventory`): D-99, D-100 — địa chỉ giao hàng chọn từ danh mục hành chính 2 cấp mới (tỉnh/thành → phường/xã, G-46), tồn kho theo số lượng từng sản phẩm (chốt Q-07, G-44); G-78…G-83 v0.40 (nhánh `feat/feedback-2026-10-08`): xử lý feedback kiểm thử 08/10 — chống sập (app dự phòng, trang lỗi thương hiệu, tệp tĩnh qua CDN), menu di động, trang Liên hệ, thông tin pháp lý + trang `/terms` `/shipping` `/payment`, chú thích đăng nhập từ checkout; D-101; G-94…G-99; Q-41, Q-42 v0.41 (nhánh `fix/feedback-2026-10-08`): xử lý tiếp feedback kiểm thử 08/10 — lỗi thiếu schema trả 503 + gộp giỏ giữ giỏ local, banner đồng ý cookie + GA Consent Mode v2 (D-102, thay D-72), ẩn payOS khi chưa cấu hình + trạng thái tổng "cần xử lý", thông số sản phẩm, phí ship công khai, thanh mua/đặt hàng cố định mobile, bỏ tour tự bật + gỡ đánh giá chưa xác thực + nội dung hiển thị sẵn (D-103), cache/region/LCP/font, khoá slug + không xoá sản phẩm đã có đơn; D-102, D-103; G-100…G-107; Q-43 v0.42 (nhánh `feat/sync-real-content`): đồng bộ web với tài liệu nhóm (Content Plan, báo cáo đồ án, nội dung tranh Đông Hồ) — D-104: danh mục thật 5 đèn của bộ sưu tập đầu tiên (giá tạm 1.400.000 đ `[ASSUMPTION]`), QR chỉ ở thiệp cảm ơn không khắc trên đèn (thay D-43 một phần), nghệ nhân/quy trình/lookbook/FAQ theo tài liệu nhóm, gỡ số liệu mẫu; bỏ Q-05 (không còn bộ set); G-108…G-114 v0.43 (nhánh `feat/lamp-story-pages`): trang kể chuyện theo từng mẫu đèn (G-108, D-105) — cột `products.story`, tab "Câu chuyện", trang lời chúc hiện câu chuyện trước lời chúc; ảnh/thông tin từ fanpage chính thức (logo làm favicon thay logo Vite; G-115, G-116) v0.66 (nhánh `feat/qr-video-slow-motion`): D-120 — video thật trong khung điện thoại mục QR, chuyển động cuộn chậm hơn. v0.65 (nhánh `feat/lamp-photo-lon-dan`): ảnh chụp thật cho Lợn Đàn — đủ 5/5 mẫu (G-110). v0.64 (nhánh `feat/lamp-photos-autoplay`): D-119 — video làng nghề tự phát (không tiếng) khi cuộn tới; ảnh chụp thật thay ảnh dựng bằng AI cho 4/5 mẫu đèn (G-110). v0.63 (nhánh `feat/craft-videos`): D-118 — video làng nghề tự host trên trang chủ: video tranh Đông Hồ thay chân dung minh hoạ ở khối Nghệ nhân, video làng giấy dó ở mục riêng `#films`; G-118. v0.64 (nhánh `fix/may-knowledge`): D-118 — Mây thú vị hơn, bớt cứng nhắc (vẫn giữ luật an toàn). v0.63 (nhánh `fix/may-knowledge`): Mây trả lời "chưa biết" quá nhiều — thêm hàm `get_policies` (giao hàng, thanh toán, đổi trả, cách đặt) và thử lại một lần khi câu trả lời đầu bị chặn; G-118. v0.62 (nhánh `feat/mobile-ux3`): D-117 — giao diện điện thoại đợt 3 (số liệu một hàng, quy trình/hỏi đáp gọn). v0.61 (nhánh `feat/mobile-ux2`): D-116 — giao diện điện thoại đợt 2 (trang chủ gọn hơn, thẻ sản phẩm vuốt ngang, nút mua lên trước mô tả, giỏ hàng gọn). v0.60 (nhánh `feat/mobile-ux`): D-115 — thiết kế lại giao diện điện thoại đợt 1 (thanh điều hướng đáy, vùng chạm ≥ 44 px, chân trang gọn, ẩn Mây nổi ở trang auth). v0.59 (nhánh `feat/admin-order-status`): D-114 — admin chuyển trạng thái đơn thủ công, nhảy cóc về phía trước, đơn COD giao xong tự ghi nhận đã thu tiền, nút "Đã thu tiền COD". v0.58 (nhánh `fix/hero-images`): ảnh nền banner landing có bản 2560 px, lớp khói nâng gấp đôi (G-116). v0.57 (nhánh `fix/lamp-hero-no-garbled-text`): ảnh chính 5 đèn dựng lại 1200 px, bỏ chữ poster bị méo (G-116). v0.56 (nhánh `feat/checkout-cod-only`): D-113 — tạm thời chỉ COD, không thanh toán trước; đơn tặng cũng COD; ẩn payOS khỏi checkout; migration `…0024`. v0.55 (nhánh `feat/seal-brown`): D-112 — ấn triện đổi từ đỏ son sang nâu be. v0.54 (nhánh `feat/image-enhance`): nâng chất lượng ảnh (ảnh đèn 824 px, tách nền cao 1000 px, logo 400 px, ảnh nền phong cảnh 1280/1920 px) bằng Real-ESRGAN; G-110/G-116 cập nhật. v0.53 (nhánh `feat/cover-fullhd`): ảnh bìa full HD 1672×800 thay bản 960 px (G-116). v0.52 (nhánh `docs/contact-info-d111`): D-111 — PO xác nhận thông tin liên hệ in trên banner; G-115 xử lý một phần. v0.51 (nhánh `feat/may-mascot`): mascot Mây (7 tư thế) thay hình mây SVG; G-117. v0.50 (nhánh `feat/logo-vector`): logotype vector chuẩn thay logo tròn ở thanh điều hướng (G-116); không có quyết định nghiệp vụ mới. v0.49 (nhánh `feat/price-contact-email`): D-110 — giá 1.499.000 đ, email lamvi6886@gmail.com; G-109 xong, G-115 một phần. v0.48 (nhánh `feat/returns-retention`): D-109 — chốt video đổi trả tối đa 50 MB, lưu 90 ngày sau khi xử lý xong, tự xoá bằng cron (migration `…0023`). v0.47 (nhánh `feat/returns-maintenance-authmenu`): menu di động riêng cho header đăng nhập/đăng ký, giao diện nhật ký bảo trì `/it` (G-27 xong); không có quyết định nghiệp vụ mới. v0.46 (nhánh `feat/collection-page-redesign`): D-108 — thiết kế lại trang bộ sưu tập. v0.45 (nhánh `feat/lamp-cutouts-no-captions`): D-107 — bỏ chú thích nguồn ảnh fanpage; tách nền ảnh đèn / ảnh phủ khung. v0.44 (nhánh `feat/protected-routes-fanpage-images`): D-106 — bảo vệ route phía client (`ProtectedRoute`/`GuestRoute`, §5.2b); đưa ảnh fanpage vào web — logo chính thức thay con dấu chữ, ảnh 5 đèn làm ảnh mặc định, ảnh bìa ở mục Di sản và ảnh chia sẻ (G-116) |
| Phạm vi | **Chỉ hệ thống web** (storefront, tài khoản, trang QR, AI Mây, admin). Vận hành xưởng, kho, vận chuyển nằm ngoài phạm vi (D-34). |

**Quy ước nhãn**

| Nhãn | Ý nghĩa |
|---|---|
| `[CONFIRMED]` | Khách hàng/PO đã xác nhận (có mã quyết định D-xx ở Phụ lục A) |
| `[DERIVED]` | Suy ra trực tiếp từ yêu cầu đã xác nhận |
| `[ASSUMPTION]` | Giả định phát sinh (BA hoặc khi code) — cần PO duyệt. Mọi giả định của v0.1 đã được duyệt ở D-41 |
| `[PROPOSAL]` | Đề xuất của BA theo yêu cầu của PO (ví dụ D-31). Mọi đề xuất của v0.1 đã được duyệt ở D-41 |
| `[BA DECISION REQUIRED]` | Chưa có quyết định — không được tự hiện thực theo cách hiểu riêng |
| `[LEGAL]` | Cần pháp chế/kế toán xác nhận |

---

## 1. Tóm tắt

MỘC là web **B2C** bán đèn giấy dó thủ công tại Việt Nam, định vị là **quà tặng kể chuyện**. Ngoài bán hàng thông thường, web có ba năng lực khác biệt:

1. **Lời chúc gắn QR**: người mua ghi lời chúc (chữ, giọng nói, video). Người nhận quét QR trên thiệp cảm ơn để xem. Chữ lưu vĩnh viễn; giọng nói/video lưu 30 ngày kể từ khi người nhận xác nhận đã nhận quà.
2. **Video hành trình mẻ đèn** (D-104: không còn QR khắc trên đèn — mở từ thiệp cảm ơn và Gallery): video quá trình làm của **lô** đèn, lưu vĩnh viễn.
3. **AI mascot "Mây"** (OpenAI): dẫn tour web, trả lời FAQ, tra tình trạng đơn — chỉ dùng dữ liệu thật từ DB.

Web có 3 ngôn ngữ (vi, en, zh-Hans), SEO, Google Analytics, admin quản lý coupon. Thanh toán qua **payOS** hoặc **COD**. **Bắt buộc có tài khoản để đặt hàng.** Chỉ giao trong nước, tiền tệ VND.

**Hiện trạng repo (v0.19)**: React + Vite frontend, backend Express + Supabase. Đã có: catalog và FAQ từ DB (kèm ảnh sản phẩm), đa ngôn ngữ vi/en/zh, tài khoản (đăng ký/đăng nhập/quên & đổi mật khẩu/hồ sơ), trang QR lô đèn, admin (sản phẩm, ảnh sản phẩm, FAQ, lô & video lô, **đơn hàng**, **coupon**), SEO (SSR, hreflang, sitemap, og:image, JSON-LD Organization/WebSite/Product/Breadcrumb), **Google Analytics 4**, vai trò IT + dashboard IT, AI Mây, giỏ hàng, **checkout → thanh toán payOS/COD → đơn hàng → huỷ đơn**, security headers + chống dò/spam. Luồng đổi trả (FR-RET-001/002) đã có giao diện khách + admin nhưng đang tắt bằng `RETURNS_VIDEO_MAX_MB=0` chờ PO chốt dung lượng/lưu trữ video (xem §31, G-75). v0.35 thêm: Mây tra đơn, chính sách riêng tư/đổi trả, bộ sưu tập, gallery + chăn Đông Hồ.

---

## 2. Phạm vi

### 2.1 Trong phạm vi

| Nhóm | Nội dung |
|---|---|
| Storefront | Trang chủ, danh sách/chi tiết sản phẩm, giỏ hàng, checkout, FAQ, chính sách |
| Tài khoản | Đăng ký, đăng nhập, quản lý đơn, soạn/sửa lời chúc, lịch sử chat Mây |
| Lời chúc & QR | Trang QR lời chúc (private), trang QR lô đèn (public), dịch tự động |
| AI Mây | Tour, FAQ, tra đơn, xử lý lỗi và hạn mức |
| Thanh toán | payOS, COD |
| Admin | Sản phẩm, đơn hàng (cập nhật trạng thái), lô & video lô, coupon, FAQ, cấu hình Mây, đổi trả |
| Nền tảng | Đa ngôn ngữ vi/en/zh-Hans, SEO, Google Analytics |

### 2.2 Ngoài phạm vi

| Nội dung | Lý do |
|---|---|
| Quy trình sản xuất, công suất xưởng, quay/dựng video lô | D-34 — vận hành |
| Tích hợp API hãng vận chuyển, in vận đơn | D-34 — admin cập nhật trạng thái thủ công `[CONFIRMED]` D-41 |
| Bán/giao quốc tế, đa tiền tệ | D-32 |
| Đánh giá sản phẩm do khách viết | Chưa được yêu cầu |
| Marketplace/nhiều người bán | D-33 (B2C) |

---

## 3. Actor & phân quyền

### 3.1 Actor

| Actor | Mô tả | Cần tài khoản |
|---|---|---|
| Khách vãng lai | Xem web, chat Mây giới hạn | Không |
| Khách hàng (người mua) | Đặt hàng, soạn lời chúc, theo dõi đơn | **Có** (D-36) |
| Người nhận | Người quét QR thiệp để xem lời chúc; có thể trùng người mua | Không `[DERIVED]` từ C-09 (không cần cài app) |
| Người xem video lô | Bất kỳ ai có link `/lo/<mã lô>` (từ trang lời chúc, Gallery, tem/thiệp in mã lô) | Không |
| Admin | Quản trị nội dung (sản phẩm, FAQ, lô…) tại `/admin` | Có |
| IT | Vận hành kỹ thuật: sức khoẻ hệ thống, số liệu API, chế độ bảo trì tại `/it`; có cả quyền Admin (D-51) | Có |
| Mây (hệ thống AI) | Actor hệ thống, chỉ đọc | — |
| payOS | Cổng thanh toán bên ngoài | — |
| OpenAI | Dịch vụ AI bên ngoài | — |

Vai trò lưu ở hồ sơ: `customer` / `admin` / `it` (D-38, sửa bởi D-51). Một vai trò Admin duy nhất cho nội dung (D-38); vai trò IT có cả quyền Admin và thêm dashboard IT; Admin không vào được dashboard IT (D-51). Khách không tự đổi được vai trò; vai trò cấp bằng tay trong Supabase `[DERIVED]`.

### 3.2 Ma trận quyền

| Actor | Đối tượng | Tạo | Xem | Sửa | Xóa/Hủy |
|---|---|:-:|:-:|:-:|:-:|
| Khách vãng lai | Sản phẩm | – | ✓ | – | – |
| Khách vãng lai | Giỏ hàng (lưu trình duyệt) | ✓ | ✓ | ✓ | ✓ (D-59) |
| Khách hàng | Giỏ hàng của mình (lưu server) | ✓ | ✓ | ✓ | ✓ |
| Khách hàng | Đơn của mình | ✓ | ✓ | – | Hủy trước SHIPPED |
| Khách hàng | Lời chúc của đơn mình | ✓ | ✓ | Theo BR-MSG-001/008 | `[BA DECISION REQUIRED]` |
| Khách hàng | Yêu cầu đổi trả | ✓ | ✓ | – | – |
| Khách hàng | Lịch sử chat của mình | (tự sinh) | ✓ | – | `[LEGAL]` I-15 |
| Người nhận | Lời chúc (qua token QR) | – | ✓ | – | – |
| Admin | Sản phẩm, lô, FAQ, coupon | ✓ | ✓ | ✓ | ✓ |
| Admin | Đơn hàng | – | ✓ | Trạng thái | Hủy |
| IT | Mọi quyền của Admin | ✓ | ✓ | ✓ | ✓ |
| IT | Sức khoẻ hệ thống, số liệu API, lỗi 5xx | – | ✓ | – | – |
| IT | Chế độ bảo trì | – | ✓ | Bật/tắt | – |
| Admin | Lời chúc của khách | – | `[BA DECISION REQUIRED]` Q-14 | – | – |
| Mây | Sản phẩm, FAQ, chính sách | – | ✓ | – | – |
| Mây | Đơn hàng | – | Chỉ đơn đã xác thực (BR-AI-002) | – | – |

---

## 4. Mục tiêu kinh doanh

| ID | Mục tiêu | Ghi chú |
|---|---|---|
| BG-01 | Bán đèn trực tuyến cho khách lẻ trong nước | D-33 |
| BG-02 | Khác biệt hóa bằng trải nghiệm quà tặng kể chuyện (lời chúc + QR) | C-03…C-09 |
| BG-03 | Giảm tải hỗ trợ khách bằng AI Mây (FAQ, tra đơn) | D-15 |
| BG-04 | Thu hút khách qua tìm kiếm tự nhiên và đo lường hành vi | D-05 |
| BG-05 | Phục vụ người đọc tiếng Anh, tiếng Trung tại Việt Nam | FR-I18N-001, D-32 |

Không có chỉ số mục tiêu (KPI) định lượng — `[BA DECISION REQUIRED]` nếu cần.

---

## 5. Yêu cầu chức năng

### 5.1 Catalog
| ID | Yêu cầu | Nguồn |
|---|---|---|
| FR-CAT-001 | Hiển thị danh sách và chi tiết sản phẩm | C-01 |
| FR-CAT-002 | Bán bộ Sum Vầy và bán lẻ từng đèn thuộc bộ | D-08 |
| FR-CAT-003 | Hiển thị giá chưa VAT kèm chú thích | D-03 |
| FR-CAT-004 | Admin quản lý sản phẩm (tạo, sửa, ẩn) và nội dung 3 ngôn ngữ | `[DERIVED]` |

### 5.2 Tài khoản
| ID | Yêu cầu | Nguồn |
|---|---|---|
| FR-ACC-001 | Đăng ký, đăng nhập, đăng xuất, quên mật khẩu — bằng **email + mật khẩu** hoặc **Google** | D-36, D-42, D-78 |
| FR-ACC-002 | Xem danh sách và chi tiết đơn của mình, gồm công đoạn hiện tại | C-11 |
| FR-ACC-003 | Soạn, sửa lời chúc của đơn trong dashboard | C-08, D-13 |
| FR-ACC-004 | Xem lịch sử chat với Mây | D-19 |

**Quy tắc tài khoản (v0.2)**

- Đăng nhập bằng email + mật khẩu (D-42) hoặc bằng tài khoản Google (D-78): email Google đã xác minh khớp email tài khoản có sẵn thì vào cùng tài khoản đó; chưa có thì tạo tài khoản mới (hồ sơ lấy tên từ Google). SĐT không dùng để đăng nhập; chỉ lưu trong hồ sơ, không bắt buộc (D-42).
- Hồ sơ gồm: họ tên (bắt buộc, ≤100 ký tự), SĐT, ngôn ngữ ưa thích (vi/en/zh), vai trò (D-38).
- Mật khẩu 8–72 ký tự và không quá 72 byte UTF-8 (giới hạn của Supabase) `[ASSUMPTION]`.
- SĐT hồ sơ phải là số di động Việt Nam (0/+84, đầu số 3/5/7/8/9), lưu dạng `0xxxxxxxxx` `[ASSUMPTION]`.
- Ngôn ngữ ưa thích mặc định = ngôn ngữ giao diện lúc đăng ký `[ASSUMPTION]`.
- **Không xác nhận email** khi đăng ký: tài khoản dùng được ngay, web tự đăng nhập sau khi đăng ký `[CONFIRMED]` D-63. Server tạo user đã xác nhận qua admin API nên không phụ thuộc cài đặt "Confirm email" của Supabase và không gửi thư.
- **"Quên mật khẩu" chỉ dành cho email đã đăng ký** `[CONFIRMED]` D-92: email chưa từng đăng ký → báo rõ **"Email này chưa đăng ký tài khoản LAMVI"** kèm link tạo tài khoản (API 404 `EMAIL_NOT_REGISTERED`), không tạo token, không gửi thư. Đánh đổi có chủ ý: ai cũng dò được một email có tài khoản hay không (G-65); giảm nhẹ bằng giới hạn 5 lần/giờ theo cả IP và email (G-20). Tài khoản tạo bằng Google (chưa có mật khẩu) vẫn dùng được để đặt mật khẩu. Lỗi hạ tầng (Auth/thư) không phải lỗi của khách: vẫn trả 202 và ghi log.
- **Đặt lại mật khẩu (T-49)**: thư do **server** gửi qua dịch vụ thư có gói miễn phí (Resend/Brevo), không dùng SMTP của Supabase (gói Free chỉ gửi tới thành viên nhóm, vài thư/giờ). Link chứa token dùng **một lần**, hiệu lực **1 giờ** `[ASSUMPTION]`, nằm trong fragment `#t=` (không vào log/Referer). Đặt lại xong thu hồi mọi phiên và gửi thư báo "mật khẩu đã đổi" `[ASSUMPTION]`; mật khẩu yếu không làm cháy token.
- **Không dùng SMS/OTP điện thoại** (không có Twilio): SĐT chỉ là thông tin liên hệ (D-42). Kênh xác thực duy nhất là email (thư) và Google.
- **Quy tắc mật khẩu cơ bản** `[CONFIRMED]` D-91 (đăng ký, đặt lại, đổi): tối thiểu **8 ký tự**, có **chữ thường, chữ HOA và chữ số** (chữ có dấu tiếng Việt tính là chữ), không bắt đầu/kết thúc bằng dấu cách, tối đa 72 byte (giới hạn bcrypt của Supabase). Đặt lại mật khẩu có ô **"Nhập lại mật khẩu mới"** phải khớp (kiểm ở trình duyệt và ở server — `PASSWORD_MISMATCH`); giao diện hiện danh sách quy tắc đạt/chưa theo từng phím. **Cố ý không khắt khe**: không chặn mật khẩu "phổ biến"/dãy dễ đoán, không bắt ký tự đặc biệt. Kiểm mật khẩu đã lộ (HIBP) giữ lại nhưng **mặc định tắt**, bật bằng `PWNED_CHECK=1` `[CONFIRMED]` D-91.
- **Phiên (T-49, thay T-10)**: refresh token chỉ ở cookie `HttpOnly; Secure; SameSite=Lax` (Path `/api/auth`, 30 ngày); trình duyệt giữ access token ngắn hạn. Refresh/đăng xuất kiểm Origin chống CSRF. Đăng xuất luôn xoá cookie kể cả khi access token đã hết hạn.
- Đổi/đặt lại mật khẩu được ghi `audit_log` (entity `account`, action `password_changed`) `[ASSUMPTION]`.
- Đăng ký bằng email đã tồn tại → báo "Email này đã được đăng ký" `[ASSUMPTION]` — chờ Q-35. Đăng ký lại email đã có không ghi đè hồ sơ đã có `[DERIVED]`.
- Lỗi mạng khi làm mới phiên không đăng xuất khách; chỉ đăng xuất khi phiên bị máy chủ từ chối `[DERIVED]`.
- Đăng xuất vô hiệu mọi phiên của tài khoản trên mọi thiết bị; đặt lại mật khẩu xong phải đăng nhập lại `[ASSUMPTION]`.
- Trang đăng nhập/đăng ký/quên mật khẩu/tài khoản đặt `noindex` `[DERIVED]` BR-SEO-001.

**Dashboard tài khoản (v0.12)**

- Trang `/account` là dashboard dạng ứng dụng: **không** có header/footer của trang giới thiệu; thanh bên (logo về trang chủ, đổi ngôn ngữ, tên + email, tab dọc, về cửa hàng, giỏ hàng, đăng xuất). Màn ≤960px: tab chuyển thành thanh ngang dính đầu trang `[CONFIRMED]` D-64.
- 4 tab: Tổng quan, Đơn hàng, Trò chuyện với Mây, Hồ sơ. Tab đang mở lưu ở `?tab=` (`orders`, `may`, `profile`; không có hoặc sai → Tổng quan) để tải lại, chia sẻ link và nút Back giữ đúng tab; điều hướng bàn phím theo WAI-ARIA tabs `[ASSUMPTION]`.
- Tổng quan: số liệu nhanh (số sản phẩm và tạm tính của giỏ — có chú thích đã gồm VAT theo BR-PRC-003; số đơn hàng và trạng thái đơn mới nhất; số câu đã hỏi Mây), 2 tin chat gần nhất, tóm tắt hồ sơ `[ASSUMPTION]`.
- Khi chưa có đơn hàng (FR-ACC-002 chưa làm), tab đơn hàng chỉ báo "sắp ra mắt" và liệt kê những gì sẽ có (công đoạn, lời chúc, mã vận đơn — FR-ACC-002/003, D-41); **không** hiển thị đơn mẫu `[ASSUMPTION]`. Câu "soạn và sửa lời chúc" chưa nói thời hạn vì còn chờ Q-08.
- Giao diện dashboard: kính mờ, nền dải mây khói lơ lửng, đèn trời bay lên một lượt mỗi khi vào trang; có **giao diện tối** `[CONFIRMED]` D-65. Giao diện tối chỉ áp dụng cho dashboard tài khoản (trang công khai giữ giao diện sáng), mặc định theo cài đặt thiết bị, lựa chọn lưu trên trình duyệt (không lưu vào hồ sơ) `[ASSUMPTION]`. Bật giảm chuyển động → không có đèn bay, khói đứng yên `[DERIVED]` NFR-A11Y-001.
- Nền và cảnh đầu trang dashboard dùng **ảnh thật** (trời sương, trời đêm đầy đèn trời, khói, đèn trời tách nền) giấy phép CC0 tìm qua Openverse — danh sách ở `public/images/dash/CREDITS.md`; không dùng Canva vì giấy phép Canva không cho dùng riêng lẻ phần tử ngoài thiết kế Canva `[ASSUMPTION]`. Ảnh là nền không khí, không phải ảnh sản phẩm.
- Dashboard trên điện thoại (≤640px): các tab là thanh điều hướng cố định ở đáy màn hình `[ASSUMPTION]`.
- Tab đơn hàng có phần minh hoạ 4 công đoạn (C-11), dùng lại câu chữ đã duyệt ở trang chủ (`process.*`); chỉ minh hoạ, không gắn với đơn nào `[ASSUMPTION]`.
- Lịch sử chat Mây chia theo ngày, kèm giờ từng tin, theo giờ Việt Nam (Asia/Ho_Chi_Minh) `[ASSUMPTION]`; "số câu đã hỏi Mây" chỉ đếm tin của khách trong 100 tin gần nhất mà API trả về `[ASSUMPTION]`.

### 5.2a Dashboard IT (v0.5)

| ID | Yêu cầu | Nguồn |
|---|---|---|
| FR-IT-001 | Vai trò IT truy cập `/it`; có cả quyền Admin | D-51 |
| FR-IT-002 | Sức khoẻ hệ thống: DB, Auth, Storage (kết nối được không, độ trễ); payOS, OpenAI (đã cấu hình chưa — không hiển thị khoá); thông tin máy chủ (phiên bản, uptime, bộ nhớ) | D-52 |
| FR-IT-003 | Số liệu API theo endpoint trong 1 giờ / 24 giờ / 7 ngày: số request, 4xx, 5xx, tỷ lệ lỗi 5xx, độ trễ p50/p95/max; lỗi 5xx gần đây | D-52 |
| FR-IT-004 | Bật/tắt chế độ bảo trì | D-52, D-54 |

**Quy tắc (v0.5)**

- Số liệu API lưu ở Supabase (D-53), gộp theo phút × method × endpoint × mã HTTP; endpoint ghi theo mẫu (vd `/api/products/:slug`), không ghi query string, body, token `[DERIVED]` NFR-PRV. Giữ 30 ngày `[ASSUMPTION]`. p50/p95 là ước lượng theo mốc 50/100/250/500/1000/2500 ms `[ASSUMPTION]`.
- Lỗi 5xx gần đây lưu thời điểm, endpoint, đường dẫn, mã, mã lỗi, thông điệp nội bộ (cắt 300 ký tự) — chỉ IT xem `[ASSUMPTION]`. Thông điệp nội bộ có thể chứa chi tiết DB; cần rà soát nếu `[LEGAL]` yêu cầu (G-28).
- Đường dẫn API không thuộc nhóm đã biết được gộp chung một nhãn `/api/*` để không lưu giá trị tuỳ ý từ URL `[DERIVED]`.
- Ghi số liệu vào DB lỗi → bỏ số liệu của lượt đó (mất tối đa 1 phút), không ảnh hưởng request của khách `[ASSUMPTION]`.
- Dashboard tự làm mới mỗi 30 giây; giao diện chỉ tiếng Việt (như admin, D-48) `[ASSUMPTION]`.
- Chế độ bảo trì (D-54): trang công khai trả HTTP 503 + trang bảo trì (3 ngôn ngữ) + `Retry-After`; API ghi (POST/PUT/PATCH/DELETE) trả 503 `MAINTENANCE`, trừ đăng nhập/làm mới phiên/đăng xuất và API IT; API đọc vẫn chạy; `/login`, `/admin`, `/it` vẫn vào được `[ASSUMPTION]` (để IT vào tắt bảo trì). Không đọc được cài đặt → coi như tắt (không chặn web), kể cả khi trước đó đang bật `[ASSUMPTION]`. Nhiều server đồng bộ trạng thái trong ≤15 giây `[ASSUMPTION]`.

### 5.2b Bảo vệ route phía client (v0.44, D-106)

Trước v0.44 mỗi trang tự kiểm tra đăng nhập (admin/IT chuyển hướng ở layout, checkout/đơn hàng bằng `useEffect`). Từ v0.44 `src/auth/ProtectedRoute.jsx` bảo vệ tập trung ở `src/routes.jsx`:

| Route | Quy tắc |
|---|---|
| `/account`, `/checkout`, `/don-hang/:code` (cả `/en`, `/zh`), `/admin/*`, `/it` | **Cần đăng nhập.** Chưa đăng nhập → `/login?next=<đường dẫn + query hiện tại>` (giữ tiền tố ngôn ngữ; admin/IT không có tiền tố — D-48), thay thế lịch sử. Quyền theo vai trò (admin/it) vẫn do `/me` + server kiểm ở mọi API (D-38) — trang tự hiện "không có quyền" |
| `/login`, `/register`, `/forgot-password` | **Chỉ dành cho khách** (`GuestRoute`): ai MỞ trang khi đã có phiên → chuyển tới `next` (chỉ đường dẫn nội bộ, chặn `//evil.com`, `https://…`) hoặc `/account`. Chỉ xét phiên có sẵn lúc vào trang; đăng nhập ngay trên trang vẫn do form xử lý (admin/IT về `/admin` — D-93). `/reset-password`, `/auth/callback` **không** bị chặn |
| `/cart`, `/shop`, `/products/*`, `/collections/*`, `/lo/:code`, `/qr/:token`, `/contact`, trang chính sách | **Công khai** (giỏ khách vãng lai vẫn dùng được — D-59; `/qr` bảo vệ bằng token — BR-QR-001) |
| Trạng thái chưa biết phiên | `AuthProvider` có cờ `ready` (phiên đã khôi phục từ localStorage sau hydrate). Khi `ready = false` (SSR/lần render đầu) route hiện "đang tải", **không** chuyển hướng và **không** lộ nội dung — tránh đá nhầm người đã đăng nhập về trang đăng nhập |
| Phía server | Không đổi: SSR trang riêng chỉ trả khung HTML + noindex (`src/seo/routes.js`, không phân biệt hoa/thường); mọi API riêng tư vẫn kiểm token/vai trò. Route guard chỉ là lớp trải nghiệm, **không** thay cho kiểm quyền ở server |

### 5.3 Giỏ hàng & checkout
| ID | Yêu cầu | Nguồn |
|---|---|---|
| FR-CART-001 | Thêm, sửa số lượng, xóa sản phẩm trong giỏ | `[DERIVED]` |
| FR-CHK-001 | Checkout chỉ cho khách đã đăng nhập | D-36 |
| FR-CHK-002 | Chọn loại đơn: Mua tặng / Mua cho mình | C-02 |
| FR-CHK-003 | Với đơn Mua cho mình: ô "Thêm lời chúc" | D-14 |
| FR-CHK-004 | Chọn người nhận hàng = bản thân / người khác; nhập địa chỉ + SĐT tương ứng | D-02 |
| FR-CHK-005 | Chọn ngôn ngữ trang QR cho người nhận (vi/en/zh-Hans) | D-24 |
| FR-CHK-006 | Nhập mã coupon | D-21 |
| FR-CHK-007 | Chọn phương thức thanh toán: payOS / COD | D-35 |
| FR-CHK-008 | Hiển thị bảng giá cuối: tạm tính, giảm giá, phí ship, VAT, tổng | D-03 |

### 5.4 Thanh toán & đơn hàng
| ID | Yêu cầu | Nguồn |
|---|---|---|
| FR-PAY-001 | Thanh toán qua payOS, xác nhận bằng webhook | D-35 |
| FR-PAY-002 | Thanh toán COD | D-35 |
| FR-ORD-001 | Khách hủy đơn khi trạng thái trước SHIPPED | D-06 |
| FR-ORD-002 | Admin cập nhật trạng thái đơn và công đoạn | `[DERIVED]` từ C-11, D-34 |
| FR-RET-001 | Khách gửi yêu cầu đổi trả kèm video khui hàng | D-07 |
| FR-RET-002 | Admin duyệt/từ chối yêu cầu đổi trả | `[DERIVED]` |

### 5.5 Lời chúc & QR
| ID | Yêu cầu | Nguồn |
|---|---|---|
| FR-MSG-001 | Lời chúc gồm chữ và/hoặc giọng nói và/hoặc video | C-06 |
| FR-QR-001 | Mỗi đơn có thiệp cảm ơn in Anh–Việt kèm QR đơn hàng | D-28 |
| FR-QR-002 | Trang QR lời chúc private, truy cập bằng token | D-09, I-01 |
| FR-QR-003 | Người nhận bấm "Tôi đã nhận được quà" trước khi xem lời chúc | D-26, I-19 `[CONFIRMED]` D-41 |
| FR-QR-004 | Nút "Tải về" cho giọng nói/video trước khi bị xóa | D-09 |
| FR-QR-005 | Nút "Dịch tự động" cho lời chúc chữ | D-27 |
| FR-QR-006 | Trang QR đèn hiển thị video của lô, lưu vĩnh viễn | D-01, D-10 |
| FR-QR-007 | Admin quản lý lô và video lô | `[DERIVED]` |

### 5.6 AI Mây
| ID | Yêu cầu | Nguồn |
|---|---|---|
| FR-AI-001 | Mascot Mây dạng nhân vật, chat bằng chữ | D-15 |
| FR-AI-002 | Tự bật tour dẫn khám phá web | D-30 |
| FR-AI-003 | Trả lời FAQ và thông tin sản phẩm từ DB | D-16 |
| FR-AI-004 | Tra tình trạng đơn | D-15, D-29 |
| FR-AI-005 | Thông báo lỗi theo phong cách Mây khi API lỗi / hết hạn mức | D-20, D-31 |
| FR-AI-006 | Lưu lịch sử chat của người đã đăng nhập | D-19 |
| FR-AI-007 | Admin cấu hình hạn mức và ngân sách | D-31 |

### 5.7 Coupon
| ID | Yêu cầu | Nguồn |
|---|---|---|
| FR-CPN-001 | Admin tạo, sửa, tắt coupon | D-21 |
| FR-CPN-002 | Hệ thống kiểm tra hợp lệ coupon khi áp dụng và khi đặt hàng | `[DERIVED]` |

### 5.8 Nền tảng
| ID | Yêu cầu | Nguồn |
|---|---|---|
| FR-I18N-001 | Giao diện và nội dung ở vi / en / zh-Hans | D-23 |
| FR-SEO-001 | Tối ưu SEO cho các trang công khai | D-05 |
| FR-GA-001 | Tích hợp Google Analytics | D-05 |

---

## 6. Yêu cầu phi chức năng

Không có chỉ số định lượng nào được cung cấp; các ô "Mục tiêu" để trống là `[BA DECISION REQUIRED]`.

| ID | Nhóm | Yêu cầu | Mục tiêu |
|---|---|---|---|
| NFR-SEC-001 | Bảo mật | Token QR lời chúc ngẫu nhiên, không đoán được, không chứa dữ liệu cá nhân dạng đọc được | Độ dài/entropy do tech lead chốt |
| NFR-SEC-002 | Bảo mật | Webhook payOS phải được xác minh chữ ký trước khi xử lý | — |
| NFR-SEC-003 | Bảo mật | Quyền truy cập dữ liệu của Mây do backend kiểm tra, không dựa vào prompt | — |
| NFR-PRV-001 | Riêng tư | Chỉ gửi sang OpenAI các trường cần thiết; không gửi địa chỉ, SĐT | I-14 `[CONFIRMED]` D-67 |
| NFR-PRV-002 | Riêng tư | Token QR và dữ liệu cá nhân không được gửi tới Google Analytics | — |
| NFR-PRV-003 | Riêng tư | Xóa giọng nói/video là xóa thật, gồm bản sao lưu và cache CDN | Thời gian xóa khỏi backup `[BA DECISION REQUIRED]` |
| NFR-AUD-001 | Kiểm toán | Ghi log thay đổi trạng thái đơn, coupon, hoàn tiền (ai, khi nào, giá trị cũ/mới) | — |
| NFR-A11Y-001 | Tiếp cận | Tour Mây tắt được; tôn trọng `prefers-reduced-motion` | — (trang công khai đã áp dụng cho mọi hiệu ứng từ v0.6, §31.4) |
| NFR-L10N-001 | Bản địa hóa | Thiếu bản dịch thì hiển thị tiếng Việt `[CONFIRMED]` D-41 | — |
| NFR-PERF-001 | Hiệu năng | Thời gian tải trang, thời gian phản hồi Mây | `[BA DECISION REQUIRED]` — trang công khai tạm dùng ngưỡng nội bộ ở §31.4 `[ASSUMPTION]` |
| NFR-AVL-001 | Sẵn sàng | Mây lỗi không được chặn duyệt web, giỏ hàng, checkout | — |
| NFR-OBS-001 | Quan sát | Theo dõi lỗi webhook, lỗi OpenAI, chi phí OpenAI theo ngày. v0.5: dashboard IT có số liệu API (request, lỗi, độ trễ theo endpoint) và lỗi 5xx gần đây; webhook/OpenAI chưa có vì chưa tích hợp (G-26) | — |

---

## 7. Mô hình miền

| Thực thể | Mục đích | Thuộc tính chính | Quan hệ | Vòng đời |
|---|---|---|---|---|
| User | Tài khoản khách/admin | email/SĐT, vai trò, ngôn ngữ ưa thích | 1-n Order, 1-n ChatSession | Active / bị khóa |
| Product | Mẫu đèn hoặc bộ | tên, mô tả (×3 ngôn ngữ), giá chưa VAT, trạng thái hiển thị, loại (đơn lẻ / bộ) | Bộ gồm n Product thành phần | Draft → Published → Hidden `[CONFIRMED]` D-41 |
| Cart / CartItem | Giỏ của user | product, số lượng | 1 User – 1 Cart | — |
| Order | Đơn hàng | mã đơn, loại đơn (tặng/tự mua), người nhận, địa chỉ, SĐT, ngôn ngữ QR, phương thức TT, snapshot giá, coupon, trạng thái, công đoạn | 1-n OrderItem, 0-1 GiftMessage, 1-n Payment, 0-n ReturnRequest | §16 |
| OrderItem | Dòng hàng | product, SL, đơn giá snapshot, giảm giá phân bổ, batch | n-1 Batch | — |
| GiftMessage | Lời chúc | text, audio?, video?, token QR, thời điểm xác nhận nhận quà, thời điểm hết hạn media, bản dịch cache | 1-1 Order | §21 |
| Batch | Lô sản xuất | mã lô, video, mã QR đèn | 1-n OrderItem | Created → Video published |
| Payment | Giao dịch | phương thức, số tiền, mã giao dịch payOS, trạng thái | n-1 Order | §15 |
| Coupon | Mã giảm giá | mã, loại, giá trị, thời gian hiệu lực, giới hạn | n-n Order (qua CouponRedemption) | Draft → Active → Inactive/Expired |
| ReturnRequest | Yêu cầu đổi trả | lý do, video khui hàng, dòng hàng, kết quả | n-1 Order | §18 |
| ChatSession / ChatMessage | Hội thoại với Mây | user (nếu có), nội dung, thời điểm | n-1 User | Lưu vĩnh viễn nếu có user (D-19) |
| FaqEntry | Nội dung FAQ | câu hỏi, trả lời ×3 ngôn ngữ | — | Mây đọc từ đây |
| MayConfig | Cấu hình Mây | hạn mức, ngân sách tháng, câu thông báo lỗi | — | — |

---

## 8. Quy trình nghiệp vụ chính

| ID | Quy trình | Mục |
|---|---|---|
| BP-01 | Duyệt web → giỏ hàng → checkout → thanh toán | §11–15 |
| BP-02 | Soạn/sửa lời chúc | §21 |
| BP-03 | Người nhận quét QR thiệp → xác nhận nhận quà → xem lời chúc | §21 |
| BP-04 | Quét QR đèn → xem video lô | §21 |
| BP-05 | Hủy đơn | §16 |
| BP-06 | Đổi trả | §18 |
| BP-07 | Chat với Mây / tour / tra đơn | §22 |
| BP-08 | Admin quản lý coupon | §14 |

---

## 9. Sản phẩm & catalog

- **Danh mục thật (v0.42, D-104)**: bộ sưu tập đầu tiên gồm 5 đèn lẻ — Thu Hoạch, Tứ Linh (Long, Lân, Quy, Phụng), Phúc Lộc Song Toàn, Gà Tam Dương Khai Thái, Lợn Đàn — lấy từ Content Plan của nhóm. Giá niêm yết **1.400.000 ₫ mỗi đèn, đã gồm VAT** `[ASSUMPTION]`: trung điểm khoảng giá dự kiến 1.300.000–1.500.000 ₫ của báo cáo đồ án (chưa phải giá đã kiểm chứng) — client chốt giá thật, admin đổi được. Thông số chung: thân đèn cao 20 cm, đường kính 12 cm; đế gỗ cao 5 cm, đường kính 12 cm; LED ánh sáng vàng ấm, cắm điện trực tiếp; giấy dó Dương Ổ – Phong Khê phủ điệp, artwork Đông Hồ. Cân nặng và cách bảo quản chưa có dữ liệu (để trống).
- Danh mục demo cũ (Đèn Nguyệt/Vọng/Tịnh, bộ Sum Vầy, Hội Làng, Đèn Xuân/Hạ/Thu/Đông) **không còn** trong seed thật; giữ ở `server/data/demoCatalog.js` chỉ để test (T-83). Bộ Sum Vầy và Q-05 không còn áp dụng; hiện chưa có gói "set" nên `kind = 'set'` chỉ còn là khả năng kỹ thuật (D-08, D-96).
  - `[BA DECISION REQUIRED]` Q-06: nếu sau này có gói bộ, trả lại một đèn trong bộ thì hoàn bao nhiêu (giá lẻ hay giá phân bổ từ giá bộ)?
- Nội dung sản phẩm (tên, mô tả, ảnh alt) có ở 3 ngôn ngữ.
- Trạng thái hiển thị: Draft / Published / Hidden `[CONFIRMED]` D-39. Chỉ Published được hiển thị và bán; Draft/Hidden trả "không tìm thấy" với khách và không được Mây giới thiệu.
- Admin tạo/sửa/ẩn/xoá sản phẩm tại `/admin` (FR-CAT-004). Sản phẩm mới mặc định là Draft `[ASSUMPTION]`. Tên tiếng Việt bắt buộc; slug gồm chữ thường không dấu, số, gạch nối; giá là số nguyên VND ≥ 0 `[ASSUMPTION]`.
- Xoá sản phẩm được phép (§3.2). Khi đã có đơn hàng, sản phẩm đã bán phải chuyển Hidden thay vì xoá `[ASSUMPTION]`.
- Tài khoản admin do người quản trị hệ thống cấp bằng cách đặt `role = 'admin'` trong bảng `profiles` của Supabase; web chưa có màn hình cấp quyền `[ASSUMPTION]`.
- Thẻ sản phẩm có nút thêm vào giỏ ("Tặng ngay" khi chọn Mua tặng, "Thêm vào giỏ" khi chọn Mua cho mình — cả hai chỉ thêm vào giỏ; loại đơn chọn ở checkout, FR-CHK-002) `[ASSUMPTION]`; tên sản phẩm dẫn tới trang chi tiết. Trang chi tiết có chọn số lượng + "Thêm vào giỏ".
- Mỗi đèn lẻ thêm vào giỏ riêng (FR-CAT-002); gói cả bộ chỉ có khi admin tạo sản phẩm `kind = 'set'`.

## 10. Tồn kho

Vận hành xưởng ngoài phạm vi (D-34). Ở tầng web chỉ cần một quyết định:

- ~~`[BA DECISION REQUIRED]` Q-07~~ — **đã chốt `[CONFIRMED]` D-100**: web quản lý tồn kho theo số lượng từng sản phẩm (v0.36).

| Chủ đề | Quy tắc |
|---|---|
| Dữ liệu | `products.stock`: **NULL = không theo dõi** (luôn đặt được, như trước — mọi sản phẩm hiện có giữ NULL khi nâng cấp), số nguyên ≥ 0 = còn bấy nhiêu, **0 = tạm hết hàng**. Đèn lẻ và gói bộ (`set`) có tồn kho **riêng, độc lập** (mua gói không trừ kho đèn lẻ và ngược lại) `[ASSUMPTION]` |
| Khi nào trừ | Lúc **tạo đơn** (cả COD lẫn payOS chờ thanh toán — giữ chỗ trong 15 phút). Nguyên tử cho cả đơn: một dòng thiếu thì không trừ dòng nào; hai khách tranh món cuối chỉ một người giữ được |
| Khi nào trả | Khách huỷ đơn, admin huỷ đơn, payOS hết hạn thanh toán, tạo đơn lỗi giữa chừng. **Không** trả kho khi đơn giao thất bại (`delivery_failed`) hay hoàn tiền sau giao — hàng đã rời xưởng, admin chỉnh tồn kho tay `[ASSUMPTION]` |
| Khách thấy | `inStock=false` → nút "Tạm hết hàng" (khoá) ở thẻ, trang chi tiết, trang bộ; `stockLeft` chỉ có khi còn 1–5 ("Chỉ còn n"), còn nhiều thì không lộ số `[ASSUMPTION]` ngưỡng 5 |
| Giỏ | Không thêm/gộp vượt tồn kho (409 `OUT_OF_STOCK`); giảm số lượng và xoá luôn được; kho giảm sau khi đã bỏ vào giỏ → dòng báo "Chỉ còn n", nút thanh toán khoá |
| Checkout | Giữ chỗ lỗi → 409 `OUT_OF_STOCK` kèm `details.slug`; giỏ, coupon và tồn kho không đổi |
| Admin | Ô **Tồn kho** ở form sản phẩm (để trống = không theo dõi), cột Tồn kho ở danh sách; mọi thay đổi vào `audit_log`. Chưa có cảnh báo sắp hết (G-79) |

## 11. Giỏ hàng

| Chủ đề | Quy tắc |
|---|---|
| Ai có giỏ | Khách vãng lai thêm vào giỏ được; giỏ lưu trình duyệt (chỉ mã sản phẩm + số lượng). Khi đăng nhập, gộp vào giỏ tài khoản: cộng số lượng (tối đa 10), bỏ sản phẩm không còn bán, xoá bản trình duyệt `[CONFIRMED]` D-59 |
| Giá trong giỏ | Luôn hiển thị **giá hiện hành**; giá được chốt (snapshot) tại thời điểm tạo đơn `[CONFIRMED]` D-41 |
| Sản phẩm bị ẩn khi đang trong giỏ | Hiện cảnh báo, không cho checkout dòng đó `[CONFIRMED]` D-41 |
| Số lượng tối đa mỗi dòng | **10** `[CONFIRMED]` D-60. Tối đa 50 dòng mỗi giỏ `[ASSUMPTION]` |
| Lưu giỏ | Giỏ của user đã đăng nhập lưu trên server, đồng bộ giữa các thiết bị `[CONFIRMED]` D-41 |
| Giá giỏ của vãng lai | Server tính lại từ mã sản phẩm + số lượng; không nhận giá từ trình duyệt `[DERIVED]` §12 |
| Tạm tính | Σ(giá hiện hành chưa VAT × số lượng) của dòng còn bán; ghi "Phí vận chuyển và VAT được tính ở bước thanh toán" (chờ Q-09, Q-11) `[ASSUMPTION]` |
| Nút Thanh toán (chưa có checkout) | Chưa đăng nhập → đăng nhập rồi quay lại giỏ, giỏ còn nguyên (US-001 AC-003); đã đăng nhập → báo "Thanh toán trực tuyến sẽ sớm ra mắt" `[CONFIRMED]` D-61 |
| Trang giỏ | `noindex` (BR-SEO-001); không SSR nội dung (phụ thuộc trình duyệt/phiên) `[DERIVED]` D-49 |
| Bảo trì (D-54) | Thêm/sửa/xoá giỏ trả 503; xem giỏ và tính giá giỏ vãng lai vẫn chạy `[ASSUMPTION]` . Người đã đăng nhập còn giỏ trình duyệt: gộp bị 503 thì vẫn hiện giỏ tài khoản, giữ giỏ trình duyệt để gộp lần sau `[ASSUMPTION]` |
| Sản phẩm nháp / ẩn trong giỏ vãng lai | Sản phẩm nháp bị bỏ khỏi giỏ (coi như không tồn tại, D-39); sản phẩm đã ẩn hiện "Sản phẩm không còn bán" **không kèm tên/ảnh** `[ASSUMPTION]` |
| Thêm sản phẩm không bán vào giỏ tài khoản | Sản phẩm không tồn tại, nháp hoặc đã ẩn mà chưa có trong giỏ → cùng lỗi 404 "không còn bán" (không dò được mã sản phẩm nháp); đã có trong giỏ thì chỉ được giảm/xoá `[ASSUMPTION]` |
| Giỏ trình duyệt quá dài | Trình duyệt gộp dòng trùng, tối đa 10 mỗi dòng, giữ 50 dòng đầu; phần thừa bị bỏ `[ASSUMPTION]` |

## 12. Checkout

```text
Giỏ hàng
→ Đăng nhập (bắt buộc)
→ Loại đơn (Tặng / Tự mua [+ ô Thêm lời chúc])
→ Người nhận hàng (Bản thân / Người khác) + địa chỉ + SĐT
→ Ngôn ngữ trang QR
→ Coupon (tùy chọn)
→ Tính giá
→ Phương thức thanh toán (payOS / COD)
→ Tạo đơn
→ Thanh toán (payOS) / Xác nhận (COD)
→ Trang cảm ơn → Soạn lời chúc (nếu có)
```

| Bước | Đầu vào | Kiểm tra | Lỗi |
|---|---|---|---|
| Đăng nhập | Phiên | Có phiên hợp lệ | Chuyển tới đăng nhập, quay lại checkout |
| Loại đơn | tặng / tự mua, cờ lời chúc | — | — |
| Người nhận | tên, SĐT, địa chỉ VN | SĐT hợp lệ định dạng VN; địa chỉ trong VN (D-32) | Báo lỗi tại trường |
| Ngôn ngữ QR | vi/en/zh-Hans | Chỉ hiện khi đơn có lời chúc `[CONFIRMED]` D-41 | — |
| Coupon | mã | BR-CPN-* | Báo lý do không hợp lệ |
| Tính giá | giỏ, coupon, người nhận | Tính lại phía server; không tin giá từ trình duyệt | — |
| Thanh toán | payOS / COD | BR-PAY-004 (COD và đơn giao người khác) | — |
| Tạo đơn | toàn bộ trên | Kiểm tra lại giá, coupon, trạng thái sản phẩm ngay lúc tạo | Nếu giá/coupon đổi: hiện bảng giá mới, yêu cầu xác nhận lại `[CONFIRMED]` D-41 |

**Thời điểm soạn lời chúc** `[CONFIRMED]` D-76: checkout **chỉ tích ô "Thêm lời chúc"** (đơn Mua tặng luôn có); khách soạn sau ở trang cảm ơn hoặc mục Đơn hàng trong tài khoản, tới hạn khoá theo BR-MSG-001/008. Tới hạn mà chưa soạn → in thiệp không có lời chúc, QR vẫn dẫn tới trang xem video mẻ đèn; có nhắc trước khi khoá.

## 13. Tính giá

**Mọi số tiền là giá ĐÃ gồm VAT** (D-68). VAT được tách ngược từ tổng để ghi trên hoá đơn.

```text
Tạm tính          = Σ (giá niêm yết đã gồm VAT × số lượng)
− Giảm giá coupon  (trừ vào tạm tính → cũng làm giảm cơ sở tính thuế, D-71)
+ Phí vận chuyển   (30.000đ; miễn phí khi tạm tính sau giảm giá ≥ 1.000.000đ — D-70)
= Tổng thanh toán  (đã gồm VAT)

VAT            = làm tròn(Tổng × 10% / 110%)   ← tách ngược, làm tròn MỘT lần ở tổng (D-69)
Phần chưa VAT  = Tổng − VAT
```

| Chủ đề | Quy tắc |
|---|---|
| Tiền tệ | VND, số nguyên đồng (D-32) |
| Làm tròn | VAT làm tròn nửa lên, **một lần duy nhất ở tổng đơn** `[CONFIRMED]` D-69 — không làm tròn theo từng dòng (tránh lệch cộng dồn) |
| Hiển thị giá | Giá niêm yết **đã gồm VAT**; mọi nơi hiện giá ghi rõ "đã gồm VAT" (BR-PRC-003) `[CONFIRMED]` D-68 |
| Thuế suất | 10%, tính trên **cả phí vận chuyển** `[CONFIRMED]` D-69. Sửa được ở cấu hình `app_settings.pricing` (không hard-code) |
| Phí vận chuyển | Đồng giá 30.000đ toàn quốc; miễn phí khi tạm tính **sau giảm giá** ≥ 1.000.000đ `[CONFIRMED]` D-70. `[ASSUMPTION]` ngưỡng xét sau coupon; `freeShippingFrom = 0` nghĩa là **tắt** miễn phí ship, không phải miễn phí mọi đơn |
| Giá thiệp/lời chúc | `[BA DECISION REQUIRED]` Q-12: miễn phí hay tính phí? Hiện hiện thực là **miễn phí** `[ASSUMPTION]` |
| Nguồn sự thật | Bảng giá do **một hàm duy nhất** ở server sinh ra (`server/domain/pricing.js` + `quoteCart`), dùng chung cho trang checkout và lúc tạo đơn — số khách thấy luôn bằng số ghi vào đơn `[DERIVED]` |

## 14. Coupon

Coupon được đưa vào phạm vi (D-21, thay D-04). Admin quản lý toàn bộ.

**Quy tắc hợp lệ tối thiểu** `[DERIVED]`:

```text
Coupon C hợp lệ cho đơn O khi:
  C.status = ACTIVE
  AND C.starts_at ≤ now < C.ends_at
  AND (C.usage_limit rỗng OR C.used_count < C.usage_limit)
  AND (C.per_user_limit rỗng OR số lần user đã dùng < C.per_user_limit)
  AND (C.min_order rỗng OR tạm_tính(O) ≥ C.min_order)
```

| # | Chủ đề | Quyết định |
|---|---|---|
| C-1 | Loại coupon | **3 loại**: giảm % (`percent`), giảm số tiền (`amount`), miễn phí ship (`free_shipping`) `[CONFIRMED]` D-71 |
| C-2 | Giảm trước hay sau VAT | **Trước VAT** `[CONFIRMED]` D-71. Vì giá niêm yết đã gồm VAT (D-68), điều này được hiện thực bằng cách trừ giảm giá vào tạm tính rồi mới tách VAT ngược từ tổng còn lại — phần giảm cũng làm giảm cơ sở tính thuế `[ASSUMPTION]` |
| C-3 | Phạm vi | Mặc định toàn đơn; **áp được cho một số sản phẩm cụ thể** (`product_ids`) `[CONFIRMED]` D-71. Không áp vào phí ship (loại `free_shipping` lo việc đó). `[ASSUMPTION]` `product_ids` rỗng = toàn đơn |
| C-4 | Mỗi đơn dùng tối đa mấy coupon? | **1** `[CONFIRMED]` D-41 |
| C-5 | Giới hạn lượt | Có **tổng lượt** (`usage_limit`) và **lượt mỗi khách** (`per_user_limit`, mặc định 1); để trống = không giới hạn `[CONFIRMED]` D-71 |
| C-6 | Mức giảm tối đa | Có, **chỉ cho loại %** (`max_discount`) `[CONFIRMED]` D-71 |
| C-8 | Huỷ đơn / đổi trả một phần | Huỷ đơn (và payOS hết hạn) **trả lại cả lượt tổng và lượt theo khách** `[CONFIRMED]` D-71. Đổi trả một phần: phân bổ giảm giá theo tỉ lệ giá trị dòng hàng |
| C-9 | Sửa/tắt coupon đang chạy | Kiểm tra lại lúc tạo đơn (BR-CPN-002) `[CONFIRMED]` D-41 |
| C-10 | Mây có được nhắc tới coupon không? | **Không** `[CONFIRMED]` D-41 (BR-AI-005) |

**Thời điểm tính là đã dùng coupon** `[CONFIRMED]` D-41: khi đơn được tạo thành công. Đơn payOS hết hạn thanh toán thì trả lại lượt dùng.

**Hiện thực (v0.19)**: bảng `coupons` + `coupon_redemptions`; lượt dùng tăng/trả **nguyên tử trong DB** (`claim_coupon` / `release_coupon`) để hai đơn đồng thời không vượt `usage_limit`. Quản lý ở `/admin/coupons`; coupon đã dùng không xoá được, chỉ tắt.

## 15. Thanh toán

Phương thức: **payOS** hoặc **COD** (D-35). `[CONFIRMED]` D-41 khách được chọn một trong hai ở mỗi đơn.

### 15.1 payOS

```text
Payment: PENDING → PAID
                 → EXPIRED   (quá hạn link thanh toán)
                 → CANCELLED (khách hủy trên trang payOS / hủy đơn)
PAID → REFUND_PENDING → REFUNDED
```

| Chủ đề | Quy tắc |
|---|---|
| Nguồn sự thật | **Webhook payOS (đã xác minh chữ ký)** là nguồn duy nhất để chuyển đơn sang CONFIRMED. Trang return URL chỉ để hiển thị, không cập nhật trạng thái. |
| Webhook trùng | Xử lý idempotent theo mã giao dịch; lần hai không đổi gì |
| Webhook đến chậm | Trang cảm ơn hiện "Đang chờ xác nhận thanh toán"; backend chủ động hỏi trạng thái payOS nếu quá thời gian `[CONFIRMED]` D-41 |
| Hạn link thanh toán | **15 phút** `[CONFIRMED]` D-73. Hết hạn → đơn CANCELLED, trả lượt coupon. Quét bằng lịch chạy ngoài (Vercel Cron 5 phút) **và** kiểm ngay khi khách mở đơn — serverless không có tiến trình nền `[DERIVED]` |
| Lấy lại link thanh toán | Khách lấy lại được link khi đơn còn PENDING_PAYMENT (lần tạo đơn gặp lỗi cổng, hoặc đã đóng tab payOS) `[DERIVED]` |
| Thanh toán sau khi đơn đã hết hạn/hủy | Ghi nhận PAID, gắn cờ cho admin **hoàn tiền thủ công** `[CONFIRMED]` D-41 |
| Số tiền nhận khác số tiền đơn | Không xác nhận đơn, gắn cờ cho admin `[CONFIRMED]` D-41 |
| Hoàn tiền | **Thủ công** `[CONFIRMED]` D-74: admin chuyển khoản qua ngân hàng rồi bấm "Đã hoàn tiền" ở `/admin/orders/:code`; thao tác được ghi nhật ký (NFR-AUD-001). Đơn huỷ khi đã trả tiền chuyển sang `refund_pending` |

Chi tiết API (tên trạng thái, cơ chế chữ ký, hạn link) theo tài liệu payOS — tech lead xác nhận.

### 15.2 COD

| Chủ đề | Quy tắc |
|---|---|
| Xác nhận đơn | Đơn COD chuyển CONFIRMED ngay khi tạo `[CONFIRMED]` D-41 |
| Ghi nhận thu tiền | Admin đánh dấu "Đã thu COD" khi giao thành công |
| Giao thất bại / từ chối nhận | Admin chuyển đơn sang DELIVERY_FAILED `[CONFIRMED]` D-41 — xử lý tiếp là vận hành |
| COD + giao cho người khác (quà) | **Chặn COD** khi người nhận là người khác (BR-PAY-004) `[CONFIRMED]` D-41 — **chỉ khi có thanh toán online để thay thế**; từ D-113 (payOS tắt) đơn tặng dùng COD được |
| Giới hạn giá trị COD | `[BA DECISION REQUIRED]` — hiện **chưa giới hạn** `[ASSUMPTION]` |

## 16. Vòng đời đơn hàng

Trạng thái đề xuất `[CONFIRMED]` D-41, suy ra từ C-11 (4 công đoạn), D-06, D-13, I-10:

```text
PENDING_PAYMENT ──(webhook PAID)──▶ CONFIRMED
      │                                 │
      │(hết hạn / khách hủy)            ▼
      ▼                           IN_PRODUCTION  (công đoạn 1–4 hiển thị cho khách)
  CANCELLED ◀──(khách/admin hủy)────────┤
      ▲                                 ▼
      └─────────(khách/admin hủy)─── PACKED
                                        │
                                        ▼
                                     SHIPPED ──▶ DELIVERED ──▶ (đổi trả §18)
                                        │
                                        ▼
                                  DELIVERY_FAILED
```

Đơn COD bỏ qua PENDING_PAYMENT.

| Trạng thái | Ý nghĩa | Ai chuyển sang | Hệ quả |
|---|---|---|---|
| PENDING_PAYMENT | Đơn payOS chờ thanh toán | Hệ thống | Giữ lượt coupon |
| CONFIRMED | Đã thanh toán (payOS) hoặc đơn COD đã tạo | Webhook / Hệ thống | Thông báo khách |
| IN_PRODUCTION | Đang làm; kèm công đoạn 1–4 | Admin | Khách thấy công đoạn |
| PACKED | Đã đóng gói, thiệp đã viết | Admin | Khóa phần chữ lời chúc (BR-MSG-008, D-41) |
| SHIPPED | Đã giao cho hãng vận chuyển | Admin | **Khóa toàn bộ lời chúc** (D-13); **hết quyền hủy** (D-06) |
| DELIVERED | Giao thành công | Admin `[CONFIRMED]` D-41 | Mốc bắt đầu thời hạn đổi trả 7 ngày (D-98) |
| DELIVERY_FAILED | Giao thất bại | Admin | — |
| CANCELLED | Đã hủy | Khách (trước SHIPPED) / Admin / Hệ thống | Hoàn tiền nếu đã trả (payOS); trả lượt coupon (C-8) |

Lưu ý: **nút "Tôi đã nhận được quà" trên trang QR không đổi trạng thái đơn** `[CONFIRMED]` D-41 — tránh hai nguồn sự thật cho DELIVERED (xem I-19a, Q-18).

`[BA DECISION REQUIRED]` Q-20: hủy đơn đã thanh toán ở IN_PRODUCTION/PACKED có hoàn 100% không? — Hiện thực: đơn huỷ khi đã trả tiền chuyển sang `refund_pending`; **số tiền hoàn do admin tự quyết khi chuyển khoản** (web chỉ ghi nhận đã hoàn) `[ASSUMPTION]`.

## 17. Vận chuyển (phần web)

- Chỉ giao trong Việt Nam (D-32). ~~Form địa chỉ theo cấu trúc tỉnh/quận/phường VN (D-41)~~ → **từ v0.36 (D-99)**: địa chỉ chọn từ danh mục hành chính **2 cấp hiện hành** — tỉnh/thành → phường/xã (từ 01/07/2025 không còn cấp quận/huyện; 34 tỉnh/thành, 3.321 phường/xã). Khách chọn từ hai ô thả xuống; client chỉ gửi **mã**, server tra tên và kiểm phường/xã thuộc đúng tỉnh. Đơn lưu cả tên (`province`, `ward`) và mã (`province_code`, `ward_code`); `district` để trống với đơn mới (đơn cũ giữ nguyên). Danh mục đóng gói trong mã (`server/data/vnAdmin.js`, sinh bởi `scripts/gen-vn-admin.js` từ provinces.open-api.vn v2), API `GET /api/geo/provinces` và `/api/geo/provinces/:code/wards`.
- Người nhận = bản thân hoặc người khác (D-02). Đơn giao người khác: **không in giá trong kiện** `[BA DECISION REQUIRED]` Q-21 — việc in là vận hành, nhưng web có thể cần tạo phiếu không giá.
- Mã vận đơn: admin nhập tay, khách xem trong dashboard `[CONFIRMED]` D-41.
- Phí ship: Q-11.

## 18. Đổi trả & hoàn tiền

```text
Khách gửi yêu cầu (dashboard) + video khui hàng
→ Admin xem xét
→ Chấp nhận / Từ chối (kèm lý do)
→ (vận hành xử lý hàng)
→ Hoàn tiền / Làm lại → admin ghi nhận kết quả trên web
```

| Chủ đề | Quy tắc |
|---|---|
| Điều kiện bắt buộc | Video quay liên tục từ lúc khui hàng (D-07) |
| Ai gửi yêu cầu | Người mua, qua dashboard (vì đơn gắn với tài khoản) `[CONFIRMED]` D-41. Người nhận quà (không có tài khoản) nhờ người mua gửi. |
| Hướng dẫn quay video | Phải hiện ở trang QR và thiệp cảm ơn `[CONFIRMED]` D-41 I-05 — người nhận quà mới là người khui hàng |
| Thời hạn gửi yêu cầu | **7 ngày kể từ khi đơn DELIVERED** `[CONFIRMED]` D-98 |
| Lý do chấp nhận | Lỗi sản xuất, vỡ/hỏng khi vận chuyển, giao sai hàng; **không nhận đổi ý** (đặc biệt đèn có lời chúc cá nhân hoá) `[CONFIRMED]` D-98 |
| Kết quả | Đổi sản phẩm hoặc hoàn tiền `[CONFIRMED]` D-98 (hoàn bao nhiêu khi trả một phần vẫn chờ Q-06) |
| Trả một phần | Được theo dòng hàng; số tiền hoàn phụ thuộc Q-06, C-8 |
| Dung lượng / định dạng video tải lên | **Tối đa 50 MB**; định dạng MP4/WebM/MOV `[CONFIRMED]` D-109 |
| Thời gian lưu video | **90 ngày kể từ khi xử lý xong** (resolved: lúc ghi nhận kết quả; rejected: lúc từ chối); sau đó xoá tệp, giữ dòng yêu cầu `[CONFIRMED]` D-109. Yêu cầu chưa xử lý xong thì chưa xoá |

## 19. Đánh giá

Ngoài phạm vi. **Lưu ý**: phần testimonial trên trang chủ (`src/App.jsx:59-78`) đang là dữ liệu cố định kèm 5★ và tên khách. `[BA DECISION REQUIRED]` Q-23: đây là đánh giá thật (có sự đồng ý của khách) hay placeholder? Nếu không thật, phải thay trước go-live (rủi ro R-05).

## 20. Thông báo

| Sự kiện | Người nhận | Kênh | Thời điểm |
|---|---|---|---|
| Đơn được xác nhận (COD ngay khi đặt; payOS khi đã trả tiền) | Người mua | **Email (Resend)** `[CONFIRMED]` D-93 — đã làm | Ngay |
| Thanh toán payOS hết hạn (đơn bị huỷ) | Người mua | Email — đã làm | Ngay |
| Nhắc soạn lời chúc (nếu chưa soạn) | Người mua | Email — **chưa làm** (cần lịch chạy, Q-08) | Q-08 |
| Nhắc khóa lời chúc sắp đến (PACKED/SHIPPED) | Người mua | Email — **chưa làm** | `[BA DECISION REQUIRED]` |
| Đơn đã gửi (kèm mã vận đơn) | Người mua | Email — đã làm | Ngay |
| Đơn bị hủy / đã hoàn tiền | Người mua | Email — đã làm (báo huỷ kèm lưu ý hoàn tiền nếu đã trả; báo riêng khi admin ghi nhận đã hoàn) | Ngay |
| Kết quả đổi trả | Người mua | Email — chưa nối; trạng thái/kết quả đã có trên tài khoản (v0.38) | Ngay |
| Media lời chúc sắp bị xóa | Người nhận? | Người nhận không có tài khoản/liên hệ → **chỉ hiện đếm ngược trên trang QR** `[CONFIRMED]` D-41 | — |
| Cảnh báo ngân sách Mây 80% / 100% | Admin | Email — **chưa làm** (hiện chỉ log + dashboard) | Ngay |

**Hiện thực (v0.33, D-93; v0.38 bổ sung T-62)**: gửi cho **người mua** tới email của hồ sơ, qua cùng nhà cung cấp thư với đặt lại mật khẩu. Mỗi sự kiện gửi **đúng một lần** (chỉ gửi khi chuyển trạng thái thành công; webhook payOS gửi lại không sinh thêm thư). Thư **không chứa token QR hay nội dung lời chúc**, chỉ có mã đơn, sản phẩm, tổng tiền, mã vận đơn và link tới trang đơn (cần đăng nhập). Gửi thư là việc phụ: lỗi/treo/thiếu cấu hình chỉ ghi log, không làm hỏng đặt hàng hay webhook; chờ tối đa 3 giây rồi đi tiếp `[ASSUMPTION]`; legacy không có hàng đợi/thử lại. Khi bật outbox (T-62), event được ghi atomic, gửi lần đầu có HTTP timeout 8 giây và retry bởi scheduler; migration/cutover/quota là gate production (G-67).

**Giao diện thư (v0.33)**: mọi thư giao dịch (đặt lại mật khẩu, báo đổi mật khẩu, thông báo đơn) dùng chung một khung — banner thương hiệu (ảnh 600×200 ở `{PUBLIC_SITE_URL}/images/mail/banner.jpg`, có chữ thay thế và nền chàm khi bị chặn ảnh), tiêu đề, nội dung, khối tóm tắt đơn, nút bấm màu son kèm dòng sao chép liên kết, chân thư; bố cục bảng + style nội tuyến chạy trên Gmail/Outlook/di động, ba ngôn ngữ. Thư báo đổi mật khẩu **không có liên kết nào** (chống lừa đảo). **Chân thư doanh nghiệp** (v0.34, D-95): thương hiệu và khẩu hiệu, kênh hỗ trợ (email, hotline, giờ làm việc), địa chỉ, mạng xã hội, tên miền, lý do nhận thư, ghi chú đây là thư giao dịch (không có mục huỷ đăng ký), © năm + tên pháp nhân/MST. Thông tin công ty là dữ liệu thật do vận hành đặt ở biến môi trường `MAIL_*` — **chỉ hiện mục có giá trị, không có giá trị mặc định** (G-68).

Ngôn ngữ thông báo = ngôn ngữ ưa thích của tài khoản người mua `[CONFIRMED]` D-41.

---

## 21. Lời chúc & QR

### 21.1 Hai loại QR

| | QR đơn hàng (trên thiệp cảm ơn in) | Link video lô (D-104: không khắc QR trên đèn) |
|---|---|---|
| Nội dung | Trang lời chúc của đơn | Video quá trình làm của **lô** |
| Truy cập | Private — token ngẫu nhiên (D-29, I-01) | Public `[CONFIRMED]` D-41 |
| Lưu trữ | Chữ: vĩnh viễn (D-12). Giọng nói/video: 30 ngày từ lúc xác nhận nhận quà (D-26) | Vĩnh viễn (D-10) |
| Có trong | Mọi đơn (D-28) `[CONFIRMED]` D-41 | Mọi đèn |
| SEO | `noindex` | `noindex` `[CONFIRMED]` D-44 |

### 21.2 Hai loại thiệp (D-28)

| | Thiệp viết tay | Thiệp cảm ơn in |
|---|---|---|
| Ngôn ngữ | Tiếng Việt (D-25) | Anh–Việt (D-25) |
| Nội dung | Lời chúc dạng chữ của người mua `[CONFIRMED]` D-41 I-10 | Lời cảm ơn cố định + QR đơn hàng + hướng dẫn quay video khui hàng `[CONFIRMED]` D-41 |
| Có trong | Đơn có lời chúc `[CONFIRMED]` D-41 | Mọi đơn `[CONFIRMED]` D-41 |

`[BA DECISION REQUIRED]` Q-25: đơn **Tự mua không tích "Thêm lời chúc"** thì QR trên thiệp cảm ơn dẫn tới đâu (trang theo dõi đơn / trang cảm ơn / không có QR)?

### 21.3 Trạng thái lời chúc

```text
EMPTY ──(soạn)──▶ DRAFT ──(PACKED)──▶ TEXT_LOCKED ──(SHIPPED)──▶ LOCKED
                                                                   │
                                   (người nhận bấm "Tôi đã nhận được quà")
                                                                   ▼
                                                               ACTIVE (media: đếm ngược 30 ngày)
                                                                   │
                                                             (hết 30 ngày)
                                                                   ▼
                                                    MEDIA_EXPIRED (chỉ còn chữ)
```

`TEXT_LOCKED` theo BR-MSG-008 (I-10, đã duyệt ở D-41).

### 21.4 Trang QR lời chúc — hành vi

1. Quét QR → trang hiện lời chào + nút **"Tôi đã nhận được quà"**. Chưa hiện nội dung lời chúc.
2. Bấm nút → ghi `confirmed_at` (chỉ lần đầu) → hiện lời chúc: chữ (bản gốc) + giọng nói/video + nút "Dịch tự động" + nút "Tải về" + đếm ngược ngày xóa media.
3. Các lần sau: vào thẳng nội dung.
4. Sau 30 ngày: media bị xóa; trang hiện chữ + thông báo media đã hết hạn.
5. Ngôn ngữ giao diện trang = ngôn ngữ người mua chọn (D-24); người xem có thể đổi ngôn ngữ giao diện `[CONFIRMED]` D-41.
6. Nút "Dịch tự động" chỉ dịch **chữ**; không dịch giọng nói/video. Đích dịch = ngôn ngữ giao diện đang hiển thị `[CONFIRMED]` D-41. Bản dịch được cache.
7. Trước khi đơn SHIPPED, quét QR hiện "Món quà đang được chuẩn bị" `[CONFIRMED]` D-41, không cho bấm xác nhận.

`[BA DECISION REQUIRED]`:
- **Q-26 (I-19c)**: nếu không ai bấm xác nhận, media lưu bao lâu? Đề xuất: tự coi là đã xác nhận sau X ngày kể từ DELIVERED.
- **Q-27**: người mua có được xem trang QR (xem trước) không? Nếu có, không được làm bắt đầu đếm ngược.
- **Q-28**: người mua có được tải media của chính mình từ dashboard sau khi media đã xóa khỏi trang QR? (Nếu xóa thật theo NFR-PRV-003 thì không.)

### 21.5 Soạn lời chúc

| Chủ đề | Quy tắc |
|---|---|
| Thành phần | Chữ và/hoặc giọng nói và/hoặc video (C-06) |
| Giới hạn ký tự chữ | **300 ký tự**, đếm theo ký tự hiển thị `[CONFIRMED]` D-88 (ảnh hưởng thiệp viết tay) |
| Giới hạn dung lượng media | Giọng nói ≤ 20 MB (MP3/M4A/WebM/OGG/WAV), video ≤ 100 MB (MP4/WebM/MOV) `[CONFIRMED]` D-88; con số MB `[ASSUMPTION]`, không giới hạn thời lượng riêng |
| Kiểm duyệt nội dung | `[BA DECISION REQUIRED]` Q-14 — **tạm thời** (D-89): admin KHÔNG xem nội dung lời chúc, chỉ thấy cờ (có chữ/giọng nói/video, ngôn ngữ, đã xác nhận) |
| Ngôn ngữ chữ | Tự do; người mua khai báo ngôn ngữ của lời chúc (vi/en/zh, mặc định theo ngôn ngữ trang QR). Thiệp viết tay xử lý thế nào khi không phải tiếng Việt: Q-29 `[BA DECISION REQUIRED]` — **tạm thời** (D-89): vẫn nhận lời chúc, admin thấy cờ ngôn ngữ |

### 21.5a Hiện thực (v0.31, D-88, D-89)

- **Người mua** soạn ở trang chi tiết đơn (`/don-hang/:code`), chỉ khi đơn có lời chúc (đơn Mua tặng, hoặc Tự mua có tích — D-14, D-76). Chữ sửa được tới khi đơn PACKED (BR-MSG-008); giọng nói/video sửa được tới khi SHIPPED (BR-MSG-001, D-13). Đơn đã huỷ không sửa. Server là nơi quyết định, giao diện chỉ phản chiếu.
- **Tải media** bằng signed upload URL vào bucket **riêng tư** `gift-media` (không có URL công khai); server kiểm lại kiểu và dung lượng file thật khi gắn, chỉ nhận đường dẫn do chính server cấp cho đơn đó; thay media thì file cũ bị xoá.
- **Token QR**: 256 bit ngẫu nhiên (64 ký tự hex), sinh lúc tạo đơn, **mỗi đơn đều có** (thiệp cảm ơn in cho mọi đơn — D-28). URL in lên thiệp: `{PUBLIC_SITE_URL}[/en|/zh]/qr/<token>` theo ngôn ngữ người mua chọn (D-24). Admin xem URL + ảnh QR ở chi tiết đơn để in; khách không lấy được token qua API.
- **Trang người nhận** (`GET /api/qr/:token`, không đăng nhập): token sai hình, không tồn tại hoặc đơn đã huỷ cùng trả 404 (AC-004); đơn chưa SHIPPED → "đang chuẩn bị" (không có nút xác nhận, không lộ chữ); SHIPPED/DELIVERED chưa xác nhận → chỉ lời chào + nút (AC-001); bấm xác nhận → ghi `confirmed_at` đúng một lần, không đổi trạng thái đơn (Q-18), hiện chữ + giọng nói/video kèm đếm ngược (AC-002); lượt mở trước khi xác nhận không đếm ngược (BR-MSG-007).
- **Hết hạn media**: có xác nhận → `confirmed_at + 30 ngày` (BR-MSG-004); không ai xác nhận → `delivered_at + 90 ngày` (BR-MSG-006, D-75; `delivered_at` ghi khi admin chuyển đơn sang DELIVERED). Xoá thật khỏi Storage khi có người mở trang quá hạn và mỗi lần cron `expire-orders` chạy (dùng chung một cron — gói Hobby chỉ cho 1 lần/ngày). Còn lại chữ + thông báo (AC-003).
- **Tải về**: link signed URL 1 giờ kèm `Content-Disposition` tải xuống (FR-QR-004).
- **Dịch tự động** (FR-QR-005, BR-MSG-005): chỉ dịch chữ, đích là ngôn ngữ giao diện đang xem, chỉ hiện khi khác ngôn ngữ của lời chúc; bản gốc luôn hiện, bản dịch có nhãn "Dịch tự động" và được cache theo ngôn ngữ; dùng chung ngân sách OpenAI của Mây (§22.4, G-31) — tắt Mây/hết ngân sách → báo chưa dịch được.
- **Đơn có lời chúc nhưng người mua chưa soạn gì** (D-76): sau khi xác nhận, trang hiện lời cảm ơn kèm link tới video của mẻ đèn công khai mới nhất `[ASSUMPTION]` (chưa biết lô thật của đèn — G-43, G-60).
- **Quyền riêng tư**: người mua không xem trang QR và không thấy token (Q-27 tạm thời — D-89); chỉ biết người nhận đã xác nhận hay chưa. GA nhận `open_qr_gift`, `confirm_gift_received` nhưng đường dẫn luôn bị thay bằng `/qr/:token`.
- **Chống lạm dụng**: giới hạn tốc độ theo IP cho trang QR (xem 120/10 phút, xác nhận 30/giờ, dịch 20/giờ) `[ASSUMPTION]`; xin URL tải lên theo người dùng.

### 21.6 QR đèn & lô

- **D-104 (thay D-41/D-43 một phần)**: LAMVI **không khắc/đặt QR hay lời nhắn lên đèn hoặc đế gỗ** (phần vật lý giữ tinh gọn). QR chỉ nằm trên **thiệp/thư cảm ơn** đi kèm; quét mở lời chúc của người tặng và lối tới video hành trình mẻ đèn.
- Mỗi đèn trong đơn được gán một lô; video lô mở được từ trang lời chúc (nút "Xem video mẻ đèn", luôn hiện khi có lô công khai — D-104) và từ Gallery `[CONFIRMED]` D-41.
- Mã lô vẫn là **mã chung của lô**, không lưu serial từng đèn (D-43, phần mã lô còn hiệu lực). URL: `/lo/<mã lô>` (thêm tiền tố `/en`, `/zh` khi xem ngôn ngữ khác). Mã lô có thể in trên tem/thiệp, không khắc lên đèn.
- Content Plan mô tả "QR của từng mẫu đèn mở nội dung riêng của mẫu rồi mới tới lớp cá nhân hoá" → **đã làm ở v0.43 (D-105, §21.8, G-108)**.
- Trang lô chỉ công khai khi lô đã xuất bản video (trạng thái `video_published` và có link video); lô chưa có video hoặc mã không tồn tại hiện cùng một trang "không tìm thấy" `[ASSUMPTION]`.
- Mã lô khớp chính xác, phân biệt hoa thường `[ASSUMPTION]`.
- Trang lô ghi rõ video là của cả lô (D-01), `noindex` (D-44).

**Quản trị lô (FR-QR-007, v0.3)**

- Admin tạo lô (mã, ngày làm, tiêu đề, câu chuyện ×3 ngôn ngữ), tải video lên Supabase Storage (D-46), rồi bấm "Xuất bản". Chỉ xuất bản được khi lô đã có video.
- Mã lô chỉ gồm chữ in hoa, số, gạch nối, tối đa 40 ký tự `[ASSUMPTION]`.
- Video nhận MP4/WebM/MOV, tối đa `MAX_VIDEO_MB` (mặc định 500 MB) `[ASSUMPTION]`.
- Sau khi xuất bản: được thay video; không gỡ xuất bản, không xoá, không đổi mã (D-47). Video cũ khi bị thay vẫn giữ trong Storage, không xoá `[ASSUMPTION]` (D-10).
- Lô chưa xuất bản thì sửa mã và xoá được `[ASSUMPTION]`.
- Đơn chỉ được chuyển SHIPPED khi video lô của mọi dòng hàng đã xuất bản (BR-FUL-001) `[CONFIRMED]` D-41.

---

### 21.7 Bộ sưu tập, Gallery và chăn Đông Hồ (v0.35, D-96, D-97)

**Bộ sưu tập (D-96)** — một bộ có nhiều đèn; khách mua cả bộ hoặc chọn mua từng đèn lẻ trong bộ.

| Chủ đề | Quy tắc |
|---|---|
| Cấu trúc | Bảng `collections` (slug, tên/mô tả vi-en-zh, tông màu, thứ tự, `story_title`/`story` là phần thưởng). Sản phẩm thuộc bộ qua `products.collection_slug` + `piece_order`. Sản phẩm `kind = 'set'` cùng `collection_slug` là gói "mua cả bộ"; đèn `kind = 'single'` là đèn lẻ của bộ. Đèn không có `collection_slug` là đèn lẻ độc lập |
| Hiển thị | Trang Cửa hàng `/shop`: mục **Bộ sưu tập** dùng thẻ lớn (hàng đèn đung đưa, tên các đèn, giá cả bộ, nút xem bộ); mục **Đèn lẻ** dùng thẻ đèn như cũ cho đèn độc lập. Đèn thuộc bộ không lặp ở mục đèn lẻ. Trang `/collections/:slug` (thiết kế lại v0.46, D-108): **sân khấu** tối màu có tên bộ, mô tả, chip số đèn + giá thấp nhất, nút "Chọn đèn" cuộn tới danh sách, cùng hàng đèn đã tách nền đứng trên kệ gỗ (mỗi đèn một quầng sáng, bấm vào đèn → trang sản phẩm); gói cả bộ (nếu có); rồi **danh sách biên tập** — mỗi đèn một hàng: ảnh phủ kín khung xen kẽ trái/phải, số thứ tự, tên, mô tả, thông số kích thước, giá, nút thêm giỏ và "Xem câu chuyện". Hàng đèn ở sân khấu và ảnh ở hàng ẩn khỏi trình đọc màn hình (tên đèn chỉ có một liên kết). Trước đây: gói cả bộ (nếu có) ở trên, bên dưới là từng đèn kèm nút thêm giỏ |
| Công khai | Chỉ bộ `published` có ít nhất một đèn/gói công khai. API `GET /api/collections`, `GET /api/collections/:slug`; có trong sitemap (3 ngôn ngữ) |
| Giá | Mỗi đèn lẻ và gói cả bộ có giá riêng (T-09). Giá lẻ so với giá bộ (Q-05) và hoàn tiền khi trả một đèn trong bộ (Q-06) vẫn chờ PO |
| Admin | `[ASSUMPTION]` Admin gán đèn vào bộ qua trường `collectionSlug`/`pieceOrder` của sản phẩm (API). Tạo/sửa bản thân bộ sưu tập chưa có giao diện (G-70) |

**Gallery và chăn Đông Hồ (D-97)** — tab **Gallery** trong `/account` (`GET /api/gallery`, cần đăng nhập).

| Chủ đề | Quy tắc |
|---|---|
| Nguồn "đèn của tôi" | Đèn trong các đơn của tài khoản ở trạng thái **DELIVERED** (đơn chưa giao, đã huỷ, giao thất bại không tính). Mỗi đèn hiện: tên, bộ sưu tập, ngày nhận, nút **video mẻ đèn** (lô công khai mới nhất — G-60), **lời chúc** và liên kết đơn |
| Lời chúc trong gallery | Đơn "mua cho mình" có lời chúc: mở trang QR lời chúc của chính đơn đó. Đơn "mua tặng": chỉ báo "đã gửi kèm lời chúc", không mở nội dung (giữ Q-27: người mua không xem trang QR của người nhận) `[ASSUMPTION]` |
| Mảnh ghép | Mỗi **đèn lẻ** sở hữu = 1 mảnh nhỏ của bộ sưu tập chứa nó. Mua gói cả bộ (`set`) = sở hữu mọi đèn lẻ của bộ `[ASSUMPTION]` (Q-05 chưa chốt thành phần bộ). Mua 2 chiếc cùng một đèn vẫn chỉ 1 mảnh |
| Mảnh lớn + cốt truyện | Sở hữu **đủ đèn lẻ** của một bộ → mở mảnh lớn của bộ đó và **phần thưởng cốt truyện** (tiêu đề + đoạn truyện). Server chỉ trả phần thưởng khi đủ điều kiện (client không thể xem trước) |
| Hoàn chỉnh | Đủ mọi bộ sưu tập → chăn hoàn chỉnh, mở đoạn kết |
| Hiệu ứng (kiểu game) | Mảnh mới ghép lần lượt: bật lên xoay vào vị trí, vòng sáng lan, tia lửa, đường khâu vẽ viền. Mở khoá cả bộ: màn tối, tia sáng xoay, đèn trời bay lên, mảnh lớn bay vào giữa, tiêu đề hiện và cốt truyện **gõ từng chữ**; đủ chăn thì có màn đoạn kết riêng. Mỗi mảnh/phần thưởng chỉ chạy hiệu ứng **một lần** (nhớ ở trình duyệt, G-73); xem lại bằng nút "Đọc cốt truyện" / "Xem đoạn kết". Giảm chuyển động (NFR-A11Y-001): bỏ mọi animation, chữ hiện ngay |
| Nội dung | Tên bộ, cốt truyện, đoạn kết và hình mảnh ghép là **nội dung do dev soạn** `[ASSUMPTION]` (G-71). Từ v0.42 (D-104) seed thật chỉ có một bộ "Bộ sưu tập đầu tiên" (5 đèn: Thu Hoạch, Tứ Linh, Phúc Lộc Song Toàn, Gà Tam Dương Khai Thái, Lợn Đàn) với câu chuyện "Từ một tờ giấy đến ánh sáng" soạn từ Content Plan; hai bộ cũ (Sum Vầy, Hội Làng) chỉ còn trong dữ liệu test. Hoạ tiết mảnh tự vẽ theo phong cách tranh dân gian, không phải ảnh tư liệu (G-33) |

### 21.8 Trang kể chuyện theo từng mẫu đèn (v0.43, D-105, G-108)

**Mục tiêu**: QR trên thiệp cảm ơn không chỉ mở lời chúc mà trước hết kể câu chuyện của chính mẫu đèn người nhận đang cầm (Content Plan 30/10: "sau phần cultural storytelling mới đến lớp nội dung dành riêng cho người nhận").

| Chủ đề | Quy tắc |
|---|---|
| Dữ liệu | Cột `products.story` (jsonb `{vi,en,zh}`, migration `20261014000022`); các đoạn cách nhau bằng dòng trống; tối đa 4.000 ký tự mỗi ngôn ngữ; tiếng Việt bắt buộc nếu có en/zh (D-40). Thiếu bản dịch → rơi về tiếng Việt. Admin nhập ở `/admin/products` (ô "Câu chuyện của mẫu đèn") |
| Seed | 5 đèn đều có câu chuyện vi/en/zh, soạn lại từ Content Plan (Thu Hoạch, Tứ Linh, Phúc Lộc Song Toàn) và hai bài của nhóm (Tam Dương Khai Thái, Lợn Đàn). Phần "Tài liệu tham khảo" trích nguồn ngoài **không** dùng (G-113). Câu về ý nghĩa Kinh Dịch/Âm Dương ghi rõ "theo cách lý giải trong tư liệu của nhóm" `[ASSUMPTION]` |
| Trang lời chúc `/qr/:token` | Ở trạng thái `active` (đã bấm "Tôi đã nhận được quà"), `GET /api/qr/:token` trả thêm `lamps[]` — mỗi mẫu đèn trong đơn (gộp trùng slug, tối đa 10): `slug`, `name`, `description`, `story`, `tone`, `image`. Trang hiện **các khối câu chuyện trước**, rồi mới tới lời chúc của người tặng, rồi nút video mẻ đèn (D-104). Chưa xác nhận nhận quà (`preparing`/`greeting`) thì **không** lộ câu chuyện |
| Đèn đã ẩn | Dòng hàng đã bán vẫn hiện câu chuyện kể cả khi đèn bị ẩn/nháp sau đó (người nhận đã có chiếc đèn này); slug không còn trong DB thì bỏ qua. Đơn không có lời chúc vẫn thấy câu chuyện (một phần Q-25) |
| Trang sản phẩm | Tab **Câu chuyện** nằm giữa Mô tả và Thông số, chỉ có khi đèn có story. Có trong HTML SSR (SEO). Chỉ trả ở `GET /api/products/:slug`; **không** có ở danh sách, giỏ, đơn (nhẹ payload) |
| Mây | `get_product` kèm story (cắt 1.500 ký tự) làm nguồn duy nhất để Mây nói về ý nghĩa tranh; đèn chưa có story → Mây phải nói chưa có thông tin |
| Không làm | Ảnh/video riêng cho từng mẫu (chờ ảnh thật — G-110); trang kể chuyện công khai độc lập `/den/:slug` (tab ở trang sản phẩm đã đủ); hiệu ứng đọc truyện kiểu Gallery |

**AC**: (1) quét QR + bấm xác nhận → thấy tên + câu chuyện của đúng mẫu trong đơn trước lời chúc; (2) đơn nhiều đèn → mỗi đèn một khối, đúng thứ tự dòng hàng; (3) en/zh theo `qrLang` của đơn; (4) chưa xác nhận → không có câu chuyện; (5) tab Câu chuyện hiện/ẩn theo dữ liệu.

---

### 21.9 Prototype "Phòng thư LAMVI" — trải nghiệm 3D nhận lời chúc (v0.80, D-133)

> **v0.84 (D-139)**: bản `wishroom` mô tả dưới đây đã được gỡ khỏi code; Phòng thư dùng là `letter-room` (`src/letter-room`, D-136 POV + D-137 khung ngang). `/phong-thu` là bản demo `letter-room` với bảy lời chúc mẫu (từ v0.86, D-141: demo 3D chuyển sang `/phong-thu/3d`, `/phong-thu` là web 2D); phong thư thật của từng đơn chạy ở `/thu/<slug>` (§21.10). Phần dưới giữ làm lịch sử yêu cầu.

**Phạm vi**: prototype độc lập ở `/phong-thu` (noindex, không SSR, không header/footer/May/banner của site — xem `IMMERSIVE_PAGES` trong `architecture.md`), dùng **dữ liệu mẫu cục bộ** (`src/wishroom/data.js`). `[ASSUMPTION]` **chưa nối vào** trang lời chúc thật `/qr/:token` (`GiftPage.jsx`) — mục này mô tả trải nghiệm đã dựng, không thay đổi hành vi §21.3/21.4/21.5a của trang QR thật cho tới khi PO quyết định có đưa vào hay không, và nếu có thì theo cách nào (thay hẳn giao diện hiện tại hay chỉ bật cho một số đơn).

**Luồng** (bấm/chạm hoặc Enter trên nút HTML tương ứng, mỗi lúc một hướng dẫn):

1. **Cảnh A — bật đèn**: phòng tối xanh nhẹ, vẫn thấy dáng đèn; chạm/Enter bật ánh sáng giấy dó trước rồi mới sáng dần cả phòng (700–950 ms).
2. **Cảnh B — phong bì**: chạm phong bì → camera nội suy vị trí/điểm nhìn/zoom áp sát phong bì (650–900 ms), nắp hé lộ mép thư.
3. **Cảnh C — kéo thư**: kéo mép giấy theo trục dọc phong bì (chiếu lên màn hình); thả dưới 40% quãng đường thì lùi về, qua ngưỡng thì trượt nốt (350–450 ms); chạm mép giấy không kéo cũng coi như mở.
4. **Cảnh D — đọc**: chuyển sang lớp HTML căn theo vị trí/kích thước lá thư 3D; nét mực vẽ dòng chào (tên người nhận hiện trực tiếp, không giả nét vì là dữ liệu động) rồi tới nội dung chính (chữ cuộn được, hoặc video có phụ đề VTT tuỳ chọn); tái bút (nếu có) hiện sau khi nội dung chính đã hiện đủ / video đã bấm xem.
5. **Cảnh E — bất ngờ theo dịp** (tuỳ `occasion` trong dữ liệu lời chúc; `[ASSUMPTION]` chỉ 3/7 dịp có giao diện ở đợt này, PO chọn theo gợi ý "dựng trước Sinh nhật, Kỷ niệm và Tặng bất chợt"):
   - `birthday`: bánh giấy bật lên từ nếp gấp + nến; thổi nến (chạm) → khói tan → lộ lời chúc riêng cho tuổi mới.
   - `anniversary`: ảnh kỷ niệm (1–2 tấm) hoặc thẻ ngày + câu chuyện ngắn nếu không có ảnh; kéo/chạm để xem, vuốt/chạm nút để xem ảnh thứ hai.
   - `justBecause`: hình bóng nhỏ (mèo, tách trà…) hiện qua thớ giấy đèn khi đèn sáng (chi tiết nền, luôn thấy — không cần chạm riêng để "mở"); chạm chip trong thư để đọc lý do tặng.
   - Dịp khác (`thankYou`, `milestone`, `encouragement`, `longDistance`) hoặc thiếu `occasionData` → rơi về tái bút thường hoặc kết ở lời chúc chính (quy tắc chung: tối đa một hiệu ứng bất ngờ chính mỗi lời chúc).
   - `[ASSUMPTION]` điểm chạm mở bất ngờ ở thư video hiện ngay khi đã bấm xem (không bắt xem hết video).

**Dữ liệu mẫu** (`?mau=` trên URL): `chu` (mặc định, thư chữ, `occasion: longDistance` — chưa có giao diện riêng), `video` (thư video, `occasion: thankYou` — chưa có giao diện riêng), `sinhnhat`, `kyniem`, `batchot` (ba dịp có giao diện ở Cảnh E).

**Không làm ở đợt này**: nối API thật, 4 dịp Cảnh E còn lại, texture ảnh thật (giấy/gỗ/giấy dó — xem gợi ý nguồn CC0 trong code), camera quay lại khung đèn lúc mở bất ngờ `justBecause`.

### 21.10 Phong thư riêng từng đơn + QR (v0.81–v0.82, D-134, D-135, D-138)

**Ai soạn** (D-134): **admin soạn toàn bộ** phong thư của từng đơn trong admin (`/admin/orders/<mã>/letter`, nút "Soạn phong thư" ở thẻ QR của chi tiết đơn) — tên người nhận/người gửi, dịp (7 dịp của Phòng thư), loại thư (chữ/video), nội dung nhiều đoạn, tái bút, dữ liệu điều bất ngờ theo dịp. Người mua gửi nội dung cho LAMVI qua kênh khác `[ASSUMPTION]`; phong thư **độc lập** với lời chúc người mua tự soạn (§21.3–21.5a không đổi). Khung bên phải xem trước đúng thứ người nhận thấy.

**Bỏ qua video khi đã quét (D-148, v0.91)**: lần đầu thiết bị mở được một phong thư LAMVI (quét QR thành công), trình duyệt ghi dấu "đã quét" (localStorage, không gửi về server). Từ lần quét sau — cùng thư hay thư khác — màn chào có ngay nút **"Bỏ qua, vào phòng"** để vào thẳng màn giới thiệu LAMVI. Không cần xem hết video ở lần đầu (thay quy tắc "chỉ nhớ khi xem hết" của D-138 cho nút bỏ qua). Link sai/404 không ghi dấu. Duyệt ẩn danh/xoá dữ liệu trình duyệt thì coi như thiết bị mới. Video đầu không còn dòng gợi ý "Hết video này sẽ tự chuyển…"; video cuối vẫn nhắc xem hết để vào phòng.

**Tự cuộn theo chữ (D-155, v0.96)**: khi thân thư đang hiện dần (viết tay), tờ thư tự cuộn êm để dòng đang viết luôn nằm trong khung (khoảng 60% chiều cao). Người nhận tự cuộn, chạm kéo hoặc bấm phím trong tờ thư thì dừng tự cuộn; bấm "Hiện toàn bộ lá thư" hoặc viết xong cũng dừng. Máy bật giảm chuyển động: chữ hiện ngay, không tự cuộn.

**Ngôn ngữ phong thư (D-157, v0.98)**: khi soạn thư (thư của đơn hoặc thư lẻ), admin chọn **Tiếng Việt** (mặc định), **English** hoặc **中文**. Chữ giao diện người nhận thấy theo ngôn ngữ đó: lời mời và nút bật đèn, tên đèn, phong bì ("Gửi…"/"To…"/"致…", dấu bưu điện), lời đề tặng ("Gửi X," / "Dear X," / "亲爱的X："; bỏ trống tên → "Gửi bạn," / "Dear friend," / "亲爱的你："), chữ ký ("Thương mến," / "Best regards," / "祝好，"), nút và khung điều bất ngờ theo dịp, nút "Xem lại từ đầu", "Hiện toàn bộ lá thư". Nội dung thư, tái bút và lời nhắn bất ngờ do admin tự viết bằng ngôn ngữ đã chọn (không dịch tự động). Tên mẫu đèn (Tứ Linh…) giữ nguyên tiếng Việt. Thư cũ không có ngôn ngữ → tiếng Việt. Thư tiếng Trung tải thêm font viết tay Ma Shan Zheng (OFL-1.1). Thư viện QR ghi "EN"/"中文" cạnh thư không phải tiếng Việt; demo `/phong-thu?lang=en|zh`. `[ASSUMPTION]` Ngôn ngữ của thư độc lập với ngôn ngữ web; màn "đang tải/không tìm thấy" trước khi mở thư vẫn theo ngôn ngữ web. Chưa có: Phòng thư 3D (kiểu "room") chỉ có tiếng Việt; mẫu lời chúc theo dịp trong admin chỉ có tiếng Việt.

**Hai video LAMVI cuối thư (D-158, v0.99)**: ở phong thư web 2D, khi thân thư đã viết xong (hoặc người nhận bấm "Hiện toàn bộ lá thư"; thư video thì hiện luôn), cuối tờ thư hiện mục "Câu chuyện phía sau chiếc đèn" với hai thẻ video: "Tranh Đông Hồ trên đèn giấy dó" và "Từ làng giấy dó đến chiếc đèn" (cùng hai video của trang chủ). Bấm thẻ mới tải và phát video ngay trong tờ thư (điện thoại/mạng chậm dùng bản 360p, T-103); mỗi lúc phát một video. Chữ theo ngôn ngữ thư (D-157). Thay phần "tắt hai nút video cuối thư" của D-150; video mở đầu (D-138) vẫn tắt. `[ASSUMPTION]` Video có tiếng Việt và phụ đề tiếng Anh in sẵn, không có bản riêng cho thư tiếng Trung. Phòng thư 3D không đổi.

**Thẻ "Xem tiếp câu chuyện của LAMVI" (D-159, v1.00, sửa D-158)**: hai video không còn nằm cuối tờ thư. Khi thư viết xong (hoặc bấm "Hiện toàn bộ lá thư"; thư video: khi vừa mở ra), đợi **5 giây** rồi hiện một thẻ nổi (góc dưới bên trái trên máy tính, dải dưới màn hình trên điện thoại) tiêu đề "Xem tiếp câu chuyện của LAMVI" với hai thẻ video; bấm thẻ thì video phát to trong thẻ nổi. Có nút × để đóng; đã đóng thì không hiện lại, trừ khi bấm "Xem lại từ đầu" và đọc xong lần nữa. Thẻ ẩn trong lúc mở khung điều bất ngờ. Chữ theo ngôn ngữ thư (D-157).

**Video nằm ngang (D-160, v1.01)**: trên điện thoại/máy tính bảng (màn cảm ứng), bấm một video trong thẻ "Xem tiếp câu chuyện của LAMVI" thì video phát **toàn màn hình nằm ngang** (Android: khoá hướng ngang; thoát toàn màn hình hoặc hết video thì trở lại thư, mở khoá hướng). `[ASSUMPTION]` iPhone không cho web khoá hướng màn hình: video mở bằng trình phát toàn màn hình của iOS, người xem xoay ngang máy để xem to. Máy tính dùng chuột: video vẫn phát trong thẻ (có nút toàn màn hình của trình phát).

**Outro "Câu chuyện của LAMVI" (D-161, v1.02, thay cách xem của D-158…D-160)**: thẻ nổi sau 5 giây (D-159) giờ chỉ là **thẻ mời** gọn (hai ảnh phim, "Xem tiếp câu chuyện của LAMVI", "Hai thước phim ngắn về chiếc đèn của bạn", nút "Xem câu chuyện", nút đóng). Bấm "Xem câu chuyện" mở outro phủ kín màn hình gồm ba bước: (1) **Màn lời dẫn**: "Trước khi gấp lá thư lại", tiêu đề "Chiếc đèn của bạn bắt đầu từ một làng nghề", một đoạn dẫn, danh sách hai phần phim (ảnh, "Phần 1/2", tên, mô tả), gợi ý bật âm lượng và (thiết bị cảm ứng) xoay ngang, nút "Bắt đầu xem" / "Để sau". (2) **Phim**: nền đen, hai phim phát liền nhau (hết phần 1 tự sang phần 2), thanh tiến độ hai đoạn kiểu story, tên phần đang phát, nút "Phần tiếp theo"/"Kết thúc" và nút đóng; trên điện thoại/máy tính bảng cả khung vào toàn màn hình và khoá hướng ngang (Android; iPhone khung vẫn phủ kín màn hình, điện thoại dọc có gợi ý xoay ngang tự ẩn sau vài giây); phim lỗi thì báo và cho sang phần sau. (3) **Màn kết**: đèn của chính lá thư sáng lên, "Cảm ơn bạn đã xem", "Ánh sáng ấy giờ là của bạn", nút "Quay lại lá thư" / "Xem lại", liên kết "Đọc thêm về giấy dó và tranh Đông Hồ" (trang `/welcome` theo ngôn ngữ thư, mở tab mới). Esc hoặc nút đóng ở bước nào cũng quay lại lá thư. Mọi chữ theo ngôn ngữ thư (D-157). Bố cục vừa một màn hình ở máy tính, điện thoại dọc và ngang.

**Thắp nhiều đèn (D-162, v1.03)**: ở kiểu web 2D, admin bật "Thắp nhiều đèn (xếp vòng cung)" rồi bấm chọn **2 đến 5 mẫu đèn** (không trùng). Đèn chọn đầu tiên (★) đứng giữa, to nhất và đứng trước; các đèn sau lần lượt đứng phải, trái, phải, trái. Các đèn xếp trên một **cung parabol** (càng ra hai bên càng nâng lên, nhỏ lại và lùi sau), vì ảnh các mẫu đèn chụp lệch góc nhau, xếp thẳng hàng trông lồi lõm. Bấm "Bật đèn" (hoặc chạm vào đèn nào cũng được) thì các đèn sáng lần lượt từ giữa ra hai bên. Dưới tên là tên các mẫu đèn nối bằng "·". Cụm đèn tự thu nhỏ để vừa màn hình (điện thoại dọc/ngang, máy tính; lúc đọc thư ở màn ngang thì vừa cột bên trái). Chọn chưa đủ 2 đèn thì thư dùng một đèn như cũ. Thư viện QR ghi "Đèn <đèn giữa> +N". Demo `/phong-thu?lamps=tu-linh,thu-hoach,lon-dan` và nút "2/3/5 đèn" trong menu demo. Phòng thư 3D không đổi (một đèn). Màn kết outro (D-161) hiện đèn giữa.

**Lời kết (D-163, v1.04)**: khi soạn thư, admin chọn lời kết đặt trên tên người gửi: **"Thương mến,"** (thân mật, mặc định, như trước) hoặc **"Trân trọng,"** (trang trọng, ví dụ thư gửi thầy cô, đối tác). Theo ngôn ngữ thư (D-157): tiếng Anh "Best regards," / "Sincerely,", tiếng Trung "祝好，" / "此致敬礼，". Thư cũ không có lựa chọn → "Thương mến,". `[ASSUMPTION]` Phòng thư 3D chưa áp dụng (khu vực `src/letter-room` của phiên khác).

**Bật/tắt dòng mở đầu và chữ ký (D-164, v1.05)**: khi soạn thư, admin có hai ô (mặc định đều bật): **Hiện dòng "Gửi …" ở đầu thư** — tắt thì lá thư (và tờ thư thấp thoáng trong phong bì) không có dòng "Gửi <người nhận>,", thân thư bắt đầu viết ngay; mặt trước phong bì vẫn ghi người nhận. **Hiện lời kết và tên người ký ở cuối thư** — tắt thì bỏ cả khối lời kết (Thương mến/Trân trọng), tên người gửi và tên doanh nghiệp ở cuối thư; ô chọn lời kết ẩn đi. Lưu ở `content.showDedication`, `content.showSignature`; chỉ giá trị `false` mới tắt, thư cũ hiện cả hai. `[ASSUMPTION]` Phòng thư 3D chưa áp dụng.

**Vào đèn luôn (D-153, v0.95)**: mở QR là tới căn phòng tối với đèn và lời mời bật đèn — bỏ cả màn giới thiệu "LAMVI đem đến cho bạn chiếc đèn giấy dó…" (D-144).

**Thư doanh nghiệp có logo (D-154, v0.95)**: khi soạn thư, admin bật "Thư gửi từ doanh nghiệp tặng khách hàng" rồi nhập **tên doanh nghiệp** và **logo** (tải ảnh PNG/JPG/WebP ≤ 2 MB lên, hoặc dán đường dẫn). Người nhận thấy: logo trên con dấu niêm phong và tên doanh nghiệp trên mặt phong bì; logo ở đầu tờ thư (chưa có logo thì ghi tên); chữ ký dưới thư là tên doanh nghiệp (có tên người gửi thì ký tên người gửi, tên doanh nghiệp bên dưới). Áp dụng cho thư của đơn lẫn thư lẻ (D-142) và xem thử admin; demo `/phong-thu?business=1` dùng logo mẫu "An Phát Holdings" (không phải doanh nghiệp thật). `[ASSUMPTION]` Không nhận SVG (rủi ro bảo mật); logo dán từ trang web khác có thể bị chặn bởi CSP — khuyến nghị tải lên. Phòng thư 3D (kiểu "room") chưa hiện logo. **D-156 (v0.97)**: đầu trang chỉ còn chữ LAMVI, không đặt logo/tên doanh nghiệp cạnh đó.

**Chỉ còn lời chúc (D-150, v0.93 — thay D-138, D-145, D-146, D-148 về luồng)**: mở QR → màn giới thiệu "LAMVI đem đến cho bạn chiếc đèn giấy dó…" → bật đèn → phong bì → lá thư. **Không còn** màn "Cùng xem cách chiếc đèn được làm ra nhé", hai video mở đầu, nút "Bỏ qua", và hai nút "Xem lại cách làm đèn"/"Lịch sử văn hoá" cuối thư (cả trang người nhận lẫn xem thử admin). **Xem dọc được**: không còn lời nhắc bắt xoay ngang (trang thư thật và demo); bố cục dọc cũng vừa một màn hình (lá thư cuộn trong khung). `[ASSUMPTION]` Giữ màn giới thiệu LAMVI (D-144) vì không phải video. Mã các tính năng tắt vẫn còn sau cờ `LETTER_FLOW` để bật lại khi cần. Phòng thư 3D (kiểu "room", không mặc định) vẫn dùng khung ngang riêng của nó.

**Một màn hình (D-149, v0.92)**: mọi bước của phong thư nằm gọn trong một chiều cao màn hình (máy tính, máy tính bảng, điện thoại nằm ngang) — trang không cuộn. Khi đọc, tờ thư là một khung có thanh cuộn riêng (nội dung dài cuộn bên trong); màn ngang chia hai cột: đèn bên trái, tờ thư bên phải. Lời nhắc xoay ngang chỉ còn tiêu đề và gợi ý tắt khoá xoay (bỏ câu "Phong thư chỉ mở khi điện thoại nằm ngang", theo yêu cầu người dùng).

**Điện thoại nằm ngang (D-148)**: màn thấp nằm ngang dùng bố cục hai cột — đèn bên trái; bên phải là lời mời + công tắc (lúc tối), phong bì (lúc mở), lá thư cuộn được (lúc đọc, đèn đứng yên cột trái); thẻ điều bất ngờ thu gọn vừa chiều cao màn hình.

**Tên tuỳ chọn (D-147, v0.90)**: admin có thể để trống tên người nhận và/hoặc người gửi mà vẫn lưu, xem thử, xuất bản QR. Hiển thị khi trống: lời đề tặng và phong bì ghi **"Gửi bạn,"**; chữ ký chỉ còn **"Thương mến,"** (bản web 2D); xi niêm phong dùng chữ "L". Phòng thư 3D cần đủ hai tên nên dùng chữ thay thế "bạn" / "Một người thương bạn". Vẫn giới hạn 60 ký tự mỗi tên. Thư chữ vẫn bắt buộc có nội dung.

**Luồng mở QR (D-144…D-146, v0.89)**: (0) **xoay ngang** — trên điện thoại/máy tính bảng (màn cảm ứng) cầm dọc, cả trang thư bị che bởi lời nhắc bắt buộc "Vui lòng xoay ngang điện thoại để trải nghiệm phong thư tốt nhất" (cả bản demo `/phong-thu`) (kèm gợi ý tắt khoá xoay); quay lại dọc giữa chừng thì lời nhắc hiện lại và video tạm dừng (D-146; máy tính dùng chuột không bị chặn) → (0b) **màn chào** "Cùng xem cách chiếc đèn **được làm ra nhé**" + nút "Bắt đầu xem" (D-145) → (1) hai video LAMVI **toàn màn hình, tự phát**; hết video đầu tự phát luôn video sau, hết video cuối tự thoát toàn màn hình (D-138 vẫn giữ: xem hết, không tua vượt; "Bỏ qua" nếu đã xem lần trước) → (2) **màn giới thiệu**: logo LAMVI, dòng chữ "LAMVI đem đến cho bạn **chiếc đèn giấy dó** với trải nghiệm độc nhất" (cụm "chiếc đèn giấy dó" viết tay, sáng ấm), một câu phụ về đèn tranh Đông Hồ làm thủ công và lá thư riêng, nút **"Bước vào"** (người nhận tự bấm, không tự chuyển) → (3) căn phòng tối với đèn và lời mời **"Hãy cùng thắp sáng chiếc đèn của bạn"** phía trên công tắc "Bật đèn" → phong thư (D-140/D-141). Video lỗi ("Tiếp tục") cũng đi qua màn giới thiệu. Chữ: tiêu đề Cormorant Garamond nghiêng (font tiêu đề của brand, D-121), chữ viết tay Dancing Script, chữ giao diện/nút Be Vietnam Pro — đều có đủ dấu tiếng Việt. `[ASSUMPTION]` Cần một lần bấm "Bắt đầu xem" vì trình duyệt chỉ cho phát video có tiếng và toàn màn hình sau thao tác của người dùng; iPhone không có toàn màn hình cho khung trang nên khung video phủ kín màn hình bằng CSS; Android khoá hướng ngang khi đã toàn màn hình. Trình duyệt vẫn chặn tự phát (vd chế độ tiết kiệm pin) thì người nhận bấm nút phát của video. `[ASSUMPTION]` Lời mời bật đèn chỉ thêm ở bản web 2D (bản chính); Phòng thư 3D giữ hướng dẫn riêng của nó.
**Minh hoạ theo dịp (D-143, v0.88)**: thiệp bất ngờ của phong thư web 2D dùng bộ tranh gốc tạo bằng AI, chất liệu giấy dó/gouache tông kem–nâu ấm: sinh nhật (bánh hoa mơ), kỷ niệm (đôi tách trà), cảm ơn (bó sen), cột mốc (hạc giấy), động viên (mầm xanh), gửi từ xa (hai ô cửa), tặng bất chợt (phong thư và hoa). Sinh nhật vẫn thổi nến mới hiện lời chúc; ảnh cá nhân, ngày, địa điểm, biểu tượng và tái bút vẫn hiển thị khi có.

**Thư lẻ không gắn đơn (D-142, v0.87)**: admin tạo phong thư **không cần đơn hàng tương ứng** — nút "Tạo phong thư mới" ở thư viện QR (`/admin/letters`) mở trang soạn `/admin/letters/new`; lưu lần đầu thì thư được tạo và có địa chỉ riêng `/admin/letters/<id>`. Soạn, xem thử, xuất bản ra QR, gỡ xuất bản, tạo QR mới, người nhận mở `/thu/<slug>#<token>` — giống hệt thư của đơn. Thêm ô **Ghi chú nội bộ** (≤120 ký tự, tuỳ chọn, chỉ admin thấy) để tìm lại thư trong thư viện. Thư viện QR liệt kê thư lẻ cả khi còn nháp (thư của đơn chỉ hiện khi đã có QR), tìm theo mã đơn/ghi chú/tên người nhận. `[ASSUMPTION]` Thư lẻ không gắn được vào đơn về sau (đơn có thư riêng của đơn); không giới hạn số thư lẻ; thư lẻ không bị chặn bởi trạng thái đơn.

**Trạng thái**: chưa soạn → `draft` (lưu nháp) → `published` (xuất bản). Thư đã xuất bản sửa được, người nhận thấy bản mới ngay, QR giữ nguyên. "Gỡ xuất bản" → về `draft`, quét QR báo không tìm thấy; xuất bản lại dùng **lại đúng QR cũ**. Đơn đã huỷ: không xuất bản được, link đã có trả không tìm thấy.

**QR** (D-135, **D-138 thay phần subdomain**):
- Lần xuất bản đầu sinh **mã thư ngẫu nhiên** (slug) 10 ký tự `[a-z][a-z0-9]{9}` (không chứa mã đơn) và **token 256 bit** (base64url, 43 ký tự).
- URL in lên QR, **trên domain chính, không subdomain** (D-138): `{PUBLIC_SITE_URL}/thu/<slug>#<token>`, vd `https://lamvi.com.vn/thu/k7f3q9abcd#…`. Token nằm sau `#` nên không vào log server/proxy/Referer; trang gửi token trong body `POST /api/letters/open`; token sai định dạng thì không gọi API.
- **Ai có link là xem được** (người dùng chọn — không gắn thiết bị, không PIN). Bảo vệ: token không đoán được, so khớp không rò thời gian, cùng một 404 cho slug sai/token sai/chưa xuất bản/đơn huỷ, giới hạn 60 lần mở/10 phút/IP `[ASSUMPTION]`, `noindex`, không nhúng GA, `Referrer-Policy: no-referrer`.
- **Tạo QR mới** (chỉ khi link bị lộ): đổi cả mã thư và token, QR cũ hết hiệu lực ngay; có hộp xác nhận cảnh báo thiệp đã in sẽ hỏng.
- Ghi lần mở đầu tiên của người nhận (`opened_at`) để admin biết "đã mở".

**Thư viện QR** (`/admin/letters`, mục "Phong thư & QR"): liệt kê mọi QR phong thư đã tạo (mới nhất trước) kèm mã đơn, người nhận, dịp, trạng thái, đã mở chưa, ảnh QR tải PNG và link — **thiệp bị mất thì in lại đúng QR cũ**, không sinh token mới. Tìm theo mã đơn hoặc tên người nhận.

**Giới hạn nội dung** `[ASSUMPTION]`: tên ≤ 60 ký tự; ≤ 12 đoạn, mỗi đoạn ≤ 1.200, tổng ≤ 6.000 ký tự; tái bút ≤ 400; lời nhắn bất ngờ ≤ 300; ảnh kỷ niệm ≤ 2. Video/ảnh nhập bằng đường dẫn (bắt đầu bằng `/` hoặc `https://`) — chưa có tải lên trong admin (G-123). Chỉ giữ dữ liệu bất ngờ đúng dịp đã chọn.

**Luồng người nhận** (D-138):
1. **Hai video LAMVI** phát lần lượt: (1) giới thiệu đèn — tranh Đông Hồ trên đèn giấy dó, (2) cách làm đèn — làng giấy dó. `[ASSUMPTION]` dùng hai video làng nghề đang có trên trang chủ (`tranh-dong-ho`, `lang-giay-do`, bản 360p cho điện thoại theo T-103), thứ tự giới thiệu → cách làm. **Phải xem hết** (sự kiện kết thúc video) mới sang video sau / vào phòng; không có nút bỏ qua ở lần đầu.
   - `[ASSUMPTION]` "Xem hết": không cho tua vượt quá đoạn đã xem (tua lùi được); tua thẳng tới cuối không tính là xem hết.
   - `[ASSUMPTION]` Video không phát được trên thiết bị → hiện "Tiếp tục" để người nhận không bị kẹt ngoài lá thư.
   - `[ASSUMPTION]` Đi qua bằng "Tiếp tục" (video lỗi) không tính là đã xem hết.
   - `[ASSUMPTION]` Người nhận đã xem hết một lần (nhớ trên trình duyệt theo từng thư) → lần mở sau có nút "Bỏ qua, vào phòng". Trình duyệt chặn lưu trữ thì coi như chưa xem.
   - Video chỉ hiện **sau khi** link hợp lệ (token đúng) — link sai báo không tìm thấy, không phát video.
2. **Căn phòng tối** → chạm đèn để bật → đèn sáng dần → phong bì → mở thư → điều bất ngờ theo dịp.
   - **Tiêu đề thư** ("Gửi <tên>,") hiện bằng hiệu ứng **viết tay**: nét mực chạy dần theo đường nét chữ (stroke-by-stroke write-on) rồi mực đổ đầy; xong tiêu đề, **nội dung chính fade in** bình thường. `[ASSUMPTION]` Tên người nhận là dữ liệu động nên nét vẽ đi theo đường viền glyph của font viết tay Itim (có bộ tiếng Việt) kết hợp vệt ngòi bút trái → phải, không phải nét bút số hoá riêng; thời lượng ~85 ms/ký tự (1,4–4 giây). Bật giảm chuyển động → hiện ngay. Khung xem trước admin hiện ngay.
3. **Cuối lá thư**: nút **"Xem lại cách làm đèn"** (video làng giấy dó) và **"Lịch sử văn hoá"** (video tranh Đông Hồ + liên kết tới truyện kể `/welcome`), mở trong khung video, đóng bằng nút × hoặc Esc.

**Giao diện (D-139, v0.84)**: căn phòng và lá thư là **Phòng thư 3D** `letter-room` (D-136, D-137) — bật đèn, đưa phong bì lại gần, kéo/chạm mép giấy, đọc thư trên giấy caro, điều bất ngờ theo dịp; máy không có WebGL dùng cảnh 2D dự phòng của Phòng thư; điện thoại dọc thấy hướng dẫn xoay ngang. Tiêu đề "Gửi <tên>," trên tờ thư dùng hiệu ứng viết tay ở trên, viết xong thì phần thân thư mới hiện (thân thư giữ hiệu ứng mực hiện theo từng chữ của `letter-room`). Hai nút cuối thư nằm dưới chữ ký. Tái bút hiện ngay dưới chữ ký và được nhắc lại ở ghi chú cuối (cạnh lời nhắn bất ngờ); nút mở điều bất ngờ chỉ hiện khi có nội dung bất ngờ thật hoặc tái bút. Thư viện `three.js` chỉ tải sau khi xem xong hai video.

**Kiểu trải nghiệm (D-140, v0.85; D-141, v0.86)**: admin chọn cho từng thư một trong hai kiểu — **Web 2D** (bản chính, mặc định từ D-141) hoặc **Phòng thư 3D** (như trên). Hai video mở đầu, tiêu đề viết tay, tái bút và hai nút cuối thư giống nhau ở cả hai kiểu.
- **Web 2D**: trang sạch dạng website tương tác, mọi vật 2D, chạy được cả màn hình dọc (không bắt xoay ngang, không cần WebGL). Phòng tối với ảnh thật một trong 5 mẫu đèn LAMVI (admin chọn, mặc định Tứ Linh) → bấm **"Bật đèn"** (hoặc chạm vào đèn) → đèn sáng dần, quầng sáng + chùm sáng + bụi sáng → **phong bì vintage trồi lên** (giấy và viền thư máy bay theo màu dịp, tem tranh Đông Hồ theo dịp, dấu bưu điện, xi niêm phong khắc chữ cái đầu tên người gửi) → xi bung, nắp mở, **lá thư trồi ra** → tờ thư mở rộng để đọc: tiêu đề viết tay, thân thư hiện dần từng chữ (có "Hiện toàn bộ lá thư"), chữ ký, tái bút, nút điều bất ngờ, hai nút cuối thư. Chỉ cần một lần bấm; "Xem lại từ đầu" chạy lại.
- **Điều bất ngờ theo dịp (web 2D)**: khung giữa màn hình + hiệu ứng riêng — sinh nhật: bánh giấy, phải "ước một điều rồi thổi nến" mới hiện lời chúc, pháo giấy hai bên; kỷ niệm: ảnh (≤2) + ngày, tim rơi; cảm ơn: cánh hoa rơi; cột mốc: huy hiệu + pháo hoa vàng; động viên: tia sáng bay lên; gửi từ xa: hai nơi nối bằng máy bay giấy, hai luồng giấy gặp nhau; tặng bất chợt: biểu tượng của người gửi rơi nhẹ + đom đóm. Máy bật giảm chuyển động: không có hiệu ứng, vào thẳng lá thư, nội dung hiện ngay.
- **Bản chính (D-141)**: thư không ghi kiểu (soạn trước v0.85) hoặc kiểu lạ mở bằng **Web 2D**; chỉ thư đã chọn rõ "Phòng thư 3D" mới mở căn phòng 3D. Trang soạn admin mặc định Web 2D (đứng đầu danh sách), cạnh ô chọn đèn có ảnh đèn và link xem mẫu `/phong-thu?occasion=<dịp>&lamp=<đèn>`; thư viện QR hiện kiểu trải nghiệm và đèn của từng thư. Demo: `/phong-thu` (và `/phong-thu/web`) là web 2D, Phòng thư 3D ở `/phong-thu/3d`.
- **Khi đọc thư (D-141)**: đốm sáng (bokeh) bay chậm lên khắp trang và sparkle bốn cánh lấp lánh quanh viền tờ thư; thân thư hiện kiểu **viết tay** — mực chảy trái → phải trong từng chữ, nhịp theo số ký tự như đang viết, viết xong tối đa ~7 giây (có "Hiện toàn bộ lá thư"). Font viết tay có đủ dấu tiếng Việt: Dancing Script (lời đề tặng "Gửi …," viết bằng nét mực, chữ ký, tên trên phong bì) và Patrick Hand (thân thư, tái bút, lời nhắn bất ngờ) — giấy phép SIL OFL 1.1, tự host qua `@fontsource`. Giảm chuyển động: không có đốm sáng/sparkle, chữ hiện ngay.
- `[ASSUMPTION]` (D-141) Thư đã lưu với kiểu "Phòng thư 3D" trước v0.86 (mặc định cũ của trang soạn) giữ nguyên 3D; admin đổi kiểu từng thư nếu muốn. `[ASSUMPTION]` Không dùng Playwrite VN (font viết tay "Việt Nam" của Google) vì bản phát hành trên Fontsource chỉ có bộ Latin, thiếu chữ có dấu. Màu phong bì theo dịp là tông đất trầm (mù tạt, hồng đất, xanh rêu, vàng đồng, đất nung, xanh xám, tím nâu) để hợp brand guideline; tem dùng tranh Đông Hồ đã có trên web.

**Admin — mẫu và xem thử (D-139)**:
- **Mẫu lời chúc Phòng thư**: chọn một trong 7 dịp → điền sẵn dịp, nội dung nhiều đoạn và điều bất ngờ từ bảy lời chúc mẫu của Phòng thư; tên người nhận/người gửi đã gõ được giữ; đang có nội dung thì hỏi xác nhận trước khi thay. `[ASSUMPTION]` Mẫu luôn là thư chữ (video mẫu của bản demo không dùng cho đơn thật).
- **Xem thử trong Phòng thư**: mở toàn màn hình đúng kiểu (3D hoặc web 2D, D-140) người nhận sẽ thấy (không có hai video mở đầu), có hai nút cuối thư; đóng bằng ×, nút ↻ của phòng hoặc Esc. Thư chưa đủ (thiếu tên, nội dung, đường dẫn video) thì nút bị khoá và hiện lý do. Thay khung xem trước 2D cũ.

## 22. AI Mây

### 22.1 Phạm vi

| Năng lực | Vãng lai | Đã đăng nhập |
|---|:-:|:-:|
| Tour khám phá web | ✓ | ✓ |
| Trả lời về sản phẩm, giá (từ DB) | ✓ | ✓ |
| Trả lời FAQ, chính sách (từ DB) | ✓ | ✓ |
| Tra đơn bằng mã đơn + SĐT/email | ✓ | ✓ |
| Tra đơn của chính mình không cần nhập mã | – | ✓ |
| Thêm giỏ hàng, sửa/hủy đơn, sửa tài khoản | ✗ | ✗ (D-30, BR-AI-006) |
| Nhắc tới / tạo coupon | ✗ | ✗ `[CONFIRMED]` D-41 |
| Lưu lịch sử chat | Không `[CONFIRMED]` D-41 | Vĩnh viễn (D-19) |

### 22.2 Kiến trúc nghiệp vụ (bắt buộc)

- Mây chỉ lấy dữ liệu qua **danh sách hàm backend đã khai báo**, ví dụ `getProducts`, `getFaq`, `getPolicy`, `getMyOrders`, `lookupOrder(code, phoneOrEmail)`. Không truy vấn DB trực tiếp (D-29).
- Backend kiểm tra quyền theo phiên, không theo nội dung prompt.
- Chỉ trả về cho OpenAI các trường cần: mã đơn, trạng thái, công đoạn, ngày cập nhật, mã vận đơn. **Không** trả địa chỉ, SĐT, nội dung lời chúc (NFR-PRV-001).
- `lookupOrder` cần chống dò: giới hạn số lần thử sai `[CONFIRMED]` D-41.

### 22.3 Tour

- Tự bật ở lần truy cập đầu (D-30); đóng được; nhớ lựa chọn. Mở lại qua nút Mây `[CONFIRMED]` D-41 I-21.
- Không tự bật tại: trang QR, giỏ hàng, checkout, dashboard `[CONFIRMED]` D-41.
- Hành động được phép: cuộn tới mục, làm nổi bật phần tử, mở trang công khai. Không thao tác dữ liệu.
- Nội dung tour có ở 3 ngôn ngữ.

### 22.4 Hạn mức & lỗi (D-31 — `[CONFIRMED]` D-41, admin chỉnh được)

| Hạng mục | Vãng lai | Đã đăng nhập |
|---|---|---|
| Tin nhắn | 20 / phiên, 50 / ngày / IP | 100 / ngày |
| Độ dài tin nhắn | 500 ký tự | 500 ký tự |

| Tình huống | Hành vi | Câu mẫu (vi) |
|---|---|---|
| OpenAI lỗi / quá thời gian | Hiện câu ngẫu nhiên từ nhóm "ốm" | "Mây bị ốm rùi, chờ Mây khỏe lại xíu nha" |
| Hết lượt | Nhóm "mệt" | "Hôm nay Mây nói nhiều quá, mai mình trò chuyện tiếp nha" |
| Ngân sách tháng 80% | Cảnh báo admin | — |
| Ngân sách tháng 100% | Chuyển chế độ FAQ offline (không gọi API) | "Mây đang nghỉ ngơi, bạn xem thử mấy câu hỏi thường gặp nè" |
| Không có dữ liệu để trả lời | Nói không biết, gợi ý liên hệ | "Cái này Mây chưa biết, bạn liên hệ [kênh hỗ trợ] giúp Mây nha" |

Các câu thông báo có đủ vi/en/zh-Hans; admin sửa được. Nút "Dịch tự động" ở trang QR dùng chung ngân sách, không dùng chung hạn mức tin nhắn `[CONFIRMED]` D-41.

Kênh hỗ trợ người thật (Q-31): admin nhập tại cấu hình Mây (3 ngôn ngữ); để trống thì Mây chỉ nói "chưa biết", không gợi ý kênh `[CONFIRMED]` D-56.

**Hiện thực (v0.6)**

- **Bật/tắt OpenAI** `[CONFIRMED]` D-55, D-67: cờ trong cấu hình Mây, **mặc định bật** (PO đã duyệt I-14); admin tắt được. Khi tắt, hoặc server chưa có khoá OpenAI, Mây chạy **FAQ offline**: trả câu nhóm "nghỉ ngơi" + tối đa 3 câu FAQ khớp từ khoá câu hỏi `[ASSUMPTION]`.
- **Ngân sách tháng mặc định 20 USD** `[CONFIRMED]` D-58; chi phí tính theo token × đơn giá cấu hình ở server (`OPENAI_PRICE_*`); tháng tính theo giờ Việt Nam `[ASSUMPTION]`. Cảnh báo 80%/100% hiện ở trang cấu hình Mây và dashboard IT (kênh gửi cảnh báo chờ Q-24).
- **Timeout 15 giây** cho cả lượt trả lời (gồm các lần gọi hàm) `[CONFIRMED]` D-57 → câu nhóm "ốm".
- Câu trả lời của Mây là **văn bản thuần**: không markdown, không link/URL/tên miền — server tự bỏ nếu model vẫn viết `[ASSUMPTION]` (sau lỗi thật: Mây bịa link `lamvi.com`). Muốn dẫn tới sản phẩm thì nêu tên sản phẩm.
- Hàm backend Mây gọi được: `get_products`, `get_product(slug)`, `get_faq`, và (v0.35) `get_my_orders`, `lookup_order(code)`; (v0.63) `get_policies` — giao hàng, thanh toán, đổi trả, huỷ đơn, cách đặt hàng (nguồn D-98, D-113; không gồm chính sách riêng tư vì còn chờ `[LEGAL]` Q-40).
- **Tra đơn (v0.35, FR-AI-004, BR-AI-002, G-29)**: đăng nhập → `get_my_orders` (5 đơn gần nhất) và `lookup_order` chỉ trả đơn của chính mình, đơn người khác trả `not_found`. Vãng lai → khách gõ mã đơn + SĐT người nhận trong chat; **server** tách SĐT khỏi tin nhắn (SĐT vẫn bị che trước khi gửi OpenAI, NFR-PRV-001) rồi đối chiếu với đơn; thiếu SĐT → `need_phone`; sai mã/sai SĐT/mã sai định dạng đều trả cùng `not_found`. Kết quả chỉ gồm mã đơn, trạng thái, thanh toán, sản phẩm, tổng tiền — không địa chỉ, SĐT, tên người nhận (AC-004). `[ASSUMPTION]` Chống dò mã: tối đa 8 lần tra mỗi giờ cho mỗi tài khoản hoặc IP (băm với `MAY_HASH_SALT`), vượt thì `too_many_attempts`. `[ASSUMPTION]` Vãng lai chỉ đối chiếu bằng SĐT người nhận (chưa hỗ trợ email vì email bị che trước OpenAI). Đơn payOS quá hạn thanh toán hiển thị là đã huỷ như trang đơn (BR-PAY-003). Sửa kèm: lời nhắc hệ thống của Mây còn ghi giá "chưa gồm VAT" (trái D-68) → đã đổi thành "đã gồm VAT".
- Tối đa 4 vòng gọi hàm mỗi lượt; hết vòng mà chưa có câu trả lời → câu "chưa biết" `[ASSUMPTION]`.
- **Kiểm tra số liệu ở server (BR-AI-003)**: mọi số từ 4 chữ số trở lên trong câu trả lời (giá, năm, mã…) phải có trong kết quả hàm của lượt đó; nếu không → thay bằng câu "chưa biết" `[DERIVED]`.
- **Không gửi SĐT, email sang OpenAI** — server thay bằng `[phone]`, `[email]` trong tin nhắn và lịch sử trước khi gửi `[DERIVED]` NFR-PRV-001.
- **Chặn nhắc giảm giá ở server (BR-AI-005)**: câu trả lời có từ khoá giảm giá/khuyến mãi/coupon/voucher/%, hoặc số tiền viết tắt (799k, 1,05 triệu, 万) → thay bằng câu "chưa biết" `[ASSUMPTION]` (danh sách từ khoá do dev đặt, BA/PO bổ sung được).
- Lịch sử gửi kèm cho OpenAI: tối đa 10 lượt, mỗi lượt cắt theo độ dài tối đa tin nhắn (500 ký tự) `[ASSUMPTION]`.
- Không đọc được chi phí tháng → coi như hết ngân sách (FAQ offline); ghi chi phí hoặc lưu lịch sử lỗi → vẫn trả câu trả lời cho khách, ghi log `[ASSUMPTION]` NFR-AVL-001.
- Hạn mức theo phiên của khách vãng lai dùng mã phiên do trình duyệt tạo; hạn mức theo IP dùng IP đã băm, không lưu IP thô `[ASSUMPTION]`. Hạn mức theo ngày tính theo giờ Việt Nam `[ASSUMPTION]`.
- Khách vãng lai: lịch sử chỉ giữ trong tab trình duyệt (sessionStorage), gửi kèm tối đa 10 lượt gần nhất làm ngữ cảnh `[ASSUMPTION]`; server không lưu (BR-AI-008).
- Người đã đăng nhập: lưu cả câu hỏi gốc và câu trả lời; xem ở trang tài khoản (FR-ACC-004). Quyền xoá lịch sử chờ `[LEGAL]` I-15.
- Tour: 5 bước trên trang chủ (giới thiệu → bộ sưu tập → hai mã QR → hỏi đáp → nút Mây); chỉ tự bật khi lần đầu vào **trang chủ** `[ASSUMPTION]`; bấm "Dẫn tour" ở trang khác thì về trang chủ rồi chạy tour. Nội dung tour do đội dev soạn — chờ Marketing `[ASSUMPTION]` (G-14).
- Mascot Mây hiện trên mọi trang khách (trừ `/admin`, `/it`); lỗi của Mây không làm vỡ trang (NFR-AVL-001).
- Bảo trì bật (D-54) → gửi tin cho Mây trả 503, khung chat báo "đang bảo trì" `[DERIVED]`.
- Model mặc định `gpt-4o-mini`, đổi qua `OPENAI_MODEL` `[ASSUMPTION]` (tech lead chốt).

### 22.5 Quy tắc "chỉ nói thông tin thật" (kiểm thử được)

- Mọi giá, trạng thái đơn, ngày, chính sách Mây nêu phải có trong kết quả hàm backend của **chính lượt trả lời đó**.
- Không hứa ngày giao, không cam kết đổi trả/hoàn tiền, không đưa coupon.
- Mây trả lời bằng ngôn ngữ giao diện đang chọn `[CONFIRMED]` D-41.
- Hiển thị rõ Mây là trợ lý AI `[CONFIRMED]` D-41.

### 22.6 Lịch sử chat

- Lưu vĩnh viễn với người đã đăng nhập (D-19).
- `[LEGAL]` I-15: quyền yêu cầu xóa; xử lý khi xóa tài khoản.
- ~~`[LEGAL]` I-14: gửi dữ liệu sang OpenAI (máy chủ ngoài VN).~~ Đã duyệt `[CONFIRMED]` D-67 — vẫn giữ NFR-PRV-001 (không gửi SĐT/email/địa chỉ).

---

## 23. Đa ngôn ngữ, SEO, Analytics

### 23.1 Đa ngôn ngữ

| Chủ đề | Quy tắc |
|---|---|
| Ngôn ngữ | vi (mặc định), en, zh-Hans (D-23) |
| Phạm vi dịch | Giao diện, sản phẩm, FAQ, chính sách, tour Mây, câu lỗi Mây, trang QR, thông báo `[CONFIRMED]` D-41 |
| Không dịch | Nội dung lời chúc (chỉ dịch khi bấm nút, D-27); thiệp giấy (D-25) |
| Văn bản pháp lý | Bản tiếng Việt có giá trị ưu tiên khi có mâu thuẫn `[LEGAL]` R-11 |
| Chọn ngôn ngữ | Nằm trên URL (`/`, `/en/`, `/zh/`) `[CONFIRMED]` D-37. Mã `zh` trên URL tương ứng zh-Hans (thuộc tính `lang="zh-Hans"`) |
| Thiếu bản dịch | Hiển thị tiếng Việt `[CONFIRMED]` D-40 |
| Bản dịch hiện có | Bản en/zh của giao diện, sản phẩm, FAQ do đội dev soạn — chờ PO duyệt `[ASSUMPTION]` (G-14) |

### 23.2 SEO

- Trang công khai phải render sẵn HTML (pre-render hoặc SSR). **SSR trong Express** — một server Node phục vụ cả web và API, mỗi request render với dữ liệu mới nhất từ DB `[CONFIRMED]` D-49.
- URL riêng mỗi ngôn ngữ + `hreflang` + sitemap + meta title/description theo trang và ngôn ngữ.
- Structured data sản phẩm phải khớp cách hiển thị giá: JSON-LD `Product` có `Offer` giá **đã gồm VAT** kèm `valueAddedTaxIncluded: true` `[CONFIRMED]` D-68 (thay D-50). Đổi cách hiển thị giá thì phải sửa JSON-LD cùng lúc.
- `noindex`: trang QR lời chúc, dashboard, giỏ hàng, checkout, admin, trang lô (D-44), trang đăng nhập/đăng ký/quên & đặt lại mật khẩu, trang 404.

**Hiện thực (v0.19)**

| Trang | SSR | Index | Ghi chú |
|---|---|---|---|
| Trang chủ `/`, `/en`, `/zh` | Có | Có | title/description theo ngôn ngữ, canonical + hreflang (vi, en, zh-Hans, x-default = vi); JSON-LD `Organization` + `WebSite` |
| Chi tiết sản phẩm | Có | Có (chỉ Published) | title "{tên} — LAMVI…", JSON-LD `Product` (D-68) + `BreadcrumbList`; `og:image` là ảnh sản phẩm nếu có (D-77); Draft/Hidden/không có → 404 |
| Trang QR lô `/lo/:code` | Có | Không (D-44) | Không có trong sitemap. Vẫn được CDN giữ (công khai, không phụ thuộc phiên) |
| Đăng nhập, đăng ký, quên/đặt lại mật khẩu, tài khoản, giỏ, checkout, chi tiết đơn, admin | Không — chỉ khung HTML `[DERIVED]` (nội dung phụ thuộc phiên ở trình duyệt) | Không | Header `X-Robots-Tag: noindex`, `Cache-Control: private, no-store` |
| Đường dẫn không tồn tại | Có | Không | HTTP 404 |

- Phân loại trang **không phân biệt hoa/thường** (React Router cũng vậy): `/ADMIN`, `/Account` vẫn là trang riêng tư `[DERIVED]`.
- `sitemap.xml`: trang chủ + sản phẩm Published × 3 ngôn ngữ, kèm `xhtml:link` hreflang và `lastmod` `[DERIVED]`.
- `robots.txt`: chỉ `Disallow` `/api/` và `/admin`; các trang riêng tư dùng `noindex` (để bot đọc được noindex) `[ASSUMPTION]`.
- Open Graph: `og:title`, `og:description`, `og:url`, `og:type`, `og:locale`, `og:site_name`, `og:image` (1200×630) + thẻ Twitter `summary_large_image`. Ảnh mặc định `public/images/og/default.png` dựng từ ảnh CC0 `[ASSUMPTION]` — thay khi có ảnh sản phẩm thật.
- Cache: trang công khai `public, s-maxage=60, stale-while-revalidate=300` (SSR trang công khai không phụ thuộc phiên đăng nhập); `sitemap.xml` 1 giờ; `robots.txt` 1 ngày `[DERIVED]`.
- Câu meta description trang chủ và mẫu tiêu đề sản phẩm do đội dev soạn — chờ Marketing duyệt `[ASSUMPTION]` (G-14).
- URL gốc trong canonical/sitemap lấy từ biến môi trường `PUBLIC_SITE_URL`, tự cắt dấu `/` thừa ở cuối `[DERIVED]`.

### 23.3 Google Analytics

- Sự kiện `[CONFIRMED]` D-41: `view_item`, `add_to_cart`, `begin_checkout`, `purchase`, `cancel_order`, `open_qr_gift`, `confirm_gift_received`, `open_qr_batch`, `mascot_open`, `mascot_tour_complete`, `mascot_error`.
- Sự kiện thêm v0.40 `[ASSUMPTION]`: `login_view` (tham số `source=checkout`) — gửi khi khách bị chuyển từ giỏ hàng/thanh toán sang trang đăng nhập; dùng đo phễu `begin_checkout` → `login_view` → `purchase` (G-95).
- Không gửi token QR (URL trang QR phải được làm sạch trước khi gửi), không gửi dữ liệu cá nhân (NFR-PRV-002).
- `[CONFIRMED]` D-72 (chốt `[LEGAL]` Q-32): **không có banner xin đồng ý cookie** — GA chạy ngay khi vào web; việc dùng GA nêu trong Chính sách riêng tư. **Thay bởi D-102 (v0.41): nay có banner đồng ý và Consent Mode v2.**

**Hiện thực (v0.19)**

| Chủ đề | Quy tắc |
|---|---|
| Bật/tắt | Chỉ nhúng khi có `GA_MEASUREMENT_ID` (dạng `G-…`); ID sai định dạng bị bỏ qua. Đặt **chỉ ở Production**, không ở Preview |
| Trang không đo | `/admin`, `/it` (trang nội bộ) không nhúng GA |
| page_view | SPA nên tắt `send_page_view` tự động; client gửi tay ở mỗi lần điều hướng |
| Làm sạch (NFR-PRV-002) | Bỏ query + hash; thay đoạn bí mật của đường dẫn bằng nhãn cố định (`/qr/:token`, `/reset-password/:token`, không phân biệt hoa/thường, gộp `//`); **mọi** sự kiện tự mang đường dẫn đã làm sạch để GA không tự đọc URL thật |
| Tham số sự kiện | Danh sách tên sự kiện **đóng** (ngoài danh sách bị bỏ qua); tham số chỉ nhận số/boolean/chuỗi ≤ 100 ký tự, bỏ object/mảng |
| Sự kiện đã nối | `view_item`, `add_to_cart`, `begin_checkout`, `purchase`, `cancel_order`, `open_qr_batch`, `mascot_open`, `mascot_tour_complete`, `mascot_error`. Còn `open_qr_gift`, `confirm_gift_received` — chờ trang QR lời chúc |
| Lỗi GA | GA bị chặn/hỏng không được ném lỗi ra ứng dụng (NFR-AVL-001) |

**Báo cáo realtime trong admin (v0.20)**

- `[ASSUMPTION]` Yêu cầu từ PO: "thêm báo cáo GA xem realtime vào Admin dashboard". Trang `/admin/analytics` (admin và IT) đọc **GA4 Data API `runRealtimeReport`** qua server bằng service account; trình duyệt không gọi Google và không giữ khoá.
- `[ASSUMPTION]` Hiển thị: số người đang online và lượt xem trong 30 phút qua, biểu đồ người dùng theo từng phút, top trang, quốc gia, thiết bị. Tự làm mới 30 giây; server cache 15 giây để nhiều admin không nhân số lần gọi Google.
- Chỉ số liệu gộp, không có dữ liệu cá nhân (NFR-PRV-002). Thiếu `GA_PROPERTY_ID`/khoá service account → trang hướng dẫn cài đặt, không lỗi. GA lỗi → 502 `GA_AUTH|GA_QUOTA|GA_UPSTREAM`, không lộ nội dung lỗi của Google.

---

## 24. Business rules

| ID | Quy tắc | Nguồn |
|---|---|---|
| BR-ACC-001 | Chỉ người dùng đã đăng nhập mới tạo được đơn hàng. | D-36 |
| BR-PRC-001 | Tổng = Σ(giá đã gồm VAT × SL) − giảm giá + phí ship; VAT tách ngược từ tổng. Tính phía server. | D-68, D-69 |
| BR-PRC-002 | Giá dòng hàng được chốt tại thời điểm tạo đơn; thay đổi giá sau đó không ảnh hưởng đơn. | `[CONFIRMED]` D-41 |
| BR-PRC-003 | Mọi nơi hiển thị giá phải có chú thích "đã gồm VAT". | D-68 |
| BR-CPN-001 | Coupon chỉ áp được khi thỏa điều kiện hợp lệ ở §14. | D-21 |
| BR-CPN-002 | Coupon được kiểm tra lại ngay lúc tạo đơn; không hợp lệ thì không tạo đơn và báo khách. | `[CONFIRMED]` D-41 |
| BR-CPN-003 | Mỗi đơn dùng tối đa 1 coupon. | `[CONFIRMED]` D-41 C-4 |
| BR-PAY-001 | Đơn payOS chỉ chuyển CONFIRMED khi nhận webhook PAID đã xác minh chữ ký và số tiền khớp. | D-35 |
| BR-PAY-002 | Webhook trùng mã giao dịch không làm thay đổi trạng thái lần hai. | `[DERIVED]` |
| BR-PAY-003 | Đơn payOS quá hạn thanh toán chuyển CANCELLED và trả lượt coupon. | `[CONFIRMED]` D-41 |
| BR-PAY-004 | Đơn có người nhận là người khác không được chọn COD **khi payOS đang bật**. Khi payOS tắt (D-113) chỉ còn COD nên quy tắc tạm không áp dụng. | `[CONFIRMED]` D-41, D-113 |
| BR-ORD-001 | Người mua hủy được đơn khi trạng thái trước SHIPPED. | D-06 |
| BR-ORD-002 | Đơn chỉ chuyển SHIPPED khi video lô của mọi dòng hàng đã xuất bản. | `[CONFIRMED]` D-41 BR-FUL-001 |
| BR-SHP-001 | Người mua chọn người nhận = bản thân / người khác; địa chỉ + SĐT theo lựa chọn. | D-02 |
| BR-SHP-002 | Chỉ giao trong Việt Nam; tiền tệ VND. | D-32 |
| BR-MSG-001 | Lời chúc không sửa được khi đơn đã SHIPPED. | D-13 |
| BR-MSG-008 | Phần chữ của lời chúc không sửa được khi đơn đã PACKED. | `[CONFIRMED]` D-41 I-10 |
| BR-MSG-002 | Đơn Tự mua chỉ có lời chúc khi người mua tích "Thêm lời chúc". | D-14 |
| BR-MSG-003 | Lời chúc dạng chữ lưu vô thời hạn. | D-12 |
| BR-MSG-004 | Giọng nói/video bị xóa sau 30 ngày kể từ lúc người nhận bấm "Tôi đã nhận được quà" lần đầu. | D-26 |
| BR-MSG-005 | Trang QR hiện bản gốc; bản dịch chỉ hiện khi bấm "Dịch tự động". | D-27 |
| BR-MSG-006 | Không ai xác nhận: giọng nói/video vẫn bị xoá 90 ngày kể từ khi đơn giao thành công. | D-75 |
| BR-MSG-007 | Lượt mở trang QR trước khi bấm xác nhận không bắt đầu đếm ngược. | D-26 |
| BR-QR-001 | QR đơn hàng chỉ chứa token ngẫu nhiên; không chứa dữ liệu cá nhân dạng đọc được. | D-29, I-01 |
| BR-QR-002 | QR đèn trỏ tới video lô; video lô không bị xóa. | D-10 |
| BR-CARD-001 | Mọi đơn có thiệp cảm ơn in Anh–Việt kèm QR đơn hàng. | D-28 `[CONFIRMED]` D-41 |
| BR-CARD-002 | Thiệp viết tay tiếng Việt chỉ có trong đơn có lời chúc. | D-28 `[CONFIRMED]` D-41 |
| BR-RET-001 | Yêu cầu đổi trả bắt buộc kèm video quay liên tục từ lúc khui hàng. | D-07 |
| BR-AI-001 | Mây chỉ truy cập dữ liệu qua hàm backend được khai báo. | D-29 |
| BR-AI-002 | Mây chỉ trả thông tin đơn khi backend xác thực người hỏi là chủ đơn (phiên đăng nhập, hoặc mã đơn + SĐT/email khớp). | D-29 |
| BR-AI-003 | Mọi số liệu Mây nêu phải lấy từ kết quả hàm backend trong cùng lượt trả lời. | D-16 |
| BR-AI-004 | Khi OpenAI lỗi, hết lượt, hết ngân sách: hiện câu thông báo tương ứng bằng ngôn ngữ đang chọn. | D-20, D-31 |
| BR-AI-005 | Mây không đưa ra coupon, không cam kết ngày giao/đổi trả/hoàn tiền. | `[CONFIRMED]` D-41 |
| BR-AI-006 | Mây không thực hiện thao tác thay đổi dữ liệu. | D-30 |
| BR-AI-007 | Tour tự bật ở lần truy cập đầu; không tự bật tại trang QR, giỏ hàng, checkout, dashboard. | D-30 + `[CONFIRMED]` D-41 | **Sửa bởi D-103 (v0.41): tour không tự bật; chỉ chạy khi khách bấm "Dẫn tour".**
| BR-AI-008 | Lịch sử chat người đã đăng nhập lưu vô thời hạn; chat vãng lai không lưu. | D-19 + `[CONFIRMED]` D-41 |
| BR-SEO-001 | Trang QR lời chúc, dashboard, giỏ, checkout, admin đặt `noindex`. | `[CONFIRMED]` D-41 |
| BR-GA-001 | Không gửi token QR và dữ liệu cá nhân tới Google Analytics. | `[CONFIRMED]` D-41 |

---

## 25. User stories (trọng tâm)

**US-001 — Đặt quà giao tận tay người nhận**
Là người mua, tôi muốn đặt đèn làm quà và giao thẳng tới người nhận, để tặng mà không phải tự đi giao.
- AC-001: Given đã đăng nhập và giỏ có hàng, When chọn "Mua tặng" và "Người nhận là người khác", Then form yêu cầu tên, SĐT, địa chỉ người nhận.
- AC-002: Given người nhận là người khác, When tới bước thanh toán, Then không hiển thị COD (BR-PAY-004).
- AC-003: Given chưa đăng nhập, When bấm "Thanh toán", Then chuyển tới đăng nhập và quay lại checkout với giỏ còn nguyên.

**US-002 — Thanh toán payOS**
Là người mua, tôi muốn thanh toán qua payOS để đơn được xác nhận ngay.
- AC-001: Given đơn PENDING_PAYMENT, When payOS gửi webhook PAID hợp lệ với số tiền khớp, Then đơn chuyển CONFIRMED đúng một lần.
- AC-002: Given khách quay về return URL trước khi có webhook, Then trang hiện "Đang chờ xác nhận thanh toán", đơn vẫn PENDING_PAYMENT.
- AC-003: Given webhook đến hai lần cùng mã giao dịch, Then lần hai không đổi trạng thái, không gửi thông báo lần hai.
- AC-004: Given quá hạn thanh toán (Q-15), Then đơn CANCELLED và lượt coupon được trả lại.

**US-003 — Soạn lời chúc**
Là người mua, tôi muốn ghi lời chúc bằng chữ, giọng nói hoặc video để người nhận xem khi quét QR.
- AC-001: Given đơn chưa SHIPPED, When lưu lời chúc, Then lời chúc được cập nhật.
- AC-002: Given đơn đã PACKED, When sửa phần chữ, Then hệ thống từ chối (BR-MSG-008).
- AC-003: Given đơn đã SHIPPED, When sửa bất kỳ phần nào, Then hệ thống từ chối và giải thích lý do.

**US-004 — Người nhận xem lời chúc**
Là người nhận, tôi muốn quét QR trên thiệp để xem lời chúc mà không cần tài khoản.
- AC-001: Given token hợp lệ và đơn đã SHIPPED, When mở link, Then thấy nút "Tôi đã nhận được quà", chưa thấy nội dung.
- AC-002: When bấm nút lần đầu, Then `confirmed_at` được ghi, media hiện kèm đếm ngược 30 ngày.
- AC-003: Given đã quá 30 ngày từ `confirmed_at`, When mở link, Then chỉ còn chữ và thông báo media đã hết hạn; file media không còn truy cập được.
- AC-004: Given token không tồn tại, Then trang 404 chung, không tiết lộ đơn có tồn tại hay không.
- AC-005: When bấm "Dịch tự động", Then hiện bản dịch dưới bản gốc, có nhãn "Dịch tự động".

**US-005 — Xem video lô**
Là người sở hữu đèn, tôi muốn quét QR trên đèn để xem đèn được làm như thế nào.
- AC-001: Given QR đèn hợp lệ, When quét, Then phát video lô, không cần đăng nhập, ở bất kỳ thời điểm nào.

**US-006 — Hủy đơn**
Là người mua, tôi muốn hủy đơn trước khi gửi hàng.
- AC-001: Given đơn trước SHIPPED, When bấm hủy và xác nhận, Then đơn CANCELLED.
- AC-002: Given đơn SHIPPED trở đi, Then không hiển thị nút hủy; gọi API hủy bị từ chối.
- AC-003: Given đơn payOS đã PAID bị hủy, Then tạo bản ghi hoàn tiền trạng thái REFUND_PENDING.

**US-007 — Yêu cầu đổi trả**
Là người mua, tôi muốn gửi yêu cầu đổi trả kèm video khui hàng.
- AC-001: Given đơn DELIVERED trong thời hạn 7 ngày (D-98), When gửi yêu cầu không có video, Then hệ thống từ chối.
- AC-002: When gửi kèm video, Then yêu cầu ở trạng thái chờ duyệt và admin thấy trong danh sách.

**US-008 — Mây tra đơn**
Là khách, tôi muốn hỏi Mây tình trạng đơn của mình.
- AC-001: Given đã đăng nhập, When hỏi "đơn của tôi tới đâu rồi", Then Mây trả lời trạng thái và công đoạn đúng như DB.
- AC-002: Given đã đăng nhập, When hỏi về mã đơn của người khác, Then Mây trả lời không tìm thấy, không lộ thông tin.
- AC-003: Given vãng lai, When cung cấp mã đơn + SĐT khớp, Then Mây trả lời trạng thái; không khớp thì báo không tìm thấy.
- AC-004: Câu trả lời không chứa địa chỉ, SĐT.

**US-009 — Mây khi lỗi**
- AC-001: Given OpenAI lỗi, When khách gửi tin, Then hiện một câu từ nhóm "ốm" bằng ngôn ngữ đang chọn trong thời gian tối đa 15 giây (D-57).
- AC-002: Given hết ngân sách tháng, Then Mây chuyển FAQ offline, không gọi OpenAI.

**US-010 — Tour Mây**
- AC-001: Given lần truy cập đầu tại trang chủ, Then tour tự bật. *(Thay bởi D-103, v0.41: không tự bật; tour chạy qua nút "Dẫn tour" của Mây.)*
- AC-002: Given đã đóng tour, When quay lại, Then tour không tự bật.
- AC-003: Given đang ở trang QR / giỏ / checkout, Then tour không tự bật.

**US-011 — Admin tạo coupon**
- AC-001: When tạo coupon với đủ thuộc tính (§14), Then coupon áp dụng được theo BR-CPN-001.
- AC-002: When tắt coupon, Then đơn tạo sau đó không áp được; đơn đã tạo không đổi.
- AC-003: Mọi thay đổi coupon được ghi log (NFR-AUD-001).

**US-012 — Đổi ngôn ngữ**
- AC-001: When chọn en/zh, Then URL đổi sang tiền tố tương ứng và toàn bộ giao diện đổi ngôn ngữ.

---

## 26. Use cases

### UC-01 — Đặt hàng & thanh toán payOS
| Mục | Nội dung |
|---|---|
| Actor | Người mua (đã đăng nhập); payOS |
| Tiền điều kiện | Giỏ có ≥1 sản phẩm Published |
| Luồng chính | 1. Mở checkout → 2. Chọn loại đơn, người nhận, ngôn ngữ QR → 3. Nhập coupon → 4. Server tính giá → 5. Chọn payOS → 6. Server tạo đơn PENDING_PAYMENT + link payOS → 7. Khách thanh toán → 8. Webhook PAID → đơn CONFIRMED → 9. Thông báo |
| Luồng thay thế | 5a. Chọn COD → đơn CONFIRMED ngay (nếu BR-PAY-004 cho phép) |
| Ngoại lệ | 4a. Giá/coupon đổi giữa chừng → hiện bảng giá mới. 7a. Hết hạn → CANCELLED. 8a. Webhook sai chữ ký → bỏ qua, ghi log. 8b. Số tiền không khớp → gắn cờ admin. 8c. Webhook tới khi đơn đã CANCELLED → gắn cờ hoàn tiền |
| Hậu điều kiện | Đơn CONFIRMED; coupon ghi nhận đã dùng |
| Quy tắc | BR-ACC-001, BR-PRC-*, BR-CPN-*, BR-PAY-* |

### UC-02 — Người nhận mở lời chúc
| Mục | Nội dung |
|---|---|
| Actor | Người nhận |
| Tiền điều kiện | Có thiệp cảm ơn với QR đơn hàng |
| Luồng chính | 1. Quét QR → 2. Server kiểm tra token → 3. Đơn đã SHIPPED → hiện nút xác nhận → 4. Bấm → ghi `confirmed_at` → 5. Hiện chữ + media + đếm ngược |
| Luồng thay thế | 3a. Đơn chưa SHIPPED → "Món quà đang được chuẩn bị". 5a. Bấm "Dịch tự động". 5b. Bấm "Tải về" |
| Ngoại lệ | 2a. Token sai → 404 chung. 5c. Media đã hết hạn → chỉ chữ. 5d. Dịch lỗi → câu lỗi kiểu Mây |
| Quy tắc | BR-MSG-003…007, BR-QR-001 |

### UC-03 — Mây tra đơn
| Mục | Nội dung |
|---|---|
| Actor | Khách (vãng lai/đã đăng nhập); OpenAI |
| Luồng chính | 1. Khách hỏi → 2. Mây gọi `getMyOrders` (đăng nhập) hoặc hỏi mã đơn + SĐT/email rồi gọi `lookupOrder` → 3. Backend kiểm quyền → 4. Trả trường tối thiểu → 5. Mây trả lời |
| Ngoại lệ | 3a. Không khớp → "không tìm thấy". 3b. Thử sai quá số lần → tạm khóa tra cứu. 5a. OpenAI lỗi → câu "ốm" |
| Quy tắc | BR-AI-001…004 |

### UC-04 — Hủy đơn
| Mục | Nội dung |
|---|---|
| Actor | Người mua / Admin |
| Luồng chính | 1. Bấm hủy → 2. Server kiểm tra trạng thái trước SHIPPED → 3. Đơn CANCELLED → 4. payOS đã PAID → tạo REFUND_PENDING → 5. Trả lượt coupon (C-8) → 6. Thông báo |
| Ngoại lệ | 2a. Admin vừa chuyển SHIPPED cùng lúc → thao tác đến sau bị từ chối (kiểm tra trạng thái nguyên tử) |
| Quy tắc | BR-ORD-001 |

### UC-05 — Đổi trả
| Mục | Nội dung |
|---|---|
| Actor | Người mua; Admin |
| Luồng chính | 1. Chọn đơn DELIVERED → 2. Chọn dòng hàng, lý do → 3. Tải video khui hàng → 4. Gửi → 5. Admin duyệt → 6. Admin ghi nhận kết quả (hoàn tiền/làm lại) |
| Ngoại lệ | 3a. Không có video → không gửi được. 1a. Quá hạn (7 ngày — D-98) → không hiện nút. 5a. Từ chối kèm lý do |
| Quy tắc | BR-RET-001 |

---

## 27. Ma trận edge case

| Nhóm | Tình huống | Hành vi mong đợi | Quyết định |
|---|---|---|---|
| Giỏ | Sản phẩm bị ẩn khi đang trong giỏ | Cảnh báo, chặn checkout dòng đó | `[CONFIRMED]` D-41 |
| Giỏ | Giá đổi sau khi thêm vào giỏ | Hiện giá mới; chốt giá lúc tạo đơn | `[CONFIRMED]` D-41 BR-PRC-002 |
| Checkout | Coupon hết hạn/hết lượt giữa lúc checkout | Kiểm tra lại lúc tạo đơn, báo khách | `[CONFIRMED]` D-41 BR-CPN-002 |
| Checkout | Khách bấm "Đặt hàng" hai lần | Chỉ tạo một đơn (khóa trùng theo phiên checkout) | `[DERIVED]` |
| Thanh toán | Webhook payOS đến chậm | Trang chờ + backend hỏi lại payOS | `[CONFIRMED]` D-41 |
| Thanh toán | Webhook trùng | Idempotent | BR-PAY-002 |
| Thanh toán | Thanh toán thành công sau khi đơn hết hạn | Gắn cờ hoàn tiền thủ công | `[CONFIRMED]` D-41 |
| Thanh toán | Số tiền nhận khác đơn | Không xác nhận, gắn cờ admin | `[CONFIRMED]` D-41 |
| Thanh toán | Khách thanh toán thành công nhưng tạo đơn lỗi | Không xảy ra theo thiết kế: đơn được tạo **trước** khi tạo link payOS | `[DERIVED]` |
| Thanh toán | COD, người nhận là người khác | Chặn COD | BR-PAY-004, D-41 |
| Đơn | Khách hủy cùng lúc admin chuyển SHIPPED | Thao tác đến sau bị từ chối | `[DERIVED]` |
| Đơn | Hủy đơn đã PAID đang IN_PRODUCTION | Hoàn bao nhiêu? | Q-20 |
| Lời chúc | Chưa soạn lời chúc khi đơn tới PACKED/SHIPPED | ? | Q-08 |
| Lời chúc | Sửa chữ sau khi thiệp đã viết | Chặn từ PACKED | `[CONFIRMED]` D-41 BR-MSG-008 |
| QR | Nhân viên/người mua quét thử | Không bắt đầu đếm ngược (chưa bấm xác nhận) | D-26 |
| QR | App chat tự mở link để tạo preview | Không bắt đầu đếm ngược (cần bấm nút) | D-26 |
| QR | Người nhận không bao giờ bấm xác nhận | ? | Q-26 |
| QR | Quét trước khi đơn SHIPPED | "Món quà đang được chuẩn bị" | `[CONFIRMED]` D-41 |
| QR | Đơn bị hủy, thiệp chưa gửi | Token vô hiệu | `[CONFIRMED]` D-41 |
| QR | Mất thiệp / người lạ nhặt được thiệp | Người lạ xem được lời chúc | Rủi ro chấp nhận? Q-33 |
| QR | Quét QR đèn khi video lô chưa xuất bản | Không xảy ra với đèn đã giao (BR-ORD-002); nếu vẫn quét được thì hiện trang "không tìm thấy" chung | `[CONFIRMED]` D-41 + `[ASSUMPTION]` |
| Đổi trả | Người nhận quà khui hàng không quay video | Không đủ điều kiện đổi trả | D-07 — giảm thiểu bằng hướng dẫn trên thiệp |
| Mây | Khách yêu cầu xem đơn người khác | Từ chối | BR-AI-002 |
| Mây | Khách hỏi giảm giá | Không đưa coupon | `[CONFIRMED]` D-41 BR-AI-005 |
| Mây | OpenAI lỗi | Câu "ốm" | D-20 |
| Mây | Hết ngân sách | FAQ offline | `[CONFIRMED]` D-41 |
| Mây | Dò mã đơn + SĐT hàng loạt | Giới hạn thử sai | `[CONFIRMED]` D-41 |
| i18n | Thiếu bản dịch | Hiện tiếng Việt | `[CONFIRMED]` D-41 |
| i18n | Khách viết lời chúc bằng tiếng Trung | Thiệp viết tay xử lý thế nào? | Q-29 |

---

## 28. Truy vết

| Quyết định / nguồn | FR | BR | US | UC |
|---|---|---|---|---|
| D-36 bắt buộc tài khoản | FR-ACC-001, FR-CHK-001 | BR-ACC-001 | US-001 | UC-01 |
| D-35 payOS/COD | FR-PAY-001/002, FR-CHK-007 | BR-PAY-001…004 | US-002 | UC-01 |
| D-02 người nhận | FR-CHK-004 | BR-SHP-001 | US-001 | UC-01 |
| D-06 hủy | FR-ORD-001 | BR-ORD-001 | US-006 | UC-04 |
| D-07 đổi trả | FR-RET-001/002 | BR-RET-001 | US-007 | UC-05 |
| D-12, D-26, D-27 lời chúc | FR-QR-002…005 | BR-MSG-003…007 | US-004 | UC-02 |
| D-13, I-10 khóa sửa | FR-ACC-003 | BR-MSG-001, BR-MSG-008 | US-003 | — |
| D-01, D-10 QR đèn | FR-QR-006/007 | BR-QR-002, BR-ORD-002 | US-005 | — |
| D-15, D-16, D-29 Mây | FR-AI-003/004 | BR-AI-001…003 | US-008 | UC-03 |
| D-20, D-31 lỗi & hạn mức | FR-AI-005/007 | BR-AI-004 | US-009 | UC-03 |
| D-30 tour | FR-AI-002 | BR-AI-006/007 | US-010 | — |
| D-21 coupon | FR-CPN-001/002 | BR-CPN-001…003 | US-011 | UC-01 |
| D-23 i18n | FR-I18N-001 | — | US-012 | — |
| D-05, D-49, D-50 SEO/GA | FR-SEO-001, FR-GA-001 | BR-SEO-001, BR-GA-001 | — | — |
| D-37, D-40 URL ngôn ngữ, dự phòng vi | FR-I18N-001 | — | US-012 | — |
| D-39 trạng thái sản phẩm | FR-CAT-001, FR-CAT-004 | — | — | — |
| D-42 đăng nhập email | FR-ACC-001 | BR-ACC-001 | — | — |
| D-43, D-44 QR lô | FR-QR-006 | BR-QR-002 | US-005 | — |

**Yêu cầu mồ côi (chưa có US/UC)**: FR-CAT-004, FR-AI-006, FR-QR-007 (admin lô), FR-SEO-001, FR-GA-001 — cần bổ sung US ở bản sau.
**Yêu cầu trùng**: không phát hiện.

---

## 29. Sổ rủi ro

| ID | Rủi ro | Ảnh hưởng | Xác suất | Bằng chứng | Giảm thiểu | Người quyết |
|---|---|---|---|---|---|---|
| R-03 | Chữ trên thiệp và lời chúc online lệch nhau | Trung bình | UNKNOWN | D-13 cho sửa đến SHIPPED, thiệp viết lúc PACKED | BR-MSG-008 | PO |
| R-04 | Token QR bị đoán hoặc thiệp rơi vào tay người lạ | Cao — lộ lời chúc riêng | UNKNOWN | QR là link bearer | Token ngẫu nhiên; Q-33 | PO / Tech lead |
| R-05 | Testimonial cố định bị coi là đánh giá giả | Cao — pháp lý | UNKNOWN | `App.jsx:59-78` | Q-23 | PO |
| R-06 | COD cho quà giao người khác → người nhận trả tiền / từ chối | Cao — trải nghiệm | UNKNOWN | D-02 + D-35 | BR-PAY-004 | PO |
| R-07 | Mây nói sai giá/chính sách | Cao | UNKNOWN | LLM | BR-AI-003, BR-AI-005 | PO |
| R-08 | Chi phí OpenAI tăng vọt | Trung bình | UNKNOWN | Chat mở cho vãng lai | Hạn mức + trần ngân sách | PO |
| R-09 | Media lưu vô thời hạn khi không ai xác nhận | Trung bình — chi phí | UNKNOWN | D-26 | Q-26 | PO |
| R-10 | Nội dung web hứa "vĩnh viễn", "từng đèn" trái quyết định | Cao — quảng cáo sai | Chắc chắn nếu không sửa | §31.2 | Sửa nội dung | PO / Marketing |
| R-11 | Bản dịch chính sách lệch bản gốc | Trung bình | UNKNOWN | 3 ngôn ngữ | Bản VN ưu tiên | Pháp chế |
| R-12 | Lộ dữ liệu đơn qua Mây | Cao | UNKNOWN | Prompt injection | BR-AI-001/002 | Tech lead |
| R-13 | Chuyển dữ liệu cá nhân sang OpenAI | Cao — pháp lý | UNKNOWN | Máy chủ ngoài VN | NFR-PRV-001; I-14 (đã duyệt D-67) | Pháp chế |
| R-14 | Giá hiển thị chưa VAT trái quy định niêm yết | Cao — pháp lý | UNKNOWN | D-03 | I-04 | Pháp chế |
| R-15 | SEO kém do SPA chỉ render phía trình duyệt | Trung bình | UNKNOWN | `index.html` + React SPA | Pre-render/SSR | Tech lead |
| R-16 | Người nhận quà không biết phải quay video khui hàng | Cao — khiếu nại | UNKNOWN | D-07 + D-02 | Hướng dẫn trên thiệp & trang QR | PO |

---

## 30. Câu hỏi còn mở

### P0 — phải trả lời trước khi phát triển
| ID | Câu hỏi | Ảnh hưởng |
|---|---|---|
| Q-05 | ~~Ba đèn trong bộ Sum Vầy~~ — **không còn áp dụng (D-104)**: danh mục thật là 5 đèn lẻ của bộ sưu tập đầu tiên | — |
| Q-41 | `[BA DECISION REQUIRED]` **Cho khách mua không cần tài khoản (guest checkout)?** Feedback 08/10 đề xuất chỉ cần họ tên + số điện thoại + email, đơn truy cập qua link email (magic link), trang cảm ơn có "Tạo mật khẩu để lưu đơn". Hiện D-36/BR-ACC-001 **bắt buộc đăng nhập** và cả giỏ hàng server, đơn, lời chúc, coupon, đổi trả, idempotency đều gắn `user_id` → đổi là thay đổi lớn (schema + phân quyền + link truy cập đơn). Chưa làm; tạm xử lý bằng giải thích lý do + giữ giỏ + Google (G-95) | Checkout, đơn, lời chúc, đổi trả |

*(v0.19: Q-09, Q-11, Q-10/C-1…C-3/C-5/C-6/C-8, Q-15, Q-16, Q-08, Q-26 và `[LEGAL]` I-04 đã được PO chốt — xem D-68…D-77.)*

### P1 — trước khi làm tính năng liên quan
| ID | Câu hỏi |
|---|---|
| Q-06 | Hoàn tiền khi trả một đèn trong bộ (chỉ cần khi có gói bộ — hiện chưa có) |
| Q-12 | Thiệp/lời chúc có tính phí? (hiện hiện thực là miễn phí `[ASSUMPTION]`) |
| Q-14 | Admin có xem/kiểm duyệt lời chúc? (**tạm thời**: không xem — D-89; ảnh hưởng thiệp viết tay, G-56). **Chốt một phần (D-134)**: phong thư §21.10 do admin soạn toàn bộ; lời chúc người mua tự soạn (§21.5) vẫn theo D-89 |
| Q-19 | ~~Thời hạn đổi trả~~ — **đã chốt 7 ngày từ DELIVERED (D-98)** |
| Q-20 | Hoàn bao nhiêu khi hủy đơn đã PAID ở IN_PRODUCTION/PACKED (hiện admin tự quyết khi chuyển khoản `[ASSUMPTION]`) |
| Q-22 | ~~Lý do đổi trả hợp lệ; hoàn tiền hay làm lại~~ — **đã chốt (D-98)**: lỗi, vỡ, sai hàng; đổi hoặc hoàn tiền; không nhận đổi ý |
| Q-40 | `[LEGAL]` Chính sách riêng tư và chính sách đổi trả do đội dev soạn theo hiện trạng hệ thống (G-76): pháp chế cần duyệt trước go-live (địa chỉ/kênh liên hệ của bên kiểm soát dữ liệu, thời hạn lưu chứng từ, quyền xoá dữ liệu, chuyển dữ liệu ra ngoài VN) |
| Q-42 | `[LEGAL]` Ba trang `/terms`, `/shipping`, `/payment` do đội dev soạn theo hiện trạng hệ thống (G-98). Pháp chế/vận hành cần xác nhận trước go-live: thời gian chuẩn bị + giao dự kiến, thời gian hoàn tiền, thông tin người bán bắt buộc theo quy định TMĐT hiện hành, **thông báo website TMĐT bán hàng với Bộ Công Thương (online.gov.vn)** và đặt `MOIT_NOTICE_URL` |
| Q-43 | `[LEGAL]` Banner cookie/Consent Mode v2 (D-102), câu thông báo Mây xử lý dữ liệu ở nước ngoài và nội dung Chính sách riêng tư mới do dev soạn — pháp chế đối chiếu quy định bảo vệ dữ liệu cá nhân hiện hành (gồm chuyển dữ liệu ra nước ngoài, thời điểm bật GA) | Chính sách riêng tư, banner, Mây |
| Q-24 | ~~Kênh thông báo~~ — **đã chốt email (D-93)**. Còn mở: có thêm SMS/Zalo không; thời điểm nhắc soạn/khoá lời chúc |
| Q-25 | QR của đơn tự mua không có lời chúc dẫn tới đâu (đang theo D-76: trang cảm ơn + video mẻ đèn mới nhất `[ASSUMPTION]`, G-60) |
| Q-27 | Người mua xem trước trang QR? (**tạm thời**: không — D-89) |
| Q-29 | Lời chúc không phải tiếng Việt → thiệp viết tay xử lý thế nào (**tạm thời**: vẫn nhận, admin thấy cờ ngôn ngữ — D-89) |
| Q-33 | Có cần lớp bảo vệ thêm (PIN) cho trang lời chúc? |
| I-15 | `[LEGAL]` Quyền xóa lịch sử chat |
| Q-35 | Đăng ký bằng email đã tồn tại hiện "Email này đã được đăng ký" (tiện cho khách nhưng cho phép dò email có tài khoản), hay luôn báo "kiểm tra email" giống quên mật khẩu? Hiện code báo "đã đăng ký" `[ASSUMPTION]` |
| Q-36 | `[LEGAL]` Dùng ảnh tư liệu public domain/CC0 (tranh Đông Hồ, tranh giấy dó của Bảo tàng Mỹ thuật Việt Nam) trên trang bán hàng — có cần xin phép bảo tàng? (§31.4, T-27) |
| Q-44 | Prototype "Phòng thư LAMVI" (§21.9, D-133, G-121): có thay trang `/qr/:token` thật bằng trải nghiệm 3D này không (toàn bộ hay tuỳ chọn theo đơn)? Nếu có, `occasion`/`occasionData` lấy ở đâu lúc soạn lời chúc thật (§21.5) — người mua tự chọn dịp, hay suy ra từ dữ liệu đơn? **Chốt một phần (D-134)**: bản Phòng thư dùng là `letter-room`; dịp/nội dung do admin soạn ở §21.10 (không lấy từ lời chúc người mua). Còn mở: có thay hẳn `/qr/:token` không |

### P2 — có thể quyết định sau
| ID | Câu hỏi |
|---|---|
| Q-07 | ~~Giới hạn số lượng / "tạm hết hàng"~~ — **đã chốt D-100** |
| Q-37 | Giới hạn giá trị đơn COD? Hiện **không giới hạn** `[ASSUMPTION]` (§15.2) |
| Q-38 | Ngưỡng chống dò/spam (G-20): hiện đăng nhập 10 lần/5 phút, đăng ký 20/giờ, quên mật khẩu 5/giờ, tạo đơn 20/giờ — theo cả IP và email `[ASSUMPTION]` |
| Q-21 | Phiếu giao hàng không in giá |
| Q-23 | Testimonial thật hay placeholder (gồm câu "…quá trình đèn được làm cho riêng mình" — `testimonials.items[2]` trong `src/i18n/messages/*`) |
| — | KPI; chỉ số hiệu năng; giữ hay bỏ form newsletter (G-11) |

---

## 31. Kiểm tra chất lượng & khoảng trống so với hiện trạng

### 31.1 Kiểm tra chất lượng yêu cầu

| Tiêu chí | Kết quả |
|---|---|
| Đầy đủ | Thiếu: công thức phí ship, VAT, coupon, giá lẻ Sum Vầy — đều là P0 |
| Nhất quán | D-04 ↔ D-21 (coupon) đã giải quyết bằng D-21. D-22 ↔ D-32 (quốc tế) đã giải quyết bằng D-32. Mâu thuẫn D-13 (sửa đến SHIPPED) ↔ thiệp viết tay lúc PACKED đã giải quyết bằng BR-MSG-008 (D-41) |
| Mơ hồ | "Chỉ đọc thông tin thật" đã được cụ thể hóa thành BR-AI-001…003. "Private" đã cụ thể hóa thành token (BR-QR-001) |
| Kiểm thử được | Các BR có nhãn `[BA DECISION REQUIRED]` chưa kiểm thử được |
| Khả thi | Không phát hiện yêu cầu bất khả thi sau D-01 (video theo lô) |
| Bảo mật | Token QR, webhook payOS, quyền dữ liệu của Mây, dò mã đơn — đã có quy tắc |
| Đồng thời | Hủy ↔ SHIPPED; đặt hàng hai lần; webhook trùng — đã có quy tắc |
| Khôi phục lỗi | payOS chậm/lỗi, OpenAI lỗi — đã có quy tắc |
| Toàn vẹn dữ liệu | Giá chốt lúc tạo đơn; coupon kiểm tra lại lúc tạo đơn; webhook idempotent |

### 31.2 Khoảng trống so với code hiện tại

- v0.88 / D-143: đã thay tem nhỏ trong thiệp bất ngờ web 2D bằng bảy minh hoạ riêng theo dịp; ảnh WebP 480/960, đặt kích thước sẵn. Nến sinh nhật tách lớp để thổi tắt; dữ liệu cá nhân và hiệu ứng theo dịp giữ nguyên.

- v0.82 / D-137: frame 16:9 ngang cố định, letterbox đen. Màn dọc chỉ hiện overlay đen 80% chữ trắng, không khởi tạo WebGL. Sau nhận resize/orientation ngang mới dựng và reveal phòng từ nền đen; quay lại dọc tạm dừng phase/render, giữ thư/scroll, video dừng tại thời điểm hiện tại. Đã thay nghiệm thu ưu tiên portrait của prototype bằng portrait gate + mobile landscape theo feedback mới.


- v0.81 / D-136: đổi prototype nhánh `feat/phong-thu` từ isometric sang POV với PerspectiveCamera, fade đầu cảnh và công tắc pulse; sau bật đèn tự nâng bì vintage, mở nắp, trôi giấy caro, chữ Itim có dấu hiện từng grapheme. Palette D-121, khối bo liền và PBR giấy/gỗ CC0, bóng tiếp xúc mềm. Đã bỏ yêu cầu người nhận chạm bì/kéo thư khỏi UI theo feedback mới; reducer vẫn giữ thao tác kéo cấp thấp để tương thích, không dùng trong luồng mới. Không thay luồng QR thật. Chờ phối hợp với triển khai `wishroom` đã có trên master.


- v0.80: prototype **Phòng thư lamvi** `/phong-thu` theo yêu cầu PO ngày 2026-11-13: phòng isometric Three.js, bật đèn → mở bì → kéo thư → đọc chữ/video → một bất ngờ theo dịp; bảy mẫu cục bộ, fallback 2D, giảm chuyển động, thao tác bàn phím. `[ASSUMPTION]` đây là prototype độc lập; thư demo dài không thay giới hạn soạn 300 ký tự ở §21.5. Chưa nối `/qr/:token`, chưa thay xác nhận nhận quà hay chính sách media, chưa dùng cho người nhận thật. Chi tiết giới hạn hình ảnh và bàn giao: `docs/phong-thu.md`.


Cập nhật v0.2. Trạng thái: **Đã xử lý** / **Một phần** / **Còn thiếu**.

| ID | Yêu cầu | Hiện trạng | Loại | Trạng thái |
|---|---|---|---|---|
| G-01 | Catalog từ DB, giá dạng số | Bảng `products`, giá số nguyên VND; `GET /api/products` (`server/routes/catalog.js`) | — | **Đã xử lý** (v0.2) |
| G-02 | Giỏ hàng | `/cart`, `/api/cart/*`, thêm vào giỏ ở thẻ + trang chi tiết (FR-CART-001, D-59…D-61) | — | **Đã xử lý** (v0.7) |
| G-03 | Tài khoản, checkout, thanh toán, đơn | Đã có đủ: tài khoản (FR-ACC-001/002), checkout (`/checkout`), thanh toán payOS + COD, đơn hàng và huỷ đơn, admin đơn | — | **Đã xử lý** (v0.19) |
| G-04 | Trang QR lời chúc, QR đèn | Trang QR lô `/lo/:code` (FR-QR-006) và trang QR lời chúc `/qr/:token` (FR-QR-002…005, v0.31) | — | **Đã xử lý trong code** (v0.31) — chờ chạy migration (G-55) |
| G-05 | AI Mây | Chat (OpenAI function calling, mặc định bật — D-67), FAQ offline, tour, hạn mức, ngân sách, lịch sử, cấu hình admin, tra đơn (v0.35) | — | **Đã xử lý** (v0.35); `get_policies` v0.63 (chính sách riêng tư chờ Q-40) |
| G-06 | Admin (sản phẩm, đơn, lô, coupon, FAQ, Mây) | `/admin` + `/api/admin/*` (v0.3): sản phẩm, FAQ, lô & video lô. Chưa có: đơn, coupon, cấu hình Mây, đổi trả (chưa có nghiệp vụ tương ứng); tài khoản admin cấp bằng tay trong Supabase (`profiles.role`) | Missing | **Một phần** (v0.3; v0.31 thêm `/admin/users` — danh sách, tìm, khoá, đổi vai trò; còn đổi trả chờ Q-19/Q-22) |
| G-07 | FAQ từ DB (để Mây đọc) | Bảng `faq_entries`, `GET /api/faq` | — | **Đã xử lý** (v0.2) |
| G-08 | Đa ngôn ngữ | vi/en/zh cho giao diện, sản phẩm, FAQ, trang lô; URL `/`, `/en`, `/zh` (D-37) | — | **Đã xử lý** (v0.2) — bản dịch chờ duyệt (G-14) |
| G-09 | Chú thích VAT | Component `Price` luôn kèm chú thích "đã gồm VAT" (BR-PRC-003) | — | **Đã xử lý** (v0.19) — I-04 đã chốt bằng D-68 |
| G-10 | Theo dõi đơn, chính sách đổi trả, riêng tư | Trang `/privacy` và `/returns` (vi/en/zh, có trong sitemap), link footer đã nối; "Theo dõi đơn hàng" dẫn tới `/account?tab=orders`. Nội dung riêng tư cần pháp chế duyệt (Q-40, G-76); đổi trả nói rõ gửi yêu cầu trực tuyến đang hoàn thiện (G-75) | — | **Đã xử lý** (v0.35) |
| G-11 | Newsletter | Form vẫn bỏ email (`src/components/SiteFooter.jsx`) | Incorrect | **Còn thiếu** — chờ PO giữ/bỏ (§30 P2) |
| G-12 | SEO | SSR trong Express (D-49): trang công khai có HTML đầy đủ, `lang` và title đúng ngôn ngữ (`server/ssr.js`, `src/entry-server.jsx`) | — | **Đã xử lý** (v0.4) |
| G-13 | Google Analytics | GA4 (`src/analytics/*`, nhúng ở `server/ssr.js`), 9/11 sự kiện §23.3 đã nối; banner đồng ý + Consent Mode v2 (D-102, thay D-72) | — | **Đã xử lý** (v0.19) — đủ 11/11 sự kiện (v0.31: `open_qr_gift`, `confirm_gift_received` đã nối ở trang QR lời chúc) |
| G-14 | Bản dịch en/zh | Do đội dev soạn (`src/i18n/messages/*`, `server/data/seed.js`) | Chưa duyệt | **Mới** — chờ PO duyệt `[ASSUMPTION]` |
| G-15 | SEO đa ngôn ngữ | `hreflang`, canonical, meta description theo trang/ngôn ngữ (`src/seo/*`), `/sitemap.xml`, `/robots.txt` | — | **Đã xử lý** (v0.4) |
| G-16 | Cấu hình Supabase Auth | Cần đặt Site URL `https://lamvi.vercel.app` và Redirect URLs (`/reset-password` × 3 ngôn ngữ). Xác nhận email: đã bỏ (D-63) | Cấu hình | 🟡 Một phần (v0.11) — xem `docs/knowledge/deploy-vercel.md` |
| G-17 | Lưu phiên đăng nhập | ~~Token ở `localStorage` (T-10) — rủi ro XSS~~ Refresh token chuyển sang cookie HttpOnly (T-49); `localStorage` chỉ còn access token ngắn hạn (≤1 giờ) + thông tin user | Technical debt | **Đã xử lý** (v0.27) — còn lại: access token vẫn đọc được nếu có XSS (1 giờ) |
| G-18 | Đặt lại mật khẩu | Chỉ nhận token khôi phục (claim `amr` của Supabase); thêm `POST /api/auth/change-password` yêu cầu mật khẩu hiện tại và thu hồi mọi phiên | Security | **Đã xử lý** (v0.19) |
| G-19 | Khoá tài khoản | `profiles.locked_at`; admin/IT khoá/mở khoá ở `/admin/users`; khoá chặn đăng nhập, refresh, Google và mọi request mang phiên cũ (`server/security/lockedAccounts.js`); ghi `audit_log` | — | **Đã xử lý trong code** (v0.31) — chờ chạy migration (G-55) |
| G-20 | Chống dò/spam | `server/middleware/rateLimit.js`: giới hạn đăng nhập, đăng ký, quên/đổi mật khẩu, tạo đơn theo cả IP và email; đếm trong DB (serverless), khoá đếm là băm với `MAY_HASH_SALT` | Security | **Đã xử lý** (v0.19) — ngưỡng `[ASSUMPTION]` Q-38 |
| G-21 | Nhật ký thay đổi của admin | Bảng `audit_log` ghi cho **đơn**, **coupon**, và (v0.35) **sản phẩm** (tạo, sửa — chỉ trường đổi, xoá, đặt/gỡ ảnh), **FAQ**, **lô** (tạo, sửa, xoá, đặt video, xuất bản). Lỗi ghi nhật ký không làm hỏng thao tác của admin | — | **Đã xử lý** (v0.35) |
| G-23 | Ảnh chia sẻ mạng xã hội / ảnh sản phẩm | Admin tải ảnh sản phẩm (D-77); `og:image` mặc định 1200×630 dựng từ ảnh CC0 (`npm run gen:og`), trang sản phẩm dùng ảnh riêng nếu có; JSON-LD có `image` | — | **Đã xử lý** (v0.19) — ảnh sản phẩm **thật** vẫn chưa có, xem G-33 |
| G-24 | Dashboard IT | `/it` + `/api/it/*` (FR-IT-001…004) | — | **Đã xử lý** (v0.5) |
| G-25 | Cảnh báo chủ động | Dashboard chỉ xem; chưa gửi cảnh báo khi lỗi 5xx tăng hay tích hợp lỗi (kênh thông báo chờ Q-24) | Missing | **Mới** (v0.5) |
| G-26 | Giám sát payOS webhook, chi phí OpenAI (NFR-OBS-001) | Chưa có vì chưa tích hợp payOS/OpenAI; dashboard chỉ báo đã cấu hình biến môi trường chưa | Missing | **Một phần** (v0.31: dashboard IT gọi thật Resend để kiểm khoá và tên miền gửi; payOS báo "đã cấu hình" chứ chưa kiểm kết nối; chi phí OpenAI đã có ở Mây) |
| G-27 | Nhật ký bật/tắt bảo trì | Mỗi lần bật/tắt ghi một dòng `audit_log` (entity `maintenance`: ai, khi nào, trước/sau); `GET /api/it/maintenance/log` (IT). Dashboard `/it` hiển thị 20 dòng mới nhất (thẻ "Nhật ký bảo trì") | Missing | **Đã xử lý** (v0.47) |
| G-28 | Nội dung lỗi 5xx lưu cho IT | Che email, SĐT và chuỗi giống token trong thông điệp; che đoạn bí mật trong đường dẫn (`redactSecrets` + `sanitizePath` ở `server/monitoring/metrics.js`) | — | **Đã xử lý** (v0.19) |
| G-29 | Mây tra đơn (FR-AI-004, US-008) | `get_my_orders` / `lookup_order` + chống dò mã đơn (§22) | — | **Đã xử lý** (v0.35) — vãng lai chỉ đối chiếu bằng SĐT `[ASSUMPTION]` |
| G-30 | Mây — quyền xoá lịch sử chat, xoá khi xoá tài khoản | Chưa có — chờ `[LEGAL]` I-15 | Missing | **Mới** (v0.6) |
| G-31 | Nút "Dịch tự động" dùng chung ngân sách Mây (§22.4) | `POST /api/qr/:token/translate` → `may.translate` (ghi chi phí chung, cache theo ngôn ngữ) | — | **Đã xử lý trong code** (v0.31) — chưa thử với OpenAI thật (G-59) |
| G-32 | Giỏ hàng trên Supabase | T-67: RPC 019 khóa cùng user với checkout, kiểm cap 50 và gộp quantity dưới khóa; đọc product theo cart IDs tránh mất dòng sau giới hạn catalog 1.000. Không expose RPC cho browser | Correctness/scale | **Đã sửa trong code** (v0.39); cần migration 019/deploy |
| G-48 | Phiên bắt nguồn từ link khôi phục giữ quyền đổi mật khẩu | Claim `amr: recovery` của Supabase tồn tại qua vòng đời refresh token, nên một phiên mở từ link "Quên mật khẩu" vẫn đổi được mật khẩu mà không cần mật khẩu cũ cho tới khi đăng xuất. Chưa kiểm chứng được trên project thật | Security | **Mới** (v0.19) — kiểm trước go-live |
| G-49 | Mã đơn còn trong đường dẫn của nhật ký lỗi 5xx | Có chủ đích để IT lần lỗi (`/api/orders/LV2610-…`); email/SĐT/token/query đã được che. Nếu coi mã đơn là dữ liệu cần bảo vệ thì phải che thêm | Privacy | **Mới** (v0.19) — chấp nhận `[ASSUMPTION]` |
| G-42 | Lời chúc & trang QR lời chúc (FR-MSG-001, FR-QR-001…005) | Bảng `gift_messages`, token `orders.qr_token`, `delivered_at`, bucket `gift-media`; trang soạn ở chi tiết đơn, trang người nhận, đếm ngược 30/90 ngày, dịch tự động, admin xem cờ + QR để in (§21.5a) | — | **Đã xử lý trong code** (v0.31) — chờ migration `20261005000010` (G-55); còn G-56, G-58, G-60, G-61, G-62 |
| G-43 | BR-ORD-002 không kiểm chứng được | "Đơn chỉ chuyển SHIPPED khi video lô của mọi dòng hàng đã xuất bản" — `order_items` **không có** liên kết tới `batches` nên không kiểm được. Cần quyết: gắn lô vào dòng hàng lúc sản xuất, hay bỏ quy tắc | Missing | **Mới** (v0.19) |
| G-44 | Tồn kho | Tồn kho theo số lượng, giữ chỗ nguyên tử lúc tạo đơn, trả khi huỷ/hết hạn, nút "Tạm hết hàng", giỏ và checkout chặn vượt tồn, admin chỉnh tồn (§10, D-100) | — | **Đã xử lý trong code** (v0.36) — chờ migration `20261005000012` (G-78) |
| G-45 | Thông báo đơn hàng | Đã gửi email (Resend) cho 5 sự kiện: xác nhận, hết hạn thanh toán, đã gửi, huỷ, đã hoàn tiền (§20, D-93). **Còn thiếu**: nhắc soạn/khoá lời chúc (cần lịch chạy), kết quả đổi trả, cảnh báo ngân sách Mây cho admin | Missing | 🟡 **Một phần** (v0.33) |
| G-46 | Địa chỉ VN dạng tự do | Danh mục hành chính 2 cấp + hai ô chọn ở checkout + kiểm ở server (§17, D-99) | — | **Đã xử lý trong code** (v0.36) — chờ migration `20261005000012` (G-78) |
| G-50 | Báo cáo GA realtime trong admin (v0.20) | `/admin/analytics`, `GET /api/admin/analytics/realtime`. Cần tạo service account, bật Google Analytics Data API, thêm làm Viewer của property và đặt biến môi trường ở Vercel; chưa thử với property GA thật. Không có số liệu lịch sử (chỉ realtime 30 phút) | Missing | **Đã xử lý trong code** (v0.20) — chờ cấu hình thật |
| G-51 | Đăng nhập Google (v0.21, D-78) | Cần tạo OAuth client (Web) ở Google Cloud Console, thêm Authorized redirect URI `{PUBLIC_SITE_URL}/api/auth/google/callback`, đặt `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET` ở Vercel. Chưa thử với client Google thật. Người dùng Google không có mật khẩu: muốn đặt mật khẩu phải dùng "Quên mật khẩu". Chưa có điều khoản/quyền riêng tư nói rõ việc nhận tên + email từ Google `[LEGAL]` | Missing | **Đã xử lý trong code** (v0.21) — chờ cấu hình thật |
| G-52 | Thư giao dịch cần cấu hình nhà cung cấp (v0.27, T-49) | Cần `MAIL_FROM` + `RESEND_API_KEY` (cần xác minh tên miền gửi, DNS SPF/DKIM) hoặc `BREVO_API_KEY` (xác minh được một địa chỉ gửi đơn lẻ, deliverability kém hơn). Thiếu → "Quên mật khẩu" trả 202 nhưng **không có thư**; dashboard IT hiện `mail` chưa cấu hình. Gói miễn phí: Resend 100 thư/ngày, Brevo 300 thư/ngày. Chưa thử với tài khoản thật | Cấu hình | **Mới** (v0.27) — v0.31: dashboard IT gọi thật nhà cung cấp (Resend `GET /domains`, Brevo `GET /account`) nên báo được khoá sai hoặc tên miền chưa xác minh. |
| G-53 | Link đặt lại mật khẩu đã phát vẫn dùng được sau khi đổi mật khẩu bằng cách khác (v0.27) | Supabase không cho huỷ OTP đã phát; link hết hiệu lực sau 1 giờ (cài đặt OTP expiry của Auth) hoặc khi dùng. Ai nắm được thư (hộp thư bị xâm nhập) thì đã có quyền đặt lại mật khẩu — chấp nhận | Security | **Mới** (v0.27) |
| G-54 | Quên mật khẩu: thời gian phản hồi lộ email có tài khoản (v0.27) | Có tài khoản → server chờ gọi API thư (~vài trăm ms); không có → trả ngay. Giảm nhẹ bằng giới hạn 5 lần/giờ theo cả IP và email (G-20). Muốn triệt để cần hàng đợi/`waitUntil` | Security | **Mới** (v0.27) — **Hết hiệu lực từ v0.33**: D-92 cho phép báo "email chưa đăng ký" nên không còn che sự khác biệt (xem G-65) |
| G-55 | Migration `20261005000010_gift_messages_users.sql` | Thêm `orders.qr_token NOT NULL`, `orders.delivered_at`, `profiles.email/locked_at/locked_reason`, bảng `gift_messages`, bucket riêng tư `gift-media`. **Phải chạy trên Supabase TRƯỚC khi deploy bản này**: thiếu cột `qr_token` thì tạo đơn lỗi 500. Migration tự sinh token cho đơn cũ và điền email cho hồ sơ cũ | Vận hành | **Mới** (v0.31) |
| G-56 | Admin không xem được nội dung lời chúc nên không có chữ để viết thiệp tay | Theo D-89 (Q-14 tạm thời): admin chỉ thấy cờ. Thiệp viết tay (D-28) cần chữ của khách → cần quy trình ngoài hệ thống hoặc PO chốt Q-14 (admin xem + ghi `audit_log` mỗi lần xem) | Quy trình | **Mới** (v0.31) — chờ Q-14 |
| G-57 | Khoá tài khoản kiểm ở server, không thu hồi phiên phía Supabase Auth | Mỗi request mang phiên tốn thêm một truy vấn `profiles`. Token cũ vẫn hợp lệ với Supabase nếu ai gọi thẳng Supabase, nhưng frontend không giữ khoá Supabase (T-05) nên mọi đường vào đều qua server. Quên mật khẩu/đổi mật khẩu của người bị khoá vẫn chạy nhưng không đăng nhập được | Security | **Mới** (v0.31) — rủi ro thấp |
| G-58 | Mốc xoá 90 ngày phụ thuộc admin bấm "Đã giao" | `delivered_at` chỉ ghi khi admin chuyển đơn sang DELIVERED. Đơn dừng ở SHIPPED mà không ai bấm thì media không bị xoá theo D-75 (vẫn xoá 30 ngày sau khi có người xác nhận). Xoá thật chạy khi có người mở trang quá hạn và mỗi lần cron ngày; media quá hạn có thể tồn tại tới ~1 ngày | Nghiệp vụ | **Mới** (v0.31) |
| G-59 | Dịch tự động chưa thử với OpenAI thật | Dùng chung cấu hình Mây: tắt Mây hoặc hết ngân sách → "chưa dịch được". Ngân sách tháng tính chung với chat | Chưa kiểm chứng | **Mới** (v0.31) |
| G-60 | Đơn không có lời chúc: QR dẫn tới video mẻ đèn mới nhất | `order_items` không liên kết `batches` (G-43) nên không biết lô thật của đèn; hiện chọn lô công khai mới nhất `[ASSUMPTION]` (Q-25, D-76) | Tạm | **Mới** (v0.31) |
| G-61 | Tải media lời chúc chưa thử với Supabase thật | Signed upload vào bucket `gift-media`; giới hạn file của bucket 100 MB phải khớp gói Supabase (giống G-22). Chưa kiểm cách trình duyệt phát file qua signed URL trên mạng thật | Chưa kiểm chứng | **Mới** (v0.31) |
| G-62 | Media lời chúc chưa được quét nội dung | Chỉ kiểm kiểu MIME và dung lượng; không quét virus/nội dung. Người nhận chỉ mở được qua token riêng tư. Liên quan Q-14 | Security | **Mới** (v0.31) |
| G-63 | Media lời chúc của đơn đã huỷ / giao thất bại không có hạn xoá | `mediaDeadline` chỉ có mốc khi đơn có xác nhận hoặc `delivered_at`; đơn `cancelled`/`delivery_failed` không có mốc nên media (giọng nói/video riêng tư) nằm lại vô thời hạn (NFR-PRV-003). Cần PO định mốc, ví dụ N ngày sau `cancelled_at`. Đơn `delivery_failed` hiện báo người nhận \"đang chuẩn bị\" | Nghiệp vụ | **Mới** (v0.31) — chờ PO |
| G-64 | Kiểm tên miền Resend chỉ đọc trang đầu của `GET /domains` | Tài khoản có nhiều hơn một trang tên miền có thể bị báo nhầm `domain_not_verified`; miền con được coi là hợp lệ nếu miền cha đã xác minh (Resend có thể đòi xác minh riêng). Ngưỡng tạo URL tải media dùng chung với tạo đơn (`rateLimit.order`) | Hạn chế | **Mới** (v0.31) |
| G-65 | Quên mật khẩu lộ email có tài khoản hay không (D-92) | `POST /api/auth/forgot-password` trả 404 `EMAIL_NOT_REGISTERED` khi chưa đăng ký, 202 khi đã đăng ký → ai cũng dò được email nào có tài khoản (kể cả qua thời gian phản hồi). PO chấp nhận để khách không phải chờ thư không tới. Giảm nhẹ: 5 lần/giờ theo IP và theo email (G-20). Muốn triệt để thì quay lại thông báo chung kèm thư "bạn chưa có tài khoản" | Security | **Chấp nhận** (D-92, v0.33) |
| G-66 | Thư chưa thử trên hộp thư thật | Bố cục bảng + banner đã xem bằng Chromium (desktop/di động, vi/en/zh) nhưng chưa thử Gmail/Outlook/Apple Mail, chế độ tối của Gmail, và việc client chặn ảnh. Banner phải tải được từ `PUBLIC_SITE_URL` (https, công khai): ở localhost/Preview riêng tư banner không hiện. Banner dựng từ ảnh không khí CC0, không phải ảnh sản phẩm (G-33) | Chưa kiểm chứng | **Mới** (v0.33) |
| G-67 | Độ tin cậy email | T-62: migration 015 capture event cùng transaction đơn, lease/fencing, retry bounded, Resend idempotency, IT xem/retry có audit. Mặc định flag tắt để chuyển tiếp an toàn; daily cron không đủ SLA/quy mô lớn; cần scheduler và quota. Không hứa exactly-once/delivered | Vận hành | **Đã sửa trong code** (v0.38); chờ migration/cutover/scheduler |
| G-68 | Chân thư thư giao dịch chưa có thông tin công ty thật | Mã đã sẵn sàng nhưng website và spec chưa có dữ liệu pháp nhân (tên công ty, MST, địa chỉ, hotline, email hỗ trợ, mạng xã hội — chân trang web còn `href="#"`). Cần PO cung cấp và vận hành đặt các biến `MAIL_*` ở Vercel; chưa đặt thì chân thư chỉ có thương hiệu, khẩu hiệu, lý do nhận thư và bản quyền. Cần quyết thêm: có hộp thư hỗ trợ khách trả lời được không (hiện `MAIL_FROM` là no-reply) | Nội dung | **Mới** (v0.34) — chờ PO |
| G-69 | Migration `20261005000011_collections.sql` + dữ liệu bộ sưu tập | Thêm bảng `collections`, `products.collection_slug`, `products.piece_order`. **Phải chạy trước khi deploy bản này** (thiếu cột thì danh sách sản phẩm lỗi 500). Migration KHÔNG nạp dữ liệu: bộ "Sum Vầy"/"Hội Làng" và 5 đèn mẫu nằm ở `server/data/seed.js` → `supabase/seed.sql` (chạy tay các lệnh insert nếu DB đã có dữ liệu thật; đèn mẫu giá giả định) | Vận hành | **Mới** (v0.35) |
| G-70 | Admin bộ sưu tập | T-61: CRUD `/admin/collections`, nội dung vi/en/zh, product form gán collection/pieceOrder; slug cố định, chặn xóa khi có sản phẩm, FK 014 bảo vệ race. Cốt truyện thật vẫn chờ tác giả duyệt G-71 | — | **Đã sửa trong code** (v0.38); cần migration 014 và nghiệm thu production |
| G-71 | Nội dung bộ sưu tập, cốt truyện và hình mảnh ghép là mẫu | v0.35: hai bộ, 5 đèn mẫu. **v0.42**: seed thật còn một bộ + 5 đèn thật, câu chuyện bộ soạn từ Content Plan; đoạn kết chăn Đông Hồ và 6 hoạ tiết SVG vẫn do dev soạn; chờ PO/Marketing duyệt (D-97, D-104) | Content | **Một phần** (v0.42) `[ASSUMPTION]` |
| G-72 | Chăn Đông Hồ chưa thử trên thiết bị thật | Kiểm bằng Chromium desktop; chưa đo hiệu năng hiệu ứng trên điện thoại thấp cấp, chưa thử đọc bằng trình đọc màn hình thật | Chưa kiểm chứng | **Mới** (v0.35) |
| G-73 | Trạng thái "đã xem hiệu ứng" chỉ lưu trình duyệt | `localStorage` theo tài khoản; đổi máy/xoá dữ liệu trình duyệt thì hiệu ứng mở khoá chạy lại (không mất mảnh hay cốt truyện — server tính từ đơn) | Hạn chế | **Mới** (v0.35) |
| G-74 | Gallery không mở lời chúc của đơn quà tặng | Giữ Q-27 (người mua không xem trang QR người nhận); chỉ báo "đã gửi kèm lời chúc". Gallery chưa có luồng "người nhận quà đăng nhập để nhận đèn vào gallery của họ" | Missing | **Mới** (v0.35) — chờ PO nếu muốn |
| G-75 | Luồng đổi trả | T-64: form/video private, RPC 016 khóa đơn/kiểm số lượng, admin approve/reject rồi ghi nhận refund/replacement thủ công, cursor queue và audit. Không tự chuyển tiền/quyết mức hoàn. Gate `RETURNS_VIDEO_MAX_MB=0` đến khi PO chốt video và retention; 7×24h inclusive là `[ASSUMPTION]` | Nghiệp vụ/vận hành | **Có code**; PO đã chốt giới hạn (D-109, v0.48): bật bằng `RETURNS_VIDEO_MAX_MB=50` sau khi chạy migration `…0023`; chưa thử trên production |
| G-76 | Chính sách riêng tư do dev soạn, chưa qua pháp chế | Soạn theo đúng hiện trạng (dữ liệu thu, bên xử lý: Supabase, payOS, Resend/Brevo, OpenAI, GA4, Google; thời hạn xoá media D-26/D-75). Thiếu thông tin bên kiểm soát dữ liệu/kênh liên hệ chính thức; Q-40 `[LEGAL]` | Legal | **Mới** (v0.35) |
| G-77 | Phần "nhỏ" còn lại chưa làm | ~~Danh mục địa chỉ VN (G-46), tồn kho cơ bản (G-44)~~ — đã làm ở v0.36. Còn cảnh báo chủ động cho IT (G-25): cần quyết định kênh/ngưỡng | Missing | **Còn thiếu** |
| G-78 | Migration `20261005000012_address_inventory.sql` | Thêm `orders.province_code/ward_code`, `products.stock` và hai hàm `reserve_stock`/`release_stock`. **Phải chạy TRƯỚC khi deploy bản này**: thiếu cột thì tạo đơn lỗi 500; thiếu hàm thì đặt hàng lỗi. Sản phẩm hiện có giữ `stock` NULL (không theo dõi) — admin phải nhập tồn kho thì mới bắt đầu trừ | Vận hành | **Mới** (v0.36) |
| G-79 | Chưa có cảnh báo sắp hết hàng cho admin | Chỉ có cột Tồn kho ở danh sách sản phẩm. Ngưỡng cảnh báo + kênh gửi (email Resend đã có) cần PO chốt; liên quan G-25 | Missing | **Mới** (v0.36) |
| G-80 | Tồn kho không tự đối soát với sản xuất | Tồn kho do admin nhập tay; hàng giao thất bại / hoàn sau giao không tự trả kho; sản xuất thêm lô mới phải cộng tay. Mã đơn quá hạn payOS chỉ được trả kho khi cron ngày chạy hoặc khi có người mở đơn (G-47) nên hàng bị giữ tối đa ~1 ngày | Hạn chế | **Mới** (v0.36) |
| G-81 | Danh mục địa chỉ cần cập nhật khi nhà nước đổi đơn vị hành chính | Dữ liệu chụp từ provinces.open-api.vn (v2) ngày 05/10/2026; chạy lại `node scripts/gen-vn-admin.js` khi có thay đổi. Chưa đối chiếu với danh mục chính thức của Tổng cục Thống kê / hãng vận chuyển; mã ở đây là mã của nguồn đó. Đơn cũ trước v0.36 không có mã tỉnh/phường (chỉ có tên tự do) | Dữ liệu | **Mới** (v0.36) |
| G-82 | Tìm phường/xã và sổ địa chỉ | T-60: searchable combobox không dấu, keyboard/ARIA, error/retry; đổi tỉnh xóa xã. Giỏ serialize UI writes, checkout chặn quote cũ/pending. Sổ địa chỉ đã lưu chưa làm; cart cross-tab đã có RPC 019 (G-32) | UX | **Một phần** (v0.38) — tìm xã đã có code |
| G-83 | Rủi ro lệch tồn kho | T-59: checkout ghi `order_items.stock_reserved` theo số thực trừ dưới khoá DB; huỷ mới cùng transaction với trả kho/coupon, lỗi rollback trạng thái để thử lại. Đơn cũ có ledger NULL không tự cộng kho và phải đối soát; cron ngày vẫn giữ hàng tới ~1 ngày (G-80). | Hạn chế | **Đã sửa cho đơn mới trong code** (v0.37); cần migration 013 + deploy, đơn legacy đối soát tay |
| G-84 | Checkout ghi đơn nhiều bảng ngoài transaction | T-59: `create_checkout_order` giữ kho, kiểm/giữ coupon (kể cả giới hạn theo khách), ghi đơn/dòng hàng/redemption và dọn giỏ trong một transaction. Khoá giỏ và sản phẩm, kiểm lại giá/status khi commit; request lặp không tạo thêm đơn từ cùng giỏ. | Correctness | **Đã sửa trong code** (v0.37), kiểm PostgreSQL thật; cần migration 013 trước deploy |
| G-85 | Production bộ sưu tập thiếu dữ liệu | Ngày 06/10 API từng trả 500; public GET ngày 07/10 trả 200 nhưng rỗng. Chưa có quyền DB/log production để kết luận nguyên nhân cũ hoặc nghiệm thu CRUD. Preflight schema và lỗi 503 có mã riêng khi thiếu bảng/cột, không trả catalog rỗng giả. | Vận hành/content | **Public read đã phục hồi; chưa nghiệm thu integration**; cần runbook T-59 và nội dung thật |
| G-47 | Cron quét đơn quá hạn chạy mỗi ngày một lần | Gói Hobby của Vercel chỉ cho cron chạy 1 lần/ngày — đặt dày hơn thì **hỏng cả bản deploy** (đã gặp thật: mọi deploy từ `dcf5ed6` đều failed cho tới khi đổi lịch). Nay `0 18 * * *`. Hệ quả: đơn payOS quá hạn mà không ai mở thì lượt coupon bị giữ tối đa ~1 ngày; trạng thái đơn khách nhìn thấy vẫn luôn đúng nhờ `expireIfDue` lúc đọc | Hạn chế nền tảng | **Mới** (v0.19) — muốn dày hơn phải lên gói Pro |
| G-33 | Hình minh hoạ thay cho ảnh thật | Đèn, chân dung nghệ nhân (khung "ảnh cũ"), hoạ tiết đều là SVG minh hoạ; chân dung không phải ảnh thật của nghệ nhân. Khi có ảnh thật phải thay, và không trình bày minh hoạ như ảnh tư liệu | Content | **Mới** (v0.6) — liên quan G-23 |
| G-34 | Nội dung khi chưa chạy JS | Các khối có hiệu ứng xuất hiện nằm trong HTML SSR (máy tìm kiếm đọc được) nhưng `opacity: 0` tới khi JS chạy. Đã giảm: màn hình đầu (tiêu đề, LCP) chạy bằng CSS nên hiện ngay; trình duyệt tắt JS được CSS `@media (scripting: none)` ép hiện. Còn lại: JS tải chậm thì các khối dưới màn hình đầu chờ hydrate mới hiện | Technical debt | 🟡 Một phần (v0.6) |
| G-35 | Số liệu API trên Vercel | T-63: `waitUntil` flush sau response, RPC 017 ghi metrics/errors với receipt chống retry trùng; aggregate DB tránh giới hạn 1.000 dòng; bounded retry, cleanup cron. DB outage + instance shutdown vẫn có thể mất telemetry chưa ACK | Vận hành | **Đã sửa trong code** (v0.38); cần migration 017/deploy và quan sát thật |
| G-36 | Deploy Vercel chưa kiểm chứng thật (T-33) | Mới thử local giả lập `VERCEL=1`; chưa deploy Preview/Production, chưa kiểm rewrite/`includeFiles` trên nền tảng | Chưa kiểm chứng | **Mới** (v0.9) |
| G-37 | Không xác minh chủ email khi đăng ký (D-63, D-85) | Ai cũng đăng ký được bằng email của người khác; khi chủ thật muốn dùng email đó phải "Quên mật khẩu". Đăng ký qua admin API không chịu giới hạn đăng ký của Supabase → G-20 càng cần thiết | Security | **Chấp nhận** (D-85, v0.28) — PO giữ D-63; giảm nhẹ bằng giới hạn tốc độ (G-20), HIBP và thư báo đổi mật khẩu (T-49) |
| G-38 | Đăng ký: tạo user Supabase xong nhưng ghi hồ sơ lỗi | Nay gỡ user vừa tạo (`auth.deleteUser`, best-effort — lỗi gỡ chỉ ghi log) rồi trả lỗi gốc, khách đăng ký lại được | — | **Đã xử lý** (v0.35) |
| G-39 | Tài khoản đăng ký trước D-63 chưa xác nhận email | Không đăng nhập được (EMAIL_NOT_CONFIRMED) và không còn thư xác nhận; lối ra: "Quên mật khẩu" hoặc xác nhận tay trên Supabase dashboard. Chưa kiểm trên project thật | Vận hành | **Mới** (v0.11) — hiện Supabase chưa có user nào |
| G-40 | Dashboard tài khoản: mục đơn hàng (v0.12) | `/account` đã thiết kế lại thành dashboard tab dọc; tab đơn hàng và ô số liệu đơn hàng mới là chỗ chờ, làm thật cùng FR-ACC-002/003. Số câu hỏi Mây chỉ tính trên 100 tin gần nhất | Missing | **Mới** (v0.12) |
| G-41 | Mây không gửi được link bấm được tới trang sản phẩm | Khung chat chỉ hiển thị văn bản thuần; nếu cần link phải làm link nội bộ do server tạo (không để model viết URL) | UX | **Mới** (v0.18) |
| G-22 | Tải video lô bằng signed upload URL | Đã kiểm thử bằng adapter bộ nhớ; chưa thử với Supabase thật. Giới hạn dung lượng file của gói Supabase có thể nhỏ hơn `MAX_VIDEO_MB` (500) — phải chỉnh một trong hai cho khớp | Chưa kiểm chứng | **Mới** (v0.3) |
| G-88 | Năng lực phục vụ 1M users | Chưa chốt DAU/peak concurrency/địa lý/checkout rate; local smoke không đại diện Supabase/provider/CDN. Cần staging load/soak, quota và vận hành theo runbook 1M. Không hứa mở bán/giao hàng quốc tế ngoài D-99 | NFR/vận hành | **Chưa nghiệm thu** (v0.38) |
| G-89 | Khôi phục checkout sau reload | T-67: lookup key UUID qua API owner-scoped trước quote; đơn đã commit được phục hồi, 404 xóa key, lỗi mạng giữ key để thử lại. SessionStorage chỉ key+digest, không giữ địa chỉ/PII | UX | **Đã sửa trong code** (v0.39); cần migrations 018–019/deploy |
| G-90 | Video bằng chứng đổi trả | Private bucket/RPC đã có nhưng chưa có quyết định thời hạn evidence/orphan cleanup và định dạng/dung lượng chính thức (§18). Giới hạn kỹ thuật 100MB/MP4-WebM-MOV không phải PO duyệt | Privacy/nghiệp vụ | **Chờ PO** (v0.38), feature gate tắt |
| G-91 | Webhook và hoàn tiền đồng thời | T-68: paid chỉ lấy từ signed data; CAS/reread không bỏ mất payment khi cancel thắng; webhook trùng không ghi đè refunded; late-paid-cancelled có nút ghi nhận hoàn thủ công. Không tự chuyển tiền/quyết mức hoàn | Correctness/security | **Đã sửa trong code** (v0.39), chưa nghiệm thu payOS thật |
| G-92 | Cleanup media bị giới hạn 1.000 dòng | T-71: RPC 020 chỉ lấy media tới hạn theo D-26/D-75, keyset/cursor private và batch bounded; tránh prefix chưa hết hạn chặn các dòng sau. Không thêm hạn cancelled/evidence/orphan | Privacy/scale | **Đã sửa trong code** (v0.39); cần migration 020 và scheduler nghiệm thu |
| G-93 | Admin list và telemetry ở quy mô lớn | Các list admin chưa có cursor xuyên toàn bộ catalog/coupon/batch/order; giới hạn list không đáp ứng thao tác trên mọi bản ghi. Receipt metrics và retention DELETE cần đo chi phí/chunk/partition theo tải thật | Scale/vận hành | **Chưa nghiệm thu/hoàn thiện** (v0.39), không chứng nhận 1M từ local |
| G-94 | Site sập 500 toàn bộ (feedback 08/10, mục 1) | Nguyên nhân gốc **chưa xác định** (cần Vercel Runtime Logs 08/10). Nghi vấn mạnh: `assertRuntimeReady` hoặc nạp `dist/**` ném lỗi ở top-level → function không khởi động → mọi URL 500. Đã sửa hướng chịu lỗi (T-73): khởi tạo lỗi → app dự phòng 503 + trang lỗi thương hiệu + `/api/health` 503; `/assets/*` sao chép sang `public/assets` cho CDN (T-74); `/api/health?deep=1` kiểm DB. **Chưa làm / việc vận hành**: viết postmortem, bật uptime monitor + Sentry/log drain, bật Preview→Production promotion (xem `deploy-vercel.md` §Sự cố); `robots.txt`/`sitemap.xml`/`favicon.ico` vẫn do function phục vụ (cần DB/URL động) | Missing | **Xử lý một phần** (v0.40) |
| G-95 | Bắt buộc đăng nhập mới thanh toán (feedback 08/10, mục 3) | Chưa mua-không-tài-khoản (Q-41). Đã làm phương án "buộc đăng nhập" của feedback: chú thích lý do + giữ giỏ + tóm tắt giỏ trên trang đăng nhập khi `next=/checkout`; nút Google đứng đầu; sự kiện GA `login_view` (+ `begin_checkout`, `purchase` sẵn) để đo phễu | Gap | **Xử lý một phần** (v0.40) |
| G-96 | Mobile không có menu (feedback 08/10, mục 2) | Thêm nút menu 44×44 (`aria-expanded`/`aria-controls`) mở ngăn kéo toàn màn hình: nav, Tài khoản, Theo dõi đơn, Liên hệ, VI/EN/ZH, hotline, Đặt đèn; Esc/bấm nền đóng, khoá cuộn, giữ Tab, trả focus. VI/EN/ZH ở header ẩn ≤960px. Header trang đăng nhập/đăng ký (`AuthHeader`) chưa đổi | Gap | **Đã xử lý** (v0.40) |
| G-97 | Không có kênh liên hệ (feedback 08/10, mục 4) | Trang `/contact` (hotline, Zalo, email, giờ làm việc, địa chỉ xưởng/đơn vị, form có mã đơn → gửi thư tới `MAIL_SUPPORT_EMAIL`, Reply-To = khách, giới hạn 5 lần/giờ/IP); footer, menu di động, trang 404, nút "Chat với nhân viên" trong Mây (Zalo, không có thì `/contact`); trang đổi trả trỏ về `/contact`. **Giá trị liên hệ là dữ liệu thật do vận hành đặt ở biến môi trường — chưa đặt thì không hiện, không bịa**. Form tắt nếu thiếu email nhận/nhà cung cấp thư. Form đổi trả online vẫn "đang hoàn thiện" | Gap | **Đã xử lý trong code** — chờ vận hành đặt biến `MAIL_*`, `MAIL_WORKSHOP_ADDRESS` (v0.40) |
| G-98 | Thiếu thông tin pháp lý người bán + trang chính sách (feedback 08/10, mục 5) | Footer hiện tên pháp nhân, `MAIL_COMPANY_REGISTRATION` (MST/ĐKKD, ngày, nơi cấp), địa chỉ, liên hệ, liên kết "Đã thông báo Bộ Công Thương" (`MOIT_NOTICE_URL`). Thêm `/terms`, `/shipping`, `/payment` (vi/en/zh) và đưa vào sitemap. Chưa có logo xác nhận (ảnh do Bộ cấp, không tự tạo). Nội dung do dev soạn — `[LEGAL]` Q-42 | Legal | **Đã xử lý trong code** — chờ pháp chế + dữ liệu thật (v0.40) |
| G-99 | Giám sát sự cố | Chưa có Sentry/Better Stack trong repo (cần tài khoản dịch vụ). Có `/api/health` (nhanh) và `/api/health?deep=1` (kiểm DB) cho monitor | Ops | **Mới** (v0.40) |
| G-100 | Gộp giỏ `POST /api/cart/merge` trả 500 (feedback 08/10, mục 6) | Lỗi thiếu bảng/cột/hàm RPC Postgres (`PGRST202/204/205`, `42P01/42703/42883`) giờ trả **503 `SCHEMA_OUTDATED`** (không lộ chi tiết) thay vì 500 — áp cho mọi route (cũng là nguyên nhân gần nhất của `/api/admin/returns`, `/api/it/metrics`, `/api/checkout/requests/:id`). Client giữ giỏ trình duyệt, hiện thông báo "Không đồng bộ được giỏ hàng" và không sang checkout khi gộp lỗi. **Nguyên nhân gốc nhiều khả năng là migration chưa chạy trên production** (`mutate_cart` ở `20261007000019`, `aggregate_api_metrics` ở `…017`, bảng `return_requests` ở `…016`) → chạy `supabase db push` trước khi deploy | Gap | **Xử lý trong code** — chờ chạy migration + kiểm log (v0.41) |
| G-101 | Không xin đồng ý thu thập dữ liệu (feedback 08/10, mục 24) | D-102: banner + Consent Mode v2, thông báo xử lý ở nước ngoài trong Mây, cập nhật Chính sách riêng tư. Còn: đối chiếu pháp lý (Q-43) | Legal | **Xử lý trong code** — chờ pháp chế (v0.41) |
| G-102 | payOS chưa có khoá / email chưa bật mà checkout vẫn cho chọn payOS, trạng thái tổng báo "bình thường" (feedback 08/10, mục 30) | `/api/site.payosEnabled` (= `PAYOS_ENABLED=1` + đủ 3 khoá); checkout khoá payOS kèm lý do, đơn tặng bị chặn rõ ràng; dashboard IT: DB/Auth/payOS/Email chưa cấu hình → trạng thái "Cần xử lý" (đỏ). Kênh người thật của Mây để trống → dùng hotline/email của doanh nghiệp. **Còn lại (vận hành)**: khoá payOS thật, `MAIL_FROM` + Resend + SPF/DKIM/DMARC, test thanh toán trọn luồng | Gap | **Xử lý một phần** — chờ khoá/DNS (v0.41) |
| G-103 | UX/chuyển đổi (feedback 08/10: 7.1, 7.2, 7.4, 7.5, 9, 10, 12, 13, 14, 15, 16) | Phí ship công khai (`GET /api/shipping-policy`) ở trang sản phẩm + giỏ; lời chúc chữ soạn ngay trong checkout; tự điền người nhận từ hồ sơ; thanh Đặt hàng cố định + thanh mua cố định trên mobile; tour không tự bật; scroll-reveal/bộ đếm hiển thị sẵn; bỏ form nhận tin (thay bằng link mạng xã hội); gỡ đánh giá chưa xác thực; vùng bấm 44px cho giỏ hàng; nút Mây dừng chuyển động sau ~12 giây. **Chưa làm**: 7.3 (mặc định Mua tặng), 7.6, 7.8, sổ địa chỉ | Gap | **Xử lý một phần** (v0.41) |
| G-104 | Hiệu năng/cache (feedback 08/10: 19–22, 27) | Ảnh LCP `fetchpriority=high` + eager; còn 2 preload font; bỏ weight 500 Be Vietnam Pro; tắt lớp khói và bớt đèn trời trên mobile; `/api/products`, `/collections`, `/faq` cache CDN 60 giây + SWR; function chuyển `sin1`; ảnh `/images` cache 7 ngày; HSTS `max-age=63072000; includeSubDomains; preload`. **Chưa làm**: subset font bằng công cụ, AVIF, ảnh có hash, tách CSS/JS theo route, đo lại Lighthouse sau deploy; đăng ký hstspreload.org là bước thủ công | Gap | **Xử lý một phần** — chờ đo lại sau deploy (v0.41) |
| G-105 | Trang sản phẩm thiếu thông số (feedback 08/10, mục 8, 33.5) | Cột `products.specs` (migration `20261008000021`), 6 khoá đa ngôn ngữ (kích thước, chất liệu, nguồn sáng, cân nặng, thời gian làm, bảo quản) nhập ở admin; tab Mô tả / Thông số / Giao hàng & đổi trả; Mây đọc `specs` qua công cụ sản phẩm. **Cần nhập dữ liệu thật** — mã không có giá trị mặc định | Gap | **Đã xử lý trong code** — chờ chạy migration + nhập dữ liệu (v0.41) |
| G-106 | Quản trị (feedback 08/10: 31, 33.1, 33.3, 33.4, 33.6, 33.7, 33.12) | `/api/it/notifications` trả `{items:[],enabled:false}` khi hàng đợi chưa bật; hiển thị commit (`VERCEL_GIT_COMMIT_SHA`); bỏ mã đặc tả (D-xx, Q-xx, §xx) khỏi giao diện admin/IT; ví dụ email Mây không còn tên dự án cũ; khoá slug sản phẩm đang bán; sản phẩm đã có đơn không xoá được; menu admin mobile cuộn ngang. **Chưa làm**: Sentry/ghi 5xx từ middleware ngoài DB (G-99), cache `/me` + chuyển trang admin (đã là SPA; hiệu quả chủ yếu nhờ region `sin1`), đổi prefix `moc.*` → `lamvi.*` (cần bước chuyển đổi giỏ hàng), soft-delete cho FAQ/lô, nhật ký xoá, form sản phẩm dạng drawer, dọn dữ liệu test (33.9), bố cục sidebar `/it` (33.10) cần kiểm bằng trình duyệt thật | Gap | **Xử lý một phần** (v0.41) |
| G-107 | Mục feedback chưa làm | 3 (mua không tài khoản — Q-41), 18 (glyph "đ"), 23 (lazy/tách CSS-JS), 25 (access token ngoài `localStorage`), 26 (Turnstile; rate limit auth và Mây đã có từ T-38), 28 (gửi lại sitemap, thao tác Search Console), 1 (Sentry/uptime — cần tài khoản dịch vụ) | Gap | Chưa làm (v0.41) |
| G-108 | QR theo từng mẫu đèn (Content Plan 30/10) | **Đã làm ở v0.43 (D-105, §21.8)**: cột `products.story`, `GET /api/qr/:token` trả `lamps[]`, trang lời chúc hiện câu chuyện trước lời chúc, tab "Câu chuyện" ở trang sản phẩm, admin nhập story, Mây dùng story. Còn lại: ảnh/video riêng từng mẫu (G-110), trang kể chuyện công khai độc lập (không làm), duyệt nội dung 5 câu chuyện | Feature | **Đã xử lý** (v0.43) |
| G-109 | Giá bán thật | PO/client chốt **1.499.000 đ** (đã gồm VAT) cho cả 5 đèn (D-110); seed và `supabase/set-lamp-price.sql` cập nhật. Giá khác nhau theo mẫu thì đổi ở `/admin/products` | Business | **Đã xử lý** (v0.49) |
| G-110 | Ảnh sản phẩm thật + thông số còn thiếu | **v0.64 (D-119)**: Thu Hoạch, Tứ Linh, Phúc Lộc Song Toàn, Gà Tam Dương Khai Thái đã dùng **ảnh chụp thật** (ảnh chính cắt vuông + bản tách nền, `scripts/gen_lamp_photos.py`). **v0.65**: Lợn Đàn cũng đã dùng ảnh chụp thật → đủ 5/5 mẫu. Thông số còn thiếu như trước. Trước v0.64: Vẫn là hình minh hoạ **dạng lồng đèn**, trong khi sản phẩm thật (poster fanpage) là **đèn trụ** trên đế gỗ tối màu — hình minh hoạ lệch sản phẩm. Fanpage khi chưa đăng nhập chỉ cho thumbnail ≤ 206 px (không dùng được); cần ảnh gốc bật/tắt đèn, cận cảnh từ nhóm. Thông số `weight`, `care` chưa có (báo cáo ghi 12×12×20 cm là prototype tham chiếu) | Content | **Mới** (v0.42), cập nhật v0.43 |
| G-111 | Khối Nghệ nhân dùng tên thật | Theo Content Plan: Nghệ nhân Ưu tú Nguyễn Hữu Quả thực hiện phủ điệp + artwork Đông Hồ. Đã bỏ câu trích bịa và số liệu mẫu (32 năm, 4.000+ đèn). Hình chân dung vẫn là minh hoạ chung — cần ảnh thật + văn bản đồng ý dùng tên/hình ảnh `[LEGAL]` | Content/Legal | **Mới** (v0.42) `[ASSUMPTION]` |
| G-112 | Database đã seed bản demo cũ | Seed mới dùng id khác (`…0000000000a1…a5`) nên không ghi đè; sản phẩm demo cũ trên DB thật phải ẩn/xoá bằng tay ở `/admin` (đã có đơn thì chỉ ẩn) | Ops | **Mới** (v0.42) |
| G-113 | Câu chuyện từng mẫu + tư liệu ngoài | v0.43: câu chuyện 5 đèn đã vào `products.story` (vi/en/zh, soạn lại từ Content Plan + hai bài của nhóm). Tài liệu "Nội dung tranh Đông Hồ": chỉ hai bài do nhóm viết (Lợn Âm Dương, Tam Dương Khai Thái) được dùng; phần "Tài liệu tham khảo" là trích nguồn ngoài, **không đưa lên web** khi chưa xin phép `[LEGAL]` | Content/Legal | **Một phần** (v0.43) |
| G-114 | Số liệu Home trước đây là mẫu | Đã gỡ "100+ năm nghề / 12 nghệ nhân / 32 năm / 4.000+ đèn"; thay bằng số kiểm chứng được từ tài liệu nhóm: 5 đèn, 3 chặng hành trình, 1 lời chúc. Testimonials vẫn ẩn (D-103) | Content | **Đã xử lý** (v0.42) |
| G-115 | Thông tin liên hệ lấy từ banner fanpage chưa xác nhận | Banner ảnh bìa ghi: địa chỉ "Làng Khánh S, Vinhomes Thăng Long, An Khánh, Hà Nội", hotline 0962 254 128, email lamvi6866@gmail.com, website lamvi.com.vn, TikTok @lamvi360, fanpage facebook.com/profile.lamvi. **Phần Giới thiệu của fanpage ghi email lamvi6886@gmail.com** (6886 ≠ 6866) → mâu thuẫn. **Email đã chốt `lamvi6886@gmail.com` (D-110, v0.49)** — đặt `MAIL_SUPPORT_EMAIL` ở Vercel. **v0.52 (D-111)**: PO xác nhận hotline, địa chỉ xưởng, website, TikTok, Facebook — đặt qua biến Vercel. **Còn thiếu** `[LEGAL]`: tên pháp nhân, MST/số ĐKKD, địa chỉ đăng ký, giờ hỗ trợ, thông báo Bộ Công Thương | Business/Legal | **Một phần** (v0.52) |
| G-116 | Ảnh thương hiệu từ fanpage chính thức | **v0.58**: ảnh nền phong cảnh của banner/các mục landing có thêm bản `-2560.webp` (nâng bằng Real-ESRGAN từ bản gốc nhỏ; `Scene.jsx` khai báo `2560w`, chỉ màn hình ≥1920 px/retina tải), lớp khói `smoke-*`/`incense-smoke` nâng gấp đôi, giữ kênh alpha. **v0.57**: ảnh chính 5 đèn dựng lại 1200×1200 từ bản tách nền trên nền ấm (`scripts/gen_lamp_heroes.py`) — chữ poster bị AI vẽ méo nên bỏ hẳn. **v0.54**: nâng chất lượng bằng AI (Real-ESRGAN, chạy cục bộ): ảnh 5 đèn 618→824 px (nâng từ bản 206 px), bản tách nền dựng lại cao 1000 px, logo tròn 200→400 px (kèm favicon/apple-touch-icon), ảnh nền phong cảnh `scene/` và `auth/` lên 1280/1920 px (srcSet khai báo 1280w/1920w); test giữ kích thước tối thiểu `server/imageQuality.test.js`. Đây là **suy diễn chi tiết bằng AI**, không thay được ảnh gốc: hoạ tiết nhỏ và chữ trên poster đèn có thể lệch ảnh thật. **v0.53**: ảnh bìa mục Di sản và ảnh chia sẻ dùng banner full HD 1672×800 (`cover-1672x800.jpg`, nhóm gửi 21/10; cắt bỏ dải liên hệ), thay bản 960 px. **Ảnh 5 đèn full HD vẫn chưa vào web** (9 ảnh gửi trong khung chat, không có tệp). **v0.50**: logotype vector chuẩn (`logotype.svg`, từ PDF nhóm gửi) thay logo tròn ở thanh điều hướng/ngăn kéo/header đăng nhập; logo tròn còn ở favicon, chân trang, khung đăng nhập, tài khoản. **v0.44 đã đưa vào web**: logo tròn 200 px thay con dấu chữ ở header/menu di động/footer/đăng nhập/dashboard (admin giữ nguyên); ảnh bìa (cắt bỏ dải liên hệ chưa xác nhận — G-115) ở mục Di sản trang chủ và dựng ảnh chia sẻ `og/default.png` (`npm run gen:og`); poster 5 đèn (thumbnail 206 px phóng 618 px) làm ảnh mặc định của 5 sản phẩm (`server/domain/photos.js`: ảnh admin tải lên được ưu tiên); **v0.45 (D-107)**: không còn dòng chú thích nguồn dưới ảnh; đèn được tách nền (`*-cutout.webp`) dùng ở hero, lookbook, thẻ sản phẩm/bộ sưu tập để giữ quầng sáng, trang chi tiết dùng ảnh đầy đủ phủ kín khung — hiện ở hero, lookbook, trang sản phẩm, cửa hàng, giỏ, lời chúc, gallery; favicon từ logo. Hạn chế: ảnh nguồn nhỏ nên mềm, poster in sẵn chữ tên đèn, trông như ảnh dựng (không phải ảnh chụp sản phẩm thật) — cần PO xác nhận được dùng làm ảnh sản phẩm và ảnh gốc (G-110). Admin `/admin/products` không hiện ảnh mặc định (chỉ ảnh đã tải lên) | Brand | **Một phần** (v0.43), cập nhật v0.44 `[ASSUMPTION]` |
| G-117 | Mascot Mây | Nhóm bàn giao gói `MASCOT` (7 tư thế nền trong suốt, 4 bong bóng thoại và 2 trang tham khảo). Đã dùng làm avatar của nút Mây nổi, khung chat, tour, giỏ hàng và mục QR trang chủ (`public/images/may/`, `MayAvatar pose=`). **Còn thiếu**: tư thế "thinking/loading" (08, file không có trong gói) nên trạng thái chờ/ngủ vẫn là hình SVG cũ; bong bóng thoại chỉ là ảnh tham khảo — chưa dựng lại bằng HTML/CSS; tư thế `paper`/`dongho`/`memory` chưa gắn vào trang nào; gói là asset concept, sản xuất chính thức cần vector hoá | Design | **Một phần** (v0.51) |
| G-118 | Mây trả lời "chưa biết, liên hệ email" cho cả câu hỏi thường (ship bao lâu, đặt hàng thế nào, đèn Tứ Linh gồm linh vật nào) | OpenAI **đang bật** (Mây vẫn trả lời được câu về giá, mẫu đèn). Nguyên nhân: (1) Mây chỉ có 3 nguồn (sản phẩm, FAQ 9 câu, đơn) — không có chính sách giao hàng/thanh toán/đổi trả/cách đặt; (2) bộ chặn BR-AI-003/005 (số không có trong dữ liệu, giảm giá, tiền viết tắt) trả ngay câu "chưa biết" khi câu trả lời đầu vướng, không thử lại. Đã sửa: hàm `get_policies` (phí và mốc miễn phí đọc từ cấu hình giá, COD-only khi payOS tắt, đổi trả 7 ngày, huỷ đơn, 5 bước đặt hàng, liên hệ) và một lần thử lại có nhắc luật (chỉ khi model đã trả lời nhưng bị chặn). **Còn lại**: Mây không có thời gian giao cụ thể (chưa có cam kết — vẫn nói không biết); nên bổ sung FAQ qua `/admin/faq` cho các câu khách hay hỏi; thông tin ý nghĩa/câu chuyện từng đèn lấy từ `products.story` (cột `story` phải đã nạp trên DB) | AI | **Đã xử lý** (v0.63) |
| G-118 | Video làng nghề tự host (D-118) | v0.63: 2 video của nhóm (tệp gốc ở Google Drive, 2560×1440) đã nén 720p và đưa vào `public/videos/` — `tranh-dong-ho-720.mp4` (84 s, 15 MB) ở khối Nghệ nhân, `lang-giay-do-720.mp4` (99 s, 20 MB) ở mục `#films`; poster là khung hình thật. **Còn lại**: (a) phụ đề tiếng Anh in cứng trong video Đông Hồ có câu sai "in the village of Dong Ho in ancient **Beijing**" (đúng ra là Kinh Bắc / Bắc Ninh) — phải sửa ở bản dựng gốc rồi nén lại; phụ đề không theo ngôn ngữ giao diện (vi/zh vẫn thấy tiếng Anh); (b) tệp Drive đang chia sẻ "Bất kỳ ai có liên kết — Người chỉnh sửa" → nên hạ xuống Người xem; (c) `[ASSUMPTION]` nhóm có quyền dùng hình ảnh những người xuất hiện trong video (nghệ nhân, thợ làng nghề) — cần PO xác nhận `[LEGAL]` (liên quan G-111) | Content/Legal | **Mới** (v0.63) |
| G-119 | Đổi màu/font/video đầu trang theo D-121 | v0.67: token màu ở `src/index.css`; ảnh minh hoạ (đèn `Lantern.jsx`, `gallery/patches.jsx`, `MayAvatar.jsx`) và tranh tư liệu giữ màu gốc — còn đỏ/lam trong minh hoạ; ảnh og:image (`npm run gen:og`) chưa dựng lại theo màu mới; video làng giấy dó 19,8 MB nặng khi quét QR bằng 4G (cân nhắc bản 480p riêng cho mobile); video có phụ đề tiếng Anh cứng ở đáy khung hình | Trung bình | Dựng lại og:image, nén bản mobile, xin bản video không phụ đề |
| G-120 | In và dán QR `/welcome` lên đèn | v0.72: `[ASSUMPTION]` một mã QR chung cho mọi đèn (không gắn mã lô/đơn), chưa chọn chất liệu tem, kích thước, vị trí dán (trên thân hay đế, tránh vùng ánh sáng), cách xử lý khi đơn có lời chúc nhưng người mua chưa soạn (dán hay không, D-76); v0.79: đã có bản video 360p (5,8 MB và 4,3 MB) tự dùng trên màn ≤ 800 px, bật tiết kiệm dữ liệu hoặc mạng ≤ 3G (T-103), còn cần đo thực tế bằng 4G; chưa đo lượt quét (sự kiện GA mới phải thêm vào §23.3) | Cao | PO/BA chốt vật lý và đo lường |
| G-121 | Prototype "Phòng thư LAMVI" (D-133, §21.9) chưa nối vào trang QR thật | `/phong-thu` dùng dữ liệu mẫu cục bộ, độc lập hoàn toàn với `/qr/:token`/`GiftPage.jsx` — đổi trạng thái lời chúc (`DRAFT`→`ACTIVE`…), đếm ngược media, dịch tự động của trang thật **không đổi**. Thiếu: nơi lưu `occasion`/`occasionData` khi soạn lời chúc thật (bảng `gift_messages` hiện không có cột này), quyết định có thay hẳn giao diện `/qr/:token` bằng trải nghiệm 3D hay chỉ bật tuỳ chọn, và texture ảnh thật (giấy/gỗ/giấy dó — nguồn CC0 đã ghi trong code) **v0.81 — Một phần**: đã có dữ liệu thật cho phong thư admin soạn (§21.10, D-134), cảnh 3D đã ghép (D-139, v0.84); `wishroom` đã gỡ. Còn mở: có thay hẳn `/qr/:token` không | Cao | PO chốt có đưa vào luồng thật không, và theo cách nào |
| G-122 | ~~Wildcard domain cho subdomain phong thư~~ | **Đã xử lý — bỏ** (D-138): không dùng subdomain, phong thư chạy trên domain chính | – | – |
| G-123 | Video/ảnh phong thư chỉ nhập bằng đường dẫn (D-134) | **Còn thiếu**: admin chưa tải video/ảnh lên được; ảnh/video ngoài domain site và Supabase bị CSP chặn | Trung bình | Thêm tải lên vào bucket riêng tư + signed URL như lời chúc (§21.5a) |
| G-124 | Phong thư người nhận dùng lá thư 2D (D-134) | **Đã xử lý (v0.84, D-139)**: `/thu/<slug>` và xem thử admin dùng Phòng thư 3D `letter-room`; còn kiểm thử trên điện thoại thật | Trung bình | Merge `letter-room` (LetterRoom nhận prop `letter`) rồi thay `LetterPaper` ở `/thu/<slug>` và khung xem trước admin |
| G-125 | Đèn trong phòng thư 3D và bản dự phòng CSS chưa theo ảnh catalog | v0.94, D-151: `src/letter-room/scene.js` dựng đèn bằng hình học + artwork đôi gà do AI vẽ (`public/letter-room/textures/dong-ho-roosters-v5.webp`, chính `docs/phong-thu.md` ghi "cần thay artwork thật"), `.lr-lamp` trong `letter-room/room.css` là đèn vẽ bằng CSS; cần thay bằng ảnh đèn catalog theo đèn đã chọn của thư (`letter.lamp`, mặc định `tu-linh`): dán phần thân đèn từ ảnh catalog lên chụp đèn 3D hoặc dùng ảnh cutout làm billboard, bản CSS dùng `<img>` cutout | Trung bình | Dev (cần PO duyệt hướng 3D) |

### 31.3 Nội dung web phải sửa (Incorrect)

- v0.88 / D-143: minh hoạ theo dịp có mô tả alt tiếng Việt. Không thêm hay thay lời chúc, giá hoặc cam kết. Nguồn và prompt lưu tại `public/images/occasions/`.

- v0.82 / D-137: thêm “Xoay ngang một chút nhé.” / “Quay ngang điện thoại để bước vào.” trên nền đen 80%; toàn bộ hướng dẫn ở portrait che/inert cảnh nền, không yêu cầu fullscreen/orientation-lock API hoặc quyền hệ điều hành.


- v0.81 / D-136: thay hướng dẫn mở bì/kéo thư bằng phụ đề cảnh tự động; brand màu nâu/ivory D-121, headline Cormorant Garamond, điều khiển Be Vietnam Pro. Riêng thư viết tay dùng Itim có Vietnamese theo yêu cầu người dùng; hiệu ứng fade/clip từng grapheme, không khẳng định có dữ liệu SVG nét bút thật.


- v0.80: nội dung `/phong-thu` là lời chúc demo cục bộ; video có nhạc do mã tự tạo, model đèn và giấy dó minh họa. Đã ghi rõ asset tạm trong `docs/phong-thu.md`; cần thay video/ảnh sản phẩm và duyệt nội dung khi tích hợp QR thật.


Cập nhật v0.3. Nội dung đã chuyển sang `src/i18n/messages/{vi,en,zh}.js` (giao diện) và `server/data/seed.js` (FAQ). Câu chữ tiếng Việt lấy theo đợt sửa 1 do BA soạn (nhánh `fix/web-copy-ba-spec`, đã gộp master), trừ các dòng ghi chú khác. Bản en/zh dịch theo bản vi (G-14). Marketing có thể chỉnh văn phong nhưng không đổi ý nghĩa ở cột "Căn cứ".

| Vị trí cũ | Trước | Sau (key i18n / dữ liệu) | Căn cứ | Trạng thái |
|---|---|---|---|---|
| `src/components/Faq.jsx:7` | "Vĩnh viễn…không giới hạn thời gian xem lại" | FAQ 1: chữ + video lô vĩnh viễn; giọng nói/video 30 ngày từ khi người nhận xác nhận, bấm "Tải về" để giữ | D-10, D-12, D-26 | ✅ Đã sửa |
| `src/components/Faq.jsx:11` | "sửa…cho đến khi đèn được đóng gói" | FAQ 2: phần chữ khóa khi đơn đã đóng gói; giọng nói/video sửa được đến khi đơn gửi đi | D-13, BR-MSG-008 (D-41) | ✅ Đã sửa — khác đợt 1 vì BR-MSG-008 đã được duyệt (ghi chú 1 của đợt 1) |
| `src/App.jsx:394-396` | "Mỗi chiếc đèn mang một mã QR riêng…được lưu giữ lâu dài" | `qr.text`: tách QR thiệp cảm ơn (lời chúc) và QR khắc trên đèn (video mẻ đèn); không cần cài ứng dụng | D-01, D-26, D-28 | ✅ Đã sửa |
| `src/App.jsx:399` | "Video quá trình làm đèn của chính chiếc đèn này" | `qr.points[0]`: "Video quá trình làm ra mẻ đèn, xem lại bất cứ lúc nào" | D-01, D-10 | ✅ Đã sửa |
| `src/App.jsx:401` | "Lưu lại vĩnh viễn trong sổ lưu niệm" | `qr.points[2]`: chữ lưu mãi; giọng nói/video lưu 30 ngày từ khi xác nhận, tải về được | D-12, D-26 | ✅ Đã sửa |
| `src/App.jsx:48` | "Gắn mã riêng lưu câu chuyện của bạn" | `process.steps[3].note`: "Khắc mã mở video hành trình của mẻ đèn" | D-01, D-43 | ✅ Đã sửa |
| `src/App.jsx:300-301` | Thiệp + QR chỉ nhắc cho đơn Mua tặng | `products.giftCopy` / `products.selfCopy`: thêm thiệp cảm ơn có mã QR; đơn tự mua quét mã trên đèn + ô "Thêm lời chúc" | D-01, D-14, D-28 | ✅ Đã sửa |
| `src/App.jsx:360` | "Theo dõi đèn của bạn từng bước" | `process.title`: "Theo dõi đơn của bạn qua từng công đoạn" | D-01, C-11 | ✅ Đã sửa |
| `src/components/Marquee.jsx:5` | "LƯU GIỮ KÝ ỨC VĨNH VIỄN" | `marquee[3]`: "MỖI LỜI CHÚC, MỘT KỶ NIỆM" | D-26 | ✅ Đã sửa |
| `src/App.jsx:20-42` | Giá không có chú thích VAT | Component `Price` + "đã gồm VAT" ở mọi nơi hiển thị giá | D-68, BR-PRC-003 | ✅ Đã sửa (đổi sang "đã gồm VAT" ở v0.19) |
| `src/App.jsx:220` | "1 — câu chuyện riêng mỗi đèn" | `story.statStory`: "lời chúc riêng cho mỗi món quà" | D-01, D-45 | ✅ Đã sửa |
| `src/App.jsx:426` | Mock điện thoại "Hành trình chiếc đèn của bạn" | `qr.phoneCaption`: "Hành trình mẻ đèn của bạn" | D-01, D-45 | ✅ Đã sửa |
| `src/App.jsx:209-212` | "…câu chuyện của gia đình bạn cũng được lưu giữ theo cách bền bỉ như vậy" | `story.text`: "…được thắp lên từ chính chất liệu bền bỉ ấy" | D-26 | ✅ Đã sửa (phát hiện ở v0.2) — câu do dev soạn `[ASSUMPTION]`, chờ Marketing |
| `testimonials.items[2]` | "…thấy cả quá trình đèn được làm cho riêng mình" | — | D-01 | ⬜ Chưa sửa — chờ Q-23 |
| `story.stat*` (trang chủ) | "100+ năm nghề giấy dó / 12 nghệ nhân đồng hành" (số mẫu chưa kiểm chứng) | `story.statLamps` "5 chiếc đèn trong bộ sưu tập đầu tiên", `story.statStages` "3 chặng hành trình: Dương Ổ – Phong Khê → Đông Hồ → LAMVI" | D-104, G-114 | ✅ Đã sửa (v0.42) |
| `artisan.*` | Nghệ nhân Nguyễn Văn Tài, làng Yên Thái; câu trích bịa; "32 năm", "4.000+ đèn" | Nghệ nhân Ưu tú Nguyễn Hữu Quả, làng tranh Đông Hồ, mô tả vai trò (phủ điệp + artwork) thay câu trích; bỏ hai số liệu | D-104, G-111 | ✅ Đã sửa (v0.42) — chờ ảnh thật + đồng ý |
| `process.steps` | Chọn giấy dó / Lên khung tre / Phơi nắng / Đóng gói & khắc QR | Giấy dó Dương Ổ – Phong Khê / Phủ điệp & artwork Đông Hồ / Lắp đèn & kiểm tra sáng / Đóng gói & thiệp cảm ơn | D-104 | ✅ Đã sửa (v0.42) |
| D-105 | **Trang kể chuyện theo từng mẫu đèn** (PO yêu cầu "Làm trang kể chuyện theo từng mẫu đèn (G-108)", v0.43): QR trên thiệp cảm ơn mở câu chuyện của (các) mẫu đèn trong đơn **trước** lời chúc; cũng có tab "Câu chuyện" ở trang sản phẩm; admin nhập (`products.story`, vi/en/zh, 4.000 ký tự). Chi tiết §21.8. Fanpage chính thức là nguồn ảnh thương hiệu (G-116); logo đại diện thay favicon Vite |
| D-106 | **Bảo vệ route + ảnh fanpage vào web** (PO yêu cầu "thêm protect router, và thay ảnh fanpage vào trong web", v0.44): (a) route cần đăng nhập/chỉ dành cho khách bảo vệ tập trung bằng `ProtectedRoute`/`GuestRoute` (§5.2b); (b) dùng ảnh từ fanpage chính thức — logo, ảnh bìa, poster 5 đèn — trên web (G-116) |
| D-107 | **Ảnh fanpage trên web** (PO, v0.45): (a) **không hiện dòng chú thích nguồn** ("Ảnh: fanpage…") dưới ảnh lấy từ fanpage; (b) ảnh đèn phải **tách nền** để giữ hiệu ứng (quầng sáng) ở hero/lookbook/thẻ nhỏ, hoặc **phủ kín khung** (trang chi tiết) cho đẹp hơn hình nhỏ trong khung màu. Ghi nguồn chỉ còn ở `CREDITS.md` |
| D-108 | **Thiết kế lại trang bộ sưu tập** (PO: "design trang bộ sưu tập trông chưa đẹp, đổi design", v0.46): sân khấu đèn tách nền + danh sách biên tập (§21.7). Không đổi API/nghiệp vụ |
| D-109 | **Video đổi trả (chốt gate G-75)**: dung lượng tối đa **50 MB** (đặt `RETURNS_VIDEO_MAX_MB=50` ở Vercel Production để bật tính năng); video **tự xoá 90 ngày sau khi xử lý xong** (cron hằng ngày `expire-orders`), dòng yêu cầu và ghi chú xử lý vẫn giữ, admin thấy "Video đã xoá" | Hiệu lực (v0.48) |
| D-110 | **Giá và email liên hệ** (PO): giá niêm yết **1.499.000 đ (đã gồm VAT)** cho cả 5 đèn của bộ sưu tập đầu tiên (thay giá tạm 1.400.000 đ của D-104); email liên hệ chính thức **lamvi6886@gmail.com** (chốt mâu thuẫn 6866/6886 ở G-115), dùng cho `MAIL_SUPPORT_EMAIL` (chân trang, `/contact`, form liên hệ, chân thư). Hotline/địa chỉ/website/TikTok chưa xác nhận | Hiệu lực (v0.49) |
| D-111 | **Thông tin liên hệ công khai** (PO xác nhận banner, v0.52): hotline **0962 254 128**; địa chỉ "Làng Khánh S, Vinhomes Thăng Long, An Khánh, Hà Nội" (đặt ở `MAIL_WORKSHOP_ADDRESS` — banner không nói đây là địa chỉ đăng ký kinh doanh nên **không** đặt vào `MAIL_COMPANY_ADDRESS`); website lamvi.com.vn; TikTok https://www.tiktok.com/@lamvi360; Facebook dùng URL thật của fanpage `https://www.facebook.com/profile.php?id=61593996136514` (đường dẫn `profile.lamvi` in trên banner không phải URL fanpage đang chạy). **Email vẫn là `lamvi6886@gmail.com` (D-110)** dù banner in `lamvi6866@` — banner nhiều khả năng in nhầm. Giá trị đặt bằng biến Vercel `MAIL_*`, không viết cứng vào code | Hiệu lực (v0.52) |
| D-112 | **Màu ấn triện** (PO, 21/10): ấn triện (`.seal`, `.vseal` — dấu LAMVI dọc ở hero, huy hiệu sản phẩm/bộ sưu tập, dấu ở admin/IT) đổi từ đỏ son `--son` sang **nâu be** `--nau-be` (#8a6a4b; bản sáng `--nau-be-light` #a98763 cho giao diện tối). Các thành phần đỏ khác (nút CTA, chữ nhấn) giữ nguyên | Hiệu lực (v0.55) |
| D-113 | **Checkout tạm thời chỉ COD** (PO, 22/10): không thanh toán trước. Checkout chỉ hiện "Thanh toán khi nhận hàng", **ẩn hẳn** lựa chọn payOS (code payOS giữ nguyên; bật lại bằng `PAYOS_ENABLED=1` + khoá). **Đơn tặng giao người khác cũng dùng COD** (BR-PAY-004 tạm không áp dụng khi payOS tắt; rủi ro R-06: người nhận từ chối/không trả tiền — PO chấp nhận). Đơn COD CONFIRMED ngay khi đặt. Trang Chính sách thanh toán viết lại theo COD. Cần migration `…0024` bỏ ràng buộc DB `orders_cod_self_only` | Hiệu lực (v0.56) |
| D-114 | **Chuyển trạng thái đơn thủ công ở admin (đơn COD)** (PO, 22/10): admin được **nhảy cóc về phía trước** (CONFIRMED/IN_PRODUCTION/PACKED → SHIPPED hoặc DELIVERED; DELIVERY_FAILED → SHIPPED/DELIVERED) để cập nhật đơn đã giao mà chưa kịp đi từng bước; không đi lùi. Đơn **COD chuyển sang DELIVERED tự ghi nhận đã thanh toán** (đã thu tiền mặt); đơn COD đã gửi/đã giao mà tiền chưa ghi nhận có nút "Đã thu tiền COD" (`POST /api/admin/orders/:code/cod-collected`, ghi nhật ký). Trang chi tiết đơn có khối "Chuyển nhanh" (nút từng trạng thái, có xác nhận) bên cạnh ô chọn cũ. Đơn payOS không đổi trạng thái thanh toán khi chuyển DELIVERED | Hiệu lực (v0.59) |
| D-115 | **Giao diện điện thoại đợt 1** (PO: "thiết kế kĩ hơn phần UI cho điện thoại, ưu tiên trải nghiệm người dùng"; áp dụng ≤ 640 px, không đổi desktop): (a) **thanh điều hướng đáy** 4 mục Trang chủ / Cửa hàng / Giỏ hàng (có số lượng) / Tài khoản ở các trang công khai — chỉ hiện ở trang chủ, Cửa hàng, bộ sưu tập, Liên hệ và các trang chính sách (danh sách cho phép; ẩn ở 404, chi tiết sản phẩm, giỏ, thanh toán, đơn hàng, lô, đăng nhập/đăng ký và dashboard tài khoản); (b) vùng chạm tối thiểu 44 × 44 px (chân trang, bộ chọn số lượng, nút hiện mật khẩu, liên kết sản phẩm, liên kết nguồn ảnh); (c) chân trang hai cột; (d) chip cam kết ở Cửa hàng/chi tiết thành một hàng cuộn ngang; (e) cỡ chữ tối thiểu 12 px; (f) nút Mây nổi ẩn ở trang đăng nhập/đăng ký (đè nút chính) và nằm trên thanh đáy ở trang khác | Hiệu lực (v0.60) |
| D-116 | **Giao diện điện thoại đợt 2** (≤ 640 px, chỉ CSS, không đổi desktop): (a) khoảng cách giữa các mục trang chủ 110–120 px → 64 px (trang chủ 13.700 → ~11.100 px); (b) năm thẻ đèn ở trang chủ và "Có thể bạn cũng thích" thành **dải vuốt ngang** (thẻ 80% bề rộng, thẻ kế bên ló ra; mục sản phẩm 3.100 → 1.050 px); (c) trang chi tiết sản phẩm: tên → giá → **số lượng + nút Thêm vào giỏ** → mô tả → ghi chú → chip cam kết; (d) giỏ hàng: ba bước một hàng, mỗi dòng sản phẩm hai tầng (ảnh | tên + đơn giá / số lượng | thành tiền + Xoá); (e) sửa lỗi cột lưới giãn rộng hơn màn hình do hàng chip cuộn ngang (`min-width: 0`) | Hiệu lực (v0.61) |
| D-117 | **Giao diện điện thoại đợt 3** (≤ 640 px, chỉ CSS): số liệu 5 / 3 / 1 thành một hàng ba cột; quy trình, hỏi đáp và khoảng cách ảnh gọn hơn (hàng câu hỏi vẫn ≥ 48 px). Trang chủ 11.156 → ~10.500 px (từ 13.704 ở đầu đợt 1). Phần còn lại là nội dung chữ nên giữ | Hiệu lực (v0.62) |
| D-118 | **Mây thú vị hơn, bớt cứng nhắc** (PO, 23/10: "đừng để strict quá, để Mây thú vị một chút"): prompt viết lại theo tính cách — ấm áp, tò mò, hơi tinh nghịch, 40–100 từ, tối đa một emoji, được trò chuyện/đùa/kể chuyện nhỏ, hỏi lại một câu để gợi ý đèn hợp người nhận, được trả lời **kiến thức văn hoá chung** (giấy dó, tranh Đông Hồ, Tết…) từ hiểu biết chung; thiếu dữ kiện của shop thì nói nhẹ nhàng và đưa ra việc Mây làm được thay vì chỉ "không biết"; câu mẫu "chưa biết" thân thiện, có nhiều biến thể; nhiệt độ 0,3 → 0,7, tối đa 450 token; năm lịch sử 1000–1999 trong kiến thức chung không bị chặn. **Giữ nguyên** (bảo vệ khách): mọi giá/chính sách/số liệu/ngày chỉ lấy từ kết quả hàm (BR-AI-003), không nhắc giảm giá/mã (BR-AI-005), không hứa ngày giao/đổi trả/ngoại lệ, chỉ đọc (BR-AI-006), chỉ văn bản thuần | Hiệu lực (v0.64) |
| D-118 | **Video làng nghề trên trang chủ** (PO: "điền video vào landing page các phần có thông tin về nghệ nhân và cách làm đèn"; "upload trực tiếp lên web"; "thay ảnh nghệ nhân mockup thành video"): (a) khối Nghệ nhân: video tranh Đông Hồ **thay chân dung minh hoạ**; (b) mục riêng `#films` sau "Hành trình thủ công": video làng nghề giấy dó; (c) video **tự host trên web** (không nhúng Google Drive), chỉ tải khi người xem bấm phát (G-118) | Hiệu lực (v0.63) |
| D-119 | (PO: "bật tự phát video khi scroll tới, ảnh đèn đang bị trông giả, lấy lại từ trong này") (a) Video làng nghề (D-118) **tự phát khi cuộn tới** (≥ 50% khung trong màn hình), **tắt tiếng** — trình duyệt chặn tự phát có tiếng; người xem bật tiếng bằng nút của trình phát; cuộn qua thì dừng; người xem bấm dừng thì không tự phát lại; phát lặp. Người dùng bật "giảm chuyển động" thì không tự phát `[ASSUMPTION]`. (b) Ảnh 5 mẫu đèn dùng **ảnh chụp thật** do nhóm gửi thay ảnh dựng bằng AI | Hiệu lực (v0.64) |
| D-120 | (PO: "tìm video thay vào phần này trên web. Chỉnh cho motion chậm hơn để user khi scroll có thể xem được vẻ đẹp của motion") (a) Khung điện thoại ở mục "Khoảnh khắc mở quà" phát clip ~15 s **ghép từ hai video làng nghề của nhóm** (bóc vỏ dó, xeo giấy, phơi giấy, quét điệp, in tranh) thay ô vuông có nút ▶ — tự phát không tiếng khi cuộn tới, phát lặp, có nút dừng. `[ASSUMPTION]` Đây là clip minh hoạ chung cho "video hành trình mẻ đèn", không phải video của một mẻ cụ thể (video thật từng mẻ vẫn ở trang lô `/lo/:code`). (b) Chuyển động xuất hiện khi cuộn trên trang chậm hơn khoảng 1,6 lần (nhịp cụ thể ở design-rules §8) | Hiệu lực (v0.66) |
| D-121 | (PO: "sửa lại màu tổng của lamvi theo guideline"; "client nhận xét AI slop về thiết kế UI … đưa video giới thiệu lên trên cùng để client quét QR web thì thấy luôn") (a) Bảng màu web theo brand guideline: Cream Ivory #F4E8CF, Light Beige #EAD6B7, Caramel #C89A63, Warm Brown #8B5E3C, Deep Brown #3F200B; không còn đỏ son và xanh chàm (thay D-112 về màu ấn triện: nay ấn là Warm Brown). (b) Font tiêu đề Cormorant Garamond (chữ nội dung giữ Be Vietnam Pro). (c) Video giới thiệu = video làng giấy dó, là khối đầu tiên của trang chủ `/`: tự phát không tiếng, lặp, poster hiện ngay, có nút phát/dừng và bật/tắt tiếng; giảm chuyển động thì không tự phát. Hero chữ cũ dời xuống dưới video. Không đổi câu chữ, giá, luồng nghiệp vụ | T-92 |
| D-122 | (PO: "gỡ bớt hoạ tiết, làm đợt chống AI slop, căn chỉnh section chuẩn chỉnh"; sau đó: "các trang bị đơn điệu quá … chỉnh cho thẩm mĩ hơn chứ không phải tối giản") Hướng thiết kế **biên tập (editorial) có chủ đích**, không phải tối giản: bỏ hoạ tiết trang trí chung chung (dải chữ chạy, ấn triện dọc, trống đồng, mây, hạt bụi, quầng sáng chuột, ảnh nền phong cảnh/khói/đèn trời, vân giấy, kính mờ, màu riêng từng thẻ đèn, viền đôi) và thay bằng quyết định rõ ràng: tiêu đề mục cỡ lớn căn trái hai cột và đánh số 01–05, đèn đứng trong vòm cửa sổ (hình khối nhận diện, hero và thẻ sản phẩm), thẻ đèn so le không hộp, chữ số lớn cho quy trình và số liệu, nền xen kẽ ivory/beige/nâu đậm, trang con có tiêu đề lớn + mục chính sách đánh số, 404 chữ số lớn. Mọi section dùng khung 1200 px (FAQ 800 px). Không đổi câu chữ, giá, luồng nghiệp vụ | T-93 |
| D-123 | (PO: "thêm hình minh hoạ cho landing và các trang khác"; "hero ngắn hơn"; "phần cuộn ngang làm carousel"; "mọi thứ nên có motion tự động"; "bỏ các dấu dash trong content"; "video hero phóng to quá nên vỡ"; "full width video client đồng ý nhưng cần tối ưu") (a) Video giới thiệu giữ **full chiều rộng** nhưng khung 16:9 đúng tỉ lệ nguồn, cắt dải phụ đề cứng ở đáy; điện thoại: video 16:9 trên cùng, chữ bên dưới nền nâu đậm. (b) Hero chữ thấp hơn, thêm hai ảnh minh hoạ chồng lớp. (c) Dải cuộn ngang (bộ sưu tập, lookbook, sản phẩm liên quan) là carousel có nút, chấm, tự chạy mỗi ~5 giây (dừng khi rê chuột, focus, chạm, tab ẩn, giảm chuyển động). (d) Hình minh hoạ thật (đèn, tranh Đông Hồ) cạnh tiêu đề trang cửa hàng, liên hệ, chính sách. (e) Bỏ dấu gạch dài (— và –) khỏi mọi nội dung hiển thị (vi/en/zh, email, Mây, dữ liệu mẫu): thay bằng dấu phẩy, hoặc dấu chấm giữa ở tiêu đề. (f) Chữ số dùng kiểu cùng chiều cao (lining) vì số kiểu cổ của Cormorant làm "0" giống chữ O | T-94 |
| D-124 | (PO: "làm dashboard admin trước theo đề xuất"; "phần này làm dạng tương tác khác thay vì cuộn ngang, carousel tự chạy trừ khi di chuột vào, di vào hiện tooltip đèn xem rõ hơn") (a) Admin theo `docs/knowledge/dashboard-ux.md` B1, B2: thanh bên nhóm (Hôm nay, Bán hàng, Sản phẩm, Nội dung, Khách hàng, Phân tích), huy hiệu số việc cần làm; `/admin` là trang "Hôm nay" (đơn mới chờ làm, COD chưa thu, đổi trả mới, doanh thu 7 ngày, đơn gần đây); danh sách đơn có chip trạng thái kèm số, tìm theo mã/tên/điện thoại, nút chuyển bước kế tiếp trên mỗi hàng, chi tiết mở bên phải. Chưa làm: xuất CSV, in phiếu giao, tách quyền nhân viên (cần BA, ngoài D-34). (b) Phòng tranh Đông Hồ không cuộn ngang: một tranh lớn, hàng ảnh nhỏ, tự chuyển ~4,5 giây, dừng khi rê chuột. (c) Lookbook: rê chuột hoặc focus vào đèn hiện khung ảnh thật phóng to | T-95 |
| D-125 | (PO: "làm lại một lượt responsive trên điện thoại ở nhiều size") Kiểm tự động 16 trang x 4 cỡ (320, 360, 390, 430 px): không còn trang nào tràn ngang, vùng chạm tối thiểu 44 px. Sửa: thanh bên admin thành hàng ngang dính đầu trang; danh sách đơn admin thành thẻ, mở chi tiết thì chỉ hiện chi tiết; thanh tab tài khoản 5 mục trên một hàng; tổng tiền và chip xuống dòng thay vì bị cắt; tiến độ đơn 5 mốc trên một hàng; chữ nhỏ lại ở ≤ 360 px. Không đổi câu chữ hay luồng nghiệp vụ | T-96 |
| D-126 | (PO: "làm tiếp tab Đổi trả của admin"; "đổi ảnh hero thành ảnh cover fb của lamvi"; "làm riêng một trang hiển thị video 2 làng nghề + giới thiệu các đèn + AI theo dạng trải nghiệm video/slide tự động, có motion; đây là trang thông điệp để in QR dán lên đèn cho những case không gửi lời chúc tặng quà"; "thêm chế độ tự động xoay ngang và lời nhắc xoay ngang nếu xem trên điện thoại") (a) **Thay D-104 một phần**: LAMVI được in QR dán lên đèn, nhưng **chỉ cho đơn không kèm lời chúc**; đơn có lời chúc vẫn dùng QR trên thiệp cảm ơn (D-41). QR mở trang công khai `/welcome` (`/en/welcome`, `/zh/welcome`), `noindex`, không cần đăng nhập. (b) Trang `/welcome` là trải nghiệm tự chạy kiểu story: mở đầu (ảnh cover), video làng giấy dó, video tranh Đông Hồ, giới thiệu 5 đèn, Mây (nút mở chat), cảnh kết (xem bộ sưu tập, liên hệ, xem lại). Chạm trái/phải hoặc phím mũi tên để lùi/tiến, giữ để tạm dừng, có nút tạm dừng và bật/tắt tiếng; giảm chuyển động thì không tự chạy. (c) Điện thoại dựng đứng thấy lời nhắc xoay ngang; thiết bị hỗ trợ (Android Chrome) có nút vào toàn màn hình và khoá hướng ngang. (d) Tab Đổi trả admin: danh sách bên trái, chi tiết bên phải, video khui hàng tự phát khi chọn, hai nút quyết định (Chấp nhận / Từ chối, hoặc Đã đổi sản phẩm / Đã hoàn tiền), hiện số ngày còn lại trước khi xoá video (D-109). (e) Hero trang chủ dùng ảnh cover fanpage thay ảnh đèn và ảnh minh hoạ cũ `[ASSUMPTION]` hiểu "ảnh hero" là khối hero chữ dưới video giới thiệu | T-97 |
| D-127 | (PO: "làm tiếp dashboard khách"; "khi tôi nói thay ảnh cover vào landing là thay cho cái video chứ không phải phần ảnh đèn ban đầu, khôi phục ảnh đèn ban đầu, và nếu ảnh cover xuất hiện ở hero rồi thì bỏ ở các phần khác") (a) **Sửa D-126(e)**: ảnh cover fanpage thay cho video giới thiệu ở đầu trang chủ (full chiều rộng, đúng tỉ lệ 2,09:1, không chồng chữ); hero chữ khôi phục ảnh đèn trong vòm + hai ảnh minh hoạ như trước. Video làng giấy dó vẫn ở mục `#films`. Ảnh cover bỏ khỏi phần Di sản và trang `/welcome` (dùng ảnh đèn); chỉ còn dùng làm ảnh chia sẻ `og:image` (không phải một phần của trang). (b) Dashboard khách theo `docs/knowledge/dashboard-ux.md` A1 đến A3, A5: Tổng quan mở bằng "Cần làm" (tối đa 3 thẻ, mỗi thẻ một nút), bỏ ô "câu đã hỏi Mây"; Đơn hàng hai cột có chip lọc (Đang xử lý, Đang giao, Hoàn tất, Đã huỷ, Tất cả); tab Gallery đổi tên "Lời chúc & video" và liệt kê các đơn có lời chúc; Hồ sơ có thêm khối Bảo mật (đổi mật khẩu, server thu hồi mọi phiên nên khách phải đăng nhập lại). Chưa làm: sổ địa chỉ (A5, cần BA), danh sách video mẻ đèn theo đơn (A3) | T-98 |
| D-128 | (PO: "làm tiếp các tab admin còn lại"; "lỗi layout, giảm thời gian chuyển carousel xuống 2s") (a) Mọi trang admin dạng danh sách + biểu mẫu dùng chung bố cục: danh sách bên trái, biểu mẫu hoặc chi tiết mở ở ngăn bên phải (trên điện thoại chỉ hiện ngăn khi đang mở). (b) Mã giảm giá: chip lọc kèm số, công tắc bật/tắt ngay trên hàng (có nhật ký thay đổi). (c) Sản phẩm: dạng thẻ có ảnh, tìm kiếm, chip lọc theo trạng thái. (d) Lô đèn: thanh 3 bước (Tạo lô, Có video, Xuất bản) và nút hành động theo bước kế tiếp. (e) Người dùng: chi tiết hiện cạnh danh sách. (f) Carousel trang công khai tự chạy mỗi 2 giây (dừng khi rê chuột). **Chưa làm**: Hỏi đáp (kéo thả thứ tự, sửa tại chỗ), Mây (tách cấu hình và chi phí), Analytics (chọn kỳ, phễu), kéo thả thứ tự bộ sưu tập, xuất CSV, in phiếu giao | T-99 |
| D-129 | (PO: "làm tiếp Hỏi đáp và Mây") (a) Hỏi đáp: danh sách có câu hỏi và đoạn trả lời rút gọn, chip lọc Đang hiện/Đang ẩn kèm số, công tắc hiển thị ngay trên hàng, nút ↑ ↓ đổi thứ tự (thay kéo thả, dùng được bằng bàn phím), biểu mẫu mở ở ngăn bên phải. (b) Mây: hai tab "Cấu hình" và "Chi phí và sử dụng" (số liệu lớn, thanh tiến độ ngân sách, cảnh báo 80% và 100%); thanh Lưu dính đáy, báo "Có thay đổi chưa lưu" khi đã sửa. Chưa làm: Analytics (chọn kỳ, phễu), kéo thả thứ tự bộ sưu tập | T-99 |
| D-130 | (PO: "làm nốt đi") (a) Analytics có hai tab: "Thời gian thực" (như cũ) và "Theo kỳ" (7, 28, 90 ngày): phễu mua hàng 4 bước (Xem sản phẩm, Thêm vào giỏ, Bắt đầu thanh toán, Đặt hàng thành công) kèm tỉ lệ so với bước trước, người dùng theo ngày, tổng người dùng/lượt truy cập/lượt xem, kênh vào. Dữ liệu từ GA4 Data API bằng cùng service account (vai trò Viewer), chỉ số gộp, không dữ liệu cá nhân (NFR-PRV-002); phễu dựa trên các sự kiện GA đã có ở §23.3. (b) Bộ sưu tập đổi thứ tự bằng nút ↑ ↓. **Còn chờ BA**: xuất CSV, in phiếu giao, tách quyền nhân viên (ngoài D-34) | T-100 |
| D-131 | (PO: "phần landing page làm cho thẩm mỹ và phong phú hơn, hiện tại trông quá nhàm chán và không có tính dân gian văn hoá Việt") Landing page thêm lớp họa tiết dân gian Việt, đúng bảng màu thương hiệu: dải hoành phi chạy chữ giữa hero và phần Di sản (hai mép là đường diềm), mặt trống đồng xoay rất chậm làm nền mờ (hero, Di sản, Lookbook, video làng nghề), mái đình chuyển nền sang các khối tối, dây đèn lồng đung đưa ở đầu mục Bộ sưu tập, lạc khoản dọc kèm ấn ở phần Di sản, số công đoạn trong ấn vuông, đường diềm Đông Hồ dưới khung video và giữa các mục, mây trôi ở mục Hỏi đáp. Không đổi câu chữ nghiệp vụ, giá, luồng. Chữ lạc khoản "Giấy dó · Đông Hồ · Dương Ổ" `[ASSUMPTION]` cần Marketing duyệt | T-101 |
| D-132 | (PO: "làm lại trang /welcome theo hướng dân gian"; "trang welcome cần giống một đoạn truyện trải nghiệm hơn nữa, tham khảo từ các nguồn để làm minh hoạ tốt hơn"; "merge hết sau khi test xanh") (a) **Sửa D-126(b)**: `/welcome` gồm 14 cảnh chia 6 chương (Khai đèn, Giấy dó, Tranh Đông Hồ, Năm chiếc đèn, Hỏi Mây, Lời cảm ơn), đầu mỗi cảnh có ấn số La Mã đóng xuống; mọi cảnh có trống đồng xoay chậm làm nền và hai đường diềm trên/dưới. (b) Bốn đoạn kể xen giữa các video, mỗi đoạn một tranh dân gian đóng khung (tư liệu công cộng, ghi tên tranh bên dưới) trôi chậm và ba câu kể hiện lần lượt: giấy từ vỏ cây dó; ván khắc và màu tự nhiên; lời chúc trong tranh; rồi thắp đèn dẫn vào năm đèn. Cảnh mở đầu và kết dùng tranh Đông Hồ đóng khung, không dùng ảnh cover hay ảnh đèn. (c) Giảm chuyển động: câu kể hiện sẵn, không tự chạy. (d) `[ASSUMPTION]` nội dung kể dựa trên tư liệu công khai (Đông Hồ: giấy điệp quét bột vỏ sò, ván khắc gỗ thị, màu từ than tre, hoa hòe, sỏi son, lá chàm); chưa có tư liệu kiểm chứng cho làng giấy dó nên lời kể về giấy dó giữ ở mức chung (vỏ cây dó, ngâm, giã, vớt giấy); Marketing/BA duyệt câu chữ ba ngôn ngữ trước khi in QR. Không đưa chi tiết làng Yên Thái vào lời kể | T-102 |
| D-133 | (Người dùng: đặc tả "Phòng thư LAMVI", v0.80) **Prototype trải nghiệm 3D nhận lời chúc** (§21.9 mới): phòng isometric thu nhỏ (đèn ngủ giấy dó + phong bì trên bàn) — chạm bật đèn → chạm phong bì (camera áp sát) → kéo thư ra (ngưỡng 40%) → nét mực + nội dung (chữ hoặc video) → tái bút tuỳ chọn; sau đó Cảnh E (bất ngờ theo dịp tặng quà, đợt 1: sinh nhật/kỷ niệm/tặng bất chợt, dịp khác rơi về P.S. thường). `[ASSUMPTION]` **Phạm vi prototype, dữ liệu mẫu cục bộ** (`src/wishroom/data.js`) ở route riêng `/phong-thu` — **chưa nối vào** `GiftPage.jsx`/`/qr/:token` thật; §21.4/21.5a (trạng thái lời chúc thật, media 30 ngày, dịch tự động...) không đổi, chờ PO chốt có đưa trải nghiệm này vào luồng QR thật hay không và occasion (`birthday/anniversary/thankYou/milestone/encouragement/longDistance/justBecause`) lấy từ đâu khi soạn lời chúc thật (§21.5). `[ASSUMPTION]` Cảnh E (video): điểm chạm bất ngờ hiện ngay khi người nhận bấm xem (không bắt xem hết), không chỉ lúc video kết thúc — đọc "nếu dừng xem giữa chừng vẫn cho mở bất ngờ" là ưu tiên hơn "khi video kết thúc". Font viết tay đổi sang Itim (không phải Caveat như một số bản nháp tham khảo) vì có bộ `vietnamese`, xem T-104 | T-104 |
| D-134 | (Người dùng: "thêm feature tạo qr riêng cho từng đơn hàng khi nhận phong thư, tạo view custom phong thư ở admin"; chọn "Admin tự soạn toàn bộ" và bản `letter-room`) **Phong thư riêng từng đơn do admin soạn toàn bộ** (§21.10): soạn + xem trước trong admin, nháp/xuất bản/gỡ xuất bản, sửa sau xuất bản giữ nguyên QR; thư viện QR (`/admin/letters`) để in lại đúng QR cũ khi mất thiệp (người dùng: "phòng bị mất thì vẫn là qr cũ chứ không phải sinh token khác"). Chốt một phần Q-14 (chỉ cho phong thư) và Q-44 | T-106 |
| D-135 | (Người dùng chọn "Slug ngẫu nhiên + token" và "Ai có link là xem") ~~**QR dẫn tới subdomain riêng của đơn**~~ (phần subdomain bị **D-138** thay; giữ: slug ngẫu nhiên + token, ai có link là xem): `https://<slug ngẫu nhiên>.<LETTER_BASE_DOMAIN>/#<token 256 bit>`; quyền xem là giữ link (không gắn thiết bị, không PIN); subdomain chỉ phục vụ trang thư; "Tạo QR mới" đổi cả slug và token | T-106 |
| D-138 | (Người dùng: "Thêm 2 video của lamvi giới thiệu về đèn và cách làm đèn ở đầu các web phong thư, sau khi xem hết mới dẫn vào căn phòng để bật đèn và cuối lá thư cũng thêm nút xem lại cách làm đèn và lịch sử văn hóa. Không có subdomain nào, sinh các phong thư trên lamvi.com.vn luôn") (a) **Bỏ subdomain** (thay phần URL của D-135): QR là `{PUBLIC_SITE_URL}/thu/<slug>#<token>` trên domain chính; (b) **hai video LAMVI mở đầu** mỗi phong thư, xem hết mới vào căn phòng bật đèn; (c) **cuối thư** có nút xem lại cách làm đèn và lịch sử văn hoá (§21.10) | T-106 |
| D-136 | (PO, 2026-11-13: “đồ họa đẹp rồi nhưng ... POV góc nhìn thứ 1 ... màu sắc ấm cúng ... chuyển các cảnh như game ... giấy caro ... phong thư vintage ... font viết tay ... fade in theo nét chữ”; tiếp: “đồ họa threejs mượt hơn, khối liền mạch ... tham khảo các link ... game ... Pinterest”) Prototype POV toàn màn hình: fade vào phòng → pulse/bật đèn → ánh vàng ấm → bì tự đưa trước mắt/mở nắp → giấy caro tự trôi lên → chữ viết tay hiện lần lượt. Dùng palette D-121 và Itim có Vietnamese cho riêng thư; khối bo mềm, vật liệu giấy/gỗ, chuyển động liên tục. Thay luồng chạm bì/kéo thư của prototype ở nhánh này; không thay QR thật. `[ASSUMPTION]` “fade theo nét chữ” dùng mask và opacity từng grapheme của font, không tách nét viết vector thật. Mã D-133 đã được nhánh master dành cho prototype wishroom riêng. | Hiệu lực (v0.81), phạm vi prototype |
| D-137 | (PO: “fix cứng ... khung ngang ... hướng dẫn quay ngang overlay nền đen chữ trắng, nền 80% ... máy nhận quay ngang rồi thì mới fade in căn phòng ... ink bleed từ nền đen ... fade out”) Prototype cố định khung 16:9 landscape, letterbox đen; portrait overlay đen 80% chữ trắng, chưa tạo cảnh WebGL; xác định viewport ngang qua resize/orientationchange, rồi fade/blur reveal từ đen. Khi quay lại dọc, pause và giữ tiến trình, không reset thư. Reduced motion chuyển ngắn; không bắt quyền khóa hướng hệ thống. | Hiệu lực (v0.82), T-105 |
| D-139 | (Người dùng, 2026-11-14: "update version phong thư mới nhất của codex đã làm cho web để gắn template vào trang tạo qr rồi merge vào master") **Phòng thư 3D bản mới nhất là giao diện chính của phong thư**: merge `letter-room` (D-136/D-137) vào `master`; `/thu/<slug>` dùng `LetterRoom` sau hai video (D-138), tiêu đề viết tay (D-138) trong tờ thư; trang soạn QR admin có mẫu lời chúc theo dịp + xem thử trong Phòng thư (§21.10). Gỡ prototype `wishroom` (D-133) theo lựa chọn `letter-room` trước đó. | Hiệu lực (v0.84) |
| D-140 | (Người dùng, 2026-11-14: "Làm thêm 1 version nữa theo dạng trải nghiệm clean dạng tương tác website, mọi vật đều 2D, bấm bật đèn và bức thư trồi lên, tham khảo từ thư viện aceternity ui … crawl các hình ảnh đèn từ web lamvi.com.vn, phong thư thì tìm dạng vintage màu sắc đẹp, tìm cả các hiệu ứng cho phong thư các dịp khác nhau") **Phong thư bản web 2D** song song Phòng thư 3D: admin chọn kiểu + đèn cho từng thư (§21.10), demo `/phong-thu/web`. Ảnh đèn = bộ ảnh tách nền 5 mẫu đèn đang dùng trên lamvi.com.vn; hiệu ứng dịp bằng thư viện `canvas-confetti` (ISC). Hiệu ứng đèn/spotlight/chữ chuyển thể từ các component Aceternity UI `lamp`, `spotlight-new`, `text-generate-effect` (đối chiếu mã nguồn sau khi người dùng mở proxy, đổi sang ánh vàng ấm; giấy phép Aceternity cho phép dùng trong website, T-107). | Hiệu lực (v0.85; kiểu mặc định thay bởi D-141) |
| D-141 | (Người dùng, 2026-11-14: "chọn cái này làm bản chính đi, thêm sparkle với đốm sáng bay khi đọc thư, thêm hiệu ứng handwriting reveal và tìm font hỗ trợ tiếng việt, xong nối template này vào phần admin tạo link luôn") **Phong thư web 2D là bản chính**: mặc định cho thư mới/thư chưa chọn kiểu, `/phong-thu` là demo web 2D (3D ở `/phong-thu/3d`); đốm sáng + sparkle khi đọc; handwriting reveal; font Dancing Script + Patrick Hand (có dấu tiếng Việt); admin soạn/thư viện QR nối kiểu + đèn (§21.10, T-108). | Hiệu lực (v0.86) |
| D-142 | (Người dùng, 2026-11-15: "Admin được quyền tạo phong thư kể cả khi chưa có đơn hàng tương ứng") **Phong thư lẻ**: admin tạo thư không gắn đơn ở `/admin/letters/new`, đủ vòng đời soạn → xuất bản QR → gỡ/tạo QR mới; ghi chú nội bộ; thư viện QR liệt kê cả thư lẻ. `order_letters.order_id` thành tuỳ chọn + cột `label` (migration `20261115000026`, T-109). | Hiệu lực (v0.87) |
| D-155 | (Người dùng, 2026-11-15: "chỉnh bố cục tự scroll theo những dòng nội dung hiện ra") Tờ thư tự cuộn theo dòng chữ đang hiện; người nhận tự cuộn thì dừng (§21.10, T-114). | Hiệu lực (v0.96) |
| D-156 | (Người dùng, 2026-11-16: "phần thư ổn rồi nhưng bỏ logo ở trên heading cạnh lamvi đi") Bỏ khối "LAMVI × logo" ở đầu trang phong thư doanh nghiệp; logo vẫn ở con dấu phong bì và đầu tờ thư, tên ở chữ ký (sửa D-154). | Hiệu lực (v0.97) |
| D-157 | (Người dùng, 2026-11-16: "Thêm việc lựa chọn tiếng anh hay tiếng việt hay tiếng trung khi tạo thư") Admin chọn ngôn ngữ phong thư vi/en/zh; chữ giao diện người nhận theo ngôn ngữ đã chọn (§21.10, T-115). | Hiệu lực (v0.98) |
| D-158 | (Người dùng, 2026-11-16: "Thêm 2 video của lamvi vào cuối sau khi đọc thư") Cuối lá thư web 2D có hai video LAMVI, hiện sau khi thư viết xong, phát ngay trong tờ thư (§21.10, T-116). | Hiệu lực (v0.99) |
| D-159 | (Người dùng, 2026-11-16: "Thay vì để cuối thư thì đợi 5s rồi hiển thị lên box card là xem tiếp câu chuyện của lamvi") Hai video LAMVI hiện trong thẻ nổi "Xem tiếp câu chuyện của LAMVI" 5 giây sau khi thư viết xong, đóng được (sửa D-158; T-117). | Hiệu lực (v1.00) |
| D-160 | (Người dùng, 2026-11-16: "khi hiển thị video thì hiển thị ngang màn hình") Bấm video LAMVI trên thiết bị cảm ứng → toàn màn hình, khoá hướng ngang nếu trình duyệt cho phép (T-118). | Hiệu lực (v1.01) |
| D-161 | (Người dùng, 2026-11-16: "Thiết kế lại phần xem video để user có experience tốt nhất, có thể làm như phiên bản outro và có 1 screen lời dẫn trước đó") Thẻ mời → outro ba bước: màn lời dẫn, hai phim liền toàn màn hình, màn kết (T-119). | Hiệu lực (v1.02) |
| D-162 | (Người dùng, 2026-11-16: "Thêm 1 option nữa là thắp sáng nhiều đèn trong phong thư, nhưng sắp xếp theo kiểu parabol vì các hình ảnh đèn lệch nhau về góc độ nếu xếp thẳng hàng rất dễ bị trông lồi lõm không đẹp về mặt thẩm mỹ") Thắp 2–5 đèn xếp cung parabol, đèn đầu ở giữa (T-120). | Hiệu lực (v1.03) |
| D-163 | (Người dùng, 2026-11-16: "thêm ô chọn lời kết Trân trọng đi") Admin chọn lời kết Thương mến / Trân trọng; `content.closing` = warm/formal. | Hiệu lực (v1.04) |
| D-164 | (Người dùng, 2026-11-20: "Thêm option là bật tắt dòng gửi... và thân mến kèm kí tên") Admin bật/tắt dòng "Gửi …" và khối lời kết + ký tên; `content.showDedication`, `content.showSignature` (mặc định true). | Hiệu lực (v1.05) |
| D-165 | (Người dùng, 2026-12-14: "Tạo trang /bvda: QR hiện lên, quét ra thư lời chào hội đồng, rồi 2 video tự chiếu liên tiếp: giấy dó trước, đông hồ sau; đồng bộ visual lamvi") Trang `/bvda` không tiền tố ngôn ngữ, `src/bvda/`. Nội dung thư chào ban đầu là bản soạn tạm `[ASSUMPTION]`, đã được thay bằng lời chính thức ở D-168; mã QR trỏ `/bvda?xem=1`, bấm vào QR cũng mở thư; video bắt đầu sau nút "Xem video" (trình duyệt chỉ cho tự phát sau thao tác bấm). | Hiệu lực (v1.06) |
| D-166 | (Người dùng, 2026-12-14: "chèn vào góc trên trái và góc dưới phải của cái card qr như sticker") Thẻ QR của `/bvda` có hai hình dán viền trắng kem: chú bé chăn trâu thả diều (trên-trái, tranh *Mục đồng thả diều*) và bé ôm gà trống (dưới-phải, tranh *Vinh hoa*; người dùng đổi từ cặp đèn lồng); thay mặt trống đồng vẽ SVG (đã gỡ). Ảnh cắt từ tranh Đông Hồ public domain trong `public/images/folk/`, nguồn ở `public/images/bvda/CREDITS.md`. `[ASSUMPTION]` chọn hai hình này vì người dùng chưa chỉ định hình cụ thể. | Hiệu lực (v1.07) |
| D-167 | (Người dùng, 2026-12-14: "dùng bản 1080 cho /bvda khi mạng tốt") Hai video của `/bvda` có thêm bản 1080p (`public/videos/*-1080.mp4`, 37–50 MB) dùng khi mạng tốt: không bật tiết kiệm dữ liệu, `effectiveType` là 4g và `downlink` ≥ 5 Mbps (trình duyệt không có Network Information API như Safari coi là mạng tốt); ngược lại giữ bản 720p/360p như D-118/T-103. Chỉ `/bvda` dùng, các trang khác không đổi. `[ASSUMPTION]` bản 1080p được phóng từ bản 720p trên web (làm nét, khử nhiễu nhẹ) vì người dùng không còn tệp gốc; không có thêm chi tiết thật. | Hiệu lực (v1.08) |
| D-168 | (Người dùng, 2026-12-16: "đây là nội dung chính thức") Thư của `/bvda` là lời cảm ơn Hội đồng nhân dịp bảo vệ đồ án: hai đoạn "Nhân dịp bảo vệ đồ án tốt nghiệp, tập thể LAMVI xin gửi tới Quý Thầy Cô trong Hội đồng lời cảm ơn chân thành và sâu sắc nhất." và "Cảm ơn Quý Thầy Cô đã dành thời gian lắng nghe … thành công trong sự nghiệp giáo dục.", kết "Trân trọng," / "Tập thể LAMVI"; thay hoàn toàn bản soạn tạm (bỏ đoạn giới thiệu hai video). `[ASSUMPTION]` dòng tiêu đề "Kính gửi Hội đồng," và nhãn "Thư chào Hội đồng" do trang dựng, không thuộc bản chính thức; chờ người dùng xác nhận có giữ không. Giọng đọc (OpenAI TTS) đang thử, chưa vào trang. | Bị thay bởi D-169 |
| D-169 | (Người dùng, 2026-12-19: "Sửa lại nội dung chính thức") Thay hoàn toàn nội dung thư `/bvda` (thay D-168): lời chào "Kính gửi quý thầy cô, gia đình, bạn bè và những người thân yêu,", ba đoạn ("Hôm nay là một ngày đặc biệt đối với cả năm thành viên LAMVI…", "Trước khi câu chuyện về LAMVI được kể, hãy để ánh sáng của chiếc đèn này thay cho một lời tri ân…", "LAMVI xin kính chúc quý thầy cô, gia đình và tất cả mọi người…"), lời kết "Với tất cả sự trân trọng, yêu thương và lòng biết ơn," và ký tên "LAMVI.". Thư dài hơn nên cỡ chữ tự co (tối thiểu 50%) để vẫn vừa một màn hình. Bấm vào mã QR mở thư ngay (đã có từ D-165), nay thêm dấu hiệu bấm được (nổi khi rê chuột, nhấn khi chạm, viền sáng nhịp nhẹ). `[ASSUMPTION]` các nhãn "Thư chào Hội đồng" (đầu thư, thẻ QR, tiêu đề tab) và màn kết "Xin cảm ơn Hội đồng" chưa đổi theo đối tượng mới; chờ người dùng xác nhận. Lời đọc (giọng OpenAI) cần đọc lại theo thư mới trước khi tích hợp. | Hiệu lực (v1.10) |
| D-170 | (Người dùng, 2026-12-20: "Chọn G3 đi … cần ấm và ngọt hơn", rồi "Thôi s2") Trang `/bvda` có giọng đọc thư: tệp `public/audio/bvda-letter.mp3` (54 giây), tạo một lần bằng OpenAI Text-to-Speech (`gpt-4o-mini-tts`, giọng `shimmer`, lần đọc G3, xử lý ấm/ngọt bản S2), lưu tĩnh như video, không gọi OpenAI lúc chạy và không lưu DB. Khi thư hiện, trang thử tự phát giọng; phát được thì chữ chạy theo tiến độ giọng, hết giọng nghỉ rồi chiếu video, có nút Tắt tiếng/Bật tiếng; trình duyệt chặn tự phát (quét QR chưa chạm màn hình) thì chữ chạy 275 ms/từ như cũ và hiện nút "Nghe giọng đọc" (bấm thì đọc lại từ đầu). `[ASSUMPTION]` giọng là AI tổng hợp, chưa ghi chú trên trang; lời thư đổi thì phải tạo lại tệp (xem `public/audio/CREDITS.md`). `[ASSUMPTION]` chọn S2 (không phải lần đọc "ngọt hơn" thử sau đó). OpenAI chỉ có 5 giọng nữ (shimmer, nova, coral, sage, marin); đã thử cả 5 trên thư mới. | Hiệu lực (v1.11) |
| D-171 | (Người dùng, 2026-12-21: gửi tệp tin nhắn thoại Messenger "đưa lên trên web đi") Giọng đọc của `/bvda` đổi từ giọng AI (D-170) sang **bản ghi giọng người thật** do người dùng cung cấp (tệp `.ogg` 50,7 giây, đổi sang MP3 mono 44,1 kHz, chuẩn hoá −16 LUFS, không chỉnh sửa giọng). Mốc chữ chạy theo giọng đo bằng nhận dạng giọng có mốc từng từ, lưu ở `src/bvda/voiceMarks.js` (168 mốc, khớp 168 từ của thư). Thay thế phần "giọng AI" của D-170; cơ chế phát, nút Tắt/Bật tiếng, nút "Nghe giọng đọc" giữ nguyên. `[ASSUMPTION]` người đọc đồng ý cho dùng giọng trên trang công khai; bản ghi đọc đúng nội dung thư (chỉ khác "Lam Vi"/"LAMVI"). | Hiệu lực (v1.12) |
| D-172 | (Người dùng, 2026-12-21: "để auto bật tiếng cho tất cả phần có tiếng") Giọng đọc và hai video của `/bvda` luôn thử phát **có tiếng** trước. Trình duyệt chỉ chặn tự phát có tiếng khi trang chưa có thao tác nào (quét QR rồi vào thẳng) — chính sách của trình duyệt, không vượt được; khi đó trang phát tắt tiếng/chờ, và **chạm bất kỳ đâu lần đầu** (hoặc bấm phím) thì bật tiếng ngay (giọng đọc đọc lại từ đầu, video bật tiếng tại chỗ). Vào từ bấm QR trên trang `/bvda` hoặc bấm "Xem video ngay" thì đã có thao tác nên có tiếng ngay. | Hiệu lực (v1.13) |
| D-173 | (Người dùng, 2026-12-21: "đổi 2 video kia thành 1 video này", "lưu 1 bản full hd và bản compact riêng") Sau thư, `/bvda` chiếu **một** video "Câu chuyện LAMVI" (2 phút 23 giây, nhóm cung cấp, tệp gốc HEVC 1080p 202 MB) thay hai video giấy dó và Đông Hồ (thay phần video của D-165, D-167 cho `/bvda`). Lưu riêng ba bản trong `public/videos/`: `cau-chuyen-1080.mp4` (Full HD H.264, 74 MB), `cau-chuyen-720.mp4` (bản gọn, 33 MB), `cau-chuyen-360.mp4` (điện thoại/mạng chậm, 7,6 MB) + `cau-chuyen-poster.webp`; trang chọn 1080p khi mạng tốt, 360p khi màn hẹp/mạng chậm. Hai video cũ giữ nguyên trong `CRAFT_FILMS` và `public/videos/` (trang chủ vẫn dùng, `/bvda` có thể chiếu lại bằng cách thêm vào `BVDA_FILMS`). Tệp gốc 202 MB vượt giới hạn 100 MB của GitHub/Vercel nên không đưa vào repo. `[ASSUMPTION]` phụ đề trong video là tiếng Anh (đã in sẵn trong hình), giữ nguyên. | Hiệu lực (v1.14) |
| D-174 | (Người dùng, 2026-12-21: mở trên Cốc Cốc thì vào thư luôn không bật đèn; chọn phương án "luôn chạy đủ") Nguyên nhân: trình duyệt báo `prefers-reduced-motion: reduce` (Windows tắt Animation effects/tiết kiệm pin) nên `/bvda` bỏ qua màn bật đèn. Quyết định: màn bật đèn (đèn sáng, bay, thu nhỏ lên đầu thư) **luôn chạy đủ** với mọi cài đặt, vì là phần trình diễn chính của buổi bảo vệ. `[ASSUMPTION]` chấp nhận lệch khỏi gợi ý trợ năng cho riêng màn mở đầu ~8 giây này; hiệu ứng nhỏ khác (góc thiệp, ấn, nút) vẫn tôn trọng giảm chuyển động. | Hiệu lực (v1.15) |
| D-175 | (Người dùng, 2026-12-21: "thay thư chào hội đồng thành Tâm Tình của LAMVI") Tên lá thư của `/bvda` đổi từ "Thư chào Hội đồng" sang **"Tâm Tình của LAMVI"** ở tiêu đề thẻ QR, nhãn trên thư, tên tab trình duyệt và nhãn trợ năng của QR. Màn kết "Xin cảm ơn Hội đồng" chưa đổi (chờ người dùng quyết). | Hiệu lực (v1.16) |
| D-176 | (Người dùng, 2026-12-21: "bỏ card Xin cảm ơn Hội đồng và 2 video đã chiếu xong đi") Bỏ hẳn màn kết của `/bvda` (thẻ "Xin cảm ơn Hội đồng", dòng "Hai video đã chiếu xong", nút "Xem lại video"). Video câu chuyện chiếu xong thì dừng ở khung cuối, người xem bấm phát lại bằng thanh điều khiển của video. Giải quyết câu hỏi nhãn "Xin cảm ơn Hội đồng" còn treo ở D-175. | Hiệu lực (v1.17) |
| D-177 | (Người dùng, 2026-12-21: "animation bên win không được mượt như trên linux và điện thoại") Giảm tải vẽ cho `/bvda`: đèn Tứ Linh bật sáng bằng hai lớp ảnh đổi opacity (không animate `filter` nặng mỗi khung), cụm đèn có `will-change: transform` khi bay/thu nhỏ, bỏ `mix-blend-mode: multiply` của lớp thớ giấy trên thẻ thư (opacity 0,32 thay cho nhân 0,5). Giao diện giữ nguyên. `[ASSUMPTION]` chưa đo được trên máy Windows thật (môi trường kiểm thử là Linux không GPU, không tái hiện được độ khựng); cần người dùng thử lại, nếu vẫn khựng thì cho biết ở đoạn nào (đèn bay, chữ chạy hay video). | Hiệu lực (v1.18) |
| D-178 | (Người dùng, 2026-12-21: "đã thử lại trên win, vẫn khựng ở đoạn đèn bay") Đợt hai tối ưu đoạn đèn bay của `/bvda`: bỏ `drop-shadow` (làm mờ 34 px) trên từng đèn, thay bằng một quầng sáng gradient tĩnh phía sau cả cụm (chỉ đổi opacity); đốm sáng từ 30 xuống 16, bỏ `box-shadow` và `will-change` của đốm sáng và hạt bụi sáng. Hình giữ gần như cũ (quầng mềm hơn). `[ASSUMPTION]` vẫn chưa đo được trên Windows thật; nếu còn khựng, bước tiếp theo là bỏ hẳn đốm sáng và đưa cả chuỗi đèn thành một video/ảnh động dựng sẵn. | Hiệu lực (v1.19) |
| D-179 | (Người dùng, 2026-12-21: "dựng sẵn đoạn đèn bay thành video đi để backup") Chuỗi đèn bay (đèn Tứ Linh bật sáng → 4 bộ dàn ra → thu nhỏ lên đầu thư, 8,2 giây, không tiếng) dựng sẵn thành hai video dự phòng: `public/videos/bvda-den-bay-ngang.mp4` (1920×1080, 1,4 MB) và `bvda-den-bay-doc.mp4` (720×1600, 0,7 MB), tạo bằng `scripts/record-bvda-lamps.js` (dừng animation CSS rồi chụp từng khung 30 fps). **Chưa nối vào trang**: trang vẫn chạy bằng CSS; video chỉ để dùng khi máy trình chiếu vẫn khựng (khi đó cho `/bvda` phát video này rồi hiện thư). `[ASSUMPTION]` khung video là nền tối + đèn ở giữa, thu nhỏ về vị trí ô đầu thư của cỡ màn đo lúc dựng; lệch cỡ màn khác thì thư hiện sẽ không khớp vị trí đèn. | Hiệu lực (v1.20) |
| D-180 | (Người dùng, 2026-12-23: gửi ảnh slide "We respectfully invite professors and everyone to take their seats" — "thêm phần này vào đầu /bvda, sau khi bấm vào giữa card thì chuyển sang trang qr như hiện tại") Trang gốc `/bvda` mở đầu bằng màn mời ổn định chỗ ngồi: viên logo FPT University + LAMVI, thẻ nâu với lời mời, bốn lưu ý (giữ trật tự, tắt điện thoại/thông báo, không hút thuốc, được chụp ảnh), câu "The thesis defense will begin shortly. Thank you!", mascot Mây cầm đèn Tứ Linh. **Bấm vào thẻ** (hoặc Enter/Space) thì sang trang QR như cũ. Đường quét QR (`/bvda?xem=1`) vào thẳng thư, không qua màn này. Nội dung tiếng Anh theo đúng slide. `[ASSUMPTION]` logo FPT University/LAMVI cắt từ ảnh slide người dùng gửi (độ phân giải thấp, 328×82), cần tệp logo gốc để nét hơn và cần xác nhận được dùng logo FPT University; mascot dùng tư thế `welcome` ghép với đèn Tứ Linh thay cho hình gốc trong slide. | Hiệu lực (v1.21) |
| D-181 | (Người dùng, 2026-12-23: "cho ảnh này vào luôn cũng được", "ảnh này" — gửi lại ảnh slide) Màn mở đầu `/bvda` hiện **nguyên ảnh slide** (`public/images/bvda/intro-slide.webp`, 1280×720) thay cho bản dựng lại bằng HTML của D-180; bấm vào ảnh (hoặc Enter/Space) sang trang QR như cũ, ảnh có văn bản thay thế đọc đủ nội dung slide. Giải quyết `[ASSUMPTION]` về logo cắt mờ và mascot ghép của D-180 (logo, mascot là hình gốc trong slide). `[ASSUMPTION]` ảnh slide 1280×720 hiển thị trên máy chiếu lớn có thể hơi mềm; thay bằng ảnh độ phân giải cao hơn (cùng tên tệp) khi có. | Hiệu lực (v1.22) |
| D-182 | (Người dùng, 2026-12-23: "làm sao để tái hiện lại nét hơn đi, gắn ảnh vào xấu quá") Màn mở đầu `/bvda` **dựng lại slide bằng HTML/SVG** thay cho gắn ảnh (thay D-181): khung 16:9 nền kem đào, thẻ nâu bo góc, viên logo, tiêu đề, bốn lưu ý, câu kết, mascot Mây cầm đèn Tứ Linh; mọi cỡ chữ theo bề ngang khung nên nét và đúng tỉ lệ ở mọi màn; điện thoại dọc xếp dọc, chữ to hơn. Bấm vào slide (hoặc Enter/Space) sang trang QR. Logo LAMVI dùng logotype vector chuẩn. `[ASSUMPTION]` dấu FPT Education/FPT University là bản **dựng gần đúng bằng SVG** (ba hình bình hành xanh/cam/lục + chữ), không phải tệp logo chính thức; cần tệp logo chính thức của FPT University (SVG/PNG nền trong suốt) để thay và cần xác nhận được dùng logo trường. | Hiệu lực (v1.23) |
| D-183 | (Người dùng, 2026-12-23: "thêm hiệu ứng bạc bạc cho lamvi đi") Chữ LAMVI trong viên logo của slide mở đầu `/bvda` đổi sang **ánh bạc kim loại**: gradient xám bạc cắt theo logotype vector, vệt sáng quét ngang mỗi ~3,8 giây; bật "giảm chuyển động" thì đứng yên ở màu bạc. `[ASSUMPTION]` hiểu "bạc bạc" là ánh bạc/kim loại lấp lánh và "lamvi" là logo LAMVI ở slide mở đầu; chưa áp lên logo ở các màn khác. Đổi sang màu thương hiệu nâu chỉ cần bỏ lớp `.bvda-silver`. | Hiệu lực (v1.24) |
| D-184 | (Người dùng, 2026-12-23: "làm màu bạc sáng hơn và tìm logo fpt university trên mạng chứ không dựng svg như thế") (1) Chữ LAMVI ánh bạc sáng hơn (xám bạc 7e8a97 đến trắng), đặt trong một ô nâu đậm bo góc ở viên logo để bạc sáng không chìm trên nền trắng. (2) Bỏ bản SVG tự dựng của dấu FPT; dùng **logo FPT University thật** cắt từ slide người dùng gửi (`public/images/bvda/logo-fpt-university.webp`, 720×280, phóng 4 lần). `[ASSUMPTION]` không tải được logo chính thức từ mạng: môi trường chạy chặn Wikipedia, trang FPT; nguồn công khai tìm được (vectorseek, iconape) đều ghi bản quyền thuộc chủ sở hữu/không dùng thương mại nên không lấy. Ảnh cắt hơi mềm; cần tệp logo chính thức (SVG/PNG nền trong suốt, có thể lấy ở trang tài liệu thương hiệu của FPT University) để thay cùng tên và cần xác nhận được dùng logo trường. | Hiệu lực (v1.25) |
| D-185 | (Người dùng, 2026-12-23: gửi hai ảnh logo LAMVI "xếp lại theo đúng trong hình và để màu bạc, không nền phía sau"; "cho nền be full trang có thêm các glow") (1) Logo LAMVI ở viên logo màn mở đầu `/bvda` dựng lại từ hai ảnh người dùng gửi: dấu **LV** (có ngọn lửa) ở trên, chữ **LAMVI** (có ngọn lửa trong chữ A, nét uốn ở chữ V, sao nhỏ) ở dưới; tách khỏi nền ô vuông của ảnh, chỉ lấy hình làm mặt nạ (`public/images/bvda/logo-bac-lv.png`, `logo-bac-chu.png`, nền trong suốt) rồi tô **màu bạc kim loại** có vệt sáng quét; bỏ ô nâu phía sau (D-184). Viền xám đậm mảnh giữ chữ bạc đọc được trên nền trắng của viên logo. (2) Màn mở đầu có **nền be phủ cả trang** với các vầng glow ấm (vàng mật, đào, kem) thở nhẹ; bỏ khung slide bo góc riêng, bỏ đồi/đốm sáng nền tối ở màn này. `[ASSUMPTION]` tách logo từ ảnh có nền ô vuông giả trong suốt bằng độ bão hòa màu nên ngọn lửa mất phần đổ bóng sáng-tối (chỉ còn nét viền, bạc phẳng); cần tệp logo SVG/PNG nền trong suốt gốc để nét và đủ chi tiết hơn. | Hiệu lực (v1.26) |
| D-186 | (Người dùng, 2026-12-23: "thêm cả texture bạc đi") Logo LAMVI bạc ở màn mở đầu `/bvda` có thêm **texture bạc**: hạt kim loại mịn, vân xước ngang như bạc chải, vài điểm lấp lánh nhỏ, nằm dưới dải gradient bạc có vệt sáng quét (vân và hạt đứng yên, chỉ vệt sáng chạy). Chỉ dùng CSS, không thêm ảnh. | Hiệu lực (v1.27) |
| D-187 | (Người dùng, 2026-12-23: "căn cho logo lamvi ngang bằng logo fpt, và tăng sáng logo lên 1 xíu") Trong viên logo ở màn mở đầu `/bvda`, logo LAMVI (dấu LV + chữ) và logo FPT University **cùng chiều cao** (5,6% bề ngang khung) và canh giữa theo chiều dọc, mép trên và mép dưới thẳng hàng; điện thoại dọc canh theo tỉ lệ bề ngang tương đương. Dải bạc sáng hơn một chút (xám bạc nâng ~10%, vệt sáng trắng), vân chải nhạt hơn. | Hiệu lực (v1.28) |
| D-154 | (Người dùng, 2026-11-15: "làm thêm option thư có logo để cho bên doanh nghiệp gửi tặng khách hàng") Thư doanh nghiệp: tên + logo hiện ở đầu trang, phong bì, tờ thư, chữ ký (§21.10, T-113). | Hiệu lực (v0.95) |
| D-153 | (Người dùng, 2026-11-15: "sửa bỏ màn giới thiệu vào đèn luôn") Bỏ màn giới thiệu LAMVI (thay D-144), mở QR là vào đèn. | Hiệu lực (v0.95) |
| D-150 | (Người dùng, 2026-11-15: "tắt 2 video trong phong thư, chỉ để lời chúc thôi, và cho phép xem dọc màn hình cũng được") Tắt video mở đầu + nút video cuối thư; bỏ bắt buộc xoay ngang (thay D-146) (§21.10). | Hiệu lực (v0.93) |
| D-151 | (Người dùng, 2026-11-15: "Check lại một lượt xem toàn bộ đèn trong phong thư đã được đổi thành dùng ảnh đèn trong catalog chưa, sau đó ghi decision này vào md cho các session sau"; trước đó: "Sửa bộ đèn trong thư và phong thư thành ảnh đèn nét đang dùng ở catalog") (a) **Quy tắc cố định**: mọi chiếc đèn hiển thị trong thư và phong thư (phong thư web 2D, phòng thư 3D và bản dự phòng CSS, trang admin soạn/chọn đèn, banner email) phải dùng **ảnh đèn của catalog** (ảnh tách nền `public/images/lamps/<slug>-cutout.webp` hoặc ảnh chụp `<slug>.jpg`, năm mẫu `tu-linh`, `thu-hoach`, `phuc-loc-song-toan`, `tam-duong-khai-thai`, `lon-dan`); không vẽ đèn bằng SVG/CSS, không dựng mô hình 3D tự chế và không dùng ảnh AI thay cho đèn thật. Ảnh nền, ảnh minh hoạ dịp, tem tranh Đông Hồ không phải đèn nên không thuộc quy tắc. (b) **Kết quả kiểm 2026-11-15**: đạt: phong thư web 2D (`LetterWeb`, ảnh đèn qua `lampSrc()` trong `letter-web/themes.js`), ô chọn đèn và thư viện thư ở admin, banner email (dựng lại bằng năm ảnh đèn catalog), dashboard khách (thay ba đèn vẽ). Chưa đạt: phòng thư 3D (`letter-room/scene.js` dựng đèn bằng hình học và dán artwork đôi gà do AI vẽ `dong-ho-roosters-v5.webp`) và bản dự phòng CSS `.lr-lamp` (đèn vẽ bằng CSS), ghi ở G-125. (c) Đèn mới thêm vào danh mục (D-120, bộ sưu tập) phải có đủ ảnh catalog trước khi được chọn trong thư | T-112 |
| D-149 | (Người dùng, 2026-11-15: "Tiếp tục chỉnh responsive cho toàn bộ đều nằm trong 1 screen height"; "bỏ dòng 'Phong thư chi hiển thị khi xoay màn hình'") Toàn bộ trải nghiệm phong thư vừa một màn hình, tờ thư cuộn bên trong; bỏ câu đó khỏi lời nhắc xoay (§21.10). | Hiệu lực (v0.92) |
| D-148 | (Người dùng, 2026-11-15: "Làm responsive cho screen ngang khi hiển thị phòng thư, đánh dấu thiết bị nếu đã quét rồi thì lần sau quét có thể skip qua video giới thiệu"; trước đó: "Tắt dòng chữ hết video này sẽ đến video tiếp theo ở video đầu") Bố cục ngang hai cột cho phong thư web 2D; dấu "thiết bị đã quét" cho phép bỏ qua video ở lần quét sau; bỏ dòng gợi ý video đầu (§21.10). | Hiệu lực (v0.91) |
| D-147 | (Người dùng, 2026-11-15: "Cho phép không để tên người nhận và người gửi vẫn có thể tạo qr thư được") Tên người nhận/người gửi tuỳ chọn; chữ thay thế khi hiển thị (§21.10). Thay phần "bắt buộc tên" của D-134. | Hiệu lực (v0.90) |
| D-145 | (Người dùng, 2026-11-15: "Khi hiển thị đèn thì có 1 screen đầu là cùng xem cách chiếc đèn được làm ra nhé, sau đó video full screen tự động phát, hết video thì nối tiếp đến video sau tự động phát luôn") Màn chào trước hai video; video toàn màn hình tự phát, tự nối tiếp (§21.10, T-110). | Hiệu lực (v0.89) |
| D-146 | (Người dùng, 2026-11-15: "trang thư sẽ luôn yêu cầu xoay ngang điện thoại trước khi bắt đầu trải nghiệm") Toàn bộ trang `/thu/<slug>` **bắt buộc** điện thoại nằm ngang; người dùng nhắc lại cùng ngày: "Bắt buộc phải quay ngang để trải nghiệm phong thư tốt nhất" → lời nhắc "Vui lòng xoay ngang điện thoại để trải nghiệm phong thư tốt nhất", áp dụng cả demo `/phong-thu`, `/phong-thu/web` (§21.10, T-110). | Hiệu lực (v0.89) |
| D-144 | (Người dùng, 2026-11-15: "Khi xuất qr thì toàn bộ tiến trình là xem 2 vid, sau đó có 1 screen là LAMVI đem đến cho bạn chiếc đèn giấy dó với trải nghiệm độc nhất, sau đó mới hiển thị đoạn bật đèn và phong thư, thêm lời chỉ dẫn hãy cùng thắp sáng chiếc đèn của bạn, đổi font chữ của các phần cho đẹp và matching vibe design") Màn giới thiệu LAMVI giữa hai video và căn phòng; lời mời bật đèn; đồng bộ font (§21.10, T-110). | Hiệu lực (v0.89) |
| D-143 | (Người dùng, 2026-11-15: “Sửa các hình ảnh minh họa cho các dịp đẹp hơn, có thể tự generate ảnh”) Làm đẹp minh hoạ theo bảy dịp của phong thư web 2D bằng bộ tranh gốc tạo AI, đồng bộ chất liệu giấy dó và bảng màu ấm D-121. | Hiệu lực (v0.88) |
| `lookbook.items` | 5 tông màu (Hổ phách, Hoàng hôn…) | 5 tên đèn: Thu Hoạch, Tứ Linh, Phúc Lộc Song Toàn, Tam Dương Khai Thái, Lợn Đàn | D-104 | ✅ Đã sửa (v0.42) |
| `qr.text`, `shop.perks[1]`, `cart.perks[1]`, `may.tour.steps[2]`, FAQ 1/4 | "mã khắc trên đèn mở video mẻ đèn", "khung tre" | QR chỉ ở thiệp cảm ơn; LAMVI không khắc QR lên đèn; thân đèn giữ form bằng lớp lót, đế gỗ | D-104 | ✅ Đã sửa (v0.42) — bản en/zh do dev dịch (G-14) |

**v0.38 — nội dung kỹ thuật đã sửa:** footer chỉ hiện social/contact hợp lệ từ cấu hình `MAIL_*`, bỏ link `#`; newsletter giữ form nhưng disabled và nói rõ chưa mở (quyết giữ/bỏ vẫn chờ PO G-11); privacy nói kiểm mật khẩu bị lộ chỉ khi bật. G-68 còn thiếu thông tin công ty thật; Q-23 testimonial và Q-40 legal giữ mở.

### 31.4 Giao diện dân gian cổ (v0.6)

Theo yêu cầu khách hàng: "nghệ thuật dân gian, cổ xưa hoài niệm, motion tốt (cả xuất hiện và biến mất), hiệu năng tốt, màu sắc tốt hơn". **Không đổi câu chữ, giá, cam kết hay luồng nghiệp vụ** — mọi chuỗi vẫn lấy từ `src/i18n/messages/*`; không ảnh hưởng §31.3.

| Hạng mục | Đã làm |
|---|---|
| Màu | Bảng màu tranh Đông Hồ đã ngả màu thời gian: giấy điệp ố vàng, mực than tre ngả nâu, đỏ son phai, vàng hoè, xanh chàm bạc, xanh lá |
| Chất cổ | Vân sợi giấy dó, vết ố, viền tối như ảnh cũ, mực in mòn trên mảng màu, chữ lệch khuôn in, số kiểu cổ; logo con dấu son, dấu bưu điện, ảnh cũ viền răng cưa có góc dán album |
| Motion | Mỗi khối hiện ra khi cuộn tới và tan đi theo hướng cuộn khi rời màn hình; tiêu đề hiện như mực loang; thẻ "đóng dấu"; số liệu đếm lên; đèn lookbook thắp sáng khi tới, lịm khi qua; đèn hero bay lên như thả đèn trời khi cuộn đi; header ẩn khi cuộn xuống, hiện khi cuộn lên; FAQ mở như trải cuộn thư |
| NFR-A11Y-001 | Giảm chuyển động → không animation lặp, không dịch chuyển, số liệu hiện giá trị thật ngay (đã kiểm: 0 animation chạy). Trình đọc màn hình luôn đọc giá trị số thật; hoạ tiết `aria-hidden` |
| Hoạ tiết lơ lửng (T-28) | Mây cuộn, mây đôi, dải mây, vân nước, vân gỗ, khói hương trôi chậm sau nội dung ở 9 phần; tự vẽ, mờ cùng tông, tắt khi giảm chuyển động |
| Bảng màu & ảnh thật (T-26, T-27) | Bảng màu cân lại theo bột màu Đông Hồ (giấy điệp 70% · mực 20% · son 7% · hoè 3%), mọi cặp chữ đạt WCAG AA; phòng tranh ở phần Di sản với 11 ảnh tư liệu thật (8 tranh Đông Hồ, 2 tranh giấy dó thế kỷ 18, 1 văn tự giấy dó 1904; tổng ~350 KB ở cỡ 480), có tên, nguồn, ghi chú "không phải ảnh sản phẩm"; design rule ở `docs/knowledge/design-rules.md` |
| Phong cách cổ điển (T-25, tham khảo nguyên tắc trình bày của web bảo tàng/di sản Trung Quốc, dịch sang hoạ tiết Việt) | Bỏ viền đen dày và bóng đổ cứng; nét mảnh, khung viền đôi, góc hoa văn triện, bóng mềm; mái đình làm đường chuyển giữa các phần; ấn triện dọc ở màn hình đầu; thẻ sản phẩm kiểu tranh bồi góc lõm; thiếp thư cho lời khách hàng; tab gạch chân; mây chìm trên nền chàm |
| Hiệu ứng tương tác (tham khảo ý tưởng Aceternity UI, tự viết lại — T-24) | Đèn treo rọi sáng tiêu đề lookbook; quầng đèn theo con trỏ ở hero; thẻ sản phẩm nghiêng 3D; lời nghệ nhân hiện từng chữ; sợi chỉ đỏ theo tiến độ cuộn ở công đoạn; viền chỉ vàng chạy quanh nút chính; lookbook làm mờ đèn không được chọn; đèn trời bay trên nền đêm; chữ MỘC ở footer loang màu son theo con trỏ. Hiệu ứng theo con trỏ chỉ có trên máy có chuột |
| Hiệu năng | Font tự host + preload; `LazyMotion`; animation lặp bằng CSS; texture vẽ trên nền tĩnh. Đo bản build local (không giới hạn mạng, desktop 1440×900): LCP ~1,55 s → ~0,3–0,6 s; CLS 0 → 0–0,02 (chữ tiêu đề đôi khi vẽ trước khi font Fraunces về rồi đổi font; vẫn dưới ngưỡng 0,1); JS 156,2 → 152,4 kB gzip (đã gồm hiệu ứng T-24, T-25) |

- `[ASSUMPTION]` Ngưỡng hiệu năng nội bộ cho trang công khai, chờ PO chốt NFR-PERF-001: LCP ≤ 2,5 s, CLS ≤ 0,1 (mức "tốt" của Core Web Vitals).
- `[ASSUMPTION]` Motion "biến mất" áp dụng khi khối rời khỏi màn hình (cuộn qua), không áp dụng khi chuyển trang (tránh chặn điều hướng và SSR).
- `[LEGAL]` Q-36 — Ảnh tư liệu (tranh Đông Hồ, tranh giấy dó thế kỷ 18 — Wikimedia Commons, public domain/CC0; danh sách ở `public/images/folk/CREDITS.md`) được dùng làm hình văn hoá trên trang bán hàng. Cần pháp chế xác nhận: (1) tình trạng public domain tại Việt Nam của bản chụp tranh dân gian và của ảnh chụp hiện vật bảo tàng (CC0 do người chụp tuyên bố); (2) có cần xin phép Bảo tàng Mỹ thuật Việt Nam khi dùng thương mại không. Chưa có xác nhận thì không đưa lên môi trường thật.
- `[LEGAL]` Q-36 (mở rộng v0.15) — Ảnh nền CC0 của dashboard tài khoản (rawpixel, StockSnap; `public/images/dash/CREDITS.md`) cũng cần pháp chế xác nhận cùng đợt.
- `[LEGAL]` Q-36 (mở rộng v0.16) — Ảnh nền CC0 của trang công khai (`public/images/scene/CREDITS.md`) cũng cần pháp chế xác nhận cùng đợt.
- `[ASSUMPTION]` Chú thích tranh (tên, mô tả, alt vi/en/zh) do dev soạn — chờ Marketing duyệt cùng G-14.
- `[ASSUMPTION]` Tham khảo web Trung Quốc chỉ ở mức nguyên tắc trình bày (nét, khung, khoảng trắng); không dùng chữ Hán, rồng, mái cung điện để web vẫn mang bản sắc Việt.
- ~~`[ASSUMPTION]` Giữ thương hiệu MỘC~~ — thay bởi D-62: tên web và thương hiệu là **LAMVI**.
- Khoảng trống mới: G-33, G-34 (§31.2). Deploy Vercel: G-35, G-36. Dashboard tài khoản: G-40.
- **v0.19**: trang quản trị `/admin` và dashboard IT `/it` dựng theo ngôn ngữ trang ứng dụng của `/account` (thanh bên có ấn triện + biểu tượng nét, thẻ nét mảnh không bóng, dải số liệu ngăn bằng nét dọc, nhãn trạng thái chỉ nét) — chi tiết ở `design-rules.md` §12a. Không lấy phần trang trí (ảnh trời, đèn bay, kính mờ) vì là công cụ dùng cả ngày.
- **v0.19**: trang `/checkout` và `/don-hang/:code` dựng theo đúng hệ khung này (tranh bồi cho từng bước, thiếp thư cho tóm tắt đơn và trang cảm ơn, sợi chỉ son cho tiến độ, cảnh nền `Scene`). Chi tiết ở `design-rules.md` §11a. `.account-card` đổi sang khung tranh bồi nên giỏ hàng, admin và dashboard IT cũng đồng bộ theo.

---

## Phụ lục A — Nhật ký quyết định

| ID | Quyết định | Trạng thái |
|---|---|---|
| D-01 | Video quá trình làm đèn theo lô, không riêng từng đèn | Hiệu lực |
| D-02 | Người mua chọn giao cho bản thân hoặc người nhận | Hiệu lực |
| D-03 | Giá chưa gồm VAT | **Bị thay bởi D-68** (v0.19) |
| D-04 | Chưa có coupon/giảm giá | **Bị thay bởi D-21** |
| D-05 | Có SEO và Google Analytics | Hiệu lực |
| D-06 | Khách được hủy trước khi gửi hàng | Hiệu lực |
| D-07 | Đổi trả cần video quay từ lúc khui hàng | Hiệu lực |
| D-08 | Bán lẻ từng đèn trong bộ | Hiệu lực |
| D-09 | QR thiệp private, gắn đơn; media lưu 1 tháng, muốn giữ thì tải về | Hiệu lực (mốc tính sửa bởi D-26) |
| D-10 | QR khắc trên đèn: video lưu vĩnh viễn | Hiệu lực — phần video lô lưu vĩnh viễn; "khắc trên đèn" **bị thay bởi D-104** |
| D-11 | 1 tháng tính từ lần quét đầu | **Bị thay bởi D-26** |
| D-12 | Lời chúc dạng chữ lưu vĩnh viễn | Hiệu lực |
| D-13 | Không sửa lời chúc sau khi đơn đã gửi | Hiệu lực |
| D-14 | Đơn tự mua có lời chúc nếu tích "Thêm lời chúc" | Hiệu lực |
| D-15 | Mây: nhân vật dẫn tour, trả lời FAQ, tra đơn | Hiệu lực |
| D-16 | Mây đọc từ DB, chỉ thông tin thật | Hiệu lực |
| D-17 | Dùng OpenAI | Hiệu lực |
| D-18 | Chưa đăng nhập thì Mây bị giới hạn câu trả lời | Hiệu lực |
| D-19 | Lịch sử chat cá nhân lưu vĩnh viễn | Hiệu lực |
| D-20 | API lỗi hiện câu kiểu "Mây bị ốm rùi…" | Hiệu lực |
| D-21 | Admin quản lý coupon | Hiệu lực |
| D-22 | Bán và giao quốc tế | **Bị thay bởi D-32** |
| D-23 | Tiếng Trung giản thể | Hiệu lực |
| D-24 | Ngôn ngữ trang QR do người mua chọn; chữ dịch tự động | Hiệu lực (sửa bởi D-27) |
| D-25 | Thiệp viết tay tiếng Việt; thiệp in song ngữ Anh–Việt | Hiệu lực |
| D-26 | Đếm ngược 30 ngày từ lúc người nhận xác nhận nhận hàng và mở link | Hiệu lực |
| D-27 | Hiện bản gốc + nút dịch tự động | Hiệu lực |
| D-28 | Có cả 2 thiệp; thiệp in là thiệp cảm ơn kèm QR đơn hàng | Hiệu lực |
| D-29 | Mây dùng hàm backend; backend kiểm quyền; vãng lai tra đơn bằng mã + SĐT/email | Hiệu lực |
| D-30 | Mây tự bật tour; không thêm giỏ hàng | **Một phần bị thay bởi D-103** (tour không tự bật) |
| D-31 | BA đề xuất hạn mức Mây | Hiệu lực — số liệu ở §22.4 đã duyệt (D-41) |
| D-32 | Tạm chưa bán quốc tế | Hiệu lực |
| D-33 | Mô hình B2C | Hiệu lực |
| D-34 | Không phân tích vận hành; chỉ tập trung web | Hiệu lực |
| D-35 | Thanh toán payOS hoặc COD | Hiệu lực |
| D-36 | Phải có tài khoản mới đặt hàng | Hiệu lực |
| D-37 | Ngôn ngữ nằm trên URL: `/` (vi), `/en/…`, `/zh/…` | Hiệu lực (v0.2) |
| D-38 | Một vai trò Admin duy nhất | Hiệu lực (v0.2) — bổ sung bởi D-51 |
| D-39 | Sản phẩm có trạng thái Draft / Published / Hidden; chỉ Published hiển thị và bán | Hiệu lực (v0.2) |
| D-40 | Thiếu bản dịch thì hiển thị tiếng Việt | Hiệu lực (v0.2) |
| D-41 | PO duyệt toàn bộ mục `[PROPOSAL]` và `[ASSUMPTION]` của v0.1 (gồm BR-PAY-004 chặn COD khi giao người khác — Q-17; BR-MSG-008 khóa chữ khi PACKED — I-10; nút "Tôi đã nhận được quà" không đổi trạng thái đơn — Q-18; 1 coupon/đơn — C-4; C-9; C-10; hạn mức Mây §22.4) | Hiệu lực (v0.2) |
| D-42 | Đăng nhập bằng email + mật khẩu; SĐT chỉ lưu trong hồ sơ | Hiệu lực (v0.2) |
| D-43 | QR khắc trên đèn là mã chung của lô (Q-30) | Hiệu lực một phần: mã lô là mã chung của lô; "khắc trên đèn" **bị thay bởi D-104** (v0.42) |
| D-44 | Trang QR lô đèn đặt `noindex` | Hiệu lực (v0.2) |
| D-45 | Câu chữ: số liệu "lời chúc riêng cho mỗi món quà"; mock điện thoại "Hành trình mẻ đèn của bạn" (Q-34 của nhánh `fix/web-copy-ba-spec`) | Hiệu lực (v0.3) |
| D-46 | Video lô: admin tải file lên Supabase Storage (không dán link ngoài) | Hiệu lực (v0.3) |
| D-47 | Lô đã xuất bản video: được thay video; không được gỡ xuất bản, xoá lô, đổi mã lô | Hiệu lực (v0.3) |
| D-48 | Giao diện admin chỉ tiếng Việt (`/admin`); nội dung sản phẩm/FAQ/lô vẫn nhập đủ vi/en/zh | Hiệu lực (v0.3) |
| D-49 | SEO: SSR trong Express — một server Node phục vụ web + API (không dùng hosting tĩnh) | Hiệu lực (v0.4) |
| D-50 | JSON-LD sản phẩm có giá chưa VAT, ghi `valueAddedTaxIncluded: false` | **Bị thay bởi D-68** (v0.19) |
| D-51 | Thêm vai trò IT: dashboard riêng `/it`; IT có cả quyền Admin; Admin không vào `/it` | Hiệu lực (v0.5) |
| D-52 | Dashboard IT gồm: số liệu API, trạng thái tích hợp, bật/tắt chế độ bảo trì | Hiệu lực (v0.5) |
| D-53 | Số liệu API lưu Supabase | Hiệu lực (v0.5) |
| D-54 | Chế độ bảo trì: web hiện trang bảo trì, API ghi trả 503 | Hiệu lực (v0.5) |
| D-55 | Mây: OpenAI tích hợp đủ nhưng tắt bằng cờ, mặc định tắt (FAQ offline) cho tới khi pháp chế duyệt I-14 | Thay phần "mặc định tắt" bởi D-67; cờ bật/tắt vẫn hiệu lực |
| D-56 | Q-31: kênh hỗ trợ người thật do admin nhập trong cấu hình Mây | Hiệu lực (v0.6) |
| D-57 | US-009: chờ OpenAI tối đa 15 giây rồi hiện câu "ốm" | Hiệu lực (v0.6) |
| D-58 | Ngân sách OpenAI mặc định 20 USD/tháng (admin sửa được) | Hiệu lực (v0.6) |
| D-59 | Q-13: khách vãng lai có giỏ (lưu trình duyệt), gộp vào giỏ tài khoản khi đăng nhập | Hiệu lực (v0.7) |
| D-60 | Tối đa 10 sản phẩm mỗi dòng giỏ | Hiệu lực (v0.7) |
| D-61 | Khi chưa có checkout: nút Thanh toán bắt đăng nhập rồi báo "sắp ra mắt" | **Hết hiệu lực** (v0.19) — đã có checkout; nút dẫn thẳng sang `/checkout` |
| D-62 | Tên web và thương hiệu là **LAMVI** (viết liền, không dấu) ở mọi nơi — logo, tiêu đề trang, câu văn, bản dịch en/zh; không dùng "MỘC" hay "LÂM VỊ" | Hiệu lực (v0.10) |
| D-63 | Bỏ xác nhận email sau khi đăng ký (dự án dùng Supabase gói Free): tài khoản dùng được ngay, không gửi thư xác nhận | Hiệu lực (v0.11) |
| D-64 | Dashboard tài khoản khách dạng tab dọc, không dùng header (và footer) của trang giới thiệu; tối ưu trải nghiệm người dùng | Hiệu lực (v0.12) |
| D-65 | Dashboard tài khoản: phong cách kính mờ (glassmorphism), nền có dải màu như mây khói lơ lửng và đèn trời bay lên khi mới vào trang, thêm giao diện tối | Hiệu lực (v0.14) |
| D-66 | Trang chủ và các trang công khai (sản phẩm, giỏ, đăng nhập/đăng ký, trang lô, 404) có ảnh nền thật cùng chủ đề (đèn trời, sương mây, khói, trời đêm) nhưng khác bộ ảnh của dashboard; không dùng hoạ tiết SVG tự vẽ làm nền | Hiệu lực (v0.16) |
| D-67 | PO duyệt `[LEGAL]` I-14 (gửi nội dung chat của Mây sang OpenAI, máy chủ ngoài VN). Cờ OpenAI của Mây **mặc định bật**; admin vẫn tắt được; không gửi SĐT/email/địa chỉ (NFR-PRV-001) | Hiệu lực (v0.17) |
| D-68 | PO chốt `[LEGAL]` I-04: **giá niêm yết là giá ĐÃ gồm VAT** (Luật Giá 2023 — giá bán lẻ cho người tiêu dùng là giá cuối cùng). Mọi nơi hiển thị giá ghi "đã gồm VAT"; JSON-LD `valueAddedTaxIncluded: true`; bảng giá checkout và đơn tách riêng dòng VAT | Hiệu lực (v0.19) — **thay D-03 và D-50** |
| D-69 | Q-09: thuế suất VAT **10%**, tính trên **cả phí vận chuyển**; VAT tách ngược từ tổng đơn và **làm tròn một lần ở tổng** (không làm tròn theo dòng). Thuế suất sửa được trong cấu hình, không hard-code | Hiệu lực (v0.19) |
| D-70 | Q-11: phí vận chuyển **đồng giá 30.000đ toàn quốc**, **miễn phí khi tạm tính sau giảm giá ≥ 1.000.000đ**. Phí và ngưỡng sửa được trong cấu hình | Hiệu lực (v0.19) |
| D-71 | C-1/C-2/C-3/C-5/C-6/C-8: coupon có **3 loại** (giảm %, giảm số tiền, miễn phí ship); **giảm trước VAT**; **áp được cho sản phẩm cụ thể**; có **tổng lượt dùng**, **lượt mỗi khách** và **trần giảm** cho loại %; **huỷ đơn trả lại lượt** (cả lượt tổng và lượt theo khách); đổi trả một phần phân bổ giảm giá theo tỉ lệ giá trị dòng hàng | Hiệu lực (v0.19) |
| D-72 | Q-32 `[LEGAL]`: **không có banner xin đồng ý cookie** — Google Analytics chạy ngay khi vào web; việc dùng GA nêu trong Chính sách riêng tư. Không gửi token QR và dữ liệu cá nhân sang GA (NFR-PRV-002)  | **Bị thay bởi D-102** (v0.41) |
| D-73 | Q-15: **link thanh toán payOS có hiệu lực 15 phút**. Hết hạn → đơn CANCELLED, trả lượt coupon (BR-PAY-003) | Hiệu lực (v0.19) |
| D-74 | Q-16: **hoàn tiền thủ công** — admin chuyển khoản qua ngân hàng rồi ghi nhận trên web (có nhật ký NFR-AUD-001). Không tích hợp API hoàn tiền của payOS | Hiệu lực (v0.19) |
| D-75 | Q-26: nếu người nhận không bấm "Tôi đã nhận được quà", giọng nói/video lời chúc vẫn bị xoá **90 ngày kể từ khi đơn giao thành công**; phần chữ lưu vĩnh viễn | Hiệu lực (v0.19) |
| D-76 | Q-08: khách **soạn lời chúc sau khi đặt hàng** (trang cảm ơn và mục Đơn hàng trong tài khoản), tới hạn khoá theo BR-MSG-001/008. Tới hạn mà chưa soạn → **in thiệp không có lời chúc**, QR vẫn dẫn tới trang xem video mẻ đèn; có nhắc trước khi khoá | Hiệu lực (v0.19) |
| D-77 | G-23: ảnh sản phẩm do admin tải lên (JPG/PNG/WebP, không nhận SVG) qua signed upload URL; dùng cho thẻ sản phẩm, trang chi tiết, `og:image` và JSON-LD. Chưa có ảnh thật thì web vẫn dùng hình đèn minh hoạ | Hiệu lực (v0.19) |
| D-78 | Thêm **đăng nhập/đăng ký bằng Google** ở trang đăng nhập và đăng ký. Dùng **OAuth 2.0 của Google Cloud (OAuth client riêng: `GOOGLE_CLIENT_ID`/`GOOGLE_CLIENT_SECRET`)**, không bật provider Google của Supabase. Chỉ nhận email đã xác minh (`email_verified`); email trùng tài khoản có sẵn thì vào cùng tài khoản. Thiếu cấu hình → ẩn nút. Nút đăng xuất có ở thanh điều hướng khi đã đăng nhập. `[CONFIRMED]` PO (yêu cầu v0.21) |
| D-79 | Giao diện: **bo góc** tất cả component (nút/ô nhập/nhãn 8–12px, thẻ 20px, khung lớn 28px), **kính mờ** (nền trong + blur + viền sáng) cho thẻ trên giấy/cảnh nền, và **hiệu ứng chuyển trang** (trang cũ mờ đi, trang mới trồi lên). Thay quy tắc "góc 2–3px" của design-rules. Thanh điều hướng dính vẫn nền đặc (không blur). Giảm chuyển động → không có hiệu ứng chuyển trang. `[CONFIRMED]` PO (yêu cầu v0.22) |
| D-80 | Giao diện: (1) **header kính mờ** (blur) — thay quy tắc "phần tử dính không blur"; (2) trang đăng nhập/đăng ký/quên/đặt lại mật khẩu có **header và footer riêng**, không link tới các phần của landing (chỉ logo về trang chủ, đổi ngôn ngữ, nút chuyển đăng nhập ↔ đăng ký); (3) nền trang auth **trơn có quầng màu** thay ảnh biển mây; (4) hai mảng xanh navy của trang chủ (Di sản, Lookbook) **phủ ảnh phong cảnh CC0 độ đậm thấp** (Vịnh Hạ Long, đồi sương). `[CONFIRMED]` PO (yêu cầu v0.23) |
| D-81 | Trang đăng nhập/đăng ký/quên/đặt lại mật khẩu dùng **ảnh riêng** (đèn lụa phản chiếu trên sông đêm, CC0, `public/images/auth/`), đặt ở nửa trái của thiếp; **không** dùng lại ảnh của landing (`scene`) hay dashboard. `[CONFIRMED]` PO (yêu cầu v0.24) |
| D-82 | Thiết kế lại trang đăng nhập/đăng ký/quên/đặt lại mật khẩu: **ảnh D-81 làm nền toàn màn hình**, bên trái lời dẫn kiểu tạp chí ("Thắp một ngọn đèn cho điều bạn muốn gửi"), bên phải **thẻ kính**; **thanh chuyển dạng viên thuốc** Đăng nhập ↔ Tạo tài khoản (giữ `?next=`); ô mật khẩu có nút **Hiện/Ẩn**. Tham khảo hướng thiết kế 2026 (Liquid Glass, chữ serif biểu cảm, heritage) — **chưa xem được ảnh mẫu Behance/Pinterest** (bị chặn) `[ASSUMPTION]`, chờ PO xem lại. `[CONFIRMED]` PO (yêu cầu v0.25) |
| D-83 | (1) Bộ sưu tập trên landing là **một mạch**, bỏ hai tab "Mua tặng"/"Mua cho mình" (cùng một bộ sưu tập; khách chọn mua tặng hay tự dùng ở bước thanh toán, FR-CHK-002); nút thẻ sản phẩm chỉ là "Thêm vào giỏ". (2) Thêm vào giỏ **không** hiện dòng link giỏ hàng trên thẻ sản phẩm nữa: nút đổi nhãn "✓ Đã thêm" ~2 giây; giỏ hàng trên **navbar** có **huy hiệu số lượng** và mở **tooltip xác nhận** ngay dưới nút (ảnh + tên món, số món/tạm tính, "Xem giỏ hàng"/"Xem thêm đèn", tự ẩn sau 6 giây, dừng khi rê chuột, Esc để đóng); header không lui đi khi tooltip đang hiện. (3) Trang giỏ hàng thiết kế lại: 3 bước, thẻ kính từng món, tóm tắt đơn dính bên phải, lời nhắn của Mây về những gì đi kèm món quà (không nhắc coupon — BR-AI-005). `[CONFIRMED]` PO (yêu cầu v0.26; PO chọn vị trí tooltip ở navbar) |
| D-84 | Thiết kế lại **dashboard tài khoản** (thanh bên nổi bo góc, tab chọn dạng viên thuốc son, hero có hành động, ba thẻ số liệu rời mỗi thẻ một tông) và **khung chat với Mây** (cửa sổ bo 28px, bong bóng hội thoại, gợi ý câu hỏi bấm-là-gửi, ô soạn dạng viên thuốc, chấm "đang soạn"). Không đổi nghiệp vụ Mây (FR-AI-*). `[CONFIRMED]` PO (yêu cầu v0.26). Tham khảo Behance/Pinterest: **chưa xem được ảnh mẫu** `[ASSUMPTION]` |
| D-85 | **Giữ D-63**: không xác minh email khi đăng ký (chốt Q-39). Không thêm bước xác minh, kể cả trước khi đặt hàng. Chấp nhận rủi ro G-37 (ai đó đăng ký bằng email của người khác; chủ thật lấy lại bằng "Quên mật khẩu") | Hiệu lực (v0.28) |
| D-86 | (1) **Trang Cửa hàng riêng** `/shop` (vi/en/zh): toàn bộ đèn, lọc theo loại (tất cả / đèn lẻ / bộ), sắp xếp (nổi bật, giá tăng/giảm, tên), đếm số sản phẩm; trang công khai, được index và có trong sitemap. (2) Mọi nút/liên kết "xem đèn" (nút hero, "Đặt đèn" và mục "Cửa hàng" trên navbar, "Tiếp tục xem đèn" ở giỏ hàng / dashboard, "Quay lại" ở trang sản phẩm) **dẫn tới `/shop`** thay vì cuộn tới phần bộ sưu tập; phần bộ sưu tập ở landing vẫn giữ và có nút **"Xem thêm"** dẫn tới `/shop`. (3) **Thanh điều hướng** luôn ghim ở đầu trang (không còn tự ẩn khi cuộn xuống); khi cuộn thì **thu nhỏ 20%** và bo thành **viên thuốc** nổi. `[CONFIRMED]` PO (yêu cầu v0.27). Bo "50%" được hiểu là bo tròn hoàn toàn hai đầu (viên thuốc) `[ASSUMPTION]` |
| D-87 | **Trang chi tiết sản phẩm** thiết kế lại cùng phong cách Cửa hàng: tấm tranh lớn nền theo tông đèn (bo 28px, con dấu nhãn ở góc), khung mua hàng dạng thẻ kính dính khi cuộn (loại đèn, tên, giá đã gồm VAT, mô tả, số lượng + thêm vào giỏ, ghi chú chọn mua tặng/mua cho mình ở thanh toán, ba đặc điểm), nút quay lại dạng viên thuốc về `/shop`, và khối **"Có thể bạn cũng thích"** (các đèn khác, thẻ giống Cửa hàng) kèm "Xem tất cả". Breadcrumb JSON-LD: Trang chủ → Cửa hàng → sản phẩm. `[CONFIRMED]` PO (yêu cầu v0.30) |
| D-88 | **Lời chúc gồm chữ, giọng nói và video** (làm đủ FR-MSG-001). Giới hạn chữ **300 ký tự** (đếm ký tự hiển thị). Giới hạn media: giọng nói ≤ 20 MB, video ≤ 100 MB `[ASSUMPTION]` cho con số MB. `[CONFIRMED]` PO (yêu cầu v0.31) | Hiệu lực (v0.31) |
| D-89 | **Tạm thời, chờ PO chốt hẳn Q-14, Q-27, Q-29**: (1) admin KHÔNG xem nội dung lời chúc — chỉ thấy cờ (có chữ/giọng nói/video, ngôn ngữ, đã xác nhận) và URL/QR để in thiệp; (2) người mua KHÔNG xem trang QR (không làm đếm ngược nhầm), chỉ biết người nhận đã xác nhận hay chưa; (3) lời chúc không phải tiếng Việt vẫn nhận, admin thấy cờ ngôn ngữ để xử lý thiệp viết tay ngoài hệ thống. `[CONFIRMED]` PO chọn "mặc định an toàn" (v0.31) | Tạm thời (v0.31) |
| D-90 | **Quản lý người dùng trong admin** (`/admin/users`): danh sách có tìm theo email/tên/SĐT, lọc vai trò/trạng thái, phân trang; chi tiết (hồ sơ, đơn gần đây, nhật ký); khoá/mở khoá (G-19); đổi vai trò customer/admin/it. Admin chỉ khoá/mở khoá được khách hàng; **chỉ IT** đổi vai trò và quản lý admin/IT (D-38, D-51); không ai tự khoá hay tự đổi vai trò của mình; mọi thay đổi ghi `audit_log`. `[CONFIRMED]` PO (yêu cầu v0.31) | Hiệu lực (v0.31) |
| D-91 | **Quy tắc mật khẩu cơ bản**: ≥ 8 ký tự, có chữ thường + chữ HOA + chữ số, không bắt đầu/kết thúc bằng dấu cách, ≤ 72 byte. Đặt lại mật khẩu có ô **nhập lại mật khẩu mới**. **Không** chặn mật khẩu phổ biến/dễ đoán, **không** bắt ký tự đặc biệt; kiểm mật khẩu đã lộ (HIBP) **mặc định tắt** (`PWNED_CHECK=1` để bật). `[CONFIRMED]` PO (yêu cầu v0.33; thay quy tắc "tối thiểu 8 ký tự" của T-49) | Hiệu lực (v0.33) |
| D-92 | **"Quên mật khẩu" chỉ cho email đã đăng ký**: email chưa từng đăng ký → báo rõ "chưa đăng ký" + link tạo tài khoản (thay quy tắc "luôn trả cùng thông báo" của T-49). Chấp nhận rủi ro dò email (G-65). `[CONFIRMED]` PO (yêu cầu v0.33) | Hiệu lực (v0.33) |
| D-93 | **Kênh thông báo = email qua Resend** (chốt Q-24 cho người mua): xác nhận đơn, hết hạn thanh toán, đã gửi (kèm mã vận đơn), huỷ, đã hoàn tiền; ngôn ngữ theo tài khoản (D-41). Thiết kế banner + bố cục thư dùng chung cho mọi thư giao dịch. Nhắc lời chúc và cảnh báo ngân sách Mây chưa làm. `[CONFIRMED]` PO (yêu cầu v0.33) | Hiệu lực (v0.33) |
| D-94 | **Admin và IT đăng nhập xong vào thẳng `/admin`**, không qua dashboard tài khoản khách (áp dụng cho đăng nhập email và Google). Có `?next` (vd đang đi tới giỏ hàng) thì theo `next`. Admin/IT vẫn mở được `/account` thủ công. IT cũng vào `/admin` (có liên kết sang `/it` ở thanh bên — D-51) `[ASSUMPTION]`. `[CONFIRMED]` PO (yêu cầu v0.33) | Hiệu lực (v0.33) |
| D-95 | **Thư giao dịch chuẩn doanh nghiệp**: bố cục có nhãn phân loại, hộp lưu ý, khối đơn hàng; chân thư gồm thương hiệu, kênh hỗ trợ, địa chỉ, mạng xã hội, lý do nhận thư, ghi chú thư giao dịch, bản quyền và pháp nhân. Dữ liệu công ty do vận hành đặt ở `MAIL_*`, không có giá trị mặc định. `[CONFIRMED]` PO (yêu cầu v0.34) | Hiệu lực (v0.34) |
| D-96 | **Bộ sưu tập đèn** (yêu cầu PO v0.35): trang Cửa hàng tách hai kiểu hiển thị — thẻ lớn cho bộ sưu tập (nhiều đèn), thẻ đèn cho đèn lẻ độc lập; trong một bộ khách mua cả bộ hoặc chọn mua từng đèn lẻ. Chi tiết §21.7 |
| D-97 | **Gallery đèn + chăn Đông Hồ** (yêu cầu PO v0.35): người dùng xem lại đèn của mình (đơn DELIVERED), video mẻ đèn, lời chúc; mỗi đèn sở hữu mở một mảnh nhỏ, đủ đèn của bộ mở mảnh lớn + cốt truyện thưởng, đủ mọi bộ thì chăn hoàn chỉnh; phần thưởng có hiệu ứng và chuyển động như trong game. PO chọn: gallery lấy từ đơn đã giao; đèn sở hữu = mảnh nhỏ, đủ bộ = mảnh lớn; dev dựng khung kỹ thuật + nội dung mẫu, PO thay nội dung sau (G-71). Chi tiết §21.7 |
| D-98 | **Chính sách đổi trả** (chốt Q-19, Q-22): thời hạn **7 ngày kể từ khi đơn DELIVERED**; chấp nhận khi lỗi sản xuất, vỡ/hỏng khi vận chuyển, giao sai hàng; kết quả đổi sản phẩm hoặc hoàn tiền; không nhận đổi ý (đặc biệt đèn có lời chúc cá nhân hoá); video khui hàng liên tục vẫn bắt buộc (D-07). Trang `/returns`. Luồng gửi yêu cầu trong tài khoản (FR-RET-001/002) chưa làm — trang nói rõ "đang hoàn thiện" và hướng dẫn liên hệ cửa hàng |
| D-99 | **Địa chỉ giao hàng 2 cấp hiện hành** (yêu cầu PO v0.36, thay phần "tỉnh/quận/phường" của D-41): tỉnh/thành → phường/xã theo danh mục từ 01/07/2025, chọn từ ô thả xuống; bỏ ô Quận/huyện ở checkout. Chi tiết §17 |
| D-100 | **Tồn kho theo số lượng từng sản phẩm** (chốt Q-07, yêu cầu PO v0.36): trừ khi đặt đơn, trả khi huỷ/hết hạn; "Tạm hết hàng" khi 0; mặc định không theo dõi (NULL). Chi tiết §10 |
| D-101 | **Feedback kiểm thử 08/10/2026** (PO @linhphuong): làm 5 mục P0 — chống sập + trang lỗi thương hiệu; menu di động; trang liên hệ + kênh chuyển sang người thật; thông tin pháp lý người bán + `/terms` `/shipping` `/payment`; chú thích đăng nhập từ checkout. **Chưa chốt**: mua không tài khoản (Q-41, D-36 vẫn hiệu lực). Thông tin doanh nghiệp/liên hệ là dữ liệu thật do vận hành cấu hình, mã không có giá trị mặc định | Hiệu lực (v0.40) |
| D-102 | **Banner đồng ý cookie + GA4 Consent Mode v2** (thay D-72; PO @linhphuong, feedback 08/10 mục 24): mặc định `analytics_storage/ad_*` = `denied`, chỉ chuyển `granted` sau khi khách bấm Đồng ý; lựa chọn lưu ở trình duyệt, đổi được ở "Cài đặt cookie" cuối trang. Khung chat Mây ghi rõ nội dung được xử lý bởi nhà cung cấp AI ở nước ngoài (OpenAI). Chính sách riêng tư đã sửa theo. `[LEGAL]` Q-43 | Hiệu lực (v0.41) |
| D-103 | **Giao diện theo feedback 08/10** (PO): (a) tour Mây không tự bật — chỉ chạy khi khách bấm "Dẫn tour" (thay US-010 AC-001); (b) gỡ khối "đánh giá" ở trang chủ cho tới khi có đánh giá thật từ đơn đã giao; (c) nội dung scroll-reveal hiển thị sẵn trong HTML, `prefers-reduced-motion` luôn hiện; (d) nút Mây ẩn ở `/cart` và `/checkout`; (e) slug sản phẩm đang bán bị khoá, sản phẩm đã có đơn không xoá được (chỉ ẩn) | Hiệu lực (v0.41) |
| D-104 | **Đồng bộ web với tài liệu nhóm** (PO, v0.42; nguồn: `LAMVI_Content_Plan.xlsm`, báo cáo GRP490 G30, `Nội dung tranh Đông Hồ`): (a) **QR chỉ ở thiệp/thư cảm ơn, không khắc QR hay lời nhắn lên đèn/đế** (PO chọn "theo content plan"; thay D-43/D-10/D-41 ở chữ "khắc trên đèn" — kỹ thuật `/lo/<mã>` giữ nguyên, trang lời chúc luôn kèm nút video mẻ đèn); (b) **danh mục thật** = 5 đèn lẻ của bộ sưu tập đầu tiên (Thu Hoạch, Tứ Linh, Phúc Lộc Song Toàn, Gà Tam Dương Khai Thái, Lợn Đàn) trong một bộ \"Bộ sưu tập đầu tiên\", thay seed demo (Sum Vầy/Hội Làng, Q-05 hết áp dụng); (c) **giá tạm 1.400.000 đ/đèn, đã gồm VAT** `[ASSUMPTION]` chờ client; (d) thông số 20×12 cm + đế gỗ 5 cm, LED vàng ấm, giấy dó Dương Ổ – Phong Khê phủ điệp, thời gian làm 5–7 ngày; (e) quy trình 4 bước, nghệ nhân, lookbook 5 tên đèn, FAQ 9 câu, số liệu trang chủ theo tài liệu nhóm; test dùng danh mục demo qua `LAMVI_SEED=demo` (T-83) |

### Điều chỉnh D-136 theo feedback mới nhất 2026-11-13

PO đã xác nhận luồng sáu cảnh và yêu cầu trả nền gen, đổi riêng khung đầu thành POV thứ nhất thay isometric. Luồng hiện hành: chạm công tắc → chạm bì → kéo giấy (40%, cancel/tap/Enter) → đọc chữ/video → mở bất ngờ. Thư và bì cận phải đủ lớn; bỏ HUD chương/progress. Ghi đè phần tự mở bì/tự rút giấy trước đây trong D-136; D-137 khung ngang vẫn giữ. Ưu tiên asset dựng sẵn có giấy phép phù hợp (bàn KayKit CC0), giữ màu/ánh sáng thương hiệu hiện tại. Không áp bộ họa tiết mới bị PO từ chối.


Cập nhật PO 2026-11-14 (điều chỉnh D-136): camera POV gần bàn hơn; cảnh bật đèn giữ nguyên camera, không cận công tắc. Sau đèn sáng, chạm vùng cảnh đưa bì từ bàn lên chính diện lơ lửng (vật thể di chuyển, camera đứng); kéo dùng mặt phẳng và trục local của bì. Nền gen modern-v4 thay bản rustic v3: cửa gỗ gọn, rèm sáng, tường kem, bàn sát góc phòng. Chụp đèn có đôi gà minh họa tự vẽ cảm hứng Đông Hồ; cần thay artwork thật. Nội dung thư reveal theo grapheme tiếng Việt, có hiện toàn bộ ngay và reduced motion; không tuyên bố thứ tự stroke của font là nét viết thật. Nguồn/prompt: docs/art/room-modern-v4.prompt.md.


### Phòng thư — yêu cầu PO 2026-11-14, vòng title/Đông Hồ/review (D-136, T-105)

`TitleInk.jsx` dùng các đường nét SVG tự vẽ cho “Gửi Linh,”: viết chậm ở giữa giấy, giữ một nhịp, dock góc trái rồi mới gọi ready để hiện body/video. Chờ cả clock tối thiểu và CSS transition kết thúc thực tế; pause khi quay dọc, reduced motion hoàn tất ngay. Tên động khác Linh dùng font Itim + mask reveal, chưa có stroke vector cho mọi tên. Không dùng font/mã Apple.

Thân thư hiện theo từ với alpha đồng đều, không cắt qua dấu tiếng Việt; có hiện toàn bộ. Đốm sáng DOM thưa hai bên giấy, không nhận pointer và ẩn khi giảm chuyển động. Gợi ý cuộn nằm dưới mặt giấy; dock compact thu nhỏ để đọc được nhiều dòng. `LamviWishes.jsx` + `wishes.css`: 21 câu nguyên bản do dự án biên tập, chia bảy dịp; người đọc tự bấm câu tiếp, không gán nhầm tác giả nổi tiếng.

Artwork đôi gà gen riêng: `docs/art/dong-ho-roosters-v5-source.png`, prompt cùng thư mục; runtime WebP alpha 1024×550 được compositing lên UV giấy trụ và emissive. Là minh họa lấy cảm hứng Đông Hồ, không phải scan tranh cổ hoặc artwork chính thức của LAMVI. Nâng/rút giấy theo trục local 0,9 đơn vị, bì trở về bàn trong lúc nâng thư; reader giữ nền đục. Góc bánh và cụm giấy được dọn sau review. API `letter/onExit/preview/afterLetter` giữ nguyên.

Đã có năm vòng reviewer UI khó tính dựa trên ảnh thực tế và sửa giữa các vòng. Xem `docs/qa/phong-thu/v5/README.md`, báo cáo từng vòng, frame có timestamp, clip và proof timing để phân biệt phần đã kiểm với giới hạn SwiftShader.


Cập nhật PO 2026-11-14 (font title và khởi động): title mọi tên chuyển sang font Dancing Script 400 self-host (Latin + Vietnamese, OFL), reveal bằng mask CSS, giữ center → dock → body và transition guard; bỏ đường nét SVG riêng Linh. Chặn toàn bộ scene/controls bằng visibility + inert + aria-busy khi chưa sẵn sàng; placeholder SSR và loader cùng nền đen. Chờ nền, model, artwork, sáu PBR maps và font; engine chỉ báo ready sau render frame hoàn chỉnh đầu tiên. Đã bỏ opacity !important khiến canvas hiện sớm. QA cố tình giữ request nền: sân khấu vẫn hidden/inert tới lúc tải xong; ảnh và result.json tại docs/qa/phong-thu/font-loading/.
