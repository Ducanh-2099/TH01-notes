# TH01 – GIAO DIỆN ỨNG DỤNG GHI CHÚ ĐA MÀN HÌNH

## 1. Giới thiệu

Xây dựng ứng dụng ghi chú NoteApp bằng React Native và Expo.

Ứng dụng gồm 3 màn hình chính, cho phép người dùng nhập, hiển thị danh sách và xem chi tiết ghi chú.

## 2. Chức năng

- Hiển thị danh sách ghi chú.
- Thêm ghi chú mới.
- Xem nội dung chi tiết.
- Chỉnh sửa ghi chú.
- Điều hướng giữa 3 màn hình.
- Sử dụng component tái sử dụng.
- Giao diện đơn giản, phù hợp với màn hình điện thoại.

## 3. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- React Hooks (useState, useEffect)
- FlatList
- StyleSheet

## 4. Cấu trúc thư mục

```text
TH01/
├── App.js
├── components/
│   ├── Header.js
│   ├── NoteItem.js
│   └── ActionButton.js
├── screens/
│   ├── HomeScreen.js
│   ├── DetailScreen.js
│   └── FormScreen.js
└── README.md
```

## 5. Các màn hình

### Màn hình danh sách

Hiển thị danh sách ghi chú và nút thêm ghi chú mới.

### Màn hình chi tiết

Hiển thị tiêu đề, nội dung và nút chỉnh sửa ghi chú.

### Màn hình biểu mẫu

Cho phép nhập tiêu đề, nội dung và lưu ghi chú.

## 6. Component tái sử dụng

- Header: Hiển thị tiêu đề màn hình.
- NoteItem: Hiển thị từng ghi chú.
- ActionButton: Nút thao tác dùng chung.

## 7. Cách chạy ứng dụng

Cài đặt thư viện và chạy dự án:

```bash
npm install
npx expo start
```

Quét mã QR bằng Expo Go để chạy ứng dụng trên điện thoại.


## 9. Hình ảnh minh chứng

### Danh sách ghi chú

<img width="869" height="1883" alt="image" src="https://github.com/user-attachments/assets/17e72515-e274-4ea3-905a-880311af3f01" />

### Chi tiết ghi chú

<img width="869" height="1883" alt="image" src="https://github.com/user-attachments/assets/1e1907da-64e4-4831-9ded-600fc84dfad2" />

### Biểu mẫu nhập ghi chú

<img width="869" height="1883" alt="image" src="https://github.com/user-attachments/assets/d82dada5-acd7-40ee-97a7-9e9076345b02" />
