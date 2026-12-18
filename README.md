# myskills — Góc học tập

Web tự học ba mảng, chạy hoàn toàn tĩnh (HTML + JS, không cần server):

- **Bảo mật:** OWASP Top 10:2025 (kèm vị trí 2021), CVE (CWE, CPE, NVD, KEV, EPSS, CVE nổi tiếng), máy tính CVSS 3.1, VA và Pentest (quy trình, công cụ, báo cáo), quiz 15 câu.
- **IELTS 6.5:** khoảng 950 từ vựng: 399 từ theo 16 chủ đề và trọn bộ Academic Word List (570 từ, 10 sublist), có tìm kiếm và phân trang; Writing Task 1/2, Reading với bài luyện T/F/NG.
- **Tiếng Trung:** đầy đủ 2.491 từ vựng HSK 2.0 cấp 1 đến 5 (có tìm kiếm, phân trang) cùng các nhóm theo chủ đề, 4 bài đọc hiểu, 7 đoạn hội thoại.

Có sẵn file giọng đọc cho mọi từ, câu ví dụ, bài đọc và hội thoại (thư mục `snd/`). Tiến độ học lưu trong localStorage của trình duyệt.

## Chạy

Mở `index.html` bằng trình duyệt, hoặc bật GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root.

## Cấu trúc

| File | Nội dung |
|---|---|
| `index.html` | Giao diện và logic (flashcard, quiz, CVSS, router) |
| `data-sec.js` | Nội dung bảo mật |
| `data-ielts.js`, `data-ielts-more.js`, `data-ielts-ext.js` | Từ vựng (chủ đề, AWL), Writing, Reading IELTS |
| `data-hsk.js` | Từ vựng HSK 4, đọc hiểu, hội thoại |
| `data-hsk-levels.js` | Từ vựng HSK 1, 2, 3, 5 theo chủ đề |
| `data-hsk-full.js` | Danh sách đầy đủ HSK 1-5 |
| `audio-map.js`, `snd/*.js` | Âm thanh MP3 (base64) theo từng chủ đề |

## Ghi công

Danh sách chữ Hán và pinyin HSK lấy từ [complete-hsk-vocabulary](https://github.com/drkameleon/complete-hsk-vocabulary) (MIT License, © Yanis Zafirópulos). Nghĩa tiếng Việt do web tự soạn.

Academic Word List: Coxhead (2000), A New Academic Word List, TESOL Quarterly 34(2).
