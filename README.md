# myskills — Góc học tập

Web tự học ba mảng, chạy hoàn toàn tĩnh (HTML + JS, không cần server):

- **Bảo mật:** OWASP Top 10:2025 (kèm vị trí 2021), CVE (CWE, CPE, NVD, KEV, EPSS, CVE nổi tiếng), máy tính CVSS 3.1, VA và Pentest (quy trình, công cụ, báo cáo), quiz 15 câu.
- **IELTS 6.5:** 160 từ vựng trong 16 chủ đề (flashcard), Writing Task 1/2, Reading với bài luyện T/F/NG.
- **Tiếng Trung:** 288 từ vựng HSK 1 đến HSK 5 theo chủ đề, 4 bài đọc hiểu, 7 đoạn hội thoại.

Có sẵn file giọng đọc cho mọi từ, câu ví dụ, bài đọc và hội thoại (thư mục `snd/`). Tiến độ học lưu trong localStorage của trình duyệt.

## Chạy

Mở `index.html` bằng trình duyệt, hoặc bật GitHub Pages: Settings → Pages → Deploy from a branch → `main` / root.

## Cấu trúc

| File | Nội dung |
|---|---|
| `index.html` | Giao diện và logic (flashcard, quiz, CVSS, router) |
| `data-sec.js` | Nội dung bảo mật |
| `data-ielts.js`, `data-ielts-more.js` | Từ vựng, Writing, Reading IELTS |
| `data-hsk.js` | Từ vựng HSK 4, đọc hiểu, hội thoại |
| `data-hsk-levels.js` | Từ vựng HSK 1, 2, 3, 5 |
| `audio-map.js`, `snd/*.js` | Âm thanh MP3 (base64) theo từng chủ đề |
