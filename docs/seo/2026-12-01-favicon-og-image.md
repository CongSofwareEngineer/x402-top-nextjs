# Làm lại favicon và thumbnail (OG / Twitter image)

- Ngày: 2026-12-01
- Phạm vi: SEO / metadata (app root)

## Mục đích
- `favicon.ico` cũ thực chất là PNG 192×192 đổi đuôi, không phải file ICO thật.
- Ảnh OG/Twitter cũ chỉ 360×189 (chuẩn là 1200×630) nên bị mờ khi share link, và chưa có alt text.
- Chưa có `apple-icon` cho iOS và `icon.png` cho Android/PWA.
- `public/favicon.ico` trùng với `app/favicon.ico`.

## Luồng xử lý
1. Thay logo KeyringPro (có bản quyền) bằng icon mới tự thiết kế: chữ "X" gradient cyan → tím trên nền navy, node "agent" ở giữa. Bản gốc là SVG, render ra PNG bằng `sharp`.
2. Tạo `app/favicon.ico` dạng ICO thật chứa 3 size 16/32/48, thêm `app/icon.png` (512×512) và `app/apple-icon.png` (180×180). Next tự sinh thẻ `<link rel="icon">` và `<link rel="apple-touch-icon">`.
3. Xoá `public/favicon.ico`, `app/opengraph-image.png` và `app/twitter-image.png`.
4. Thêm `app/opengraph-image.tsx`, dùng `ImageResponse` để render ảnh 1200×630 lúc build (static) gồm nền tối, glow tím, icon mới, title và description.
5. `app/twitter-image.tsx` re-export từ `opengraph-image.tsx` nên 2 ảnh giống nhau.
6. Title/description trong `app/layout.tsx` chuyển sang dùng `SITE_METADATA`.

## File liên quan
- `app/favicon.ico`, `app/icon.png`, `app/apple-icon.png` — icon
- `app/opengraph-image.tsx` — sinh ảnh OG + alt, size, contentType
- `app/twitter-image.tsx` — re-export ảnh OG cho Twitter/X
- `app/layout.tsx` — metadata dùng `SITE_METADATA`
- `config/app.ts` — constants mới

## Constants / Translation keys mới
- `SITE_METADATA` (title, description), `OG_IMAGE` (size, contentType, colors) trong `config/app.ts`

## Lưu ý
- Đường dẫn logo trong `opengraph-image.tsx` phải là literal tĩnh (`join(process.cwd(), 'app', 'icon.png')`). Nếu dùng biến, Turbopack sẽ trace toàn bộ project vào server bundle (có warning khi build).
- Không còn dùng logo KeyringPro ở favicon/thumbnail. Muốn sửa icon thì sửa file SVG gốc rồi render lại các PNG/ICO.
- Font mặc định của `next/og` không có bản bold. Muốn chữ đậm thì phải load font qua option `fonts`.
- Sau khi deploy, kiểm tra lại bằng Facebook Sharing Debugger / X Card Validator để xoá cache ảnh cũ.
