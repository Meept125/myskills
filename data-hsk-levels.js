// Từ vựng HSK theo cấp (HSK 2.0, 6 cấp). HSK 4 nằm trong data-hsk.js.
// Mỗi từ: [chữ Hán, pinyin, nghĩa, câu ví dụ, nghĩa câu ví dụ]
window.HSKL = {
  "HSK 1": {
    "Chào hỏi": [
      ["你好","nǐ hǎo","xin chào","你好，我叫小明。","Xin chào, tôi tên Tiểu Minh."],
      ["谢谢","xièxie","cảm ơn","谢谢你的帮忙。","Cảm ơn bạn đã giúp."],
      ["对不起","duìbuqǐ","xin lỗi","对不起，我来晚了。","Xin lỗi, tôi đến muộn."],
      ["再见","zàijiàn","tạm biệt","老师，再见！","Thầy ơi, tạm biệt!"],
      ["名字","míngzi","tên","你叫什么名字？","Bạn tên là gì?"],
      ["朋友","péngyou","bạn bè","他是我的好朋友。","Anh ấy là bạn tốt của tôi."],
      ["认识","rènshi","quen biết","很高兴认识你。","Rất vui được quen bạn."],
      ["医生","yīshēng","bác sĩ","我妈妈是医生。","Mẹ tôi là bác sĩ."]
    ],
    "Thời gian": [
      ["今天","jīntiān","hôm nay","今天星期五。","Hôm nay thứ Sáu."],
      ["明天","míngtiān","ngày mai","明天我们去北京。","Ngày mai chúng tôi đi Bắc Kinh."],
      ["昨天","zuótiān","hôm qua","昨天下雨了。","Hôm qua trời mưa."],
      ["现在","xiànzài","bây giờ","现在几点？","Bây giờ mấy giờ?"],
      ["点","diǎn","giờ","我八点去学校。","Tôi đi học lúc tám giờ."],
      ["星期","xīngqī","tuần, thứ","下个星期我很忙。","Tuần sau tôi rất bận."],
      ["岁","suì","tuổi","你今年多大？我二十岁。","Năm nay bạn bao nhiêu tuổi? Tôi hai mươi tuổi."],
      ["上午","shàngwǔ","buổi sáng","上午我在家学习。","Buổi sáng tôi học ở nhà."]
    ],
    "Gia đình và nhà": [
      ["爸爸","bàba","bố","我爸爸在医院工作。","Bố tôi làm việc ở bệnh viện."],
      ["妈妈","māma","mẹ","妈妈做的菜很好吃。","Món mẹ nấu rất ngon."],
      ["儿子","érzi","con trai","他儿子三岁了。","Con trai anh ấy ba tuổi rồi."],
      ["女儿","nǚ'ér","con gái","她有一个女儿。","Cô ấy có một con gái."],
      ["家","jiā","nhà, gia đình","我家有四口人。","Nhà tôi có bốn người."],
      ["桌子","zhuōzi","cái bàn","书在桌子上。","Sách ở trên bàn."],
      ["椅子","yǐzi","cái ghế","请坐这把椅子。","Mời ngồi ghế này."],
      ["电脑","diànnǎo","máy tính","我的电脑很新。","Máy tính của tôi rất mới."]
    ],
    "Ăn uống": [
      ["吃","chī","ăn","你想吃什么？","Bạn muốn ăn gì?"],
      ["喝","hē","uống","我喜欢喝茶。","Tôi thích uống trà."],
      ["米饭","mǐfàn","cơm","我要一碗米饭。","Tôi muốn một bát cơm."],
      ["水果","shuǐguǒ","hoa quả","多吃水果对身体好。","Ăn nhiều hoa quả tốt cho cơ thể."],
      ["苹果","píngguǒ","quả táo","这个苹果很大。","Quả táo này rất to."],
      ["菜","cài","món ăn, rau","这个菜叫什么？","Món này tên gì?"],
      ["饭馆","fànguǎn","quán ăn","学校旁边有一个饭馆。","Cạnh trường có một quán ăn."],
      ["杯子","bēizi","cái cốc","桌子上有三个杯子。","Trên bàn có ba cái cốc."]
    ],
    "Hằng ngày": [
      ["看","kàn","xem, nhìn","我喜欢看电影。","Tôi thích xem phim."],
      ["听","tīng","nghe","你听，外面下雨了。","Bạn nghe đi, ngoài trời mưa rồi."],
      ["写","xiě","viết","这个字怎么写？","Chữ này viết thế nào?"],
      ["读","dú","đọc","请读一下这个句子。","Hãy đọc câu này."],
      ["睡觉","shuìjiào","ngủ","我晚上十一点睡觉。","Tôi đi ngủ lúc mười một giờ tối."],
      ["工作","gōngzuò","làm việc, công việc","你在哪儿工作？","Bạn làm việc ở đâu?"],
      ["学习","xuéxí","học","我在学习汉语。","Tôi đang học tiếng Trung."],
      ["打电话","dǎ diànhuà","gọi điện thoại","晚上我给你打电话。","Tối tôi gọi điện cho bạn."]
    ],
    "Thời tiết và mua sắm": [
      ["天气","tiānqì","thời tiết","今天天气很好。","Hôm nay thời tiết rất đẹp."],
      ["下雨","xiàyǔ","mưa","明天会下雨吗？","Ngày mai có mưa không?"],
      ["冷","lěng","lạnh","北京的冬天很冷。","Mùa đông Bắc Kinh rất lạnh."],
      ["热","rè","nóng","今天太热了！","Hôm nay nóng quá!"],
      ["买","mǎi","mua","我想买一本书。","Tôi muốn mua một quyển sách."],
      ["钱","qián","tiền","这个多少钱？","Cái này bao nhiêu tiền?"],
      ["块","kuài","đồng (tệ)","一杯茶十块钱。","Một cốc trà mười tệ."],
      ["衣服","yīfu","quần áo","这件衣服很漂亮。","Bộ quần áo này rất đẹp."]
    ]
  },
  "HSK 2": {
    "Thể thao và giải trí": [
      ["运动","yùndòng","vận động, thể thao","你喜欢什么运动？","Bạn thích môn thể thao nào?"],
      ["跑步","pǎobù","chạy bộ","我每天早上跑步。","Sáng nào tôi cũng chạy bộ."],
      ["游泳","yóuyǒng","bơi","夏天我常去游泳。","Mùa hè tôi hay đi bơi."],
      ["踢足球","tī zúqiú","đá bóng","他们在操场踢足球。","Họ đang đá bóng ở sân."],
      ["唱歌","chànggē","hát","她唱歌唱得很好。","Cô ấy hát rất hay."],
      ["跳舞","tiàowǔ","nhảy múa","我们一起去跳舞吧。","Chúng ta cùng đi nhảy nhé."],
      ["旅游","lǚyóu","du lịch","我想去中国旅游。","Tôi muốn đi du lịch Trung Quốc."],
      ["打篮球","dǎ lánqiú","chơi bóng rổ","下午我们去打篮球。","Chiều nay chúng ta đi chơi bóng rổ."]
    ],
    "Mô tả": [
      ["快乐","kuàilè","vui vẻ","祝你生日快乐！","Chúc bạn sinh nhật vui vẻ!"],
      ["累","lèi","mệt","工作了一天，我很累。","Làm việc cả ngày, tôi rất mệt."],
      ["忙","máng","bận","这几天你忙吗？","Mấy hôm nay bạn có bận không?"],
      ["便宜","piányi","rẻ","这儿的水果很便宜。","Hoa quả ở đây rất rẻ."],
      ["贵","guì","đắt","这个手机太贵了。","Cái điện thoại này đắt quá."],
      ["远","yuǎn","xa","你家离公司远吗？","Nhà bạn có xa công ty không?"],
      ["近","jìn","gần","超市离这儿很近。","Siêu thị cách đây rất gần."],
      ["好吃","hǎochī","ngon","这家的面条很好吃。","Mì ở quán này rất ngon."]
    ],
    "Giao thông": [
      ["机场","jīchǎng","sân bay","我去机场接朋友。","Tôi ra sân bay đón bạn."],
      ["公共汽车","gōnggòng qìchē","xe buýt","我坐公共汽车上班。","Tôi đi làm bằng xe buýt."],
      ["火车站","huǒchēzhàn","ga tàu","火车站在哪儿？","Ga tàu ở đâu?"],
      ["路","lù","đường","这条路很长。","Con đường này rất dài."],
      ["离","lí","cách","学校离我家两公里。","Trường cách nhà tôi hai cây số."],
      ["走","zǒu","đi bộ, đi","我们走路去吧。","Chúng ta đi bộ đi."],
      ["送","sòng","đưa, tặng","我送你去车站。","Tôi đưa bạn ra bến xe."],
      ["船","chuán","thuyền","我们坐船去那个岛。","Chúng tôi đi thuyền ra hòn đảo đó."]
    ],
    "Cơ thể và sức khỏe": [
      ["身体","shēntǐ","cơ thể, sức khỏe","你身体怎么样？","Sức khỏe bạn thế nào?"],
      ["生病","shēngbìng","bị ốm","他生病了，今天没来。","Anh ấy bị ốm, hôm nay không đến."],
      ["药","yào","thuốc","这个药一天吃三次。","Thuốc này ngày uống ba lần."],
      ["眼睛","yǎnjing","mắt","她的眼睛很大。","Mắt cô ấy rất to."],
      ["休息","xiūxi","nghỉ ngơi","你累了，休息一下吧。","Bạn mệt rồi, nghỉ một chút đi."],
      ["起床","qǐchuáng","thức dậy","我每天六点起床。","Mỗi ngày tôi dậy lúc sáu giờ."],
      ["鸡蛋","jīdàn","trứng gà","早饭我吃了两个鸡蛋。","Bữa sáng tôi ăn hai quả trứng."],
      ["牛奶","niúnǎi","sữa bò","睡觉前喝一杯牛奶。","Uống một cốc sữa trước khi ngủ."]
    ],
    "Thời gian và kế hoạch": [
      ["已经","yǐjīng","đã","我已经吃饭了。","Tôi đã ăn cơm rồi."],
      ["时间","shíjiān","thời gian","你有时间吗？","Bạn có thời gian không?"],
      ["小时","xiǎoshí","tiếng (giờ đồng hồ)","我每天学习两个小时。","Mỗi ngày tôi học hai tiếng."],
      ["每","měi","mỗi","我每个周末都去爬山。","Cuối tuần nào tôi cũng đi leo núi."],
      ["早上","zǎoshang","buổi sáng sớm","早上好！","Chào buổi sáng!"],
      ["晚上","wǎnshang","buổi tối","晚上我们一起吃饭吧。","Tối nay mình cùng ăn cơm nhé."],
      ["生日","shēngrì","sinh nhật","今天是我的生日。","Hôm nay là sinh nhật tôi."],
      ["准备","zhǔnbèi","chuẩn bị","你准备好了吗？","Bạn chuẩn bị xong chưa?"]
    ],
    "Trường học và công việc": [
      ["考试","kǎoshì","thi, kỳ thi","下周有汉语考试。","Tuần sau có thi tiếng Trung."],
      ["问题","wèntí","câu hỏi, vấn đề","我可以问一个问题吗？","Tôi có thể hỏi một câu không?"],
      ["意思","yìsi","ý nghĩa","这个词是什么意思？","Từ này nghĩa là gì?"],
      ["懂","dǒng","hiểu","你听懂了吗？","Bạn nghe hiểu chưa?"],
      ["教室","jiàoshì","phòng học","教室里有很多学生。","Trong lớp có rất nhiều học sinh."],
      ["介绍","jièshào","giới thiệu","我来介绍一下。","Để tôi giới thiệu một chút."],
      ["帮助","bāngzhù","giúp đỡ","谢谢你的帮助。","Cảm ơn sự giúp đỡ của bạn."],
      ["公司","gōngsī","công ty","他在一家电脑公司工作。","Anh ấy làm ở một công ty máy tính."]
    ]
  },
  "HSK 3": {
    "Cuộc sống": [
      ["打扫","dǎsǎo","quét dọn","周末我打扫房间。","Cuối tuần tôi dọn phòng."],
      ["洗澡","xǐzǎo","tắm","我习惯晚上洗澡。","Tôi quen tắm buổi tối."],
      ["冰箱","bīngxiāng","tủ lạnh","冰箱里还有牛奶。","Trong tủ lạnh vẫn còn sữa."],
      ["空调","kōngtiáo","điều hòa","天太热了，开空调吧。","Trời nóng quá, bật điều hòa đi."],
      ["搬","bān","chuyển, dọn (nhà)","我们下个月搬家。","Tháng sau chúng tôi chuyển nhà."],
      ["邻居","línjū","hàng xóm","我的邻居很热情。","Hàng xóm của tôi rất nhiệt tình."],
      ["刷牙","shuāyá","đánh răng","睡觉前要刷牙。","Trước khi ngủ phải đánh răng."],
      ["照顾","zhàogù","chăm sóc","她在家照顾孩子。","Cô ấy ở nhà chăm con."]
    ],
    "Học tập và công việc": [
      ["会议","huìyì","cuộc họp","会议九点开始。","Cuộc họp bắt đầu lúc chín giờ."],
      ["经理","jīnglǐ","giám đốc, quản lý","经理今天不在办公室。","Hôm nay quản lý không ở văn phòng."],
      ["检查","jiǎnchá","kiểm tra","写完以后再检查一遍。","Viết xong thì kiểm tra lại một lượt."],
      ["完成","wánchéng","hoàn thành","我已经完成了作业。","Tôi đã làm xong bài tập."],
      ["解决","jiějué","giải quyết","这个问题很难解决。","Vấn đề này rất khó giải quyết."],
      ["努力","nǔlì","nỗ lực","只要努力，就会成功。","Chỉ cần cố gắng sẽ thành công."],
      ["作业","zuòyè","bài tập về nhà","今天的作业很多。","Bài tập hôm nay rất nhiều."],
      ["年级","niánjí","lớp, khối","我妹妹上三年级。","Em gái tôi học lớp ba."]
    ],
    "Cảm xúc và tính cách": [
      ["担心","dānxīn","lo lắng","别担心，我没事。","Đừng lo, tôi không sao."],
      ["生气","shēngqì","tức giận","你为什么生气？","Sao bạn giận?"],
      ["满意","mǎnyì","hài lòng","顾客对服务很满意。","Khách hàng rất hài lòng với dịch vụ."],
      ["着急","zháojí","sốt ruột","别着急，慢慢说。","Đừng sốt ruột, cứ nói từ từ."],
      ["害怕","hàipà","sợ","我害怕一个人走夜路。","Tôi sợ đi đường đêm một mình."],
      ["难过","nánguò","buồn","听到这个消息，她很难过。","Nghe tin này, cô ấy rất buồn."],
      ["认真","rènzhēn","chăm chỉ, nghiêm túc","他工作非常认真。","Anh ấy làm việc rất nghiêm túc."],
      ["聪明","cōngming","thông minh","这个孩子很聪明。","Đứa trẻ này rất thông minh."]
    ],
    "Thiên nhiên": [
      ["刮风","guāfēng","nổi gió","外面刮风了，多穿点儿。","Bên ngoài nổi gió rồi, mặc thêm áo vào."],
      ["太阳","tàiyáng","mặt trời","太阳出来了。","Mặt trời mọc rồi."],
      ["月亮","yuèliang","mặt trăng","今晚的月亮又大又圆。","Trăng tối nay vừa to vừa tròn."],
      ["季节","jìjié","mùa","你最喜欢哪个季节？","Bạn thích mùa nào nhất?"],
      ["动物","dòngwù","động vật","我喜欢小动物。","Tôi thích các con vật nhỏ."],
      ["熊猫","xióngmāo","gấu trúc","熊猫是中国的国宝。","Gấu trúc là quốc bảo của Trung Quốc."],
      ["河","hé","sông","这条河很干净。","Con sông này rất sạch."],
      ["草","cǎo","cỏ","请不要在草上走。","Xin đừng đi trên cỏ."]
    ],
    "Thành phố": [
      ["地铁","dìtiě","tàu điện ngầm","坐地铁比打车快。","Đi tàu điện ngầm nhanh hơn đi taxi."],
      ["银行","yínháng","ngân hàng","我去银行取钱。","Tôi đến ngân hàng rút tiền."],
      ["超市","chāoshì","siêu thị","超市晚上十点关门。","Siêu thị đóng cửa lúc mười giờ tối."],
      ["图书馆","túshūguǎn","thư viện","我常在图书馆看书。","Tôi hay đọc sách ở thư viện."],
      ["附近","fùjìn","gần đây, lân cận","附近有没有饭馆？","Gần đây có quán ăn nào không?"],
      ["街道","jiēdào","đường phố","这条街道很热闹。","Con phố này rất náo nhiệt."],
      ["迟到","chídào","đến muộn","对不起，我迟到了。","Xin lỗi, tôi đến muộn."],
      ["自行车","zìxíngchē","xe đạp","我骑自行车上学。","Tôi đi xe đạp đến trường."]
    ],
    "Từ nối và ngữ pháp": [
      ["虽然…但是","suīrán… dànshì","tuy… nhưng","虽然很累，但是我很高兴。","Tuy rất mệt nhưng tôi rất vui."],
      ["如果","rúguǒ","nếu","如果明天下雨，我们就不去了。","Nếu mai mưa thì chúng ta không đi nữa."],
      ["一边…一边","yìbiān… yìbiān","vừa… vừa","他一边吃饭一边看手机。","Anh ấy vừa ăn cơm vừa xem điện thoại."],
      ["只有…才","zhǐyǒu… cái","chỉ có… mới","只有多练习，才能说得好。","Chỉ có luyện nhiều mới nói giỏi được."],
      ["越来越","yuèláiyuè","càng ngày càng","天气越来越冷了。","Trời càng ngày càng lạnh."],
      ["为了","wèile","để, vì","为了身体健康，他每天运动。","Để khỏe mạnh, anh ấy tập thể dục mỗi ngày."],
      ["终于","zhōngyú","cuối cùng","我终于找到工作了。","Cuối cùng tôi đã tìm được việc."],
      ["突然","tūrán","đột nhiên","突然下起了大雨。","Đột nhiên trời đổ mưa to."]
    ]
  },
  "HSK 5": {
    "Kinh doanh": [
      ["合同","hétong","hợp đồng","双方已经签了合同。","Hai bên đã ký hợp đồng."],
      ["谈判","tánpàn","đàm phán","这次谈判进行得很顺利。","Cuộc đàm phán lần này diễn ra rất suôn sẻ."],
      ["利润","lìrùn","lợi nhuận","今年公司的利润增长了百分之二十。","Năm nay lợi nhuận công ty tăng 20%."],
      ["投资","tóuzī","đầu tư","他把钱投资在房地产上。","Anh ấy đầu tư tiền vào bất động sản."],
      ["竞争","jìngzhēng","cạnh tranh","这个行业竞争非常激烈。","Ngành này cạnh tranh rất khốc liệt."],
      ["效率","xiàolǜ","hiệu suất","新系统提高了工作效率。","Hệ thống mới nâng cao hiệu suất làm việc."],
      ["辞职","cízhí","từ chức, nghỉ việc","她上个月辞职了。","Tháng trước cô ấy đã nghỉ việc."],
      ["项目","xiàngmù","dự án","我负责这个项目的安全测试。","Tôi phụ trách kiểm thử bảo mật cho dự án này."]
    ],
    "Xã hội": [
      ["政策","zhèngcè","chính sách","政府出台了新的环保政策。","Chính phủ ban hành chính sách môi trường mới."],
      ["制度","zhìdù","chế độ, quy chế","公司的管理制度很严格。","Quy chế quản lý của công ty rất nghiêm."],
      ["权利","quánlì","quyền lợi","每个人都有受教育的权利。","Ai cũng có quyền được giáo dục."],
      ["义务","yìwù","nghĩa vụ","保护环境是每个公民的义务。","Bảo vệ môi trường là nghĩa vụ của mỗi công dân."],
      ["传统","chuántǒng","truyền thống","春节是中国最重要的传统节日。","Tết là lễ truyền thống quan trọng nhất của Trung Quốc."],
      ["现象","xiànxiàng","hiện tượng","这种现象在大城市很普遍。","Hiện tượng này rất phổ biến ở thành phố lớn."],
      ["措施","cuòshī","biện pháp","我们必须采取措施保护数据。","Chúng ta phải có biện pháp bảo vệ dữ liệu."],
      ["公平","gōngpíng","công bằng","这个决定对大家都很公平。","Quyết định này công bằng với mọi người."]
    ],
    "Công nghệ": [
      ["软件","ruǎnjiàn","phần mềm","请把软件更新到最新版本。","Hãy cập nhật phần mềm lên bản mới nhất."],
      ["硬件","yìngjiàn","phần cứng","电脑的硬件出了问题。","Phần cứng máy tính có vấn đề."],
      ["数据","shùjù","dữ liệu","这些数据需要加密保存。","Những dữ liệu này cần được mã hóa khi lưu."],
      ["系统","xìtǒng","hệ thống","系统存在一个严重的漏洞。","Hệ thống tồn tại một lỗ hổng nghiêm trọng."],
      ["程序","chéngxù","chương trình; thủ tục","他写了一个小程序来扫描端口。","Anh ấy viết một chương trình nhỏ để quét cổng."],
      ["设备","shèbèi","thiết bị","所有设备都要定期检查。","Tất cả thiết bị đều phải kiểm tra định kỳ."],
      ["病毒","bìngdú","virus","电脑中了病毒，文件都打不开了。","Máy tính bị nhiễm virus, không mở được file nào."],
      ["实验","shíyàn","thí nghiệm","这个实验失败了很多次。","Thí nghiệm này thất bại nhiều lần."]
    ],
    "Tính cách": [
      ["冷静","lěngjìng","bình tĩnh","遇到问题时要保持冷静。","Khi gặp vấn đề phải giữ bình tĩnh."],
      ["谦虚","qiānxū","khiêm tốn","他虽然很有能力，但是很谦虚。","Tuy rất có năng lực nhưng anh ấy rất khiêm tốn."],
      ["乐观","lèguān","lạc quan","她对未来很乐观。","Cô ấy rất lạc quan về tương lai."],
      ["悲观","bēiguān","bi quan","别那么悲观，事情会好起来的。","Đừng bi quan thế, mọi chuyện sẽ ổn thôi."],
      ["勇气","yǒngqì","dũng khí","说出真话需要勇气。","Nói thật cần có dũng khí."],
      ["犹豫","yóuyù","do dự","他犹豫了很久才做决定。","Anh ấy do dự rất lâu mới quyết định."],
      ["委屈","wěiqu","tủi thân, oan ức","被误会了，她觉得很委屈。","Bị hiểu lầm, cô ấy thấy rất tủi thân."],
      ["惭愧","cánkuì","hổ thẹn","没完成任务，我感到很惭愧。","Không hoàn thành nhiệm vụ, tôi thấy rất hổ thẹn."]
    ],
    "Đời sống": [
      ["疲劳","píláo","mệt mỏi","长时间看屏幕容易眼睛疲劳。","Nhìn màn hình lâu dễ mỏi mắt."],
      ["失眠","shīmián","mất ngủ","压力太大让他经常失眠。","Áp lực quá lớn khiến anh ấy thường mất ngủ."],
      ["健身","jiànshēn","tập thể hình","我每周去健身房三次。","Mỗi tuần tôi đến phòng gym ba lần."],
      ["治疗","zhìliáo","điều trị","经过治疗，他的病好多了。","Sau khi điều trị, bệnh anh ấy đỡ nhiều."],
      ["状态","zhuàngtài","trạng thái, phong độ","考试前要调整好状态。","Trước khi thi phải điều chỉnh tốt trạng thái."],
      ["平衡","pínghéng","cân bằng","要保持工作和生活的平衡。","Phải giữ cân bằng giữa công việc và cuộc sống."],
      ["日常","rìcháng","thường ngày","这些都是日常用品。","Đây đều là đồ dùng hằng ngày."],
      ["营业","yíngyè","kinh doanh, mở cửa","这家店二十四小时营业。","Cửa hàng này mở cửa 24 giờ."]
    ],
    "Từ nối nâng cao": [
      ["总之","zǒngzhī","tóm lại","总之，安全比速度更重要。","Tóm lại, an toàn quan trọng hơn tốc độ."],
      ["何况","hékuàng","huống chi","大人都搬不动，何况孩子呢？","Người lớn còn không khiêng nổi, huống chi trẻ con?"],
      ["不然","bùrán","nếu không thì","快走吧，不然要迟到了。","Đi nhanh lên, không thì muộn mất."],
      ["难怪","nánguài","thảo nào","原来他生病了，难怪没来上班。","Hóa ra anh ấy ốm, thảo nào không đi làm."],
      ["以及","yǐjí","cũng như, và","会议讨论了预算以及人员安排。","Cuộc họp bàn về ngân sách và việc sắp xếp nhân sự."],
      ["一旦","yídàn","một khi","密码一旦泄露，就要马上修改。","Một khi mật khẩu bị lộ thì phải đổi ngay."],
      ["毕竟","bìjìng","dù sao, rốt cuộc","别怪他，他毕竟是新来的。","Đừng trách cậu ấy, dù sao cậu ấy cũng mới đến."],
      ["反而","fǎn'ér","ngược lại, trái lại","吃了药，病反而更严重了。","Uống thuốc rồi, bệnh trái lại còn nặng hơn."]
    ]
  }
};
