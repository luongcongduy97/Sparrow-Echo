# Hình ảnh

**Phong cách:** mô hình đồ chơi thủ công trên bàn, buổi chiều cuối thu. Dáng tròn, dễ thương, nhưng nhìn gần có chi tiết thật: lông xếp lớp, vân gỗ, rơm, lá. Bóng đổ mềm. Mọi hình đều dựng bằng code, không có ảnh.

## Bảng màu
| Dùng cho | Màu |
|---|---|
| Cỏ sáng / tối | `#9CBF5A` / `#7FA548` |
| Đất | `#D8A76A` |
| Hàng rào cây | `#2F6B4F` |
| Rào gỗ | `#F2E3C6` |
| Sparrow | nâu hạt dẻ trên đầu, lưng nâu vằn đen, má trắng có đốm đen, họng đen, bụng kem (chim sẻ cây) |
| Fat Hen | kem viền mật ong trên từng lông, `#DE4337` mào, `#F2A03A` mỏ và chân, má hồng |
| Hạt | `#FFC933` |
| Chữ và nền bảng | `#2A2440` / `#FFF9EC` |

Công tắc và cổng: xanh ngọc `#2FD0BA` (một chấm), mận `#C2378A` (hai chấm).

Tiếng vọng theo thứ tự: xanh trời `#49B8FF`, tím `#A97BFF`, cam `#FF8A3D`, hồng `#FF6FB5`. Mỗi con có thêm **số** trên đầu để không phụ thuộc vào màu.

## Model
- **Sẻ và gà:** thân, cổ, đầu là một lớp da liền khối, cắt ra từ trường khoảng cách (SDF). Bộ lông được tô theo từng điểm ảnh nên nhìn gần vẫn nét. Cổ uốn mềm quanh một khớp.
- **Cánh và đuôi:** từng chiếc lông là một tấm cong riêng. Mỗi chiếc có hai chỗ: gập sát sườn và xòe ra khi bay.
- **Mắt:** có tròng, con ngươi, đốm sáng và mí. Mí khép khi ngủ, chớp khi đứng, xếch xuống khi gà giận.
- **Tổ và ổ gà:** đan từ hơn một trăm cọng que và rơm. **Bụi cây và tán cây:** lõi tối phủ hàng trăm lá nhỏ.
- **Đồ vật:** cổng ván có bản lề, công tắc tráng men trong vòng đá, kiện rơm buộc dây, bàn tiệc khăn ca-rô có bánh kem và bánh nướng, chuồng gà lợp ngói có chong chóng gió, hàng rào cọc trắng, đèn lồng giấy, bí ngô, nấm, hoa dại.
- Góc khuất được tính sẵn vào màu của từng đỉnh khi mở game, mất khoảng 0,3 giây.
- Hoa, sỏi, lá rụng chỉ để trang trí và luôn chừa chỗ quanh hạt, công tắc, tổ.

## Đọc được tình huống trong một cái nhìn
- Người chơi: đặc, có vòng trắng dưới chân. Tiếng vọng: trong mờ, có vòng màu.
- Đường bay cũ: chuỗi chấm mờ cùng màu tiếng vọng. Chấm sắp tới sáng hơn chấm đã qua.
- Vòng mờ quanh gà: phạm vi nghe thấy sẻ đang bay. Tiếng kêu to: vòng tròn lan ra.
- Công tắc nối với cổng của nó bằng một đường chấm. Có sẻ đứng thì công tắc lún xuống và đường chấm sáng lên.
- Gà ngủ: nhắm mắt, chữ Z bay lên, vòng nghe thu nhỏ.
- Gà đổi mục tiêu: dấu "!" trên đầu và chuỗi chấm đỏ nối tới con bị đuổi.

## Hoạt ảnh
- Sparrow: xòe cánh và đuôi khi bay, gập lại khi đáp, ngó nghiêng khi đứng, cúi đầu khi mổ, há mỏ khi kêu, lảo đảo dưới vòng sao khi chóng mặt. Bị bắt thì lông bay tung.
- Fat Hen: lạch bạch, vươn cổ xòe cánh khi đuổi, thở phập phồng khi canh, rụt cổ xù lông khi ngủ. Màn cuối đội mũ tiệc và nhảy múa cùng bầy sẻ.
- Hết lượt: cả sân tua ngược 0,7 giây.
- Qua màn: lượt thắng phát lại phía sau bảng kết quả.

## Ánh sáng theo màn
Buổi chiều (1-3), nắng vàng (4-7), hoàng hôn có lồng đèn (8-9), buổi tối (10 và màn kết).

## Máy quay và giao diện
- Nhìn chéo từ trên xuống, thấy trọn sân, không cuộn. Máy dọc thì sân xoay 90 độ cho vừa.
- Chữ tròn, đậm, font có sẵn trong máy. Nút trên điện thoại tối thiểu 44 px.

## Kỹ thuật
- WebGL2 thuần, không thư viện. Vẽ gộp theo loại khối: dưới 80 lệnh vẽ và dưới 450 nghìn tam giác mỗi khung hình, kể cả khi đủ năm sẻ.
- Bóng của cảnh tĩnh vẽ một lần rồi chép lại, mỗi khung hình chỉ vẽ thêm bóng của sẻ, gà, cổng và hạt. Vật nằm ngoài khung nhìn thì không trồng.
- Độ phân giải tối đa 2x, tự giảm khi máy chậm.
- Không nhấp nháy mạnh. Máy bật "giảm chuyển động" thì bỏ rung và tua ngược.
- Máy không có WebGL2 thì hiện thông báo rõ ràng thay vì màn hình trống.
