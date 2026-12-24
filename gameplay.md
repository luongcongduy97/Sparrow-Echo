# Lối chơi

**Vòng chơi:** bay 10 giây → thời gian quay lại → lượt vừa rồi thành tiếng vọng → chơi tiếp cùng nó. Qua màn khi đủ hạt về tổ **trong cùng một lượt 10 giây**.

## Luật
1. Đồng hồ chỉ chạy khi người chơi bắt đầu bấm. Trước đó được nhìn sân và tính.
2. Mỗi sẻ mang một hạt. Mang hạt thì bay chậm hơn gà.
3. Tới gần hạt bấm mổ để nhặt. Bay vào tổ thì hạt tự rơi vào.
4. Mổ khi không có hạt gần đó tạo tiếng kêu to. Đây là cách dụ gà.
5. Gà nghe theo độ ồn: đứng yên gần như im, bay thì vừa, mổ hụt thì rất to.
6. Gà đuổi con vừa gần vừa ồn nhất. Đuổi trộm đang mang hạt thì gà chạy nhanh hơn hẳn. Không nghe ai thì gà vội về chỗ canh.
7. Bị gà chạm vào: sẻ rơi hạt và ngồi chóng mặt tới hết lượt. Gà đứng đắc ý một lúc. Có thể cố ý hy sinh.
8. Trong vòng tròn tổ thì an toàn.
9. Tối đa 5 sẻ mỗi màn (4 tiếng vọng và người chơi).
10. Tiếng vọng lặp **thao tác**, không lặp kết quả. Nếu gà đổi hướng vì người chơi, tiếng vọng vẫn làm y như cũ và có thể bị bắt.

## Điều khiển
| | Máy tính | Điện thoại |
|---|---|---|
| Bay | WASD / mũi tên | Cần ảo bên trái |
| Mổ, nhặt, kêu | Space | Nút PECK |
| Làm lại lượt này | R | Nút RETRY |
| Kết thúc lượt sớm | Enter | Nút Done |
| Xóa sẻ cuối | Z | Nút Undo bird |
| Chơi lại màn | X | Nút Restart |
| Tắt tiếng | M | Nút Sound |

## 10 màn (kế hoạch)
| # | Tên | Dạy hoặc thử thách | Hạt |
|---|---|---|---|
| 1 | First Crumb | Bay, nhặt, về tổ. Gà ngủ. | 1 |
| 2 | Two of Me | Tiếng vọng dụ gà, mình lấy hạt. | 1 |
| 3 | Loud and Near | Tiếng kêu to thắng khoảng cách. | 2 |
| 4 | Hold the Door | Công tắc đầu tiên, cổng chỉ mở khi có sẻ đứng. | 1 |
| 5 | Door and Dinner | Cổng và gà cùng lúc. | 2 |
| 6 | Two Doors | Hai công tắc, hai cổng nối tiếp. | 2 |
| 7 | Hen House | Dụ gà vào chuồng rồi thả công tắc để nhốt. | 3 |
| 8 | On the Beat | Hai công tắc phải giữ cùng lúc. | 2 |
| 9 | Four Corners | Bốn sẻ, bốn việc, sát giờ. | 3 |
| 10 | The Party | Dùng tất cả. Gà thua và nhảy múa. | 4 |

Nếu chậm tiến độ thì bỏ màn 6, 8, 9. Cơ chế tiếng vọng và kiểm thử không cắt.

## Kỹ thuật mô phỏng
- 60 bước mỗi giây, mỗi lượt đúng 600 bước. Phần vẽ chỉ nội suy, không ảnh hưởng kết quả.
- Không dùng số ngẫu nhiên. Luật chơi chỉ dùng cộng, trừ, nhân, chia, căn bậc hai, nên mọi trình duyệt cho cùng kết quả.
- Mỗi bước ghi một số nguyên: hướng bay và nút mổ. Tiếng vọng phát lại đúng dãy số đó.
- Mỗi màn phải có một chuỗi thao tác chạy tự động chứng minh qua được.
- Từ màn 2, dùng máy tìm kiếm thử xem một sẻ có tự thắng được không. Nếu có thì sửa sân.
