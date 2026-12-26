/* Kho nội dung: lời chúc, thơ, câu đối, thông điệp hái lộc. */
window.Tet = window.Tet || {};

Tet.data = {
  wishCategories: [
    { id: 'all', label: 'Tất cả', to: 'Lời chúc Tết' },
    { id: 'giadinh', label: 'Gia đình', to: 'Dành cho gia đình, ông bà, cha mẹ' },
    { id: 'banbe', label: 'Bạn bè', to: 'Dành cho bạn bè' },
    { id: 'nguoiyeu', label: 'Người yêu', to: 'Dành cho người yêu' },
    { id: 'thayco', label: 'Thầy cô', to: 'Dành cho thầy cô' },
    { id: 'dongnghiep', label: 'Đồng nghiệp', to: 'Dành cho đồng nghiệp' },
    { id: 'doitac', label: 'Đối tác', to: 'Dành cho đối tác, khách hàng' },
    { id: 'haihuoc', label: 'Hài hước', to: 'Lời chúc hài hước, dí dỏm' },
    { id: 'ngangon', label: 'Ngắn gọn', to: 'Ngắn gọn mà ý nghĩa' }
  ],

  wishes: {
    giadinh: [
      'Con kính chúc ông bà, cha mẹ một năm mới sức khỏe dồi dào, tâm an, trí sáng. Cả nhà sum vầy, tiếng cười rộn rã khắp gian nhà ngày Tết.',
      'Xuân này con chúc cha mẹ luôn mạnh khỏe, bình an. Công ơn sinh thành con nguyện báo đáp, để mỗi mùa xuân của cha mẹ đều ấm áp và đủ đầy.',
      'Chúc ông bà tuổi cao phúc lớn, con cháu đề huề. Mong năm mới mâm cơm luôn đầy tiếng cười, nhà nhà ấm áp yêu thương.',
      'Mẹ ơi, Tết này con chúc mẹ thật nhiều niềm vui và thật ít những lo toan. Mẹ cứ xinh đẹp, khỏe mạnh để con còn được nũng nịu mẹ thật lâu.',
      'Ba ơi, năm mới con chúc ba vững vàng như núi, ấm áp như nắng xuân. Con luôn tự hào vì là con của ba.',
      'Chúc gia đình mình một năm mới an khang, thịnh vượng, vạn sự như ý. Dù đi đâu, làm gì, Tết đến con vẫn muốn trở về với vòng tay đoàn viên.',
      'Kính chúc ông bà nội ngoại trường thọ, an lạc. Con cháu xin hứa sẽ ngoan ngoãn, học giỏi, làm ăn tấn tới để ông bà luôn mát lòng mát dạ.',
      'Chúc cả nhà năm mới: cha mẹ khỏe, anh chị em thuận hòa, con cháu hiếu thảo. Gia đình mình mãi là bến đỗ bình yên nhất.'
    ],
    banbe: [
      'Chúc năm mới bình an,\nGia đình hạnh phúc, ngập tràn niềm vui.\nTiền vào như nước bạn ơi,\nCông danh sự nghiệp rạng ngời tương lai.',
      'Xuân sang chúc bạn phát tài,\nAn khang, thịnh vượng, tương lai sáng ngời.\nNụ cười luôn nở trên môi,\nVạn điều may mắn, cuộc đời an vui.',
      'Cảm ơn bạn đã đồng hành cùng mình qua bao mùa xuân. Năm mới mong tình bạn mình thêm bền, thêm đẹp; chúc bạn gặp thật nhiều may mắn và niềm vui.',
      'Năm cũ qua đi mang theo muộn phiền, năm mới đến rồi bạn hiền cứ cười! Chúc bạn khỏe, giàu và bình yên mãi.',
      'Chúc bạn năm mới mọi dự định đều thành hiện thực, những điều ước đều có hồi đáp. Hẹn bạn một ly cà phê đầu xuân nhé!',
      'Dù bận rộn thế nào, mình vẫn nhớ chúc bạn: năm mới nhiều sức khỏe, nhiều bạn tốt, nhiều chuyến đi và thật nhiều khoảnh khắc đáng nhớ.',
      'Gửi người bạn thân yêu: chúc cậu năm mới luôn tự tin, rực rỡ như hoa mai đầu xuân. Mình luôn ở đây mỗi khi cậu cần.'
    ],
    nguoiyeu: [
      'Em là món quà đẹp nhất của anh trong năm cũ, và anh muốn em là mùa xuân của anh trong mọi năm sau. Chúc em năm mới thật hạnh phúc!',
      'Năm mới, em chúc anh bình an, thành công và luôn nhớ rằng phía sau anh luôn có em. Mình cùng nhau đi qua thêm thật nhiều mùa hoa nở nhé.',
      'Tết này, điều anh mong nhất không phải tiền tài hay danh vọng, mà là được cùng em đón thêm thật nhiều mùa xuân nữa. Yêu em!',
      'Chúc em năm mới xinh đẹp hơn, vui vẻ hơn và… yêu anh nhiều hơn một chút nữa nhé.',
      'Xuân đến rồi, hoa mai đã nở. Em cũng đã nở thành nụ cười trong lòng anh từ lâu. Chúc người thương năm mới ngọt ngào như mứt Tết.',
      'Cảm ơn anh đã nắm tay em đi qua một năm đầy kỷ niệm. Năm mới mong chúng mình cùng khỏe mạnh, cùng cố gắng, cùng yêu thương.',
      'Mỗi mùa xuân anh đều ước một điều: có em bên cạnh. Chúc em năm mới bình yên, và để anh được là người che chở cho em.'
    ],
    thayco: [
      'Kính chúc thầy cô năm mới sức khỏe dồi dào, hạnh phúc viên mãn. Em xin cảm ơn thầy cô đã luôn tận tâm dìu dắt, gieo mầm tri thức cho chúng em.',
      'Xuân về, em kính chúc cô một năm mới tràn đầy niềm vui, mãi giữ ngọn lửa nhiệt huyết với nghề. Học trò xin hứa sẽ chăm ngoan, học giỏi!',
      'Một ngày làm thầy, cả đời là thầy. Tết này em kính chúc thầy an khang, thịnh vượng, mong những mầm xanh thầy gieo luôn đơm hoa kết trái.',
      'Chúc thầy cô năm mới thật nhiều sức khỏe, ít những đêm chấm bài thức khuya, và thật nhiều học trò ngoan, thành đạt luôn nhớ về thầy cô.',
      'Cảm ơn cô đã là người lái đò thầm lặng. Xuân này kính chúc cô bình an, ấm êm hạnh phúc bên gia đình.',
      'Nhân dịp năm mới, con xin gửi đến thầy cô lời tri ân sâu sắc. Chúc thầy cô vạn sự như ý, công tác tốt, sống vui, sống khỏe.',
      'Dù đã rời xa mái trường, con vẫn luôn nhớ lời thầy dạy. Năm mới kính chúc thầy sức khỏe dồi dào, an nhiên và hạnh phúc.'
    ],
    dongnghiep: [
      'Chúc anh chị em đồng nghiệp một năm mới hanh thông: dự án suôn sẻ, doanh số tăng vọt, thu nhập khởi sắc, và luôn có những đồng đội đáng tin cậy bên cạnh.',
      'Cảm ơn team đã cùng nhau vượt qua mọi deadline! Năm mới chúc mọi người sức khỏe, thăng tiến, và tăng lương thật “mạnh tay”.',
      'Chúc đồng nghiệp thân mến năm mới an khang, thịnh vượng, việc nhà êm ấm, việc công thuận lợi. Mong chúng ta tiếp tục đồng hành thật vui.',
      'Năm mới chúc bạn: ít họp, nhiều thưởng, ít stress, nhiều niềm vui. Công việc cứ đến, tiền cứ về, bình an cứ ở lại.',
      'Chúc cả phòng một năm mới gắn kết, tỏa sáng và đạt mọi mục tiêu đề ra. Cùng nhau chinh phục những đỉnh cao mới nhé!',
      'Cảm ơn bạn vì sự hỗ trợ nhiệt tình trong năm qua. Chúc bạn năm mới sức khỏe, thành công và luôn giữ nụ cười rạng rỡ.',
      'Tết đến, chúc mọi người nghỉ lễ thật trọn vẹn, đoàn tụ gia đình, nạp đầy năng lượng để quay lại làm việc thật hiệu quả!'
    ],
    doitac: [
      'Kính chúc Quý đối tác năm mới An Khang – Thịnh Vượng – Phát Triển bền vững. Trân trọng cảm ơn sự tin tưởng và đồng hành trong thời gian qua.',
      'Nhân dịp xuân mới, xin gửi đến Quý khách hàng lời chúc sức khỏe, hạnh phúc và thành công. Mong tiếp tục nhận được sự ủng hộ của Quý khách trong năm tới.',
      'Chúc Quý đối tác một năm mới vạn sự như ý, kinh doanh thuận lợi, lợi nhuận tăng trưởng. Kính mong hai bên tiếp tục hợp tác bền chặt, cùng thắng lợi.',
      'Xuân mới sang, chúc Quý công ty đón nhận thật nhiều cơ hội, gặt hái thật nhiều thành công. Xin cảm ơn sự hợp tác chân thành.',
      'Trân trọng kính chúc Quý khách và gia đình một năm mới bình an, sung túc. Cảm ơn Quý khách đã đặt niềm tin và đồng hành cùng chúng tôi.',
      'Chúc đối tác thân mến năm mới “Tấn Tài – Tấn Lộc”, dự án nào cũng thành công, hợp đồng nào cũng như ý.',
      'Kính chúc Quý đối tác dồi dào sức khỏe, gia đạo bình an, sự nghiệp vững bước tiến xa. Chúng tôi mong năm mới tiếp tục sát cánh cùng Quý vị.'
    ],
    haihuoc: [
      'Chúc bạn năm mới tiền vào như nước sông Hồng, tiền ra nhỏ giọt như vòi nước mùa đông. Ví luôn nặng, lòng luôn nhẹ, tiền đến mỏi tay, vui đến mỏi miệng!',
      'Chúc bạn năm nay: sáng dậy thấy sếp nghỉ việc, trưa ăn không tăng cân, tối ngủ không nhớ deadline, cuối tháng tài khoản không… bay màu!',
      'Năm mới chúc bạn đẹp hơn tấm hình chụp trên Facebook, giàu hơn số dư bạn tưởng tượng, và hạnh phúc hơn cả lời chúc này!',
      'Chúc bạn Tết này lì xì nhận không hết, tiền mừng tuổi cất không kịp. Còn lì xì phải phát đi thì… cứ để năm sau tính nhé!',
      'Họ hàng hỏi: “Bao giờ cưới? Lương bao nhiêu?” Chúc bạn năm nay trả lời mọi câu hỏi bằng một nụ cười thật tươi và một màn đổi chủ đề thật nhanh!',
      'Chúc bạn năm mới: việc nhẹ lương cao, đi xa không mệt, ăn không béo, ngủ không muộn, yêu không đau, tiêu mãi không hết tiền!',
      'Năm cũ mình chọn “tiết kiệm”. Năm mới mình xin chọn “phát tài”. Chúc cả hai chúng ta một năm vừa giàu, vừa khỏe, vừa vui!'
    ],
    ngangon: [
      'Vạn sự như ý, an khang thịnh vượng!',
      'Xuân mới bình an, năm mới hạnh phúc.',
      'Tiền vào như nước, phúc lộc đầy nhà!',
      'Sức khỏe dồi dào, vạn sự hanh thông.',
      'Năm mới rạng ngời, đời vui như Tết.',
      'Tân niên cát tường, gia đình an lạc.',
      'Cung chúc tân xuân, phúc lộc song toàn!',
      'Một năm an yên, mười hai tháng niềm vui.'
    ]
  },

  poemTabs: [
    { id: 'giadinh', label: 'Gia đình' },
    { id: 'banbe', label: 'Bạn bè' },
    { id: 'nguoiyeu', label: 'Người yêu' },
    { id: 'vuinhon', label: 'Vui nhộn' },
    { id: 'tailoc', label: 'Tài lộc – Công danh – Sức khỏe' }
  ],

  poems: {
    giadinh: [
      { title: 'Xuân đoàn viên', seal: '春', lines: ['Xuân về gõ cửa muôn nhà,', 'Mẹ cha khỏe mạnh, cháu bà thảo ngoan.', 'Bánh chưng xanh thắm, nồng nàn,', 'Đoàn viên ấm cúng, bình an cả nhà.'] },
      { title: 'Kính chúc mẹ cha', seal: '福', lines: ['Con xin kính chúc mẹ cha,', 'Tuổi cao phúc lớn, nhà ta bình yên.', 'Công ơn con nhớ triền miên,', 'Xuân này sum họp, đoàn viên trọn nhà.'] },
      { title: 'Ông bà phúc thọ', seal: '壽', lines: ['Ông bà thọ tựa núi non xanh,', 'Con cháu quây quần đón Tết lành.', 'Mai vàng nở rộ đầy sân ngõ,', 'Phúc lộc đầy nhà, hiếu đạo thành.'] }
    ],
    banbe: [
      { title: 'Gửi bạn hiền', seal: '友', lines: ['Xuân sang gửi bạn đôi lời,', 'Chúc người bạn quý muôn nơi an lành.', 'Tình bạn bền chặt trong xanh,', 'Gặp nhau là Tết, ngọt lành tình thân.'] },
      { title: 'Bạn ơi, Tết đến', seal: '春', lines: ['Tết đến bạn ơi nhớ nhắn tin,', 'Gửi đi lời chúc ngập chân tình.', 'Công danh thuận lợi, tiền rủng rỉnh,', 'Cạn chén mừng xuân, bạn với mình.'] },
      { title: 'Chén rượu đầu xuân', seal: '福', lines: ['Xuân về cạn chén cùng nhau,', 'Bạn bè muôn thuở trước sau vẫn đầy.', 'Chúc nhau phúc lộc đong đầy,', 'Tình xuân ấm mãi, tháng ngày bên nhau.'] }
    ],
    nguoiyeu: [
      { title: 'Xuân yêu thương', seal: '愛', lines: ['Xuân sang anh chỉ ước mong,', 'Cùng em chung bước, ấm lòng bên nhau.', 'Tình ta xanh mãi về sau,', 'Xuân này anh hứa trước sau một lòng.'] },
      { title: 'Tết có em', seal: '春', lines: ['Tết này có em, Tết thêm vui,', 'Nắng xuân tươi hơn bởi nụ cười.', 'Chúc em năm mới nhiều may mắn,', 'Có anh bên cạnh, trọn đời vui.'] },
      { title: 'Em như hoa mai', seal: '福', lines: ['Em như mai nở sớm đầu năm,', 'Rạng rỡ lòng anh mỗi bước chân.', 'Tết này xin chúc em hạnh phúc,', 'Bên anh ta đón vạn mùa xuân.'] }
    ],
    vuinhon: [
      { title: 'Lì xì phải dày', seal: '祿', lines: ['Tết đến lì xì phải thật dày,', 'Năm nay bạn chớ giấu trong tay.', 'Chúc bạn tiền vào như nước lũ,', 'Tiền ra thì phải chậm như mây.'] },
      { title: 'Dân văn phòng', seal: '福', lines: ['Xuân sang chúc bạn thật nhiều,', 'Lương tăng, thưởng Tết, sếp yêu cả ngày.', 'Việc khó có người làm thay,', 'Tiền thì ngập ví, ngủ say tới trưa.'] },
      { title: 'Ăn Tết thả ga', seal: '春', lines: ['Tết ăn bánh mứt thả ga,', 'Chúc bạn ăn thỏa, chẳng mà lên cân.', 'Ăn xong không có ngại ngần,', 'Xuân sang tiền đầy, vui xuân vẹn toàn.'] }
    ],
    tailoc: [
      { title: 'Tài lộc', seal: '祿', lines: ['Xuân sang tài lộc đến đầy nhà,', 'Buôn bán hanh thông, lợi nở hoa.', 'Tiền bạc vào như dòng nước chảy,', 'Giàu sang phú quý mãi bao la.'] },
      { title: 'Công danh', seal: '福', lines: ['Năm mới công danh rạng rỡ ngời,', 'Con đường sự nghiệp rộng thênh thơi.', 'Thăng tiến từng ngày, diều gặp gió,', 'Thành công vang dội khắp muôn nơi.'] },
      { title: 'Sức khỏe', seal: '壽', lines: ['Chúc bạn sức khỏe dồi dào,', 'Tinh thần sảng khoái, ngọt ngào niềm vui.', 'Sớm hôm khỏe mạnh tươi vui,', 'Năm này khỏe mạnh, vui tươi cả nhà.'] }
    ]
  },

  couplets: [
    { hoanh: 'Vạn sự như ý', glyph: '春', glyphName: 'Chữ Xuân', left: 'Tân niên vạn sự đều như ý', right: 'Xuân đến trăm điều đều cát tường', meaning: 'Năm mới muôn việc như ý, xuân sang trăm điều tốt lành.' },
    { hoanh: 'Tam đa hội tụ', glyph: '福', glyphName: 'Chữ Phúc', left: 'Phúc lộc thọ tam tinh cùng hội tụ', right: 'Mai lan cúc trúc tứ quý bình an', meaning: 'Ba vì sao Phúc – Lộc – Thọ cùng tụ hội, bốn mùa mai lan cúc trúc đều bình an.' },
    { hoanh: 'Gia đạo hưng long', glyph: '壽', glyphName: 'Chữ Thọ', left: 'Gia đình hạnh phúc xuân thêm thọ', right: 'Con cháu thành tài Tết vạn vui', meaning: 'Nhà êm ấm hạnh phúc, xuân về thêm tuổi thọ; con cháu thành đạt, Tết đến vạn niềm vui.' },
    { hoanh: 'Xuân an khang', glyph: '安', glyphName: 'Chữ An', left: 'Đón xuân sang nhà nhà no ấm', right: 'Mừng Tết đến người người hạnh phúc', meaning: 'Xuân sang nhà nào cũng no ấm, Tết đến người người đều hạnh phúc.' },
    { hoanh: 'Phát tài phát lộc', glyph: '祿', glyphName: 'Chữ Lộc', left: 'Xuân sang phát tài phát lộc', right: 'Tết đến thêm phúc thêm thọ', meaning: 'Xuân về tài lộc dồi dào, Tết đến phúc thọ đủ đầy.' }
  ],

  lixiCategories: {
    suckhoe: { label: 'Sức khỏe', messages: [
      'Một năm khỏe như vâm: ăn ngon, ngủ yên, tinh thần phơi phới.',
      'Lộc xuân đến cửa: sức khỏe dồi dào, bệnh tật lui xa, người người mạnh khỏe.',
      'Hãy uống đủ nước, ngủ đủ giấc và cười thật nhiều. Sức khỏe sẽ là món lộc lớn nhất của bạn năm nay.',
      'Bước chân vững vàng, tâm hồn thư thái: bạn sẽ có một năm đầy năng lượng.',
      'Cả nhà bạn năm nay không ai ốm vặt, ai cũng hồng hào, rạng rỡ như hoa đào đầu xuân.',
      'Sức khỏe là vàng, và năm nay bạn sẽ có cả một kho vàng!'
    ] },
    tinhduyen: { label: 'Tình duyên', messages: [
      'Lộc tình duyên: người thương đang tìm đến bạn, chỉ cần bạn mở lòng.',
      'Hoa đào nở, duyên lành đến. Năm nay trái tim bạn sẽ ngập tràn yêu thương.',
      'Người đang yêu càng thêm gắn bó. Người chưa yêu coi chừng sắp gặp “định mệnh” ở một phiên chợ hoa đấy!',
      'Hạnh phúc không ở đâu xa, nó nằm trong những cái nắm tay của bạn năm nay.',
      'Duyên lành gõ cửa đầu năm. Mở cửa ra, bạn sẽ bất ngờ.',
      'Tình yêu năm nay ngọt như mứt gừng, ấm như nồi bánh chưng đêm giao thừa.'
    ] },
    hoctap: { label: 'Học tập', messages: [
      'Lộc học tập: điểm cao, thi đỗ, kiến thức vào đầu như nước chảy.',
      'Bạn sẽ học nhanh hiểu sâu, thầy cô quý mến, bạn bè nể phục. Chỉ cần chăm chỉ thêm một chút nữa!',
      'Cánh cửa trường mơ ước đang rộng mở. Hãy tự tin bước vào!',
      'Năm nay bạn sẽ khám phá một niềm đam mê mới, và nó sẽ dẫn bạn đi thật xa.',
      'Chăm chỉ là hạt giống, thành công là quả ngọt. Mùa xuân này, hạt giống bạn gieo bắt đầu nảy mầm.',
      'Chúc bạn thi đâu đỗ đó, học gì giỏi nấy, bài nào cũng “trúng tủ”!'
    ] },
    congviec: { label: 'Công việc', messages: [
      'Lộc công việc: thăng tiến vững vàng, đồng nghiệp quý mến, sếp tin tưởng.',
      'Một cơ hội lớn sắp đến. Hãy sẵn sàng, bạn sẽ làm được!',
      'Dự án suôn sẻ, hợp đồng liên tiếp, công việc năm nay thuận buồm xuôi gió.',
      'Sự nỗ lực của bạn sẽ được ghi nhận xứng đáng. Năm nay là năm bạn tỏa sáng.',
      'Công việc hanh thông, thu nhập tăng, và còn có thời gian đi du lịch nữa!',
      'Khởi nghiệp đầu xuân, mở hàng đắt khách. Cửa rộng, lộc nhiều!'
    ] },
    tailoc: { label: 'Tài lộc', messages: [
      'Lộc tài lộc: tiền vào như nước, vàng vào như mưa!',
      'Quý nhân phù trợ, tiền bạc rủng rỉnh. Năm nay bạn sẽ có một khoản thu bất ngờ.',
      'Tiền bạc đến từ sự chăm chỉ và may mắn. Năm nay cả hai đều đứng về phía bạn.',
      'Buôn may bán đắt, làm đâu thắng đó. Ví luôn đầy, két luôn nặng.',
      'Thần Tài gõ cửa, mở ra thấy lộc đầy nhà. Chúc bạn phát tài phát lộc!',
      'Tiền đến như thác, tiêu có chừng mực, tài sản tăng trưởng vững vàng cả năm.'
    ] }
  },

  zodiac: [
    { chi: 'Tý', animal: 'Chuột', emoji: '🐭' },
    { chi: 'Sửu', animal: 'Trâu', emoji: '🐂' },
    { chi: 'Dần', animal: 'Hổ', emoji: '🐅' },
    { chi: 'Mão', animal: 'Mèo', emoji: '🐈' },
    { chi: 'Thìn', animal: 'Rồng', emoji: '🐉' },
    { chi: 'Tỵ', animal: 'Rắn', emoji: '🐍' },
    { chi: 'Ngọ', animal: 'Ngựa', emoji: '🐎' },
    { chi: 'Mùi', animal: 'Dê', emoji: '🐐' },
    { chi: 'Thân', animal: 'Khỉ', emoji: '🐒' },
    { chi: 'Dậu', animal: 'Gà', emoji: '🐓' },
    { chi: 'Tuất', animal: 'Chó', emoji: '🐕' },
    { chi: 'Hợi', animal: 'Lợn', emoji: '🐖' }
  ]
};
