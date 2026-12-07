# Trả lời bài N2

| Lần chạy `npm test` | Tests | Pass | Fail |
|---|---:|---:|---:|
| Trước khi sửa `package.json` | 0 | 0 | 0 |
| Sau khi sửa `package.json`, trước khi sửa `src/render.js` | 4 | 3 | 1 |
| Sau khi sửa `src/render.js` | 4 | 4 | 0 |

Lệnh ban đầu tìm các tệp `*.spec.js`, trong khi dự án có ba tệp `.test.js`.
Sau khi sửa lệnh để Node tìm được các tệp test, test tiêu đề báo lỗi vì
`renderTitle` gọi `overdue(tasks)` và bỏ sót tham số `now`.
Truyền `now` vào `overdue(tasks, now)` giúp cả 4 test chạy qua.

Câu “không có test nào lỗi” đúng theo bộ đếm `fail 0`. Tuy nhiên,
`tests 0` cho thấy chưa có test nào được thực thi, nên kết quả đó chưa
xác nhận tiêu đề hoạt động đúng. Cần kiểm tra số test đã chạy trước,
rồi mới đối chiếu số test qua và số test lỗi.