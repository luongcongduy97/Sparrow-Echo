# Hình ảnh

**Phong cách:** mô hình đồ chơi trên bàn, buổi chiều cuối thu. Khối tròn, màu ấm, bóng đổ mềm, cỏ và lá thật dày, phía xa mờ nhẹ như chụp cận cảnh. Mọi hình đều dựng bằng code, không có ảnh.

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
- Vòng mờ quanh gà: phạm vi nghe thấy sẻ đang bay, ngả đỏ khi gà đang đuổi. Tiếng kêu to: ba vòng tròn lan ra, cỏ rạp theo.
- Công tắc nối với cổng của nó bằng một đường chấm. Có sẻ đứng thì công tắc lún xuống, phát sáng, và xung sáng chạy dọc đường chấm tới cổng.
- Gà ngủ: nhắm mắt, chữ Z bay lên, vòng nghe thu nhỏ.
- Gà đổi mục tiêu: dấu "!" trên đầu và chuỗi mũi tên đỏ chạy tới con bị đuổi.
- Đang mang hạt: vòng tổ chuyển vàng và co nhịp vào trong, ba chim non trong tổ há mỏ đòi ăn.
- Mọi dấu trên mặt sân được kéo nhẹ về phía mắt khi vẽ, nên cỏ không bao giờ che mất.

## Hoạt ảnh
Mọi khớp là một lò xo giảm chấn đuổi theo mục tiêu (hàm `spr`, bước ẩn nên ổn định ở mọi tốc độ khung hình). Phần hình chỉ đọc kết quả mô phỏng, không bao giờ ghi ngược lại.

- **Sparrow:** nghiêng thân khi rẽ, chúi khi tăng tốc, ngửa khi hãm, nén người khi cất và hạ cánh. Đầu quay trước thân và giữ thăng bằng, dưới đất thì liếc nhanh rồi đứng yên, gà tới gần thì nhìn gà. Mỗi cánh có 7 lông bay đi từ thế gập sang thế xòe, bàn cánh trễ hơn cánh tay. Đuôi xòe khi rẽ và hãm. Mỏ mở khi kêu. Hạt đung đưa theo gia tốc.
- **Fat Hen:** đầu đứng yên trên mặt đất rồi lao tới sau mỗi bước, chân chạm đất không trượt. Mào và yếm rung trễ. Đuổi thì chúi người, xòe cánh, bụi tung theo bước chân. Tỉnh giấc thì bật nhảy rụng lông. Bắt được thì ngửa cổ cười. Màn cuối nhảy múa.
- **Chim non** ở vành tổ: vươn cổ há mỏ khi hạt tới gần, nhảy lên khi hạt về.
- **Chuông đồng** cạnh tổ: con lắc thật, rung mỗi giây trong 3 giây cuối và lắc mạnh khi thời gian quay lại.
- Vào màn: rào, bụi cây và cỏ mọc lên theo làn sóng từ tổ ra. Hết lượt: cả sân tua ngược 0,7 giây. Qua màn: lượt thắng phát lại phía sau bảng kết quả, đủ cả hiệu ứng.

## Vật lý của khung cảnh
- **Cỏ:** lưới lò xo 0,25 đơn vị một ô. Chim quạt gió, gà giẫm, tiếng kêu lan sóng; cỏ bật quá thẳng đứng rồi mới dừng.
- **Lá, lông, hoa giấy:** tấm mỏng rơi chậm khi nằm ngang, trượt khi nghiêng, nên chao lượn. Nằm yên trên cỏ cho tới khi có gì thổi bay.
- **Gió:** một trường gió chung cho cỏ, lá cây, lồng đèn, cờ, bóng bay và chong chóng trên chuồng.
- **Ao:** gợn sóng, vân nước và lá súng. Bướm né khi có ai tới gần.
- **Hạt sáng, bụi, nốt nhạc, tim:** vòng 720 chỗ, mỗi hạt chỉ ghi một lần rồi card đồ họa tự tính chuyển động.

## Ánh sáng theo màn
Buổi chiều (1-3), nắng vàng (4-7 và màn hình chính), hoàng hôn có lồng đèn (8-9), buổi tối (10 và màn kết).

Mỗi buổi có hướng nắng, màu trời, sương xa và tông màu riêng. Bóng mây trôi qua sân, bóng lá lay động ở rìa. Từ hoàng hôn có tối đa 12 đèn điểm: lồng đèn, nến, công tắc, cổng, tổ, người chơi. Ban ngày có phấn hoa, sau hoàng hôn có đom đóm.

## Máy quay và giao diện
- Nhìn chéo từ trên xuống, thấy trọn sân, không cuộn. Máy dọc thì sân xoay 90 độ cho vừa.
- Máy quay lướt vào khi mở màn, ngả rất nhẹ theo người chơi và chuột, tiến gần khi thắng, rung ngắn khi bị bắt.
- Chuyển cảnh bằng một vòng tròn khép lại rồi mở ra. Nút, bảng và số đếm bật nảy nhẹ.
- Chữ tròn, đậm, font có sẵn trong máy. Nút trên điện thoại tối thiểu 44 px.

## Kỹ thuật
- WebGL2 thuần, không thư viện. Các lượt vẽ: bóng đổ, sân (HDR, khử răng cưa), bóng tiếp xúc, quầng sáng, hoàn thiện màu. Dưới 120 lệnh vẽ mỗi khung hình.
- Máy không vẽ được HDR thì tự chuyển sang màu 8 bit.
- Không nhấp nháy mạnh. Máy bật "giảm chuyển động" thì bỏ rung, tua ngược, lướt máy quay, và bớt hạt.
- Máy không có WebGL2 thì hiện thông báo rõ ràng thay vì màn hình trống.

| Mức | Lá cỏ | Bản đồ bóng | Bóng tiếp xúc | Mờ xa, tia nắng | Tam giác (màn 10, tính cả bóng) |
|---|---|---|---|---|---|
| Cao | 46 nghìn | 2048 | có | có | khoảng 550 nghìn |
| Vừa | 26 nghìn | 1536 | không | có | khoảng 470 nghìn |
| Thấp | 11 nghìn | 1024 | không | không | khoảng 390 nghìn |

Mặc định là Auto: bắt đầu ở Cao (màn hình cảm ứng thì Vừa), chỉ hạ mức rồi hạ độ phân giải khi việc đó thật sự làm máy nhanh hơn. Người chơi đổi được bằng nút Graphics trong Pause.
