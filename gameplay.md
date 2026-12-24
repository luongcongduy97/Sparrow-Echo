# Lối chơi

**Vòng chơi:** bay 20 giây → thời gian quay lại → lượt vừa rồi thành tiếng vọng → chơi tiếp cùng nó. Qua màn khi đủ hạt về tổ **trong cùng một lượt 20 giây**.

## Luật
1. Đồng hồ chỉ chạy khi người chơi bắt đầu bấm. Trước đó được nhìn sân và tính.
2. Mỗi lần một sẻ mang được một hạt. Mang hạt thì bay chậm hơn gà.
3. Tới gần hạt bấm mổ để nhặt. Bay vào tổ thì hạt tự rơi vào.
4. Mổ khi không có hạt gần đó tạo tiếng kêu to. Đây là cách dụ gà, và không làm sẻ chậm lại.
5. Gà nghe theo độ ồn: đứng yên gần như im, bay thì vừa, kêu thì rất to.
6. Gà đuổi con vừa gần vừa ồn nhất, biết đi vòng bụi cây. Đuổi con mang hạt thì chạy nhanh hơn. Không nghe ai thì vội về chỗ canh.
7. Gà ngủ (màn 1, 4, 6) chỉ tỉnh khi có tiếng kêu hoặc có sẻ bay sát bên.
8. Bị gà chạm vào: sẻ rơi hạt và ngồi chóng mặt tới hết lượt. Có thể cố ý hy sinh.
9. Trong vòng tròn tổ thì an toàn.
10. Cổng chỉ mở khi mọi công tắc cùng màu đang có sẻ đứng. Cổng đóng chặn cả sẻ lẫn gà.
11. Tối đa 5 sẻ mỗi màn (4 tiếng vọng và người chơi).
12. Tiếng vọng lặp **thao tác**, không lặp kết quả. Nếu gà đổi hướng vì người chơi, tiếng vọng vẫn làm y như cũ và có thể bị bắt.

## Độ khó
Game dành cho nhiều người chơi, nên lượt dài 20 giây và gà chậm: sẻ bay 4,4 đơn vị mỗi giây, mang hạt 3,2; gà đuổi 2,6, đuổi con mang hạt 3,5, đi về 2,4. Trong lời giải mẫu, sẻ cuối trễ ít nhất 4 giây vẫn thắng. Vì gà chậm nên sân màn 2 có hốc sâu, màn 3 và 7 cần thêm hạt, để một sẻ vẫn không tự làm hết được.

## Điều khiển
| | Máy tính | Điện thoại |
|---|---|---|
| Bay | WASD / mũi tên | Cần ảo bên trái |
| Mổ, nhặt, kêu | Space | Nút PECK |
| Làm lại lượt này | R | Nút RETRY |
| Kết thúc lượt sớm | Enter | Nút Done |
| Xóa sẻ cuối | Z | Nút Undo bird |
| Chơi lại màn | X | Nút Restart |
| Tạm dừng | Esc hoặc P | Nút Pause |
| Tắt tiếng | M | Trong Pause |

Rời cửa sổ thì game tự dừng. Pause có nút Skip level cho người bị kẹt và nút Graphics để đổi mức hình ảnh (Auto, Low, Medium, High). Tiến trình và số sẻ ít nhất mỗi màn được lưu trong máy. Màn hình Levels có nút Memories để đọc lại câu ký ức của các màn đã qua hoặc đã bỏ qua.

## 10 màn
| # | Tên | Dạy hoặc thử thách | Hạt | Sẻ trong lời giải mẫu |
|---|---|---|---|---|
| 1 | First Crumb | Bay, nhặt, về tổ. Gà ngủ. | 1 | 1 |
| 2 | Two of Me | Tiếng vọng dụ gà, mình lấy hạt. | 1 | 2 |
| 3 | Loud and Near | Tiếng kêu to thắng khoảng cách. | 3 | 3 |
| 4 | Hold the Door | Công tắc đầu tiên. Gà ngủ. | 1 | 2 |
| 5 | Door and Dinner | Cổng và gà cùng lúc. | 2 | 4 |
| 6 | Two Doors | Hai cổng nối tiếp, gà ngủ gần đó. | 2 | 4 |
| 7 | Hen House | Gọi gà vào chuồng rồi thả công tắc để nhốt. | 4 | 4 |
| 8 | On the Beat | Một cổng cần hai công tắc cùng lúc. | 2 | 5 |
| 9 | Four Corners | Công tắc mở góc đối diện. Một sẻ mang hai chuyến. | 3 | 5 |
| 10 | The Party | Dùng tất cả. Gà thua và nhảy múa. | 4 | 5 |

## Kỹ thuật mô phỏng
- 60 bước mỗi giây, mỗi lượt đúng 1200 bước. Phần vẽ, hiệu ứng và vật lý của khung cảnh chỉ đọc trạng thái, không ảnh hưởng kết quả.
- Không dùng số ngẫu nhiên. Luật chơi chỉ dùng cộng, trừ, nhân, chia, căn bậc hai, nên mọi trình duyệt cho cùng kết quả.
- Mỗi bước ghi một số nguyên: hướng bay và nút mổ. Tiếng vọng phát lại đúng dãy số đó.
- Mỗi màn phải có một chuỗi thao tác chạy tự động chứng minh qua được.
- Từ màn 2, dùng máy tìm kiếm thử xem một sẻ có tự thắng được không. Nếu có thì sửa sân.
