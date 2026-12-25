# TH03 – ỨNG DỤNG QUẢN LÝ CÔNG VIỆC

## 1. Thông tin sinh viên

- Họ và tên: Nguyễn Quốc Huy
- Lớp: CNTT18A
- Bài thực hành: TH03 – Quản lý công việc
- Công nghệ: React Native, Expo, SQLite

## 2. Giới thiệu

Ứng dụng quản lý công việc giúp người dùng tạo và quản lý danh sách công việc hằng ngày.

## 3. Chức năng chính

- Thêm nhiều công việc.
- Hiển thị danh sách công việc.
- Tìm kiếm theo tên hoặc mô tả.
- Chỉnh sửa công việc.
- Xóa công việc.
- Đánh dấu hoàn thành.
- Lưu dữ liệu trên thiết bị bằng SQLite.

## 4. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- Expo SQLite
- LocalStorage (hỗ trợ chạy trên Web)

## 5. Cấu trúc thư mục

```text
TH03_ReactNative/
├── App.js
├── src/
│   ├── database/
│   │   └── database.js
│   └── components/
│       └── TaskItem.js
└── README.md
```

## 6. Cài đặt và chạy chương trình

Cài đặt thư viện:

```bash
npm install
npx expo install expo-sqlite
```

Chạy trên Web:

```bash
npx expo start --web
```

Chạy trên điện thoại:

```bash
npx expo start --tunnel
```

Mở Expo Go và quét mã QR để sử dụng ứng dụng.

## 7. Kiểm thử

- Thêm nhiều công việc khác nhau.
- Kiểm tra chức năng tìm kiếm.
- Kiểm tra chỉnh sửa và xóa công việc.
- Kiểm tra đánh dấu hoàn thành.
- Kiểm tra dữ liệu sau khi tải lại ứng dụng.

## 8. Hình ảnh minh họa

### Giao diện chính
<img width="1571" height="790" alt="image" src="https://github.com/user-attachments/assets/3c14dc16-6c3e-434a-b721-34f1cb37766e" />


### Chức năng thêm công việc
<img width="1584" height="508" alt="image" src="https://github.com/user-attachments/assets/6da55f65-582c-46ac-a82d-ee6bd4c2010e" />


### Chức năng tìm kiếm
<img width="1568" height="400" alt="image" src="https://github.com/user-attachments/assets/4f2fbbc3-9458-4a84-8b49-de6d3fd179a5" />

### Chạy trên điện thoại
<img width="302" height="652" alt="image" src="https://github.com/user-attachments/assets/6ca17c7d-df1b-4320-b8a8-55fdc1997d86" />



### Chức năng sửa và xóa
![Sửa và xóa](images/sua-xoa.png)
