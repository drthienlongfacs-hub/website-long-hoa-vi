/* ═══════════════════════════════════════════════════
   LONG HOA VĨ — Thiết Bị Khoan Đá Chuyên Dụng
   Interactive B2B E-Commerce Platform v3
   Advanced Search, Dual Filters, Multi-Catalog Browser
   ═══════════════════════════════════════════════════ */

// ═══ PRODUCT DATABASE ═══
const BASE_PRODUCTS = [
    // ─── Búa khoan, Mũi khoan, Phụ kiện DTH ───
    { id:'dth-hammer', cat:'Búa Khoan', brand:'Long Hoa Vĩ', title:'Búa Khoan Ngầm DTH', img:'product_images/page_05.webp', badge:'Chủ lực',
      desc:'Búa khoan áp lực cao/trung/thấp: DHD, COP, QL, SD, Mission, CIR. Phục vụ khai mỏ, khoan giếng, xây dựng thủy điện.',
      specs:['7–25 bar','55–260mm','4.5–210 kg'], pressure:['low','medium','high'], apps:['mining','well','construction','exploration'],
      images:['product_images/page_05.webp','product_images/page_05.webp','product_images/page_07.webp','product_images/page_09.webp'],
      models:'CIR68/70/80/90/110, DHD340/340A/350/360/380, SD5/6/8/10/12, QL40/50/60/80, COP44/54/64, BR1/2/3',
      detail:'Búa khoan ngầm DTH hoạt động bằng khí nén, búa đặt ngay trên mũi khoan tại đáy hố. Truyền năng lượng trực tiếp vào đá, giảm hao tổn, tăng tốc độ khoan.\n\n• Áp thấp (CIR): 7–17 bar — khoan giếng, khoan nông\n• Áp trung bình (BR/Mission): 10–21 bar — xây dựng, neo đất\n• Áp cao (DHD/SD/QL/COP): 17–25 bar — khai mỏ, khoan sâu',
      specDetail:[{l:'Dải áp suất',v:'7–25 bar'},{l:'ĐK ngoài',v:'55–260mm'},{l:'ĐK lỗ khoan',v:'58–381mm'},{l:'Kết nối ren',v:'CIR / API 2⅜"–6" / Remet / Metzke'},{l:'Trọng lượng',v:'4.5–210 kg'},{l:'Dòng sản phẩm',v:'CIR, DHD, SD, QL, COP, Mission, BR'}] },

    { id:'dth-bit', cat:'Mũi Khoan', brand:'Long Hoa Vĩ', title:'Mũi Khoan Ngầm DTH', img:'product_images/page_35.webp', badge:'Bền bỉ',
      desc:'Mũi khoan áp lực thấp/trung/cao. Mặt phẳng & lồi. Nút hợp kim cacbua vonfram cao cấp chống mài mòn mạnh.',
      specs:['50–400mm','Có nhiều màu sơn bảo vệ hoặc không sơn','Nút cacbua WC'], pressure:['low','medium','high'], apps:['mining','well','construction'],
      images:['product_images/page_35.webp','product_images/page_36.webp','product_images/page_37.webp','product_images/page_39.webp'],
      models:'CIR50/60/65/70/80/90/110/150/170, BR1/2/3, COP/DHD, QL40–80, SD5–12',
      detail:'Mũi khoan DTH gắn nút hợp kim cacbua vonfram (tungsten carbide) với độ cứng và khả năng chống mài mòn cao.\n\n• Áp thấp (CIR): ĐK 50–400mm\n• Áp trung bình (BR): ĐK 64–105mm\n• Áp cao (COP/DHD/QL/SD): ĐK 105–381mm\n\nMặt phẳng (flat face) hoặc mặt lồi (convex face) tùy loại đá.',
      specDetail:[{l:'Đường kính',v:'50–400mm'},{l:'Loại mặt',v:'Phẳng / Lồi'},{l:'Nút hợp kim',v:'Cacbua vonfram (WC)'},{l:'Hoàn thiện bề mặt',v:'Nhiều màu sơn bảo vệ (Xanh, Đỏ, Vàng, Đen) hoặc thép thô mộc không sơn'},{l:'Số rãnh xả phoi',v:'4–16 rãnh'}] },

    { id:'drill-pipe', cat:'Phụ Kiện', brand:'Long Hoa Vĩ', title:'Cần Khoan DTH', img:'product_images/page_47.webp', badge:'',
      desc:'Cần khoan ren API chuẩn quốc tế, thép hợp kim đúc chịu lực va đập xoắn cực tốt. Chiều dài 1–6m.',
      specs:['API 2⅜"–4½"','1–6m dài','Ren REG/IF'], pressure:['low','medium','high'], apps:['mining','well','construction','exploration'],
      images:['product_images/page_47.webp','product_images/page_48.webp','product_images/page_49.webp'],
      models:'API 2⅜" REG/IF, API 3½" REG/IF, API 4½" REG, Remet 3.5"–5", Metzke 4"–5"',
      detail:'Cần khoan DTH truyền lực xoay và khí nén từ máy khoan đến búa khoan tại đáy hố.\n\n• Ren API REG (Regular) và IF (Internal Flush)\n• Chiều dài: 1000–6000mm\n• Thép hợp kim rỗng, xử lý nhiệt tinh vi toàn bộ cần\n• Thiết kế mặt khóa tháo lắp nhanh',
      specDetail:[{l:'Loại ren',v:'API REG / API IF / Remet / Metzke'},{l:'ĐK ngoài',v:'57–114mm'},{l:'ĐK trong',v:'38–76mm'},{l:'Chiều dài',v:'1000–6000mm'},{l:'Vật liệu',v:'Thép hợp kim tôi nhiệt'}] },

    { id:'rc-hammer', cat:'Búa Khoan', brand:'Long Hoa Vĩ', title:'Búa Tuần Hoàn Ngược RC', img:'product_images/page_31.webp', badge:'Thăm dò',
      desc:'Búa khoan lấy mẫu địa tầng tuần hoàn ngược. Độ sâu cao, bảo đảm mẫu không nhiễm bẩn địa tầng bên ngoài.',
      specs:['4"–5.5" cỡ búa','200–500 PSI','Ren Remet/Metzke'], pressure:['high'], apps:['exploration'],
      images:['product_images/page_31.webp','product_images/page_32.webp','product_images/page_33.webp'],
      models:'RE 004, RE 542, RE 543, RE 545, PR 52, PR 54R',
      detail:'Búa RC thu hồi mẫu qua ống trong bằng luồng khí nén ngược chiều, đảm bảo mẫu không bị nhiễm bẩn.\n\n• Mẫu khoan sạch, đại diện địa chất chính xác 100%\n• Thu hồi liên tục, không cần dừng chu kỳ khoan\n• Phù hợp thăm dò sâu hàng trăm mét',
      specDetail:[{l:'Kích thước búa',v:'4"–5.5"'},{l:'Chiều dài',v:'1191–1294mm'},{l:'Trọng lượng',v:'52–81 kg'},{l:'Áp suất khí',v:'200–500 PSI'},{l:'Ren kết nối',v:'Remet / Metzke'}] },

    { id:'casing-tool', cat:'Phụ Kiện', brand:'Long Hoa Vĩ', title:'Dụng Cụ Khoan Ống Chống', img:'product_images/page_40.webp', badge:'',
      desc:'Khoan đồng tâm/lệch tâm luồn ống chống. Giải pháp khoan qua địa tầng sạt lở, bùn cát chảy.',
      specs:['Đồng/Lệch tâm','89–324mm ống','DHD3.5–112'], pressure:['high'], apps:['well','construction'],
      images:['product_images/page_40.webp','product_images/page_41.webp','product_images/page_42.webp'],
      models:'Đồng tâm DHD3.5/DHD340, Lệch tâm (ODEX) DHD350/360, Ring Bit + Casing Shoe',
      detail:'Khoan và lắp ống chống đồng thời. Đồng tâm (concentric) hoặc lệch tâm (eccentric/ODEX).\n\nPhụ kiện gồm: ống chống bảo vệ hố, đế ống chống (casing shoe), vòng định vị (ring bit), khóa định vị chuyên dụng.',
      specDetail:[{l:'Kiểu hệ thống',v:'Đồng tâm / Lệch tâm (ODEX)'},{l:'Tương thích búa',v:'DHD3.5–DHD112'},{l:'ĐK ống chống',v:'89–324mm'},{l:'Ứng dụng địa chất',v:'Đất yếu, cát chảy, sạt lở mạnh'}] },

    { id:'adapter', cat:'Phụ Kiện', brand:'Long Hoa Vĩ', title:'Đầu Nối Chuyển Đổi', img:'product_images/page_50.webp', badge:'',
      desc:'Đầu nối ren API chuẩn: Box-Pin, Box-Box, Pin-Pin. Gia công CNC chính xác tuyệt đối.',
      specs:['API 2⅜"–4½"','Box/Pin ren','CNC nguyên khối'], pressure:['low','medium','high'], apps:['mining','well','construction','exploration'],
      images:['product_images/page_50.webp','product_images/page_51.webp'],
      models:'Box–Pin, Box–Box, Pin–Pin: 2⅜"×2⅜", 2⅜"×3½", 3½"×3½", 3½"×4½", API REG↔IF, API↔Remet/Metzke',
      detail:'Đầu nối chuyển đổi kết nối giữa các thiết bị có kích thước ren khác nhau.\n\n• Box–Pin (Trong–Ngoài): Phổ biến nhất\n• Box–Box (Trong–Trong): Nối 2 thiết bị ren ngoài\n• Pin–Pin (Ngoài–Ngoài): Nối 2 thiết bị ren trong\n\nGia công CNC, thép hợp kim, ren API chuẩn quốc tế.',
      specDetail:[{l:'Kiểu nối',v:'Box-Pin / Box-Box / Pin-Pin'},{l:'Quy cách ren',v:'2⅜"–4½" API REG/IF'},{l:'Vật liệu chế tạo',v:'Thép hợp kim xử lý nhiệt'},{l:'Mặt bản dẹt dập khóa',v:'65–120mm'}] },

    { id:'tapered-tool', cat:'Mũi Khoan', brand:'Long Hoa Vĩ', title:'Dụng Cụ Khoan Côn', img:'product_images/page_55.webp', badge:'',
      desc:'Mũi khoan côn 7°/11°/12° nút hợp kim & chữ thập. Cần khoan côn lục giác H22 cao cấp.',
      specs:['Góc 7°/11°/12°','Sơn bảo vệ hoặc thép thô mộc không sơn','Cần H22 tôi cứng'], pressure:['low','medium'], apps:['construction'],
      images:['product_images/page_53.webp','product_images/page_54.webp','product_images/page_55.webp'],
      models:'Mũi côn 7°/11°/12° chữ thập 28–40mm, Mũi côn nút 34–45mm, Cần H22: 610–8000mm',
      detail:'Dụng cụ khoan côn cho lỗ nhỏ (dưới 50mm) trong xây dựng, khai thác đá khối, neo giữ đất đá.\n\n• Mũi khoan côn: kiểu chữ thập (cross) hoặc kiểu nút (button)\n• Cần khoan côn H22: thân lục giác rỗng 22mm\n• Ưu điểm: trọng lượng nhẹ, tháo lắp thủ công nhanh, phù hợp máy cầm tay',
      specDetail:[{l:'Góc côn liên kết',v:'7° / 11° / 12°'},{l:'Loại mũi khoan',v:'Chữ thập / Nút hợp kim'},{l:'Đường kính mũi',v:'28–45mm'},{l:'Thân cần khoan',v:'Lục giác H22, rỗng giữa, 610–8000mm'},{l:'Hoàn thiện bề mặt',v:'Có nhiều màu sơn bảo vệ (Xanh, Đỏ, Vàng, Đen) hoặc thép thô mộc không sơn'}] },

    // ─── Khoan ren, Hầm lò, Thủy lực ───
    { id:'rhl-thread-bit', cat:'Mũi Khoan', brand:'PULANKA', title:'Mũi Khoan Ren Cao Cấp', img:'catalog_ren_ham_lo/page_04.webp', badge:'Hợp kim R32/T38',
      desc:'Mũi khoan ren bán cầu và nút đạn R22, R25, R32, T38, T45, T51. Thích hợp cho khoan hầm mỏ lộ thiên & thủy điện.',
      specs:['Ren R22–T51', 'Có sơn bảo vệ hoặc thép thô mộc không sơn', 'Nút cầu / Nút đạn'], pressure:['medium', 'high'], apps:['mining', 'construction'],
      images:['catalog_ren_ham_lo/page_04.webp', 'catalog_ren_ham_lo/page_05.webp', 'catalog_ren_ham_lo/page_06.webp'],
      models:'Ren R22, Ren R25, Ren R28, Ren R32, Ren R35, Ren T38, Ren T45, Ren T51, Ren GT60',
      detail:'Mũi khoan ren được sản xuất bằng thép hợp kim chịu lực hàng đầu thế giới kết hợp với các nút hợp kim Cacbua Vonfram siêu cứng.\n\n• Ren nhỏ (R22–R32): ĐK 38–76mm, thích hợp khoan đá mỏ vừa, hầm lò nhỏ\n• Ren lớn (T38–T51): ĐK 76–127mm, chuyên dụng cho búa khoan thủy lực công suất lớn, khoan đá cứng lộ thiên.',
      specDetail:[{l:'Chuẩn ren',v:'R22, R25, R32, T38, T45, T51, GT60'},{l:'Đường kính',v:'38–127mm'},{l:'Hoàn thiện bề mặt',v:'Có nhiều màu sơn phủ bảo vệ (Xanh, Đỏ, Vàng, Đen) hoặc thép thô mộc không sơn'},{l:'Kiểu mặt',v:'Flat face / Drop center'}] },

    { id:'rhl-shank-adapter', cat:'Phụ Kiện', brand:'PULANKA', title:'Chuôi Búa Thủy Lực (Shank Adapter)', img:'catalog_ren_ham_lo/page_08.webp', badge:'Chính xác CNC',
      desc:'Chuôi búa thủy lực tương thích Atlas Copco (Cop1838), Sandvik, Furukawa, Ingersoll Rand, Montabert. Tôi nhiệt chống xoắn cực tốt.',
      specs:['Thép tôi chịu mỏi', 'Ren & Côn ≤ 0.02mm', 'Atlas Copco/Sandvik'], pressure:['high'], apps:['mining', 'construction'],
      images:['catalog_ren_ham_lo/page_08.webp', 'catalog_ren_ham_lo/page_09.webp', 'catalog_ren_ham_lo/page_10.webp'],
      models:'Atlas Copco (COP1838, COP1238), Sandvik (HLX5), Furukawa (HD712, HD715), Montabert (HC150), Ingersoll Rand',
      detail:'Chuôi búa (Shank Adapter) đóng vai trò truyền mô-men xoắn, lực đẩy và lực va đập từ búa thủy lực sang cần khoan.\n\n• Được làm từ thép đặc biệt chịu lực va đập xoắn lớn, xử lý nhiệt tinh vi\n• Đảm bảo độ thẳng tuyệt đối, bảo vệ piston búa khoan tối đa khỏi phản chấn đá cứng.',
      specDetail:[{l:'Tương thích búa',v:'Atlas Copco, Sandvik, Furukawa, Montabert, IR'},{l:'Vật liệu',v:'Thép đặc chủng chịu mỏi va đập'},{l:'Gia công',v:'Độ chính xác ren & côn ≤ 0.02mm'},{l:'Đặc tính',v:'Chống xoắn, chống mỏi rạn nứt'}] },

    { id:'rhl-coupling', cat:'Phụ Kiện', brand:'PULANKA', title:'Khớp Nối Ren (Coupling Sleeve)', img:'catalog_ren_ham_lo/page_11.webp', badge:'',
      desc:'Khớp nối ren R22, R25, R32, T38, T45, T51. Liên kết bền bỉ các đoạn cần khoan dài, chống mài mòn ren cực tốt.',
      specs:['Khớp nối bán cầu / thẳng', 'Ren R22–T51', 'Thép tôi carbon'], pressure:['medium', 'high'], apps:['mining', 'construction'],
      images:['catalog_ren_ham_lo/page_11.webp'],
      models:'Khớp nối ren R22, R25, R32, T38, T45, T51, Khớp nối chuyển đổi ren R32↔T38, T38↔T45',
      detail:'Khớp nối ren kết nối các đoạn cần khoan với nhau để đạt được chiều sâu khoan mong muốn trong thi công hầm lò.\n\n• Giúp liên kết ren chắc chắn, truyền năng lượng đập tối ưu từ búa\n• Thép tôi thấm carbon bề mặt chống hao mòn tối đa.',
      specDetail:[{l:'Chuẩn ren',v:'R22, R25, R32, T38, T45, T51'},{l:'Loại khớp',v:'Khớp nối thẳng (Sleeve) / Khớp nối bán cầu'},{l:'Vật liệu',v:'Thép hợp kim xử lý bề mặt'},{l:'Công dụng',v:'Nối cần extension rod hoặc chuyển đổi ren'}] },

    { id:'rhl-drill-rod', cat:'Phụ Kiện', brand:'PULANKA', title:'Cần Khoan Ren', img:'catalog_ren_ham_lo/page_13.webp', badge:'',
      desc:'Cần khoan ren extension, cần M/F (Male/Female), cần lục giác Hexagonal/Round. Thép khoan rỗng chất lượng cao.',
      specs:['Cần R32 / T38 / T45 / T51', 'Sơn bảo vệ hoặc thép thô mộc không sơn', 'M/F & Extension Rods'], pressure:['medium', 'high'], apps:['mining', 'construction'],
      images:['catalog_ren_ham_lo/page_13.webp', 'catalog_ren_ham_lo/page_12.webp', 'catalog_ren_ham_lo/page_14.webp'],
      models:'Round Rods R32/T38/T45/T51, Hexagonal Rods R25/R28/R32, Male-Female (M/F) Speed Rods',
      detail:'Cần khoan ren chuyên dụng cho khoan hầm mỏ đá, khoan nổ mìn kỹ thuật.\n\n• Thép rỗng truyền khí xả phoi hơi hoặc nước rửa nguội hiệu quả\n• Cần M/F (Speed Rod) tích hợp sẵn đầu ren ren trong/ren ngoài giúp tháo lắp cực nhanh.',
      specDetail:[{l:'Kiểu thân cần',v:'Tròn (Round) hoặc Lục giác (Hexagonal)'},{l:'Hoàn thiện bề mặt',v:'Nhiều màu sơn phủ bảo vệ (Xanh, Đỏ, Vàng, Đen) hoặc thép thô mộc không sơn'},{l:'Chiều dài',v:'1220mm - 4270mm'},{l:'Quy cách ren',v:'R22, R25, R32, T38, T45, T51'}] },

    { id:'rhl-drifter', cat:'Thiết Bị', brand:'PULANKA', title:'Búa Khoan Thủy Lực (Hydraulic Drifter)', img:'catalog_ren_ham_lo/page_15.webp', badge:'Công nghệ cao',
      desc:'Búa khoan thủy lực tần số cao PLK-18, PLK-20. Lắp đặt trên giàn khoan tự hành hoặc xe khoan hầm lò chuyên dụng.',
      specs:['Tần số 50-70 Hz', 'Công suất 15-20 kW', 'Rung chấn cực thấp'], pressure:['high'], apps:['mining', 'construction'],
      images:['catalog_ren_ham_lo/page_15.webp', 'catalog_ren_ham_lo/page_16.webp'],
      models:'PLK-18 (tương ứng COP1838), PLK-20 (tương ứng COP2238)',
      detail:'Búa khoan thủy lực cao cấp hoạt động ở tần số đập cực cao, đem lại tốc độ xâm thực đá ấn tượng vượt trội.\n\n• Hệ thống giảm chấn kép bảo vệ búa khoan khỏi lực dội phản chấn từ đá cứng\n• Tiết kiệm năng lượng, hiệu suất bền bỉ trong điều kiện mỏ khắc nghiệt.',
      specDetail:[{l:'Công suất đập',v:'18 kW / 20 kW'},{l:'Tần số đập',v:'50Hz - 70Hz'},{l:'Áp suất thủy lực',v:'130 - 200 bar'},{l:'Trọng lượng búa',v:'170 kg / 185 kg'}] },

    { id:'rhl-dth-hammer', cat:'Búa Khoan', brand:'PULANKA', title:'Búa Khoan Ngầm DTH Áp Cao', img:'catalog_ren_ham_lo/page_17.webp', badge:'',
      desc:'Búa khoan ngầm áp suất cao HD-55A, HD-65A. Tiết kiệm khí nén hơi, xung lực đập mạnh mẽ.',
      specs:['HD-55A / HD-65A', 'Áp suất 10-25 bar', 'Hiệu suất đập cao'], pressure:['high'], apps:['mining', 'well', 'construction'],
      images:['catalog_ren_ham_lo/page_17.webp', 'catalog_ren_ham_lo/page_18.webp'],
      models:'HD-55A, HD-65A, HD-85A',
      detail:'Búa ngầm DTH được thiết kế tối ưu hóa buồng nén khí hơi, tạo ra xung đập cực lớn với lưu lượng khí nén hơi tối thiểu.\n\n• Vỏ búa tôi thấm chống cát mài mòn đá ngoài vỏ hố khoan tốt\n• Tương thích ren chuẩn API Reg.',
      specDetail:[{l:'Kích thước búa',v:'5 inch / 6 inch / 8 inch'},{l:'Dải áp suất hơi',v:'10 - 25 bar'},{l:'Kích thước đầu nối',v:'3½" API Reg / 4½" API Reg'},{l:'Trọng lượng búa',v:'38.5 kg / 68.0 kg'}] },

    { id:'rhl-dth-bit', cat:'Mũi Khoan', brand:'PULANKA', title:'Mũi Khoan Ngầm DTH Áp Cao', img:'catalog_ren_ham_lo/page_22.webp', badge:'',
      desc:'Mũi khoan DTH áp cao DHD350, DHD360, QL60, SD6 nút cacbua. Phù hợp địa tầng đá cứng lộ thiên.',
      specs:['Kích cỡ 105–254mm', 'Sơn bảo vệ hoặc thép thô mộc không sơn', 'Nút cacbua siêu chịu lực'], pressure:['high'], apps:['mining', 'well', 'construction'],
      images:['catalog_ren_ham_lo/page_22.webp', 'catalog_ren_ham_lo/page_23.webp', 'catalog_ren_ham_lo/page_24.webp'],
      models:'DHD340/350/360/380, SD5/6/8, QL50/60/80',
      detail:'Mũi khoan DTH là sản phẩm tiêu chuẩn cao chuyên khoan đá mỏ lộ thiên, khoan địa chất và giếng nước sâu.\n\n• Mặt phẳng (Flat Face) cho đá cứng vừa đến siêu cứng, địa hình nứt nẻ\n• Mặt lõm (Concave Face) cho đá đồng nhất, định hướng lỗ cực tốt.',
      specDetail:[{l:'Đường kính mũi',v:'105mm - 254mm'},{l:'Chuẩn đuôi búa',v:'DHD340, DHD350, DHD360, QL60, SD6'},{l:'Hoàn thiện bề mặt',v:'Nhiều màu sơn phủ bảo vệ (Xanh, Đỏ, Vàng, Đen) hoặc thép thô mộc không sơn'},{l:'Rãnh nước xả phoi',v:'4 - 8 rãnh xả rộng'}] },

    { id:'rhl-tapered', cat:'Mũi Khoan', brand:'PULANKA', title:'Dụng Cụ Khoan Côn', img:'catalog_ren_ham_lo/page_25.webp', badge:'',
      desc:'Mũi khoan côn nút và côn chữ thập 7°, 11°, 12°. Cần khoan côn lục giác H22 tôi lõi rỗng dẻo dai.',
      specs:['Góc 7° / 11° / 12°', 'Sơn bảo vệ hoặc thép thô mộc không sơn', 'Cần lục giác H22 rỗng'], pressure:['low', 'medium'], apps:['construction', 'mining'],
      images:['catalog_ren_ham_lo/page_25.webp', 'catalog_ren_ham_lo/page_26.webp'],
      models:'Mũi khoan côn nút 7° φ32/φ34/φ36/φ38, Mũi khoan côn chữ thập 11°/12° φ36/φ40, Cần H22 côn dài 0.6m - 4.8m',
      detail:'Hệ thống dụng cụ khoan côn gọn nhẹ, tháo lắp đơn giản bằng tay lực búa nhẹ, thích hợp tuyệt đối cho khoan mìn thủ công.\n\n• Nút hợp kim phân bố tối ưu giúp khoan đá nhanh hơn mũi chữ nhất\n• Cần H22 rỗng thép khoan cao cấp dẻo dai, chống gãy gập.',
      specDetail:[{l:'Góc côn kết nối',v:'7° / 11° / 12°'},{l:'Vật liệu thép cần',v:'Thép lục giác H22 tôi rỗng'},{l:'Hoàn thiện bề mặt',v:'Có nhiều màu sơn phủ bảo vệ (Xanh, Đỏ, Vàng, Đen) hoặc thép thô mộc không sơn'},{l:'Kiểu đầu gài búa',v:'H22 × 108mm chuẩn búa cầm tay'}] },

    { id:'rhl-pick', cat:'Phụ Kiện', brand:'PULANKA', title:'Răng Đào Hầm Lò & Phay Đường', img:'catalog_ren_ham_lo/page_27.webp', badge:'Chịu mài mòn',
      desc:'Răng đào lò than TS30cx, răng cưa máy đào hầm lò, răng phay đường bê tông nhựa. Công nghệ rèn nhiệt áp lực cao bền bỉ.',
      specs:['TS30cx / U82 / U84', 'Rèn nhiệt áp lực cao', 'Đầu hợp kim Vonfram'], pressure:['low'], apps:['mining', 'construction'],
      images:['catalog_ren_ham_lo/page_27.webp', 'catalog_ren_ham_lo/page_28.webp', 'catalog_ren_ham_lo/page_29.webp', 'catalog_ren_ham_lo/page_30.webp'],
      models:'TS30cx, TS31cx, U82, U84, U92, U94, Răng phay đường bê tông 20mm/22mm',
      detail:'Dòng sản phẩm răng cưa đào cắt mỏ than và răng cưa phay tái tạo mặt đường bê tông nhựa.\n\n• Được chế tạo bằng phương pháp rèn nhiệt áp lực cao giúp cấu trúc tinh thể thép chắc chắn\n• Đầu hợp kim tungsten siêu cứng chống mòn chà xát liên tục cực đỉnh.',
      specDetail:[{l:'Dòng sản phẩm',v:'Răng đào lò (Coal Picks) / Răng phay đường (Road Milling)'},{l:'Vật liệu thân răng',v:'Thép rèn 42CrMo chịu lực cao'},{l:'Chất liệu đầu cắt',v:'Vonfram Cacbua siêu bền'},{l:'Đường kính gài',v:'φ20mm, φ22mm, φ25mm'}] },

    // ─── Máy khoan đá, Xe khoan, Phụ tùng ───
    { id:'mk-rock-drill', cat:'Thiết Bị', brand:'SHENLONG', title:'Máy Khoan Đá Cầm Tay Chân Đỡ', img:'catalog_may_khoan/page_04.webp', badge:'Phổ biến nhất',
      desc:'Máy khoan đá hơi khí nén chân đỡ YT24, YT27, YT28, YT29A nổi tiếng. Lực đập mạnh mẽ, độ bền vĩnh cửu.',
      specs:['YT28 / YT29A', 'Lực đập đập > 60J', 'Tần số hơi ≥ 37 Hz'], pressure:['low', 'medium'], apps:['mining', 'construction'],
      images:['catalog_may_khoan/page_04.webp'],
      models:'YT24, YT27, YT28, YT29A, Y19A (máy khoan tay)',
      detail:'Dòng máy khoan đá bằng hơi khí nén chân nâng đỡ (Air-leg Rock Drill) cực kỳ thông dụng trong khai thác mỏ hầm lò tại Việt Nam.\n\n•YT28/YT29A có van phân phối khí nén cải tiến, vận hành êm ái, bôi trơn tự động bằng bình chứa dầu ngậm khí hơi\n• Chân khí nén chống nâng đỡ đẩy tự động giảm thiểu sức ép thể lực cho thợ khoan.',
      specDetail:[{l:'Trọng lượng máy',v:'26 kg - 28 kg'},{l:'Đường kính Piston',v:'80 mm'},{l:'Hành trình Piston',v:'60 mm'},{l:'Tốc độ khoan đá cứng',v:'≥ 300 mm/phút'},{l:'Tần số đập máy',v:'≥ 37 Hz'}] },

    { id:'mk-drill-rig', cat:'Thiết Bị', brand:'SHENLONG', title:'Xe Khoan Đá Bánh Xích Tự Hành', img:'catalog_may_khoan/page_05.webp', badge:'Thiết bị nặng',
      desc:'Dàn xe khoan nổ mìn bánh xích DTH SL-100Y, SL-120Y. Động cơ diesel mạnh mẽ, crawler leo dốc khỏe 30°.',
      specs:['SL-100Y / SL-120Y', 'Bánh xích tự hành crawler', 'ĐK lỗ khoan 90-115mm'], pressure:['high'], apps:['mining', 'construction'],
      images:['catalog_may_khoan/page_05.webp'],
      models:'SL-100Y Pneumatic DTH Rig, SL-120Y Hydraulic Crawler DTH Rig',
      detail:'Dàn xe khoan nổ mìn tự hành bánh xích Crawler DTH chuyên dùng cho mỏ đá lộ thiên san lấp xây dựng thủy điện lớn.\n\n• Động cơ diesel công suất cao cung cấp thủy lực nâng góc cần và di chuyển crawler bánh xích\n• Hoạt động hoàn hảo trên mọi địa hình hiểm trở quặng mỏ dốc gồ ghề.',
      specDetail:[{l:'Đường kính khoan lỗ',v:'φ90 mm - φ115 mm'},{l:'Độ sâu khoan tối đa',v:'25 mét'},{l:'Tốc độ di chuyển crawler',v:'2.0 km/h'},{l:'Góc nâng cần khoan',v:'-15° đến +95°'}] },

    { id:'mk-parts', cat:'Phụ Kiện', brand:'SHENLONG', title:'Phụ Tùng Máy Khoan Đá Hơi', img:'catalog_may_khoan/page_06.webp', badge:'Phụ tùng chính hãng',
      desc:'Piston, quả dứa xoay rifle bar, kim hơi nước, van chia khí, bánh cóc thay thế chuẩn bản vẽ OEM YT28/YT29A.',
      specs:['YT28 / YT29A spare parts', 'Thép rèn thấm siêu bền', 'Dung sai OEM ≤ 0.01mm'], pressure:['low', 'medium'], apps:['mining', 'construction'],
      images:['catalog_may_khoan/page_06.webp', 'catalog_may_khoan/page_07.webp', 'catalog_may_khoan/page_08.webp'],
      models:'Piston YT28, Rifle Bar (Trục quả dứa) YT28, Water Needle (Kim nước), Valve Chest (Van chia khí), Ratchet Wheel YT29A',
      detail:'Long Hoa Vĩ cung cấp đầy đủ các loại phụ tùng chi tiết máy khoan đá hơi YT24, YT27, YT28, YT29A hao mòn nhanh.\n\n• Phụ tùng chính hãng đảm bảo độ bền vật liệu, khớp kích thước 100%, kéo dài tuổi thọ khai thác hầm mỏ đá tối đa.',
      specDetail:[{l:'Dòng máy tương thích',v:'YT24, YT27, YT28, YT29A'},{l:'Vật liệu chế tạo',v:'Thép hợp kim rèn bề mặt thấm nitrogen chống mài mòn'},{l:'Dung sai chế tạo',v:'Độ chính xác OEM ≤ 0.01mm'},{l:'Linh kiện có sẵn',v:'Piston, quả dứa, bánh răng, kim nước, phớt chặn hơi'}] },

    // ─── Búa & Mũi DTH áp thấp/cao ───
    { id:'ks-dth-hammer-low', cat:'Búa Khoan', brand:'Long Hoa Vĩ', title:'Búa DTH Áp Thấp CIR', img:'product_images/page_05.webp', badge:'Valveless',
      desc:'Búa khoan ngầm áp thấp CIR50–CIR200 thiết kế valveless (không van). Cấu tạo đơn giản, bảo trì dễ dàng, tiết kiệm khí nén.',
      specs:['0.5–0.7 MPa','CIR50–CIR200','Valveless design'], pressure:['low'], apps:['well','construction','mining'],
      models:'CIR50, CIR60, CIR65, CIR70, CIR80, CIR90, CIR110, CIR130, CIR150, CIR170, CIR200',
      detail:'Búa DTH áp thấp sử dụng thiết kế không van (valveless) giúp tăng tần số đập, giảm tiêu hao dầu/khí nén, bảo trì đơn giản.\\n\\n• Áp suất làm việc: 0.5–0.7 MPa\\n• Phù hợp khoan giếng nước, khoan mỏ đá nhỏ, khoan neo đất\\n• Dải model từ CIR50 (lỗ nhỏ 58mm) đến CIR200 (lỗ lớn 250mm)',
      specDetail:[{l:'Dải áp suất',v:'0.5–0.7 MPa (7–10 bar)'},{l:'Dòng model',v:'CIR50 → CIR200'},{l:'Thiết kế',v:'Valveless (không van) — giảm chi tiết, tăng tần số đập'},{l:'Ứng dụng',v:'Khoan giếng, mỏ đá, xây dựng'}] },

    { id:'ks-dth-hammer-high', cat:'Búa Khoan', brand:'Long Hoa Vĩ', title:'Búa DTH Áp Cao KD Series', img:'product_images/page_07.webp', badge:'Công suất lớn',
      desc:'Búa khoan ngầm áp cao KD35–KD85 thiết kế valveless, ren multi-step dễ tháo lắp. Hiệu suất truyền năng lượng cao, khoan nhanh.',
      specs:['>1.2 MPa','KD35–KD85','25–188 kg'], pressure:['high'], apps:['mining','construction','exploration'],
      models:'KD35, KD45, KD55, KD65, KD85',
      detail:'Búa DTH áp cao dòng KD được thiết kế valveless với hiệu suất truyền năng lượng vượt trội.\\n\\n• KD35: φ82mm, 930mm, 25kg — cho lỗ khoan trung bình\\n• KD45: φ99mm, 1030mm, 39kg — đa năng\\n• KD55: φ126mm, 1214mm, 76.5kg — khai mỏ lớn\\n• KD65: φ142–148mm, 1248mm, 100kg — khoan sâu\\n• KD85: φ144–148mm, 1482mm, 188kg — công suất cực lớn\\n\\nRen multi-step giúp tháo lắp bảo trì nhanh chóng.',
      specDetail:[{l:'Model',v:'KD35 / KD45 / KD55 / KD65 / KD85'},{l:'ĐK ngoài',v:'φ82–φ148mm'},{l:'Chiều dài (không mũi)',v:'930–1482mm'},{l:'Trọng lượng',v:'25–188 kg'},{l:'Áp suất làm việc',v:'>1.2 MPa (>17 bar)'}] },

    { id:'ks-bit-low', cat:'Mũi Khoan', brand:'Long Hoa Vĩ', title:'Mũi Khoan DTH Áp Thấp CIR', img:'product_images/page_35.webp', badge:'',
      desc:'Mũi khoan DTH áp thấp dòng CIR65–CIR170. Nút hợp kim cacbua vonfram cao cấp, thiết kế CAD/CNC tối ưu flushing.',
      specs:['CIR65–CIR170','ĐK 65–200mm','Nút WC cao cấp'], pressure:['low'], apps:['well','construction','mining'],
      models:'CIR65, CIR70, CIR80, CIR90, CIR110, CIR130, CIR150, CIR170',
      detail:'Mũi khoan DTH áp thấp dùng cho búa CIR series.\\n\\n• Thép hợp kim chịu lực cao kết hợp nút cacbua vonfram (WC) siêu cứng\\n• Thiết kế CAD, gia công CNC chính xác tuyệt đối\\n• Xử lý nhiệt nhiều lần tăng độ cứng và chống mỏi kim loại\\n• Rãnh xả phoi tối ưu đảm bảo flushing đều, giảm mài mòn thân mũi',
      specDetail:[{l:'Dòng sản phẩm',v:'CIR65, CIR70, CIR80, CIR90, CIR110, CIR130, CIR150, CIR170'},{l:'Đường kính mũi',v:'65–200mm'},{l:'Số spline',v:'4–6 spline'},{l:'Mặt mũi khoan',v:'Phẳng (Flat) / Lõm (Concave) / Lồi (Convex)'}] },

    { id:'ks-bit-high', cat:'Mũi Khoan', brand:'Long Hoa Vĩ', title:'Mũi Khoan DTH Áp Cao DHD', img:'product_images/page_36.webp', badge:'',
      desc:'Mũi khoan DTH áp cao chuẩn DHD3.5–DHD112. Đa dạng kiểu mặt Flat/Concave/Convex, đường kính 3"–12"+.',
      specs:['DHD3.5–DHD112','ĐK 76–305mm+','Flat/Concave/Convex'], pressure:['high'], apps:['mining','well','construction','exploration'],
      models:'DHD3.5, DHD340A, DHD350, DHD360, DHD380, DHD112',
      detail:'Mũi khoan DTH áp cao tương thích chuẩn shank quốc tế DHD.\\n\\n• Mặt phẳng (Flat): bền bỉ nhất cho đá cứng, mài mòn cao\\n• Mặt lõm (Concave): giữ hướng khoan tốt nhất\\n• Mặt lồi (Convex): tốc độ khoan nhanh nhất cho đá mềm–trung bình\\n\\nNút hợp kim WC cao cấp với cấu hình nút tối ưu giảm mất nút, tăng tuổi thọ.',
      specDetail:[{l:'Chuẩn shank',v:'DHD3.5, DHD340, DHD350, DHD360, DHD380, DHD112'},{l:'Dải đường kính',v:'3\"–12\"+ (76–305mm+)'},{l:'Kiểu mặt',v:'Flat Face / Concave / Convex'},{l:'Nút hợp kim',v:'Cacbua vonfram (WC) — Spherical / Ballistic'}] },


    // ─── Búa & Mũi DTH bổ sung ───
    { id:'mas-dth-hammer', cat:'Búa Khoan', brand:'MA&S', title:'Búa Khoan Ngầm DTH (CIR/DHD)', img:'bua_khoan_dth_images/DTH hammer CIR110 130.webp', badge:'',
      desc:'Búa khoan DTH tương thích chuẩn DHD340–DHD380, CIR90–CIR150. Xung lực đập mạnh, tiết kiệm khí nén, độ bền cao.',
      specs:['DHD340–DHD380','CIR90–CIR150','Tương thích chuẩn quốc tế'], pressure:['low','high'], apps:['mining','well','construction'],
      models:'CIR90, CIR110, CIR130, CIR150, DHD340, DHD350, DHD360',
      detail:'Búa khoan DTH là dòng búa khoan nhập khẩu tương thích hoàn toàn với chuẩn shank quốc tế.\\n\\n• Tương thích búa CIR (áp thấp) và DHD (áp cao)\\n• Vỏ búa thép hợp kim tôi nhiệt chống mài mòn\\n• Buồng nén khí thiết kế tối ưu tiết kiệm lưu lượng khí nén\\n• Phù hợp thay thế cho các dàn khoan hiện hữu dùng búa CIR/DHD',
      specDetail:[{l:'Dòng áp thấp',v:'CIR90, CIR110, CIR130, CIR150'},{l:'Dòng áp cao',v:'DHD340, DHD350, DHD360'},{l:'Tương thích',v:'Chuẩn shank CIR / DHD quốc tế'},{l:'Vật liệu vỏ',v:'Thép hợp kim tôi nhiệt chống mài mòn'}] },

    { id:'mas-dth-bit', cat:'Mũi Khoan', brand:'MA&S', title:'Mũi Khoan Ngầm DTH (CIR/DHD)', img:'bua_khoan_dth_images/DTH hammer CIR150.webp', badge:'',
      desc:'Mũi khoan DTH nút hợp kim cacbua vonfram. Tương thích chuẩn CIR/DHD. Đường kính 90–203mm.',
      specs:['ĐK 90–203mm','Sơn bảo vệ hoặc thép thô mộc không sơn','CIR/DHD shank'], pressure:['low','high'], apps:['mining','well','construction'],
      models:'Mũi CIR90, Mũi CIR110, Mũi CIR130, Mũi CIR150, Mũi DHD340, Mũi DHD350, Mũi DHD360',
      detail:'Mũi khoan DTH được chế tạo từ thép hợp kim cao cấp kết hợp nút cacbua vonfram siêu cứng.\\n\\n• Đường kính từ 90mm đến 203mm\\n• Kiểu mặt: Flat Face (đá cứng) và Concave (giữ hướng)\\n• Rãnh xả phoi thiết kế rộng, flushing hiệu quả\\n• Tương thích hoàn toàn với búa CIR/DHD các hãng',
      specDetail:[{l:'Đường kính mũi',v:'90–203mm'},{l:'Hoàn thiện bề mặt',v:'Nhiều màu sơn phủ bảo vệ (Xanh, Đỏ, Vàng, Đen) hoặc thép thô mộc không sơn'},{l:'Nút hợp kim',v:'Cacbua vonfram (WC)'},{l:'Kiểu mặt mũi',v:'Flat Face / Concave'}] }
];

// Combine standard products with all 81 generated drill bit products (brand: Long Hoa Vĩ)
const PRODUCTS = [
    ...BASE_PRODUCTS,
    ...(typeof DRILL_BIT_PRODUCTS !== 'undefined' ? DRILL_BIT_PRODUCTS : [])
];

// Priority sorting: moves real photos, core LHV products, and 'Mũi Khoan' category to the top
PRODUCTS.sort((a, b) => {
    const score = p => {
        let val = 0;
        const hasRealPhoto = (p.img && p.img.includes('z78708')) || 
                             (p.images && p.images.some(img => img.includes('z78708')));
        const isCoreLHV = ['drill-pipe', 'casing-tool', 'adapter', 'tapered-tool'].includes(p.id);
        const isDrillBit = p.cat === 'Mũi Khoan';
        
        if (hasRealPhoto) val += 1000;
        if (isCoreLHV) val += 500;
        if (isDrillBit) val += 200;
        return val;
    };
    return score(b) - score(a);
});

// ═══ CATALOG DEFINITIONS (Multiple Catalogs Support) ═══
const CATALOGS = {
    dth: {
        title: 'Catalog DTH & Phụ kiện',
        basePath: 'product_images/page_',
        pages: Array.from({length: 51}, (_, i) => i + 5), // [5, 6, ..., 55]
        toc: [
            {label:'Búa DTH áp thấp CIR',pages:[5,6]},
            {label:'Búa DTH áp cao DHD',pages:[7,8,9,10,11,12]},
            {label:'Búa DTH SD Series',pages:[13,14,15,16,17,18]},
            {label:'Búa DTH QL Series',pages:[19,20,21,22]},
            {label:'Búa DTH COP/Mission',pages:[23,24,25,26,27,28]},
            {label:'Búa DTH áp trung BR',pages:[29,30]},
            {label:'Búa RC tuần hoàn ngược',pages:[31,32,33,34]},
            {label:'Mũi khoan DTH',pages:[35,36,37,38,39]},
            {label:'Dụng cụ ống chống',pages:[40,41,42,43,44,45,46]},
            {label:'Cần khoan DTH',pages:[47,48,49]},
            {label:'Đầu nối chuyển đổi',pages:[50,51,52]},
            {label:'Dụng cụ khoan côn',pages:[53,54,55]},
        ]
    },
    ren: {
        title: 'Catalog Khoan ren & Hầm lò',
        basePath: 'catalog_ren_ham_lo/page_',
        pages: Array.from({length: 27}, (_, i) => i + 4), // [4, 5, ..., 30]
        toc: [
            {label:'Mũi khoan ren',pages:[4,5,6,7]},
            {label:'Chuôi búa (Shank Adapter)',pages:[8,9,10]},
            {label:'Khớp nối ren',pages:[11]},
            {label:'Cần khoan ren',pages:[12,13,14]},
            {label:'Búa khoan thủy lực',pages:[15,16]},
            {label:'Búa khoan DTH',pages:[17,18,19,20,21]},
            {label:'Mũi khoan DTH',pages:[22,23,24]},
            {label:'Khoan côn & Khai thác',pages:[25,26]},
            {label:'Răng đào lò & Phay lộ',pages:[27,28,29,30]},
        ]
    },
    may: {
        title: 'Catalog Máy khoan & Phụ tùng',
        basePath: 'catalog_may_khoan/page_',
        pages: Array.from({length: 5}, (_, i) => i + 4), // [4, 5, 6, 7, 8]
        toc: [
            {label:'Máy khoan khí nén YT',pages:[4]},
            {label:'Xe khoan bánh xích SL',pages:[5]},
            {label:'Phụ tùng & Linh kiện',pages:[6,7,8]},
        ]
    }
};

let currentCatalogKey = 'dth';
let currentPage = 5;

// ═══ SEARCH INDEX (Auto-indexing all products & model numbers) ═══
const SEARCH_INDEX = [];
PRODUCTS.forEach(p => {
    // Index product card
    SEARCH_INDEX.push({
        type: 'product',
        id: p.id,
        title: p.title,
        cat: p.cat,
        keywords: `${p.title} ${p.models} ${p.desc} ${p.cat} ${p.brand}`.toLowerCase()
    });
    
    // Index individual model codes listed inside p.models
    if (p.models) {
        const modelList = p.models.split(',').map(m => m.trim());
        modelList.forEach(model => {
            if (model.length >= 2) {
                SEARCH_INDEX.push({
                    type: 'model',
                    id: p.id,
                    title: model,
                    cat: p.cat,
                    keywords: `${model} ${p.cat} ${p.brand} ${p.title}`.toLowerCase()
                });
            }
        });
    }
});

// ═══ RENDER PRODUCT CARDS ═══
window.lhvVisibleLimit = 24;

function renderProductGrid() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    grid.innerHTML = PRODUCTS.map(p => {
        const safeTitle = String(p.title || '').replace(/'/g, "\\'").replace(/"/g, '&quot;');
        const shortModel = (p.models || p.id || '').split(',')[0].trim();
        const safeModel = shortModel.replace(/'/g, "\\'").replace(/"/g, '&quot;');
        const thumbSrc = `thumbs/${p.img}`;
        return `
        <div class="product-card" data-id="${p.id}" data-brand="${p.brand}" data-cat="${p.cat}" data-pressure="${p.pressure.join(',')}" data-apps="${p.apps.join(',')}" onclick="showProductDetail('${p.id}')">
            <div class="card-image">
                <img src="${thumbSrc}" data-full="${p.img}" alt="${p.title.replace(/"/g, '&quot;')}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${p.img}'">
                <div class="card-overlay">${p.badge ? `<span class="card-badge">${p.badge}</span>` : ''}</div>
                <button type="button" class="card-compare-chip" data-compare-id="${p.id}" onclick="event.stopPropagation();window.toggleCompare('${p.id}')" title="Chọn so sánh thông số">So sánh</button>
            </div>
            <div class="card-content">
                <div class="card-meta-row">
                    <span class="card-cat">${p.cat}</span>
                    <button type="button" class="card-sku-copy" onclick="event.stopPropagation();window.copySkuCode('${safeModel}')" title="Sao chép mã">${shortModel.slice(0, 18)} ⧉</button>
                </div>
                <h3 class="card-title">${p.title}</h3>
                <p class="card-desc">${p.desc}</p>
                <div class="card-specs">${p.specs.map(s => `<span>${s}</span>`).join('')}</div>
                <div class="card-footer">
                    <button type="button" class="card-cart-btn" onclick="event.stopPropagation();window.addToRfq('${p.id}')">+ Giỏ</button>
                    <button type="button" class="card-quote" onclick="event.stopPropagation();quickQuote('${safeTitle}')">Báo giá</button>
                </div>
            </div>
        </div>
    `;
    }).join('');
    if (window.syncCompareUi) window.syncCompareUi();
}

// ═══ FILTER LOGIC (Multi-axis Brand × Category × Color × Search) ═══
let currentCategory = 'all';
let currentBrand = 'all';
let currentColor = 'all';
let currentSub = 'all';
let currentSearchQuery = '';

function getProductColor(p) {
    if (!p) return 'silver';
    const id = p.id;
    if (id.startsWith('dth-') || id.startsWith('drill-pipe') || id.startsWith('rc-hammer') || id.startsWith('casing-tool') || id.startsWith('adapter') || id.startsWith('tapered-tool') || id.includes('z78708')) {
        return 'yellow';
    }
    if (id.startsWith('ks-')) {
        return 'black';
    }
    const b = (p.brand || '').toLowerCase();
    if (b.includes('pulanka')) return 'blue';
    if (b.includes('shenlong')) return 'green';
    if (b.includes('ma&s')) return 'red';
    return 'silver';
}

function getProductSub(p) {
    if (!p || p.cat !== 'Mũi Khoan') return 'other';
    const titleLower = p.title.toLowerCase();
    const modelsLower = (p.models || '').toLowerCase();
    const detailLower = (p.detail || '').toLowerCase();
    const specsLower = (p.specs || []).join(' ').toLowerCase();
    
    // Check tapered/hand drill bits: "côn", "tay", "taper", "chisel", "h22"
    const isTaperedOrHand = titleLower.includes('côn') || 
                            titleLower.includes('tay') || 
                            titleLower.includes('taper') || 
                            titleLower.includes('chisel') ||
                            modelsLower.includes('côn') || 
                            modelsLower.includes('taper') ||
                            detailLower.includes('khoan côn') || 
                            detailLower.includes('cần khoan côn') || 
                            detailLower.includes('h22') ||
                            specsLower.includes('h22') || 
                            specsLower.includes('côn');
                            
    if (isTaperedOrHand) {
        return 'tapered';
    }
    
    // Check large drill bits: diameter >= 110mm, models CIR110+, DHD, SD, QL, COP, Mission
    const isLarge = titleLower.includes('lớn') || 
                    titleLower.includes('110') || 
                    modelsLower.includes('115') || 
                    modelsLower.includes('130') || 
                    modelsLower.includes('150') ||
                    modelsLower.includes('dhd') || 
                    modelsLower.includes('sd') || 
                    modelsLower.includes('ql') || 
                    specsLower.includes('110') || 
                    specsLower.includes('115') || 
                    specsLower.includes('130') || 
                    specsLower.includes('150') ||
                    detailLower.includes('110') || 
                    detailLower.includes('áp cao') || 
                    titleLower.includes('ngầm dth') || 
                    titleLower.includes('áp cao');
                    
    if (isLarge) {
        return 'large';
    }
    
    return 'other';
}

function filterByCategory(cat) {
    currentCategory = cat;
    window.lhvVisibleLimit = 24;
    document.querySelectorAll('#category-filters .sidebar-menu-item').forEach(c => {
        c.classList.toggle('active', c.dataset.filter === cat);
    });
    applyFilters();
}

function filterBySub(sub) {
    currentSub = sub;
    window.lhvVisibleLimit = 24;
    document.querySelectorAll('#drill-bit-sub-filters .sidebar-menu-item').forEach(c => {
        c.classList.toggle('active', c.dataset.sub === sub);
    });
    applyFilters();
}

function filterByBrand(brand) {
    currentBrand = brand;
    window.lhvVisibleLimit = 24;
    document.querySelectorAll('#brand-filters .sidebar-menu-item').forEach(c => {
        c.classList.toggle('active', c.dataset.brand === brand);
    });
    applyFilters();
}

function filterByColor(color) {
    currentColor = color;
    window.lhvVisibleLimit = 24;
    document.querySelectorAll('.color-swatch').forEach(c => {
        c.classList.toggle('active', c.dataset.color === color);
    });
    applyFilters();
}

window.filterProducts = function(targetId) {
    const navLinksEl = document.getElementById('nav-links');
    if (navLinksEl) navLinksEl.classList.remove('open');
    const prod = PRODUCTS.find(p => p.id === targetId);
    if (prod) {
        currentCategory = prod.cat;
        currentBrand = 'all';
        currentColor = 'all';
        currentSub = 'all';
        currentSearchQuery = '';
        window.lhvVisibleLimit = 24;
        document.querySelectorAll('#category-filters .sidebar-menu-item').forEach(c => {
            c.classList.toggle('active', c.dataset.filter === prod.cat);
        });
        applyFilters();
        scrollToSection('#products');
        setTimeout(() => showProductDetail(targetId), 350);
    } else {
        scrollToSection('#products');
    }
};

function matchesShankFilter(prod, shank) {
    if (!shank || shank === 'all') return true;
    const hay = `${prod.title || ''} ${prod.models || ''} ${prod.desc || ''} ${prod.cat || ''}`.toUpperCase();
    if (shank === 'TAPER') return /CÔN|TAPER|REN HẦM|HẦM LÒ|CHUÔI BÚA|R25|R32|T38|T45|T51/.test(hay);
    if (shank === 'COP') return /\bCOP|\bMISSION|\bM3|\bM4|\bM5/.test(hay);
    if (shank === 'API') return /API|REG\b|\bIF\b|CẦN KHOAN|ĐẦU NỐI|ADAPTER/.test(hay);
    return hay.includes(shank.toUpperCase());
}

function applyFilters() {
    const pressure = document.getElementById('pressure-filter')?.value || 'all';
    const app = document.getElementById('app-filter')?.value || 'all';
    const shank = document.getElementById('shank-filter')?.value || 'all';
    const sortVal = document.getElementById('sort-filter')?.value || 'featured';
    const cards = Array.from(document.querySelectorAll('.product-card'));
    const grid = document.getElementById('product-grid');

    const oramaMatchedIds = (currentSearchQuery && currentSearchQuery.trim().length >= 2 && window.lhvMatchIds)
        ? window.lhvMatchIds(currentSearchQuery)
        : null;

    const matchedCards = [];
    cards.forEach(card => {
        const id = card.dataset.id;
        const p = card.dataset.pressure;
        const a = card.dataset.apps;
        const brand = card.dataset.brand;
        const cat = card.dataset.cat;

        const prod = PRODUCTS.find(x => x.id === id);
        const prodColor = prod ? getProductColor(prod) : 'silver';
        const prodSub = prod ? getProductSub(prod) : 'other';

        let show = true;
        if (currentCategory !== 'all' && cat !== currentCategory) show = false;
        if (currentSub !== 'all' && prodSub !== currentSub) show = false;
        if (currentBrand !== 'all' && brand !== currentBrand) show = false;
        if (currentColor !== 'all' && prodColor !== currentColor) show = false;
        if (pressure !== 'all' && !p.includes(pressure)) show = false;
        if (app !== 'all' && !a.includes(app)) show = false;
        if (prod && !matchesShankFilter(prod, shank)) show = false;

        if (currentSearchQuery && currentSearchQuery.trim().length >= 1) {
            if (oramaMatchedIds !== null) {
                if (!oramaMatchedIds.has(id)) show = false;
            } else {
                const fold = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
                const q = fold(currentSearchQuery);
                const prodText = fold(`${prod?.title || ''} ${prod?.models || ''} ${prod?.desc || ''} ${prod?.cat || ''}`);
                if (!prodText.includes(q)) show = false;
            }
        }

        if (show) matchedCards.push(card);
        card.classList.add('hidden');
    });

    if (sortVal === 'name-asc') {
        matchedCards.sort((a, b) => a.querySelector('.card-title').textContent.localeCompare(b.querySelector('.card-title').textContent, 'vi'));
    } else if (sortVal === 'name-desc') {
        matchedCards.sort((a, b) => b.querySelector('.card-title').textContent.localeCompare(a.querySelector('.card-title').textContent, 'vi'));
    } else {
        matchedCards.sort((a, b) => {
            const indexA = PRODUCTS.findIndex(p => p.id === a.dataset.id);
            const indexB = PRODUCTS.findIndex(p => p.id === b.dataset.id);
            return indexA - indexB;
        });
    }

    const limit = window.lhvVisibleLimit || 24;
    matchedCards.forEach((card, idx) => {
        if (idx < limit) card.classList.remove('hidden');
        grid.appendChild(card);
    });
    cards.filter(c => !matchedCards.includes(c)).forEach(card => grid.appendChild(card));

    const resultCountEl = document.getElementById('result-count');
    if (resultCountEl) resultCountEl.textContent = matchedCards.length;

    const pag = document.getElementById('product-pagination');
    if (pag) {
        if (matchedCards.length > limit) {
            const remaining = matchedCards.length - limit;
            pag.innerHTML = `<button type="button" class="btn btn-secondary load-more-btn" onclick="window.lhvVisibleLimit += 24; applyFilters();">Xem thêm ${Math.min(24, remaining)} / ${remaining} sản phẩm còn lại</button>`;
        } else if (matchedCards.length === 0) {
            pag.innerHTML = `<div class="empty-filter-state">Không tìm thấy sản phẩm phù hợp bộ lọc. <button type="button" class="btn btn-secondary" onclick="resetAllFilters()">Đặt lại bộ lọc</button></div>`;
        } else {
            pag.innerHTML = `<div class="pagination-done">Đã hiển thị đủ ${matchedCards.length} sản phẩm</div>`;
        }
    }

    renderBrandChart();
}

// ═══ SVG DYNAMIC BRAND CHART ═══
function renderBrandChart() {
    const chartContainer = document.getElementById('brand-distribution-chart');
    if (!chartContainer) return;
    
    const visibleCards = Array.from(document.querySelectorAll('.product-card:not(.hidden)'));
    const totalVisible = visibleCards.length;
    
    if (totalVisible === 0) {
        chartContainer.innerHTML = '<div style="font-size:11px;color:var(--text3);text-align:center;padding:10px 0;">Không có dữ liệu phù hợp.</div>';
        return;
    }
    
    const brandCounts = {
        'PULANKA': 0,
        'SHENLONG': 0,
        'MA&S': 0,
        'Long Hoa Vĩ': 0
    };
    
    visibleCards.forEach(card => {
        const b = card.dataset.brand;
        if (brandCounts.hasOwnProperty(b)) {
            brandCounts[b]++;
        } else {
            brandCounts['Long Hoa Vĩ']++;
        }
    });
    
    const colors = {
        'PULANKA': '#1e3a8a',
        'SHENLONG': '#047857',
        'MA&S': '#dc2626',
        'Long Hoa Vĩ': '#f59e0b'
    };
    
    let html = '';
    for (const [brand, count] of Object.entries(brandCounts)) {
        if (count === 0) continue;
        const pct = Math.round((count / totalVisible) * 100);
        html += `
            <div class="chart-row">
                <div class="chart-row-label">
                    <span>${brand}</span>
                    <strong>${count} SP (${pct}%)</strong>
                </div>
                <div class="chart-row-bar-wrap">
                    <div class="chart-row-bar" style="width: ${pct}%; background-color: ${colors[brand]};"></div>
                </div>
            </div>
        `;
    }
    chartContainer.innerHTML = html;
}

// ═══ RESET FILTERS ═══
function resetAllFilters() {
    currentCategory = 'all';
    currentBrand = 'all';
    currentColor = 'all';
    currentSub = 'all';
    currentSearchQuery = '';
    
    const searchInput = document.getElementById('sidebar-search-input');
    if (searchInput) searchInput.value = '';
    const searchClear = document.getElementById('sidebar-search-clear');
    if (searchClear) searchClear.style.display = 'none';
    const shankSel = document.getElementById('shank-filter');
    if (shankSel) shankSel.value = 'all';
    window.lhvVisibleLimit = 24;
    
    document.getElementById('pressure-filter').value = 'all';
    document.getElementById('app-filter').value = 'all';
    document.getElementById('sort-filter').value = 'featured';
    
    document.querySelectorAll('#category-filters .sidebar-menu-item').forEach(c => {
        c.classList.toggle('active', c.dataset.filter === 'all');
    });
    document.querySelectorAll('#drill-bit-sub-filters .sidebar-menu-item').forEach(c => {
        c.classList.toggle('active', c.dataset.sub === 'all');
    });
    document.querySelectorAll('#brand-filters .sidebar-menu-item').forEach(c => {
        c.classList.toggle('active', c.dataset.brand === 'all');
    });
    document.querySelectorAll('.color-swatch').forEach(c => {
        c.classList.toggle('active', c.dataset.color === 'all');
    });
    
    applyFilters();
}

// ═══ UPDATE BADGE COUNTS ═══
function updateFilterCounts() {
    const catAll = PRODUCTS.length;
    const catHammer = PRODUCTS.filter(p => p.cat === 'Búa Khoan').length;
    const catBit = PRODUCTS.filter(p => p.cat === 'Mũi Khoan').length;
    const catAccessory = PRODUCTS.filter(p => p.cat === 'Phụ Kiện').length;
    const catEquipment = PRODUCTS.filter(p => p.cat === 'Thiết Bị').length;
    
    const subAll = PRODUCTS.filter(p => p.cat === 'Mũi Khoan').length;
    const subLarge = PRODUCTS.filter(p => getProductSub(p) === 'large').length;
    const subTapered = PRODUCTS.filter(p => getProductSub(p) === 'tapered').length;
    
    const brandAll = PRODUCTS.length;
    const brandPulanka = PRODUCTS.filter(p => p.brand === 'PULANKA').length;
    const brandShenlong = PRODUCTS.filter(p => p.brand === 'SHENLONG').length;
    const brandMas = PRODUCTS.filter(p => p.brand === 'MA&S').length;
    const brandLhv = PRODUCTS.filter(p => p.brand === 'Long Hoa Vĩ').length;
    
    const setBadge = (id, val) => {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
    };
    
    setBadge('count-cat-all', catAll);
    setBadge('count-cat-hammer', catHammer);
    setBadge('count-cat-bit', catBit);
    setBadge('count-cat-accessory', catAccessory);
    setBadge('count-cat-equipment', catEquipment);
    
    setBadge('count-sub-all', subAll);
    setBadge('count-sub-large', subLarge);
    setBadge('count-sub-tapered', subTapered);
    
    setBadge('count-brand-all', brandAll);
    setBadge('count-brand-pulanka', brandPulanka);
    setBadge('count-brand-shenlong', brandShenlong);
    setBadge('count-brand-mas', brandMas);
    setBadge('count-brand-lhv', brandLhv);
}


// ═══ MULTI-CATALOG SWITCHER ═══
function selectCatalog(key) {
    currentCatalogKey = key;
    const cat = CATALOGS[key];
    currentPage = cat.pages[0];
    
    // Update catalog tab active states
    document.querySelectorAll('.catalog-selector .tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.id === `cat-btn-${key}`);
    });
    
    updateCatalogView();
}

function renderCatalogTOC() {
    const toc = document.getElementById('catalog-toc');
    if (!toc) return;
    const cat = CATALOGS[currentCatalogKey];
    toc.innerHTML = cat.toc.map(section =>
        `<a href="#" class="${section.pages.includes(currentPage)?'active':''}" onclick="goToCatalogPage(${section.pages[0]});return false">${section.label}</a>`
    ).join('');
}

function goToCatalogPage(page) { currentPage = page; updateCatalogView(); }

function changeCatalogPage(delta) {
    const cat = CATALOGS[currentCatalogKey];
    const currentIndex = cat.pages.indexOf(currentPage);
    if (currentIndex !== -1) {
        const newIndex = Math.max(0, Math.min(cat.pages.length - 1, currentIndex + delta));
        currentPage = cat.pages[newIndex];
        updateCatalogView();
    }
}

function updateCatalogView() {
    const img = document.getElementById('catalog-image');
    const indicator = document.getElementById('page-indicator');
    const cat = CATALOGS[currentCatalogKey];
    const currentIndex = cat.pages.indexOf(currentPage);
    
    if (img) {
        img.src = `${cat.basePath}${String(currentPage).padStart(2,'0')}.webp`;
        img.alt = cat.title;
    }
    if (indicator && currentIndex !== -1) {
        indicator.textContent = `Trang ${currentIndex + 1} / ${cat.pages.length}`;
    }
    renderCatalogTOC();
}

// ═══ SEARCH FUNCTIONALITY ═══
const globalSearch = document.getElementById('global-search');
const searchDropdown = document.getElementById('search-dropdown');

function performSearch(query) {
    if (!query || query.length < 2) { searchDropdown.classList.remove('open'); return; }
    let results = [];
    if (window.lhvSearchDropdown) {
        results = window.lhvSearchDropdown(query, 10);
    }
    if (results.length === 0) {
        const fold = x => String(x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
        const q = fold(query.trim());
        results = SEARCH_INDEX.filter(item => fold(item.keywords).includes(q)).slice(0, 10);
    }
    if (results.length === 0) {
        searchDropdown.innerHTML = '<div class="search-no-result">Không tìm thấy sản phẩm. Thử tìm: DHD340, CIR90, YT28, búa khoan, mũi khoan ren...</div>';
    } else {
        searchDropdown.innerHTML = results.map(r => `
            <div class="search-result" onclick="handleSearchClick('${r.id}','${r.type}')">
                <div class="search-result-icon">${r.type === 'model' ? '⚙' : '📦'}</div>
                <div class="search-result-text"><strong>${r.title}</strong><span>${r.cat}</span></div>
            </div>
        `).join('');
    }
    searchDropdown.classList.add('open');
}

function handleSearchClick(id, type) {
    searchDropdown.classList.remove('open');
    if (globalSearch) globalSearch.value = '';
    
    // Find the brand of the product
    const prod = PRODUCTS.find(p => p.id === id);
    if (prod) {
        // Reset brand & category filters to ensure product is displayed!
        filterByBrand('all');
        filterByCategory('all');
        
        document.getElementById('products').scrollIntoView({behavior:'smooth'});
        setTimeout(() => { showProductDetail(id); }, 300);
    }
}

globalSearch?.addEventListener('input', e => performSearch(e.target.value));
globalSearch?.addEventListener('focus', e => { if (e.target.value.length >= 2) performSearch(e.target.value); });
document.addEventListener('click', e => { if (!e.target.closest('.search-wrap')) searchDropdown.classList.remove('open'); });

document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        globalSearch?.focus();
    }
    if (e.key === 'Escape') searchDropdown?.classList.remove('open');
});

// Hero Banner Search
function executeHeroSearch() {
    const input = document.getElementById('hero-search-input');
    const q = input?.value.trim();
    if (!q) return;
    if (globalSearch) globalSearch.value = q;
    document.getElementById('products').scrollIntoView({behavior:'smooth'});
    setTimeout(() => performSearch(q), 300);
}
function quickSearch(term) {
    const input = document.getElementById('hero-search-input');
    if (input) {
        input.value = term;
        executeHeroSearch();
    }
}
document.getElementById('hero-search-input')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') executeHeroSearch();
});

// Mobile search toggle
document.getElementById('nav-search-btn')?.addEventListener('click', () => {
    const wrap = document.getElementById('search-wrap');
    if (!wrap) return;
    wrap.style.display = wrap.style.display === 'block' ? 'none' : 'block';
    wrap.style.position = 'absolute';
    wrap.style.top = '100%';
    wrap.style.left = '0';
    wrap.style.right = '0';
    wrap.style.padding = '8px 16px';
    wrap.style.background = 'var(--glass)';
    wrap.style.maxWidth = '100%';
    wrap.style.zIndex = '100';
    if (wrap.style.display === 'block') document.getElementById('global-search').focus();
});

// ═══ PRODUCT DETAIL MODAL ═══
function showProductDetail(id) {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    const modal = document.getElementById('product-modal');
    const body = document.getElementById('modal-body');
    if (!modal || !body) return;

    const safeTitle = String(p.title || '').replace(/'/g, "\\'");
    const shortModel = (p.models || p.id || '').split(',')[0].trim();
    const safeModel = shortModel.replace(/'/g, "\\'");
    const imgsJSON = JSON.stringify(p.images || [p.img]).replace(/"/g, '&quot;');
    const imgsHTML = (p.images || [p.img]).map((i, idx) =>
        `<img src="${i}" alt="${p.title.replace(/"/g, '&quot;')}" loading="lazy" class="zoomable-img" onclick="window.lhvOpenLightbox && window.lhvOpenLightbox(${imgsJSON}, ${idx}, '${safeTitle}')" title="Bấm để phóng to toàn màn hình">`
    ).join('');
    const specsHTML = p.specDetail.map(sd => `<div class="info-row"><span>${sd.l}</span><strong>${sd.v}</strong></div>`).join('');
    const detailHTML = p.detail.replace(/\n/g,'<br>').replace(/•/g,'<span style="color:var(--accent)">•</span>');

    body.innerHTML = `
        <h2>${p.title}</h2>
        <p class="modal-subtitle">${p.cat} — ${p.desc}</p>
        <div class="modal-images">${imgsHTML}</div>
        <p class="zoom-hint">Mẹo: Bấm vào ảnh để phóng to và chụm tay xem chi tiết bản vẽ kỹ thuật.</p>
        <div class="modal-desc">${detailHTML}</div>
        <div style="margin-bottom:20px"><h3 style="font-size:15px;font-weight:700;color:var(--accent);margin-bottom:10px">Thông Số Kỹ Thuật Chi Tiết</h3>${specsHTML}</div>
        <div style="margin-bottom:20px"><h3 style="font-size:15px;font-weight:700;color:var(--accent);margin-bottom:10px">Các Models Kỹ Thuật Có Sẵn</h3><p style="font-size:13px;color:var(--text2);line-height:1.7;font-family:'JetBrains Mono',monospace">${p.models} <button type="button" class="inline-copy-btn" onclick="window.copySkuCode('${safeModel}')">Sao chép mã đầu</button></p></div>
        <div class="modal-cta">
            <button class="btn btn-primary" onclick="window.addToRfq('${p.id}');closeModal();window.openRfqDrawer()">+ Thêm vào Giỏ báo giá</button>
            <button class="btn" style="background:var(--bg4);color:var(--text);border:1px solid var(--border)" onclick="window.toggleCompare('${p.id}')">So sánh thông số</button>
            <a href="tel:0385195501" class="btn" style="background:var(--bg4);color:var(--text);border:1px solid var(--border)"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.11 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>Gọi trực tiếp</a>
        </div>
    `;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('product-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}
document.getElementById('product-modal')?.addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ═══ QUICK QUOTE FORM POPULATION ═══
function quickQuote(product) {
    const input = document.getElementById('cf-product');
    if (input) input.value = product;
    document.getElementById('contact').scrollIntoView({behavior:'smooth'});
}

// ═══ SPEC TABLE SEARCH FILTER ═══
function filterSpecTable() {
    const q = document.getElementById('spec-search').value.toLowerCase();
    document.querySelectorAll('.spec-table tbody tr').forEach(row => {
        const text = row.textContent.toLowerCase();
        row.classList.toggle('hidden-row', q.length >= 2 && !text.includes(q));
    });
}

// ═══ TECHNICAL SPECIFICATION TABS ═══
document.querySelectorAll('.tab-btn').forEach(btn => {
    // skip catalog switcher buttons
    if (btn.id.startsWith('cat-btn-')) return;
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => {
            if (!b.id.startsWith('cat-btn-')) b.classList.remove('active');
        });
        document.querySelectorAll('.catalog-table-wrap').forEach(t => t.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
    });
});

// ═══ STICKY NAVIGATION & AUTO LINK ACTIVATION ═══
const nav = document.getElementById('main-nav');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

window.addEventListener('scroll', () => {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 20);
    document.getElementById('back-to-top')?.classList.toggle('visible', window.scrollY > 400);
    
    // Active navigation link detection
    let current = '';
    document.querySelectorAll('section[id]').forEach(s => {
        if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    document.querySelectorAll('.nav-link').forEach(l => {
        l.classList.toggle('active', l.getAttribute('href') === `#${current}`);
    });
});

navToggle?.addEventListener('click', () => {
    navLinks?.classList.toggle('open');
    const spans = navToggle.querySelectorAll('span');
    if (navLinks?.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
    } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
    }
});

document.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => {
    navLinks?.classList.remove('open');
    const spans = navToggle?.querySelectorAll('span');
    if (spans) {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
    }
}));

// ═══ STAT COUNTER ANIMATIONS ═══
function animateCounters() {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target, target = parseInt(el.dataset.target), start = performance.now();
            (function update(now) {
                const p = Math.min((now - start) / 2000, 1), eased = 1 - Math.pow(1 - p, 4);
                el.textContent = Math.round(target * eased);
                if (p < 1) requestAnimationFrame(update);
            })(start);
            observer.unobserve(el);
        });
    }, {threshold:.5});
    document.querySelectorAll('.stat-number[data-target]').forEach(c => observer.observe(c));
}

// ═══ SCROLL REVEAL ANIMATIONS ═══
function initScrollAnimations() {
    const els = document.querySelectorAll('.product-card,.trust-item,.info-card,.contact-method,.section-header');
    els.forEach(el => el.classList.add('fade-in'));
    const observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                observer.unobserve(e.target);
            }
        });
    }, {threshold:.1,rootMargin:'0px 0px -40px 0px'});
    els.forEach(el => observer.observe(el));
}

// ═══ GLASSMORPHISM BG PARTICLES ═══
function createParticles() {
    const c = document.getElementById('particles');
    if (!c) return;
    for (let i=0;i<24;i++) {
        const p = document.createElement('div');
        p.className='particle';
        p.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;animation-duration:${3+Math.random()*5}s;animation-delay:${Math.random()*5}s;width:${2+Math.random()*2}px;height:${2+Math.random()*2}px;${Math.random()>.7?'background:#f59e0b':''}`;
        c.appendChild(p);
    }
}

// ═══ CONTACT FORM SUBMISSION ═══
function handleSubmit(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;
    btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg> Yêu Cầu Đã Gửi Thành Công!';
    btn.style.background = 'linear-gradient(135deg,#10b981,#059669)';
    btn.style.borderColor = '#10b981';
    
    // Extract form values to notify
    const name = document.getElementById('cf-name')?.value || '';
    const phone = document.getElementById('cf-phone')?.value || '';
    const product = document.getElementById('cf-product').value;
    const message = document.getElementById('cf-message').value;
    
    console.log("Quotation requested:", {name, phone, product, message});
    
    setTimeout(() => {
        btn.innerHTML = orig;
        btn.style.background = '';
        btn.style.borderColor = '';
        e.target.reset();
    }, 4000);
}

// ═══ SMOOTH SCROLL ROUTER ═══
function scrollToSection(sel) { document.querySelector(sel)?.scrollIntoView({behavior:'smooth'}); }
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
        const t = document.querySelector(this.getAttribute('href'));
        if (t) { e.preventDefault(); t.scrollIntoView({behavior:'smooth'}); }
    });
});

// ═══ PLATFORM BOOTSTRAP ═══
document.addEventListener('DOMContentLoaded', () => {
    renderProductGrid();
    updateFilterCounts();
    applyFilters(); // Initial render and sort
    renderCatalogTOC();
    createParticles();
    animateCounters();
    initScrollAnimations();

    // ═══ SIDEBAR EVENT LISTENERS ═══
    const mobileTrigger = document.getElementById('mobile-filter-trigger');
    const sidebar = document.getElementById('catalog-sidebar');
    const sidebarClose = document.getElementById('sidebar-close');
    const searchInput = document.getElementById('sidebar-search-input');
    const searchClear = document.getElementById('sidebar-search-clear');
    
    if (mobileTrigger && sidebar) {
        mobileTrigger.addEventListener('click', () => {
            sidebar.classList.add('open');
        });
    }
    
    if (sidebarClose && sidebar) {
        sidebarClose.addEventListener('click', () => {
            sidebar.classList.remove('open');
        });
    }
    
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearchQuery = e.target.value;
            window.lhvVisibleLimit = 24;
            if (searchClear) {
                searchClear.style.display = currentSearchQuery ? 'block' : 'none';
            }
            applyFilters();
        });
    }
    
    if (searchClear && searchInput) {
        searchClear.addEventListener('click', () => {
            searchInput.value = '';
            currentSearchQuery = '';
            searchClear.style.display = 'none';
            applyFilters();
        });
    }
    
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 992 && sidebar && sidebar.classList.contains('open')) {
            if (!sidebar.contains(e.target) && !mobileTrigger.contains(e.target)) {
                sidebar.classList.remove('open');
            }
        }
    });

    // ═══ IMAGE PROTECTION — Anti-Copy Measures ═══
    // 1. Disable right-click on images
    document.addEventListener('contextmenu', function(e) {
        if (e.target.tagName === 'IMG') {
            e.preventDefault();
            showCopyNotice();
        }
    });

    // 2. Prevent drag on images
    document.addEventListener('dragstart', function(e) {
        if (e.target.tagName === 'IMG') {
            e.preventDefault();
        }
    });

    // 3. Prevent long-press save on mobile
    document.addEventListener('touchstart', function(e) {
        if (e.target.tagName === 'IMG') {
            e.target.style.webkitTouchCallout = 'none';
        }
    }, {passive: true});

    // Apply CSS protection to all images
    document.querySelectorAll('img').forEach(img => {
        img.style.webkitUserSelect = 'none';
        img.style.userSelect = 'none';
        img.style.pointerEvents = 'auto';
        img.setAttribute('draggable', 'false');
    });

    // MutationObserver to protect dynamically added images
    const observer = new MutationObserver(mutations => {
        mutations.forEach(m => {
            m.addedNodes.forEach(node => {
                if (node.tagName === 'IMG') {
                    node.setAttribute('draggable', 'false');
                    node.style.webkitUserSelect = 'none';
                    node.style.userSelect = 'none';
                }
                if (node.querySelectorAll) {
                    node.querySelectorAll('img').forEach(img => {
                        img.setAttribute('draggable', 'false');
                        img.style.webkitUserSelect = 'none';
                        img.style.userSelect = 'none';
                    });
                }
            });
        });
    });
    observer.observe(document.body, {childList: true, subtree: true});
});

// Copy protection notice
function showCopyNotice() {
    let notice = document.getElementById('copy-notice');
    if (!notice) {
        notice = document.createElement('div');
        notice.id = 'copy-notice';
        notice.innerHTML = '🔒 Hình ảnh được bảo vệ bởi Công ty TNHH MTV Long Hoa Vĩ<br><small>Liên hệ 0385 195 501 để nhận catalog chính thức</small>';
        notice.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:rgba(10,14,23,0.95);color:#f59e0b;padding:14px 28px;border-radius:12px;font-size:14px;z-index:99999;text-align:center;border:1px solid rgba(245,158,11,0.3);backdrop-filter:blur(10px);transition:opacity 0.3s;line-height:1.6;';
        document.body.appendChild(notice);
    }
    notice.style.opacity = '1';
    notice.style.display = 'block';
    clearTimeout(notice._timer);
    notice._timer = setTimeout(() => {
        notice.style.opacity = '0';
        setTimeout(() => notice.style.display = 'none', 300);
    }, 3000);
}

// ═══ LEGAL COMPLIANCE MODALS (Luật 91/2025/QH15 & Nghị định 356/2025/NĐ-CP) ═══
function openLegalModal(type) {
    const modal = document.getElementById('legal-modal');
    const body = document.getElementById('legal-modal-body');
    if (!modal || !body) return;

    let html = '';
    if (type === 'privacy') {
        html = `
            <div style="padding: 10px 5px;">
                <h2 style="color: #f59e0b; font-size: 22px; margin-bottom: 20px; border-bottom: 1px solid rgba(245,158,11,0.2); padding-bottom: 10px; font-weight: 700;">CHÍNH SÁCH BẢO MẬT VÀ XỬ LÝ DỮ LIỆU CÁ NHÂN</h2>
                <p style="font-size: 13px; color: rgba(255,255,255,0.6); margin-bottom: 20px; font-style: italic;">Ban hành và áp dụng từ ngày 01/01/2026. Tuân thủ nghiêm ngặt Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 và Nghị định số 356/2025/NĐ-CP quy định chi tiết Luật BVDLCN.</p>
                
                <h4 style="color: #f59e0b; font-size: 16px; margin: 15px 0 10px 0;">1. CĂN CỨ PHÁP LÝ</h4>
                <p>Chính sách này được xây dựng và thực thi tuyệt đối theo các văn bản quy phạm pháp luật hiện hành của nước Cộng hòa Xã hội Chủ nghĩa Việt Nam:</p>
                <ul style="padding-left: 20px; margin-bottom: 15px;">
                    <li><strong>Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15</strong> (có hiệu lực từ ngày 01/01/2026).</li>
                    <li><strong>Nghị định số 356/2025/NĐ-CP</strong> quy định chi tiết thi hành Luật Bảo vệ dữ liệu cá nhân (có hiệu lực từ ngày 01/01/2026).</li>
                    <li><strong>Luật Giao dịch điện tử số 20/2023/QH15</strong> (có hiệu lực từ ngày 01/07/2024).</li>
                </ul>

                <h4 style="color: #f59e0b; font-size: 16px; margin: 15px 0 10px 0;">2. ĐƠN VỊ KIỂM SOÁT VÀ XỬ LÝ DỮ LIỆU</h4>
                <p><strong>Bên Kiểm soát và xử lý dữ liệu cá nhân:</strong> Công ty TNHH MTV Long Hoa Vĩ.</p>
                <p>Địa chỉ trụ sở: thành phố Biên Hòa, tỉnh Đồng Nai, Việt Nam.</p>
                <p>Mã số thuế: 3602508043.</p>

                <h4 style="color: #f59e0b; font-size: 16px; margin: 15px 0 10px 0;">3. CÁC DỮ LIỆU CÁ NHÂN ĐƯỢC THU THẬP VÀ XỬ LÝ</h4>
                <p>Theo nguyên tắc thu thập tối thiểu quy định tại <strong>Điều 8 Luật số 91/2025/QH15</strong>, chúng tôi chỉ thu thập các dữ liệu cá nhân cơ bản cần thiết để phục vụ mục đích tư vấn báo giá sản phẩm kỹ thuật:</p>
                <ul style="padding-left: 20px; margin-bottom: 15px;">
                    <li>Họ và tên khách hàng (chủ thể dữ liệu).</li>
                    <li>Số điện thoại liên hệ.</li>
                    <li>Địa chỉ email cá nhân hoặc email công ty.</li>
                    <li>Tên đơn vị/công ty công tác.</li>
                    <li>Danh sách sản phẩm/vật tư kỹ thuật quan tâm.</li>
                </ul>

                <h4 style="color: #f59e0b; font-size: 16px; margin: 15px 0 10px 0;">4. MỤC ĐÍCH XỬ LÝ DỮ LIỆU</h4>
                <p>Dữ liệu cá nhân thu thập thông qua biểu mẫu liên hệ sẽ được xử lý cho các mục đích chính đáng sau:</p>
                <ul style="padding-left: 20px; margin-bottom: 15px;">
                    <li>Tư vấn kỹ thuật, gửi file catalog sản phẩm chi tiết của búa khoan, mũi khoan, cần khoan.</li>
                    <li>Lập báo giá thương mại chính thức theo nhu cầu dự án.</li>
                    <li>Liên hệ hỗ trợ kỹ thuật và thực hiện hợp đồng mua bán thiết bị.</li>
                </ul>

                <h4 style="color: #f59e0b; font-size: 16px; margin: 15px 0 10px 0;">5. QUYỀN CỦA CHỦ THỂ DỮ LIỆU (KHÁCH HÀNG)</h4>
                <p>Khách hàng có đầy đủ các quyền của chủ thể dữ liệu đối với dữ liệu cá nhân của mình theo quy định tại <strong>Chương II Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15</strong>:</p>
                <ul style="padding-left: 20px; margin-bottom: 15px;">
                    <li><strong>Quyền được biết & thông báo:</strong> Được biết về hoạt động xử lý dữ liệu của mình (Điều 16).</li>
                    <li><strong>Quyền truy cập:</strong> Xem và yêu cầu cung cấp dữ liệu đã thu thập (Điều 17).</li>
                    <li><strong>Quyền chỉnh sửa:</strong> Yêu cầu cập nhật, sửa đổi thông tin chưa chính xác (Điều 18).</li>
                    <li><strong>Quyền xóa dữ liệu:</strong> Yêu cầu hủy bỏ, xóa hoàn toàn dữ liệu cá nhân (Điều 19).</li>
                    <li><strong>Quyền rút lại sự đồng ý:</strong> Rút lại sự đồng ý cho phép xử lý dữ liệu bất cứ lúc nào.</li>
                    <li><strong>Quyền khiếu nại, tố cáo:</strong> Khiếu nại lên cơ quan chuyên trách bảo vệ dữ liệu cá nhân (Điều 23).</li>
                </ul>
                <p style="font-style: italic; color: rgba(255,255,255,0.7);">* Để thực hiện bất kỳ quyền nào trên đây, quý khách vui lòng liên hệ trực tiếp với chúng tôi qua số điện thoại 0385 195 501. Chúng tôi sẽ phản hồi và xử lý yêu cầu của quý khách trong vòng 02 ngày làm việc theo quy định tại <strong>Điều 5 Nghị định số 356/2025/NĐ-CP</strong>.</p>

                <h4 style="color: #f59e0b; font-size: 16px; margin: 15px 0 10px 0;">6. BIỆN PHÁP BẢO MẬT VÀ AN TOÀN THÔNG TIN</h4>
                <p>Tuân thủ nghiêm ngặt quy định tại <strong>Điều 26, Điều 27 Luật số 91/2025/QH15</strong> và <strong>Điều 9 Nghị định số 356/2025/NĐ-CP</strong>, Công ty TNHH MTV Long Hoa Vĩ áp dụng các biện pháp tổ chức và kỹ thuật bảo mật nghiêm ngặt:</p>
                <ul style="padding-left: 20px; margin-bottom: 15px;">
                    <li><strong>Mã hóa dữ liệu:</strong> Áp dụng công nghệ mã hóa dữ liệu cá nhân ở trạng thái truyền tải và trạng thái tĩnh (theo Điều 12 Luật số 91/2025/QH15).</li>
                    <li><strong>Bảo mật lưu trữ:</strong> Dữ liệu được lưu trữ trên hệ thống an toàn biệt lập, phân quyền truy cập nghiêm ngặt đối với nhân viên phụ trách tư vấn.</li>
                    <li><strong>Thời hạn lưu trữ:</strong> Dữ liệu được lưu trữ cho đến khi hoàn thành mục đích tư vấn thương mại, hoặc bị xóa vĩnh viễn khi có yêu cầu hợp lệ của chủ thể dữ liệu (theo Điều 14 Luật số 91/2025/QH15).</li>
                </ul>
            </div>
        `;
    } else if (type === 'terms') {
        html = `
            <div style="padding: 10px 5px;">
                <h2 style="color: #f59e0b; font-size: 22px; margin-bottom: 20px; border-bottom: 1px solid rgba(245,158,11,0.2); padding-bottom: 10px; font-weight: 700;">ĐIỀU KHOẢN DỊCH VỤ VÀ CHÍNH SÁCH GIAO DỊCH</h2>
                <p style="font-size: 13px; color: rgba(255,255,255,0.6); margin-bottom: 20px; font-style: italic;">Ban hành và áp dụng từ ngày 01/01/2026. Tuân thủ nghiêm ngặt Luật Giao dịch điện tử số 20/2023/QH15 và Nghị định số 52/2013/NĐ-CP về thương mại điện tử.</p>

                <h4 style="color: #f59e0b; font-size: 16px; margin: 15px 0 10px 0;">1. THÔNG TIN DOANH NGHIỆP</h4>
                <p>Website này thuộc quyền sở hữu và vận hành bởi:</p>
                <p><strong>CÔNG TY TNHH MỘT THÀNH VIÊN LONG HOA VĨ</strong></p>
                <p>Địa chỉ trụ sở chính: thành phố Biên Hòa, tỉnh Đồng Nai, Việt Nam.</p>
                <p>Mã số thuế: 3602508043 (Cấp bởi Sở Kế hoạch và Đầu tư tỉnh Đồng Nai).</p>
                <p>Người đại diện pháp luật: Cô Hoa.</p>
                <p>Hotline hỗ trợ khách hàng: 0385 195 501.</p>

                <h4 style="color: #f59e0b; font-size: 16px; margin: 15px 0 10px 0;">2. PHẠM VI ÁP DỤNG & MỤC TIÊU HOẠT ĐỘNG</h4>
                <p>Website này được thiết lập như một cổng thông tin kỹ thuật chính thức nhằm giới thiệu các sản phẩm thiết bị khoan đá, búa khoan ngầm DTH, mũi khoan ren, cần khoan và các phụ kiện vật tư cơ khí nặng phục vụ khai khoáng, khoan giếng và xây dựng.</p>
                <p><strong>Lưu ý quan trọng:</strong> Website này chỉ hỗ trợ duyệt catalog kỹ thuật và gửi yêu cầu tư vấn báo giá trực tuyến. Website không tích hợp chức năng thanh toán trực tiếp hay đặt hàng tự động. Mọi giao dịch thương mại, phương thức thanh toán, thời gian giao nhận hàng sẽ được hai bên thỏa thuận chính thức bằng hợp đồng kinh tế bằng văn bản.</p>

                <h4 style="color: #f59e0b; font-size: 16px; margin: 15px 0 10px 0;">3. SỞ HỮU TRÍ TUỆ VÀ BẢO VỆ BẢN QUYỀN HÌNH ẢNH</h4>
                <p>Toàn bộ tài nguyên hình ảnh thiết bị, bản vẽ kỹ thuật CAD, bảng tra cứu kích thước và nội dung biên soạn catalog trên website này thuộc sở hữu trí tuệ chính thức hoặc quyền phân phối hợp pháp của Công ty TNHH MTV Long Hoa Vĩ.</p>
                <p>Để ngăn ngừa việc sao chép bất hợp pháp gây tổn hại thương mại, mọi hình ảnh catalog trên website đều được đóng dấu bản quyền chéo <strong>"LONG HOA VĨ | 0385 195 501"</strong>. Nghiêm cấm mọi hành vi tự ý cắt xén, sao chép hoặc đăng tải lại tài nguyên hình ảnh của chúng tôi khi chưa có văn bản đồng ý chính thức từ Long Hoa Vĩ.</p>

                <h4 style="color: #f59e0b; font-size: 16px; margin: 15px 0 10px 0;">4. CHÍNH SÁCH BẢO HÀNH VÀ KHIẾU NẠI</h4>
                <p>Mọi sản phẩm do Long Hoa Vĩ cung cấp đều tuân thủ chính sách bảo hành chính hãng từ nhà sản xuất:</p>
                <ul style="padding-left: 20px; margin-bottom: 15px;">
                    <li>Bảo hành lỗi kỹ thuật do nhà sản xuất đối với vỏ búa, quả đập, piston theo đúng tiêu chuẩn kỹ thuật cam kết.</li>
                    <li>Hỗ trợ kỹ thuật 24/7, cử chuyên viên đến thực địa kiểm tra cấu trúc đá và tư vấn áp lực khí nén phù hợp đối với các dự án khoan ngầm phức tạp.</li>
                </ul>

                <h4 style="color: #f59e0b; font-size: 16px; margin: 15px 0 10px 0;">5. GIẢI QUYẾT TRANH CHẤP</h4>
                <p>Mọi tranh chấp phát sinh từ hoặc liên quan đến việc sử dụng website hoặc giao dịch mua bán hàng hóa sẽ được ưu tiên giải quyết bằng thương lượng, hòa giải trên tinh thần hợp tác cùng có lợi. Trường hợp không thể thương lượng hòa giải, tranh chấp sẽ được đưa ra phân xử tại Tòa án có thẩm quyền tại tỉnh Đồng Nai theo quy định của pháp luật Việt Nam.</p>
            </div>
        `;
    } else if (type === 'copyright') {
        html = `
            <div style="padding: 10px 5px;">
                <h2 style="color: #f59e0b; font-size: 22px; margin-bottom: 20px; border-bottom: 1px solid rgba(245,158,11,0.2); padding-bottom: 10px; font-weight: 700;">TUYÊN BỐ BẢN QUYỀN, QUYỀN PHÂN PHỐI VÀ ĐẠI DIỆN THƯƠNG MẠI</h2>
                <p style="font-size: 13px; color: rgba(255,255,255,0.6); margin-bottom: 20px; font-style: italic;">Ban hành và áp dụng từ ngày 01/01/2026. Tuân thủ nghiêm ngặt Luật Sở hữu trí tuệ và Luật Thương mại của nước Cộng hòa Xã hội Chủ nghĩa Việt Nam.</p>

                <h4 style="color: #f59e0b; font-size: 16px; margin: 15px 0 10px 0;">1. CĂN CỨ PHÁP LÝ</h4>
                <p>Chính sách này được xây dựng trên cơ sở bảo vệ quyền lợi hợp pháp của doanh nghiệp và tuân thủ các quy định pháp luật Việt Nam hiện hành:</p>
                <ul style="padding-left: 20px; margin-bottom: 15px; line-height: 1.6;">
                    <li><strong>Luật Sở hữu trí tuệ số 50/2005/QH11</strong> (được sửa đổi, bổ sung năm 2022) về bảo hộ quyền tác giả đối với tác phẩm phái sinh (bản dịch, biên soạn) và tác phẩm sưu tập.</li>
                    <li><strong>Luật Thương mại số 36/2005/QH11</strong> quy định về quyền đại diện thương mại, quyền phân phối và giới thiệu hàng hóa của thương nhân phân phối.</li>
                    <li><strong>Bộ luật Hình sự số 100/2015/QH13</strong> (sửa đổi, bổ sung năm 2017) về quy định xử lý hành vi xâm phạm quyền tác giả.</li>
                </ul>

                <h4 style="color: #f59e0b; font-size: 16px; margin: 15px 0 10px 0;">2. PHẠM VI BẢO HỘ & ĐẶC ĐIỂM SỞ HỮU TRÍ TUỆ</h4>
                <p>Để đảm bảo tính minh bạch đối với các đối tác và khách hàng, <strong>Công ty TNHH MTV Long Hoa Vĩ</strong> xác định rõ phạm vi bảo hộ sở hữu trí tuệ trên website này như sau:</p>
                <ul style="padding-left: 20px; margin-bottom: 15px; line-height: 1.6;">
                    <li><strong>Nội dung dịch thuật, Việt hóa và Biên soạn kỹ thuật:</strong> Long Hoa Vĩ giữ quyền tác giả đối với toàn bộ bản dịch tiếng Việt, nội dung mô tả sản phẩm, tài liệu hướng dẫn tra cứu và các thông tin tư vấn kỹ thuật đã được đội ngũ chúng tôi tổng hợp, biên tập và trình bày trên website này.</li>
                    <li><strong>Hình ảnh Danh mục & Catalog sản phẩm:</strong> Quyền tác giả đối với toàn bộ các trang tài liệu hình ảnh catalog, sơ đồ cấu trúc thiết bị và phụ kiện đã được số hóa, Việt hóa nội dung chú thích và hiệu chỉnh đồ họa trực quan để phục vụ công tác giới thiệu sản phẩm tại Việt Nam.</li>
                    <li><strong>Hệ thống Thông số Kỹ thuật:</strong> Bảng tra cứu dữ liệu quy cách chi tiết (áp suất khí nén, đường kính ngoài, trọng lượng...) được chọn lọc, sắp xếp và tối ưu hiển thị dưới dạng cơ sở dữ liệu tra cứu trực tuyến trên website thuộc quyền sở hữu sưu tập của chúng tôi.</li>
                    <li><strong>TUYÊN BỐ MIỄN TRỪ & GIỚI HẠN SỞ HỮU GỐC:</strong> Chúng tôi tuyên bố rõ ràng <strong>không sở hữu kiểu dáng công nghiệp gốc hoặc bằng sáng chế cơ khí gốc</strong> của các mẫu thiết bị khoan cơ khí nặng. Các thiết kế này thuộc quyền sở hữu trí tuệ hợp pháp của các tập đoàn sản xuất thiết bị khai khoáng đối tác. Long Hoa Vĩ hoạt động với tư cách là đơn vị nhập khẩu, phân phối, chịu trách nhiệm kỹ thuật và bảo hành chính thức tại thị trường Việt Nam.</li>
                </ul>
                <h4 style="color: #f59e0b; font-size: 16px; margin: 15px 0 10px 0;">3. BIỆN PHÁP BẢO VỆ CÔNG NGHỆ CHỐNG SAO CHÉP</h4>
                <p>Nhằm bảo vệ thành quả biên soạn và ngăn chặn các hành vi giả mạo thông tin gây ảnh hưởng đến khách hàng, chúng tôi áp dụng các giải pháp tự bảo vệ kỹ thuật số:</p>
                <ul style="padding-left: 20px; margin-bottom: 15px; line-height: 1.6;">
                    <li><strong>Dấu bản quyền số (Watermark) chéo:</strong> Việc hiển thị dấu mờ chéo nhẹ <strong>"LONG HOA VĨ | 0385 195 501"</strong> trên hình ảnh catalog và album ảnh thực tế là biện pháp nhận diện thương mại chính quy, giúp đối tác xác thực nguồn cấp hàng chính hãng.</li>
                    <li><strong>Yêu cầu tôn trọng bản quyền hình ảnh:</strong> Nghiêm cấm các hành vi tự ý cắt ghép hình ảnh, tẩy xóa dấu nhận diện thương hiệu hoặc sử dụng tài nguyên của Long Hoa Vĩ vào mục đích thương mại phi pháp.</li>
                </ul>

                <h4 style="color: #f59e0b; font-size: 16px; margin: 15px 0 10px 0;">4. CHÍNH SÁCH PHỐI HỢP XỬ LÝ VI PHẠM</h4>
                <p>Trong trường hợp phát hiện các hành vi sao chép trái phép, giả mạo nhãn hiệu hoặc sử dụng hình ảnh thuộc quyền sở hữu của Long Hoa Vĩ để thực hiện hành vi cạnh tranh không lành mạnh, công ty sẽ thực hiện các biện pháp phối hợp cùng cơ quan chức năng:</p>
                <ul style="padding-left: 20px; margin-bottom: 15px; line-height: 1.6;">
                    <li>Gửi thông báo bằng văn bản yêu cầu gỡ bỏ tài nguyên sao chép hoặc giả mạo.</li>
                    <li>Kiến nghị xử lý hành chính theo quy định đối với các hành vi vi phạm về cạnh tranh và sở hữu trí tuệ đến cơ quan quản lý nhà nước có thẩm quyền.</li>
                    <li>Tiến hành các biện pháp pháp lý cần thiết để bảo vệ quyền lợi hợp pháp của doanh nghiệp và khách hàng.</li>
                </ul>
            </div>
        `;
    }

    body.innerHTML = html;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // block scrolling behind modal
}

function closeLegalModal() {
    const modal = document.getElementById('legal-modal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // restore scrolling
    }
}

// Close legal modal on overlay click
document.addEventListener('click', function(e) {
    const modal = document.getElementById('legal-modal');
    if (e.target === modal) {
        closeLegalModal();
    }
});

