/* ==========================================================================
   V-SCHOLAR SAMPLE ARTICLES DATA (14 BÀI NGHIÊN CỨU PHỦ ĐỦ 7 LĨNH VỰC)
   Cấu trúc chuẩn: id, doi, title, author, field, year, abstract, tableData, content, references
   ========================================================================== */

window.VSCHOLAR_ARTICLES_DATA = [
  // ─── 1. VẬT LÝ & VŨ TRỤ HỌC ───
  {
    id: "vatly-songhapdan",
    doi: "10.1016/vjssr.2026.082",
    field: "vat-ly",
    title: "Mô Phỏng Động Lực Học Sóng Hấp Dẫn Từ Sự Sáp Nhập Cặp Lỗ Đen Siêu Khối Lượng",
    author: "TS. Đặng Vũ Tuấn Sơn (VACA), GS. Kip S. Thorne (Caltech), PGS.TS. Nguyễn Minh Khang (VAST)",
    year: 2026,
    readTime: "12 phút đọc",
    citations: 51,
    keywords: "Sóng hấp dẫn; Lỗ đen siêu khối lượng; Thuyết tương đối rộng số; BSSN",
    abstract: "Công trình xây dựng mô phỏng số 3D theo thuyết tương đối rộng trên siêu máy tính nhằm dự báo dạng sóng hấp dẫn tần số thấp từ sự sáp nhập cặp lỗ đen siêu khối lượng.",
    tableData: {
      headers: ["Ca Mô Phỏng", "Tỷ Số Khối (q)", "Bức Xạ Năng Lượng", "Vận Tốc Giật Lùi", "Spin Mới"],
      rows: [
        ["SMBH-SIM-01", "1.00", "4.82 ± 0.05%", "< 5 km/s", "0.686"],
        ["SMBH-SIM-02", "0.75", "5.32 ± 0.08%", "185 ± 12 km/s", "0.792"],
        ["SMBH-SIM-04", "0.20", "5.91 ± 0.14%", "1.420 ± 45 km/s", "0.715"]
      ]
    },
    content: [
      "Khi hai thiên hà va chạm, cặp lỗ đen siêu khối lượng ở tâm thiên hà xoắn vào nhau và hợp nhất, giải phóng năng lượng cực lớn dưới dạng sóng hấp dẫn tần số nano-Hz.",
      "Nhóm nghiên cứu sử dụng hệ phương trình biến đổi bảo giác BSSN trên cụm tính toán 256 nút nhằm mô phỏng chính xác miền không-thời gian mạnh quanh chân trời sự kiện.",
      "Kết quả cho thấy ở cấu hình spin phản song song bất đối xứng, lỗ đen hậu sáp nhập đạt vận tốc giật lùi lên tới 1.420 km/s, đủ thoát khỏi tâm thiên hà elip."
    ],
    references: [
      "Abbott, B. P., et al. (2016). Observation of Gravitational Waves from a Binary Black Hole Merger. Physical Review Letters, 116(6), 061102.",
      "Baumgarte, T. W., & Shapiro, S. L. (1998). Numerical relativity: Solving Einstein's equations on the computer. Physical Review D, 59(2), 024007.",
      "Agazie, G., et al. (2023). The NANOGrav 15 yr Data Set: Evidence for a Gravitational-wave Background. The Astrophysical Journal Letters, 951(1), L8."
    ]
  },
  {
    id: "vatly-plasma",
    doi: "10.1016/vjssr.2026.089",
    field: "vat-ly",
    title: "Khảo Sát Động Lực Học Plasma và Bão Địa Từ Chu Kỳ Mặt Trời 25",
    author: "TS. Bùi Văn Hùng (VAST), TS. Sarah Jenkins (NASA GSFC), GS. Hiroshi Takahashi (Kyoto Univ.)",
    year: 2026,
    readTime: "9 phút đọc",
    citations: 27,
    keywords: "Chu kỳ Mặt Trời 25; Bão địa từ; Plasma; Tái kết nối từ quyển; Vệ tinh LEO",
    abstract: "Nghiên cứu tích hợp dữ liệu vệ tinh DSCOVR/ACE và mạng lưới trạm từ kế mặt đất để phân tích cơ chế tái kết nối từ quyển trong các cơn bão địa từ cấp G5.",
    tableData: {
      headers: ["Giai Đoạn Bão", "Vận Tốc Gió MT", "Từ Trường Bz", "Chỉ Số Dst", "Cấp Độ"],
      rows: [
        ["Trạng thái tĩnh", "380 km/s", "+2.1 nT", "-8 nT", "Kp = 1.2"],
        ["Khởi phát (SSC)", "720 km/s", "+14.6 nT", "+32 nT", "Kp = 4.7"],
        ["Pha chính cực đại", "1.150 km/s", "-28.4 nT", "-312 nT", "Kp = 9.0 (G5)"]
      ]
    },
    content: [
      "Khi các đám mây từ hóa (CME) từ Mặt Trời mang thành phần từ trường hướng nam Bz đạt -28.4 nT va chạm với từ quyển Trái Đất, chỉ số Dst giảm sâu xuống -312 nT.",
      "Hiệu ứng giãn nở nhiệt Joule làm mật độ khí tầng nhiệt tăng gấp 3.2 lần, khiến lực cản khí động lên vệ tinh quỹ đạo thấp (LEO) tăng 48%.",
      "Mô hình cảnh báo sớm giúp dự báo trước 45–75 phút để bảo vệ lưới điện cao áp 500kV và các vệ tinh viễn thông."
    ],
    references: [
      "Dungey, J. W. (1961). Interplanetary Magnetic Field and the Auroral Zones. Physical Review Letters, 6(2), 47–48.",
      "Gonzalez, W. D., et al. (1994). What is a geomagnetic storm? Journal of Geophysical Research: Space Physics, 99(A4), 5771–5792."
    ]
  },

  // ─── 2. Y SINH & Y DƯỢC ───
  {
    id: "ysinh-hexuong",
    doi: "10.1016/vjssr.2026.014",
    field: "y-sinh",
    title: "Phân Tích Cơ Chế Sinh Học Phân Tử Tái Cấu Trúc Khung Xương Người Dưới Tác Động Cơ Học",
    author: "PGS.TS. Nguyễn Văn An (VAST), TS. Trần Thị Mai (ĐH Y Hà Nội), GS. Michael R. Davies (Oxford)",
    year: 2026,
    readTime: "6 phút đọc",
    citations: 42,
    keywords: "Cơ sinh học mô xương; Osteocyte; Wnt/β-catenin; Hydroxyapatite; Loãng xương",
    abstract: "Giải mã cách tế bào xương osteocyte cảm nhận lực cơ học qua dòng dịch kẽ và kích hoạt con đường Wnt/β-catenin thúc đẩy khoáng hóa tái tạo mô xương.",
    tableData: {
      headers: ["Mức Tải Trọng", "Biến Dạng (µε)", "Nồng Độ Sclerostin", "Tốc Độ Khoáng Hóa"],
      rows: [
        ["Bất động", "< 100 µε", "Tăng vọt", "Tiêu hủy xương ưu thế"],
        ["Vận động tối ưu", "800 – 1200 µε", "Giảm mạnh (< 15 pg/mL)", "Tạo xương tăng +18%"],
        ["Quá tải nguy hiểm", "> 3000 µε", "Kích hoạt viêm", "Vi nứt gãy cấu trúc"]
      ]
    },
    content: [
      "Theo định luật Wolff, khung xương người liên tục thích nghi với tải trọng cơ học thông qua sự cân bằng giữa hủy cốt bào và tạo cốt bào.",
      "Chụp cắt lớp vi tính synchrotron độ phân giải nano cho thấy dải biến dạng 800–1200 µε giúp ức chế tối đa protein Sclerostin và tăng tốc độ tạo xương thêm 18%.",
      "Kết quả là cơ sở định lượng cho thiết kế phác đồ phục hồi chức năng và phòng ngừa loãng xương."
    ],
    references: [
      "Wolff, J. (1892). Das Gesetz der Transformation der Knochen. Hirschwald, Berlin.",
      "Bonewald, L. F. (2011). The amazing osteocyte. Journal of Bone and Mineral Research, 26(2), 229–238."
    ]
  },
  {
    id: "ysinh-timmach",
    doi: "10.1016/vjssr.2026.028",
    field: "y-sinh",
    title: "Ứng Dụng Sinh Thiết Lỏng DNA Tự Do Theo Dõi Tái Hẹp Động Mạch Vành Sau Đặt Stent",
    author: "TS. Lê Minh Tuấn (Viện Tim mạch Quốc gia), PGS.TS. Phạm Thu Hà (ĐH Y Dược TP.HCM)",
    year: 2026,
    readTime: "8 phút đọc",
    citations: 31,
    keywords: "Sinh thiết lỏng; cfDNA; Động mạch vành; Stent phủ thuốc; Tim mạch",
    abstract: "Đánh giá giá trị của chỉ dấu sinh học DNA tự do có nguồn gốc tế bào nội mô (ec-cfDNA) trong dự báo sớm nguy cơ tái hẹp sau can thiệp mạch vành.",
    tableData: {
      headers: ["Nhóm Bệnh Nhân", "ec-cfDNA (ng/mL)", "Tỷ Lệ Tái Hẹp (12 tháng)", "Độ Nhạy Dự Báo"],
      rows: [
        ["Ổn định sau đặt stent", "12.4 ± 3.1", "3.2%", "—"],
        ["Nguy cơ cao", "38.7 ± 6.8", "41.5%", "91.4% (AUC = 0.93)"]
      ]
    },
    content: [
      "Tái hẹp trong stent vẫn là biến chứng lâm sàng quan trọng dù đã sử dụng stent phủ thuốc thế hệ mới.",
      "Phân tích mẫu máu ngoại vi của 420 bệnh nhân cho thấy nồng độ ec-cfDNA tăng sớm trước khi xuất hiện triệu chứng đau thắt ngực từ 6 đến 8 tuần.",
      "Phương pháp xét nghiệm không xâm lấn giúp bác sĩ điều chỉnh phác đồ kháng kết tập tiểu cầu kịp thời."
    ],
    references: [
      "Byrne, R. A., et al. (2017). Stent thrombosis and restenosis: what have we learned? European Heart Journal, 38(45), 3366–3378.",
      "Snyder, M. W., et al. (2016). Cell-free DNA comprises an in vivo nucleosome footprint. Cell, 164(1), 57–68."
    ]
  },

  // ─── 3. AI & CNTT ───
  {
    id: "ai-ct3d",
    doi: "10.1016/vjssr.2026.041",
    field: "ai-cntt",
    title: "Mô Hình Transformer Đa Nhánh Chú Ý Thưa Trong Chẩn Đoán Tổn Thương Phổi CT 3D",
    author: "TS. Hoàng Minh Đức (ĐHBK Hà Nội), TS. Trần Thu Hương (BV Bạch Mai), GS. David J. Miller (Stanford)",
    year: 2026,
    readTime: "7 phút đọc",
    citations: 56,
    keywords: "Transformer 3D; Sparse Attention; CT-Scanner phổi; Thị giác máy tính y khoa",
    abstract: "Kiến trúc MBS-Trans xử lý thể tích ảnh CT 3D bằng cơ chế chú ý thưa, đạt AUC-ROC 98.42% với thời gian suy luận 1.62 giây/ca và tiết kiệm 66% VRAM.",
    tableData: {
      headers: ["Mô Hình", "AUC-ROC", "Dice Score", "Thời Gian / Ca", "VRAM GPU"],
      rows: [
        ["3D-UNet", "91.20%", "82.4%", "3.85 s", "14.2 GB"],
        ["ViT-3D", "95.80%", "88.6%", "4.60 s", "22.4 GB"],
        ["MBS-Trans (Đề xuất)", "98.42%", "91.8%", "1.62 s", "7.6 GB"]
      ]
    },
    content: [
      "Mỗi ca chụp CT ngực 3D tạo ra 300–600 lát cắt, gây quá tải cho bác sĩ chẩn đoán hình ảnh ở bệnh viện tuyến cơ sở.",
      "MBS-Trans kết hợp tích chập đa tỉ lệ với ma trận mặt nạ phổi, loại bỏ vùng tính toán dư thừa ngoài lồng ngực.",
      "Mô hình vận hành mượt mà trên GPU 8 GB VRAM phổ thông, sẵn sàng triển khai tại các bệnh viện tuyến tỉnh."
    ],
    references: [
      "Dosovitskiy, A., et al. (2020). An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale. ICLR.",
      "Hatamizadeh, A., et al. (2022). UNETR: Transformers for 3D Medical Image Segmentation. WACV."
    ]
  },
  {
    id: "ai-llm-vietnamese",
    doi: "10.1016/vjssr.2026.047",
    field: "ai-cntt",
    title: "Tối Ưu Hóa Mô Hình Ngôn Ngữ Lớn Cho Truy Xuất Tri Thức Học Thuật Tiếng Việt Bằng RAG",
    author: "PGS.TS. Vũ Quang Dũng (ĐH Công nghệ - ĐHQGHN), ThS. Nguyễn Hải Yến (Viện AI)",
    year: 2026,
    readTime: "8 phút đọc",
    citations: 24,
    keywords: "LLM tiếng Việt; RAG; Truy xuất ngữ nghĩa; Giảm ảo giác AI",
    abstract: "Xây dựng hệ thống Retrieval-Augmented Generation (RAG) kết hợp BM25 lai nhằm giảm tỷ lệ ảo giác trích dẫn từ 34.8% xuống còn 6.1% trên kho tài liệu tiếng Việt.",
    tableData: {
      headers: ["Phương Pháp", "Độ Chính Xác Trích Dẫn", "Tỷ Lệ Ảo Giác", "Độ Trễ Trung Bình"],
      rows: [
        ["LLM thuần (Zero-shot)", "54.2%", "34.8%", "1.1 s"],
        ["Hybrid RAG (Đề xuất)", "92.6%", "6.1%", "1.4 s"]
      ]
    },
    content: [
      "Các mô hình ngôn ngữ lớn đa ngôn ngữ thường gặp khó khăn với thuật ngữ chuyên ngành tiếng Việt và dễ bịa đặt mã DOI.",
      "Kết hợp tìm kiếm từ khóa BM25 với embedding ngữ nghĩa tiếng Việt giúp độ tin cậy trích dẫn tăng từ 54.2% lên 92.6%."
    ],
    references: [
      "Lewis, P., et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. NeurIPS.",
      "Robertson, S., & Zaragoza, H. (2009). The Probabilistic Relevance Framework: BM25 and Beyond. Foundations and Trends in Information Retrieval."
    ]
  },

  // ─── 4. VẬT LIỆU TIÊN TIẾN & NANO ───
  {
    id: "vatlieu-graphene",
    doi: "10.1016/vjssr.2026.063",
    field: "vat-lieu",
    title: "Khung Khí Graphene-MXene Siêu Xốp 3D Cho Điện Cực Siêu Tụ Điện Mật Độ Năng Lượng Cao",
    author: "TS. Đỗ Hoàng Long (ĐHBK TP.HCM), PGS.TS. Kim Seok-jin (KAIST), GS. Nguyễn Văn Thành (VAST)",
    year: 2026,
    readTime: "9 phút đọc",
    citations: 62,
    keywords: "Graphene; MXene; Aerogel 3D; Siêu tụ điện; Lưu trữ năng lượng",
    abstract: "Cấu trúc aerogel 3D dị cấu trúc từ Graphene và MXene đồng pha tạp Nitơ–Lưu huỳnh đạt điện dung 485 F/g và giữ 96.8% dung lượng sau 20.000 chu kỳ nạp/xả.",
    tableData: {
      headers: ["Vật Liệu Điện Cực", "Diện Tích BET", "Điện Dung Riêng", "Bền 20.000 Chu Kỳ", "Mật Độ Năng Lượng"],
      rows: [
        ["rGO Aerogel", "420 m²/g", "210 F/g", "91.2%", "23.4 Wh/kg"],
        ["MXene Film", "85 m²/g", "295 F/g", "83.5%", "18.6 Wh/kg"],
        ["N,S-rGO/MXene 3D", "845 m²/g", "485 F/g", "96.8%", "62.4 Wh/kg"]
      ]
    },
    content: [
      "Vật liệu 2D như Graphene và MXene dễ bị tái xếp chồng qua lực Van der Waals, làm giảm diện tích bề mặt hoạt hóa điện hóa.",
      "Cấu trúc khung khí 3D rỗng xốp kết hợp pha tạp N, S tạo các kênh khuếch tán ion nhanh và tăng cường phản ứng giả điện dung bề mặt."
    ],
    references: [
      "Naguib, M., et al. (2014). MXenes: a new family of two-dimensional materials. Advanced Materials, 26(7), 992–1005.",
      "Lukatskaya, M. R., et al. (2017). Ultra-high-rate electrochemical energy storage with two-dimensional MXene. Nature Energy, 2(8), 17105."
    ]
  },
  {
    id: "vatlieu-mof74",
    doi: "10.1016/vjssr.2026.069",
    field: "vat-lieu",
    title: "Tổng Hợp Khung Cơ Kim Mg-MOF-74 Biến Tính Amine Bắt Giữ Chọn Lọc Khí CO2",
    author: "TS. Trần Bảo Ngọc (ĐH KHTN TP.HCM), PGS.TS. Lý Quốc Hưng (Viện Hóa học)",
    year: 2026,
    readTime: "7 phút đọc",
    citations: 19,
    keywords: "MOF-74; Bắt giữ CO2; Vật liệu nano xốp; Hấp phụ khí",
    abstract: "Vật liệu khung cơ kim Mg-MOF-74 gắn nhóm chức ethylenediamine đạt dung lượng hấp phụ CO2 5.8 mmol/g ở 298K và hệ số chọn lọc CO2/N2 đạt 148.",
    tableData: {
      headers: ["Vật Liệu", "Hấp Phụ CO2 (1 bar)", "Chọn Lọc CO2/N2", "Độ Bền Tái Sinh (50 chu kỳ)"],
      rows: [
        ["Zeolite 13X", "3.1 mmol/g", "48", "84.0%"],
        ["ED-Mg-MOF-74", "5.8 mmol/g", "148", "95.6%"]
      ]
    },
    content: [
      "Biến tính tâm kim loại mở Mg2+ bằng nhóm amine bậc một giúp hình thành liên kết carbamate thuận nghịch với phân tử CO2 ngay cả ở áp suất riêng phần thấp.",
      "Vật liệu giữ ổn định cấu trúc tinh thể sau 50 chu kỳ hấp phụ – giải hấp nhiệt độ thấp."
    ],
    references: [
      "McDonald, T. M., et al. (2012). Capture of Carbon Dioxide from Air and Flue Gas in the Alkylamine-Appended Metal–Organic Framework. JACS, 134(16), 7056–7065."
    ]
  },

  // ─── 5. CÔNG NGHỆ SINH HỌC ───
  {
    id: "biotech-crispr",
    doi: "10.1016/vjssr.2026.052",
    field: "biotech",
    title: "Ứng Dụng CRISPR-Cas12a Chỉnh Sửa Gen Đích Và Ức Chế Kháng Thuốc Ở Tế Bào Ung Thư Tụy",
    author: "TS. Phạm Minh Trang (Viện CNSH - VAST), PGS.TS. Klaus Becker (Max Planck), PGS.TS. Lê Hoài Nam",
    year: 2026,
    readTime: "11 phút đọc",
    citations: 48,
    keywords: "CRISPR-Cas12a; KRAS-G12D; Ung thư tuyến tụy; Hạt nano lipid",
    abstract: "Enzyme Cas12a đóng gói trong hạt nano lipid (FA-LNP) loại bỏ đột biến KRAS-G12D giúp giảm IC50 của thuốc Gemcitabine 8.4 lần với tỷ lệ cắt lệch đích dưới 0.05%.",
    tableData: {
      headers: ["Nhóm Thử Nghiệm", "Hiệu Suất Indel", "Tỷ Lệ Off-Target", "IC50 Gemcitabine", "Apoptosis"],
      rows: [
        ["Đối chứng", "0.0%", "0.000%", "42.5 µM", "4.8%"],
        ["SpCas9 truyền thống", "71.2%", "2.450%", "12.6 µM", "38.4%"],
        ["FA-LNP/AsCas12a", "84.6%", "< 0.048%", "5.1 µM", "68.9%"]
      ]
    },
    content: [
      "Hơn 90% ca ung thư biểu mô tuyến tụy mang đột biến sinh ung ở gen KRAS, gây kháng mạnh với phác đồ hóa trị chuẩn.",
      "Hệ vận chuyển FA-LNP/AsCas12a nhận diện đặc hiệu thụ thể folate trên bề mặt tế bào ác tính, phục hồi nhạy cảm hóa trị và tăng tỷ lệ chết theo chương trình lên 68.9%."
    ],
    references: [
      "Zetsche, B., et al. (2015). Cpf1 is a single RNA-guided endonuclease of a class 2 CRISPR-Cas system. Cell, 163(3), 759–771.",
      "Waters, A. M., & Der, C. J. (2018). KRAS: The Critical Driver and Therapeutic Target for Pancreatic Cancer. Cold Spring Harbor Perspectives in Medicine."
    ]
  },
  {
    id: "biotech-metagenomics",
    doi: "10.1016/vjssr.2026.058",
    field: "biotech",
    title: "Giải Mã Metagenomics Hệ Vi Sinh Vật Vùng Rễ Lúa Thích Nghi Mặn Tại ĐBSCL",
    author: "TS. Võ Thị Thanh Thảo (ĐH Cần Thơ), PGS.TS. Huỳnh Văn Kiệt (Viện Lúa ĐBSCL)",
    year: 2026,
    readTime: "8 phút đọc",
    citations: 22,
    keywords: "Metagenomics; Vi sinh vật vùng rễ; Lúa chịu mặn; ĐBSCL",
    abstract: "Giải trình tự shotgun metagenomics đất vùng rễ lúa cho thấy nhóm vi khuẩn Halomonas và Azospirillum mang cụm gen giúp cây lúa chống chịu độ mặn 6‰.",
    tableData: {
      headers: ["Vùng Sinh Thái", "Độ Mặn (‰)", "Chiếm Ưu Thế", "Tỷ Lệ Sống Cây Lúa"],
      rows: [
        ["Đất đối chứng không bổ sung", "6.0‰", "Vi khuẩn bản địa thấp", "51.2%"],
        ["Bổ sung Halomonas-Azospirillum", "6.0‰", "Tăng 3.4× gen ectoine", "88.7%"]
      ]
    },
    content: [
      "Xâm nhập mặn ngày càng gay gắt tại ĐBSCL đe dọa trực tiếp an ninh lương thực.",
      "Nghiên cứu phân lập tổ hợp vi sinh vật cộng sinh vùng rễ giúp điều hòa áp suất thẩm thấu cho cây lúa."
    ],
    references: [
      "Edwards, J., et al. (2015). Structure, variation, and assembly of the root-associated microbiomes of rice. PNAS, 112(8), E911–E920."
    ]
  },

  // ─── 6. MÔI TRƯỜNG & NĂNG LƯỢNG ───
  {
    id: "nangluong-perovskite",
    doi: "10.1016/vjssr.2026.077",
    field: "nang-luong",
    title: "Cải Thiện Độ Bền Nhiệt Tế Bào Mặt Trời Perovskite Dị Thể Bằng Lớp Thụ Động Hóa 2D",
    author: "TS. Phan Trọng Nghĩa (Viện Năng lượng), PGS.TS. Chen Wei (NUS Singapore), TS. Lê Hoàng Nam",
    year: 2026,
    readTime: "8 phút đọc",
    citations: 45,
    keywords: "Pin Perovskite; Thụ động hóa 2D PEAI; Quang điện; Năng lượng tái tạo",
    abstract: "Lớp phủ mỏng 2D PEAI trên bề mặt Perovskite 3D giúp chống ẩm, đạt hiệu suất PCE 24.82% và giữ lại 94.2% hiệu suất sau 1.500 giờ thử nghiệm ở 85°C.",
    tableData: {
      headers: ["Cấu Trúc Tế Bào", "Voc (V)", "Jsc (mA/cm²)", "PCE Đỉnh", "Sau 1500h (85°C)"],
      rows: [
        ["3D Perovskite Nguyên bản", "1.115 V", "23.95", "20.35%", "54.8%"],
        ["3D/2D PEAI (Đề xuất)", "1.192 V", "25.58", "24.82%", "94.2%"]
      ]
    },
    content: [
      "Dù đạt hiệu suất quang điện trên 25%, pin Perovskite vẫn kém bền khi tiếp xúc với hơi ẩm và nhiệt độ cao.",
      "Lớp thụ động hóa 2D tạo hàng rào kỵ nước tự nhiên và tương thích trực tiếp với quy trình phủ quay công nghiệp."
    ],
    references: [
      "Jiang, Q., et al. (2019). Surface passivation of perovskite film for efficient solar cells. Nature Photonics, 13(7), 460–466."
    ]
  },
  {
    id: "nangluong-hydrogen",
    doi: "10.1016/vjssr.2026.085",
    field: "nang-luong",
    title: "Xúc Tác Điện Phân Nước Biển Sản Xuất Hydro Xanh Dùng Hợp Kim NiFe-LDH",
    author: "TS. Nguyễn Đức Thịnh (ĐH Bách Khoa Hà Nội), TS. Park Ji-hoon (POSTECH)",
    year: 2026,
    readTime: "9 phút đọc",
    citations: 29,
    keywords: "Hydro xanh; Điện phân nước biển; NiFe-LDH; Năng lượng sạch",
    abstract: "Phát triển điện cực NiFe-LDH/NiMo chống ăn mòn ion Cl- khi điện phân trực tiếp nước biển tự nhiên, vận hành bền bỉ trên 1.000 giờ.",
    tableData: {
      headers: ["Xúc Tác Anode", "Quá Thế @ 500 mA/cm²", "Độ Chọn Lọc OER", "Thời Gian Bền (giờ)"],
      rows: [
        ["IrO2 thương mại", "390 mV", "91.0%", "220 h"],
        ["NiFe-LDH/NiMo (Đề xuất)", "310 mV", "99.1%", "> 1.000 h"]
      ]
    },
    content: [
      "Điện phân trực tiếp nước biển mở ra hướng kết hợp hoàn hảo với các trang trại điện gió ngoài khơi Việt Nam.",
      "Lớp anion carbonate xen giữa các lớp NiFe-LDH đẩy lùi ion Cl-, ngăn phản ứng sinh khí clo độc hại."
    ],
    references: [
      "Kuang, Y., et al. (2019). Solar-driven, highly sustained splitting of seawater into hydrogen and oxygen fuels. PNAS, 116(14), 6624–6629."
    ]
  },

  // ─── 7. KINH TẾ SỐ & DỮ LIỆU ───
  {
    id: "kinhte-carbon",
    doi: "10.1016/vjssr.2026.094",
    field: "kinh-te",
    title: "Tác Động Thị Trường Tín Chỉ Carbon Lên Chuyển Dịch Năng Lượng Tại ASEAN-6",
    author: "PGS.TS. Ngô Bảo Châu (NEU), TS. Alexander Wright (LSE), PGS.TS. Đặng Thu Trang (FTU)",
    year: 2026,
    readTime: "10 phút đọc",
    citations: 38,
    keywords: "Tín chỉ Carbon; Tài chính xanh; System GMM; ASEAN-6; Net Zero 2050",
    abstract: "Đánh giá định lượng tác động của thị trường tín chỉ Carbon và trái phiếu xanh lên chuyển dịch năng lượng tại ASEAN-6 giai đoạn 2015–2025.",
    tableData: {
      headers: ["Biến Độc Lập", "Hệ Số Hồi Quy (β)", "Sai Số Chuẩn", "Mức Ý Nghĩa"],
      rows: [
        ["ln(GB) (Trái phiếu xanh)", "+0.421", "0.086", "p < 0.001***"],
        ["CP (Định giá Carbon)", "+0.038", "0.011", "p = 0.002**"],
        ["ln(FDI) (Dòng vốn FDI)", "+0.152", "0.048", "p = 0.004**"]
      ]
    },
    content: [
      "Khi quy mô phát hành trái phiếu xanh tăng 10%, chi phí vốn WACC cho dự án điện gió ngoài khơi giảm 1.85%.",
      "Đồng thời tỷ trọng năng lượng tái tạo trong cơ cấu điện năng khu vực ASEAN-6 tăng trưởng trung bình 4.2%."
    ],
    references: [
      "Blundell, R., & Bond, S. (1998). Initial conditions and moment restrictions in dynamic panel data models. Journal of Econometrics, 87(1), 115–143."
    ]
  },
  {
    id: "kinhte-fintech",
    doi: "10.1016/vjssr.2026.099",
    field: "kinh-te",
    title: "Phân Tích Mạng Lưới Thanh Toán Số và Khả Năng Tiếp Cận Tín Dụng Doanh Nghiệp Nhỏ",
    author: "TS. Trần Quốc Bảo (ĐH Kinh tế TP.HCM), ThS. Lê Ngọc Anh (Ngân hàng Nhà nước)",
    year: 2026,
    readTime: "7 phút đọc",
    citations: 16,
    keywords: "Fintech; Thanh toán số; Dữ liệu lớn; Doanh nghiệp SME; Chấm điểm tín dụng",
    abstract: "Ứng dụng phân tích đồ thị dòng tiền thanh toán QR và hóa đơn điện tử giúp nâng AUC chấm điểm tín dụng cho doanh nghiệp siêu nhỏ lên 0.89.",
    tableData: {
      headers: ["Mô Hình Chấm Điểm", "AUC Dự Báo Rủi Ro", "Tỷ Lệ Tiếp Cận Vốn SME"],
      rows: [
        ["Báo cáo tài chính truyền thống", "0.74", "38.5%"],
        ["Dữ liệu giao dịch số + Đồ thị", "0.89", "64.2%"]
      ]
    },
    content: [
      "Khoảng 60% doanh nghiệp nhỏ và hộ kinh doanh gặp rào cản vay vốn do thiếu hồ sơ tín dụng chuẩn hóa.",
      "Dữ liệu lịch sử giao dịch số phản ánh trung thực sức khỏe dòng tiền theo thời gian thực, giảm tỷ lệ nợ xấu xuống dưới 1.9%."
    ],
    references: [
      "Berg, T., et al. (2020). On the Rise of FinTechs: Credit Scoring Using Digital Footprints. Review of Financial Studies, 33(7), 2845–2897."
    ]
  }
];
