# Dự án Quản lý Sinh viên đăng ký môn học

Dự án này được xây dựng bằng framework Node.js và kết nối với cơ sở dữ liệu MySQL trên nền tảng Cloud (Aiven).

## 1. Công nghệ sử dụng
- **Backend:** Node.js, Express.js
- **Database:** MySQL (Cloud Aiven)
- **Công cụ test:** Postman / Thunder Client

## 2. Cấu trúc cơ sở dữ liệu
Dự án sử dụng file SQL `STUDENTREG.sql` bao gồm các bảng:
- STUDENT: Quản lý thông tin sinh viên.
- TUTOR: Quản lý giảng viên hướng dẫn.
- MODULES: Danh sách môn học.
- STUDENT_ENROLEMENT: Quản lý đăng ký môn học.

## 3. Các chức năng CRUD đã thực hiện (Đối tượng STUDENT)
- **GET /students**: Lấy danh sách toàn bộ sinh viên.
- **POST /students**: Thêm một sinh viên mới vào hệ thống.
- **PUT /students/:id**: Cập nhật thông tin sinh viên.
- **DELETE /students/:id**: Xóa sinh viên khỏi hệ thống.

## 4. Hướng dẫn chạy dự án
1. Clone dự án về máy.
2. Chạy lệnh `npm install` để cài đặt thư viện.
3. Cấu hình thông tin Database trong file `.env`.
4. Chạy ứng dụng bằng lệnh: `node app.js`.
