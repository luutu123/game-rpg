# PROTOTYPE - NOT FOR PRODUCTION
# Chiến binh Sương Mù

## In your words
một action RPG trên web, player điều khiển một anh hùng chiến đấu với quái vật theo thời gian thực và nâng cấp kỹ năng và đồ của nhân vật. có các loại nhân vật như: mage, đấu sĩ, tanker, support, ... mỗi nhân vật sẽ có 1 hệ thớn phát triển sức mạnh riêng, có đồ và kỹ năng riêng cho từng nhân vật bản đồ đi ải thì dạng sương mù, dạng chương 1, các ải 1-2 1-3 đi ải nhận được đồ và kinh nghiệm, skill của nhân vật phải đủ level mới học được đồ của nhân vật có nâng cấp, và đủ level mới mặc được mỗi chương sẽ có boss, boss sẽ ra nhiều đồ hơn game có thể lực, đi ải sẽ mất thể lực
After play: 1 chương có nhiều ải, có bản đồ con để biết mình đang ở chương mấy hoặc vị trí ở đâu. quái chạm vào nhân vật sẽ bị mất máu, hay quái chạm vào nhân vật sẽ -1 máu
After play: nhân vật chạm quái sẽ mất máu như ví dụ sau: quái nhỏ sẽ mất ít máu hơn quái lớn và boss. sau khi hết quái chương 1 thì quái chương sau mới xuất hiện
After play: level theo account (không reset khi chuyển chapter), nhân vật tăng cấp khi cày. đi phó bản thì mất thể lực, không phải đi chương là hết thể lực. Fix: xóa quái cũ khi chuyển chapter, không chuyển chapter khi boss còn sống, hết thể lực gây thua.
After play: vào game không hiển thị trang bị. Level nhân vật tích lũy theo account, không reset khi chuyển chapter.
After play: có 2 skill cơ bản: 1 bị động (Sương mù bốc hơi: crit chance +25% khi máu dưới 50%) và 1 chủ động tùy nhân vật (mage: Băng hỏa damage ×5; tanker: Kích thác dame ×2; support: Bùa hồi máu 30% maxHp), bấm 1 để dùng, cooldown 5s.
After play: nhân vật trang bị được mũ, nón, nhẫn, vòng tay, quần áo; trang bị rơi ngẫu nhiên khi đánh chết quái vào kho, bấm vào nhân vật mở kho và chọn món đồ để mặc, cộng stat (máu, sát thương, tốc độ). Vào game (màn hình bắt đầu) không hiển thị trang bị. Level nhân vật tích lũy theo account, không reset khi chuyển chapter.

## Working title
Chiến binh Sương Mù

## Pitch
Một action RPG trên trình duyệt — điều khiển anh hùng chiến đấu real-time với quái vật, từng bước xây dựng sức mạnh riêng qua kỹ năng, đồ vật và hệ thống cấp độ.

## Genre
Action RPG

## Controls
Di chuyển bằng chuột, skill tự động dùng nhưng có time hồi (cooldown).

## Look and references
View: top-down *(provisional)*
Camera: theo nhân vật
Shapes: 2D pixel art, mỗi nhân vật và quái vật có hình bóng riêng
Palette: màu tối cho vùng sương mù; damage thường màu trắng; damage chí mạng màu đỏ; hiệu ứng nhấp nháy khi đánh trúng
Chi tiết ký hiệu: *(chưa nêu)*
Reference games: Diablo (hệ thống loot và rarity), Hades (action real-time, skill cooldown), Slay the Spire (hướng build, chọn điểm tiềm năng)

## First minute
Player xuất hiện ở vùng sương mù chương 1-1, di chuyển bằng chuột đến quái vật gần nhất, tấn công và nhận EXP đầu tiên. *(provisional)*

## Challenge
Rủi ro thật đầu tiên đến vào phút thứ 5; người chơi cảm thấy khó khăn và cần nâng cấp đồ khi chơi. Thua: máu về 0 hoặc hết thể lực.

## Features
- [x] Hệ thống nhân vật: mage, đấu sĩ, tanker, support — mỗi một hệ thớn phát triển riêng *(đoán)*
- [x] Hệ thống cấp độ: lên cấp bằng EXP, mở kỹ năng và điểm tiềm năng *(đoán)*
- [x] Hệ thống đồ vật: thu thập, nâng cấp, đủ cấp độ mới mặc được *(đoán)*
- [x] Bản đồ sương mù chia chương: 1-1, 1-2, 1-3… mỗi chương có boss *(đoán)*
- [ ] Hệ thống thể lực: đi ải tốn thể lực *(đoán)*
- [x] Công thức sát thương: (Công gốc + Vũ khí) × Hệ số kỹ năng - Giáp mục tiêu *(đoán)*
- [x] Loot boss: boss rơi nhiều đồ hơn quái thường *(đoán)*

*Features có thể phát triển sau.*

## Your systems
Cửa hàng bán vật phẩm: later
Chế tạo nâng cấp đồ: later

## Out of scope
Multiplayer, co-op, PvP, crafting phức tạp, hệ thống guild. *(đoán)*

## Avoid
*(trống)*

## Core loop
Dọn ải quái nhỏ → nhận EXP và vàng → lên cấp, mở kỹ năng và điểm tiềm năng → thu thập/nâng cấp đồ vật → đánh boss cuối chương → mở chương mới. *(đoán)*

## Build order
Vòng lặp chiến đấu cốt lõi → hệ thống cấp độ/kỹ năng → đồ vật/loot → bản đồ sương mù và chương → boss fight cuối cùng. *(đoán)*

## Intent
*(trống)*

## Kill condition
Không có lần chơi thử nào; muốn cảm thấy nhân vật mạnh rõ rệt sau mỗi lần nâng cấp. *(đoán)*

## Who it's for / what they feel
Người chơi RPG đơn người, phiên chơi ngắn (5–15 phút), muốn cảm thấy sức mạnh tăng dần qua cấp độ và món loot hiếm.

## Games you love / don't
Diablo (loot), Hades (action real-time), Slay the Spire (hướng build).