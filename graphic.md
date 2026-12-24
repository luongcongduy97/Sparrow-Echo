# Hình ảnh

**Phong cách:** mô hình đồ chơi trên bàn, buổi chiều cuối thu. Khối tròn, màu phẳng, bóng đổ mềm. Mọi hình đều dựng bằng code, không có ảnh.

## Bảng màu
| Dùng cho | Màu |
|---|---|
| Cỏ sáng / tối | `#9CBF5A` / `#7FA548` |
| Đất | `#D8A76A` |
| Hàng rào cây | `#2F6B4F` |
| Rào gỗ | `#F2E3C6` |
| Sparrow | `#8A5636` lưng, `#F6E6CC` bụng |
| Fat Hen | `#FFF3DF` thân, `#DE4337` mào, `#F2A03A` mỏ |
| Hạt | `#FFC933` |
| Chữ và nền bảng | `#2A2440` / `#FFF9EC` |

Công tắc và cổng: xanh ngọc `#2FD0BA` (một chấm), mận `#C2378A` (hai chấm).

Tiếng vọng theo thứ tự: xanh trời `#49B8FF`, tím `#A97BFF`, cam `#FF8A3D`, hồng `#FF6FB5`. Mỗi con có thêm **số** trên đầu để không phụ thuộc vào màu.

## Đọc được tình huống trong một cái nhìn
- Người chơi: đặc, có vòng trắng dưới chân. Tiếng vọng: trong mờ, có vòng màu.
- Đường bay cũ: chuỗi chấm mờ cùng màu tiếng vọng. Chấm sắp tới sáng hơn chấm đã qua.
- Vòng mờ quanh gà: phạm vi nghe thấy sẻ đang bay. Tiếng kêu to: vòng tròn lan ra.
- Công tắc nối với cổng của nó bằng một đường chấm. Có sẻ đứng thì công tắc lún xuống và đường chấm sáng lên.
- Gà ngủ: nhắm mắt, chữ Z bay lên, vòng nghe thu nhỏ.
- Gà đổi mục tiêu: dấu "!" trên đầu và chuỗi chấm đỏ nối tới con bị đuổi.

## Hoạt ảnh
- Sparrow: đập cánh khi bay, đáp xuống khi dừng, cúi đầu khi mổ, lảo đảo khi chóng mặt.
- Fat Hen: lạch bạch, xòe cánh khi đuổi, thở phập phồng khi canh. Màn cuối nhảy múa.
- Hết lượt: cả sân tua ngược 0,7 giây.
- Qua màn: lượt thắng phát lại phía sau bảng kết quả.

## Ánh sáng theo màn
Buổi chiều (1-3), nắng vàng (4-7), hoàng hôn có lồng đèn (8-9), buổi tối (10 và màn kết).

## Máy quay và giao diện
- Nhìn chéo từ trên xuống, thấy trọn sân, không cuộn. Máy dọc thì sân xoay 90 độ cho vừa.
- Chữ tròn, đậm, font có sẵn trong máy. Nút trên điện thoại tối thiểu 44 px.

## Kỹ thuật
- WebGL2 thuần, không thư viện. Vẽ gộp theo loại khối: dưới 40 lệnh vẽ và khoảng 150 nghìn tam giác mỗi khung hình.
- Một bản đồ bóng. Độ phân giải tối đa 2x, tự giảm khi máy chậm.
- Không nhấp nháy mạnh. Máy bật "giảm chuyển động" thì bỏ rung và tua ngược.
- Máy không có WebGL2 thì hiện thông báo rõ ràng thay vì màn hình trống.
