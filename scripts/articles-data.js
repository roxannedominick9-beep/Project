/* ==========================================================================
   V-SCHOLAR SAMPLE ARTICLES DATA (14 BÀI NGHIÊN CỨU PHỦ ĐỦ 7 LĨNH VỰC)
   Mỗi bài gồm: id, doi, title, author, field, abstract, content, year, references
   ========================================================================== */

window.VSCHOLAR_ARTICLES_DATA = [
  // ─── 1. VẬT LÝ & VŨ TRỤ HỌC (2 bài) ───
  {
    id: "vatly-songhapdan",
    doi: "10.1016/vjssr.2026.082",
    field: "vat-ly",
    title: "Mô Phỏng Động Lực Học Sóng Hấp Dẫn Từ Sự Sáp Nhập Cặp Lỗ Đen Siêu Khối Lượng Bằng Siêu Máy Tính",
    author: "TS. Đặng Vũ Tuấn Sơn (VACA), GS. Kip S. Thorne (Caltech), PGS.TS. Nguyễn Minh Khang (VAST)",
    year: 2026,
    readTime: "12 phút đọc",
    citations: 51,
    keywords: "Sóng hấp dẫn; Lỗ đen siêu khối lượng; Thuyết tương đối rộng số; BSSN",
    abstract: "Công trình xây dựng mô phỏng số 3D theo thuyết tương đối rộng trên cụm siêu máy tính nhằm dự báo dạng sóng hấp dẫn tần số thấp từ sự sáp nhập cặp lỗ đen siêu khối lượng, phục vụ mạng lưới quan trắc sao xung (PTA) và kính thiên văn không gian LISA.",
    formulaHtml: "<i>G</i><sub>μν</sub> ≡ <i>R</i><sub>μν</sub> - ½ <i>g</i><sub>μν</sub><i>R</i> = (8π<i>G</i> / <i>c</i><sup>4</sup>) <i>T</i><sub>μν</sub>",
    tableHtml: `
      <table class="data-table">
        <thead><tr><th>Ca Mô Phỏng</th><th>Tỷ Số Khối (q)</th><th>Bức Xạ Năng Lượng</th><th>Vận Tốc Giật Lùi</th><th>Spin Hậu Sáp Nhập</th></tr></thead>
        <tbody>
          <tr><td><strong>SMBH-SIM-01</strong></td><td>1.00</td><td>4.82 ± 0.05%</td><td>&lt; 5 km/s</td><td>0.686</td></tr>
          <tr><td><strong>SMBH-SIM-02</strong></td><td>0.75</td><td>5.32 ± 0.08%</td><td>185 ± 12 km/s</td><td>0.792</td></tr>
          <tr><td><strong>SMBH-SIM-04</strong></td><td>0.20</td><td>5.91 ± 0.14%</td><td>1.420 ± 45 km/s</td><td>0.715</td></tr>
        </tbody>
      </table>
    `,
    content: [
      "Khi hai thiên hà va chạm, các lỗ đen siêu khối lượng tại tâm thiên hà xoắn vào nhau và hợp nhất, giải phóng năng lượng cực lớn dưới dạng sóng hấp dẫn tần số nano-Hz.",
      "Nhóm nghiên cứu sử dụng hệ phương trình biến đổi bảo giác BSSN trên cụm tính toán 256 nút nhằm mô phỏng chính xác miền không-thời gian mạnh quanh chân trời sự kiện.",
      "Kết quả cho thấy ở cấu hình spin phản song song bất đối xứng, lỗ đen hậu sáp nhập đạt vận tốc giật lùi lên tới 1.420 km/s, đủ để thoát khỏi tâm thiên hà elip."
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
    title: "Khảo Sát Động Lực Học Plasma và Sự Bùng Phát Hạt Tích Điện Trong Cơn Bão Địa Từ Chu Kỳ Mặt Trời 25",
    author: "TS. Bùi Văn Hùng (VAST), TS. Sarah Jenkins (NASA GSFC), GS. Hiroshi Takahashi (Kyoto Univ.)",
    year: 2026,
    readTime: "9 phút đọc",
    citations: 27,
    keywords: "Chu kỳ Mặt Trời 25; Bão địa từ; Plasma; Tái kết nối từ quyển; Vệ tinh LEO",
    abstract: "Nghiên cứu tích hợp dữ liệu vệ tinh DSCOVR/ACE tại điểm Lagrange L1 và mạng lưới trạm từ kế mặt đất để phân tích cơ chế tái kết nối từ quyển trong các cơn bão địa từ cấp G5 thuộc Chu kỳ Mặt Trời 25.",
    formulaHtml: "∂<b>B</b>/∂<i>t</i> = ∇ × (<b>v</b> × <b>B</b>) + η ∇<sup>2</sup><b>B</b>",
    tableHtml: `
      <table class="data-table">
        <thead><tr><th>Giai Đoạn Bão</th><th>Vận Tốc Gió MT</th><th>Từ Trường Bz</th><th>Chỉ Số Dst</th><th>Cấp Độ</th></tr></thead>
        <tbody>
          <tr><td>Trạng thái tĩnh</td><td>380 km/s</td><td>+2.1 nT</td><td>-8 nT</td><td>Kp = 1.2</td></tr>
          <tr><td>Khởi phát (SSC)</td><td>720 km/s</td><td>+14.6 nT</td><td>+32 nT</td><td>Kp = 4.7</td></tr>
          <tr><td><strong>Pha chính cực đại</strong></td><td>1.150 km/s</td><td>-28.4 nT</td><td><strong>-312 nT</strong></td><td><strong>Kp = 9.0 (G5)</strong></td></tr>
        </tbody>
      </table>
    `,
    content: [
      "Khi các đám mây từ hóa (CME) từ Mặt Trời mang thành phần từ trường hướng nam Bz đạt -28.4 nT va chạm với từ quyển Trái Đất, dòng điện vành tăng vọt làm suy giảm chỉ số Dst xuống -312 nT.",
      "Hiệu ứng giãn nở nhiệt Joule làm mật độ khí tầng nhiệt tăng gấp 3.2 lần, khiến lực cản khí động lên vệ tinh quỹ đạo thấp (LEO) tăng 48%.",
      "Mô hình cảnh báo sớm từ nghiên cứu giúp dự báo trước 45–75 phút để bảo vệ lưới điện cao áp 500kV và các vệ tinh viễn thông."
    ],
    references: [
      "Dungey, J. W. (1961). Interplanetary Magnetic Field and the Auroral Zones. Physical Review Letters, 6(2), 47–48.",
      "Gonzalez, W. D., et al. (1994). What is a geomagnetic storm? Journal of Geophysical Research: Space Physics, 99(A4), 5771–5792."
    ]
  },

  // ─── 2. Y SINH & Y DƯỢC (2 bài) ───
  {
    id: "ysinh-hexuong",
    doi: "10.1016/vjssr.2026.014",
    field: "y-sinh",
    title: "Phân Tích Cơ Chế Sinh Học Phân Tử và Động Lực Học Tái Cấu Trúc Khung Xương Người Dưới Tác Động Cơ Học",
    author: "PGS.TS. Nguyễn Văn An (VAST), TS. Trần Thị Mai (ĐH Y Hà Nội), GS. Michael R. Davies (Oxford)",
    year: 2026,
    readTime: "6 phút đọc",
    citations: 42,
    keywords: "Cơ sinh học mô xương; Osteocyte; Wnt/β-catenin; Hydroxyapatite; Loãng xương",
    abstract: "Nghiên cứu giải mã cách tế bào xương osteocyte cảm nhận lực cơ học thông qua dòng chảy dịch kẽ trong ống nano và kích hoạt con đường Wnt/β-catenin thúc đẩy khoáng hóa tái tạo mô xương.",
    formulaHtml: "10 Ca<sup>2+</sup> + 6 PO<sub>4</sub><sup>3-</sup> + 2 OH<sup>-</sup> → Ca<sub>10</sub>(PO<sub>4</sub>)<sub>6</sub>(OH)<sub>2</sub> ↓",
    tableHtml: `
      <table class="data-table">
        <thead><tr><th>Mức Tải Trọng</th><th>Biến Dạng (µε)</th><th>Nồng Độ Sclerostin</th><th>Tốc Độ Khoáng Hóa</th></tr></thead>
        <tbody>
          <tr><td>Bất động</td><td>&lt; 100 µε</td><td>Tăng vọt</td><td>Tiêu hủy xương ưu thế</td></tr>
          <tr><td><strong>Vận động tối ưu</strong></td><td><strong>800 – 1200 µε</strong></td><td><strong>Giảm mạnh (&lt; 15 pg/mL)</strong></td><td><strong>Tạo xương tăng +18%</strong></td></tr>
          <tr><td>Quá tải nguy hiểm</td><td>&gt; 3000 µε</td><td>Kích hoạt viêm</td><td>Vi nứt gãy cấu trúc</td></tr>
        </tbody>
      </table>
    `,
    content: [
      "Theo định luật Wolff, khung xương người liên tục thích nghi với tải trọng cơ học thông qua sự cân bằng giữa hủy cốt bào và tạo cốt bào.",
      "Chụp cắt lớp vi tính synchrotron độ phân giải nano cho thấy dải biến dạng 800–1200 µε giúp ức chế tối đa protein Sclerostin và tăng tốc độ tạo xương thêm 18%.",
      "Kết quả là cơ sở định lượng cho thiết kế phác đồ phục hồi chức năng sau chấn thương và phòng ngừa loãng xương ở người cao tuổi."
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
    title: "Ứng Dụng Sinh Thiết Lỏng DNA Tự Do Trong Theo Dõi Tái Hẹp Động Mạch Vành Sau Đặt Stent Phủ Thuốc",
    author: "TS. Lê Minh Tuấn (Viện Tim mạch Quốc gia), PGS.TS. Phạm Thu Hà (ĐH Y Dược TP.HCM)",
    year: 2026,
    readTime: "8 phút đọc",
    citations: 31,
    keywords: "Sinh thiết lỏng; cfDNA; Động mạch vành; Stent phủ thuốc; Tim mạch",
    abstract: "Đánh giá giá trị của chỉ dấu sinh học DNA tự do có nguồn gốc tế bào nội mô (ec-cfDNA) trong dự báo sớm nguy cơ tái hẹp trong stent ở bệnh nhân bệnh mạch vành mạn tính.",
    formulaHtml: "RiskIndex = 0.62 · ln(ec-cfDNA) + 0.38 · hs-CRP",
    tableHtml: `
      <table class="data-table">
        <thead><tr><th>Nhóm Bệnh Nhân</th><th>ec-cfDNA (ng/mL)</th><th>Tỷ Lệ Tái Hẹp (12 tháng)</th><th>Độ Nhạy Dự Báo</th></tr></thead>
        <tbody>
          <tr><td>Ổn định sau đặt stent</td><td>12.4 ± 3.1</td><td>3.2%</td><td>—</td></tr>
          <tr><td><strong>Nguy cơ cao</strong></td><td><strong>38.7 ± 6.8</strong></td><td><strong>41.5%</strong></td><td><strong>91.4% (AUC = 0.93)</strong></td></tr>
        </tbody>
      </table>
    `,
    content: [
      "Tái hẹp trong stent vẫn là biến chứng lâm sàng quan trọng dù đã sử dụng stent phủ thuốc thế hệ mới.",
      "Phân tích mẫu máu ngoại vi của 420 bệnh nhân sau can thiệp mạch vành cho thấy nồng độ ec-cfDNA tăng sớm trước khi xuất hiện triệu chứng đau thắt ngực từ 6 đến 8 tuần.",
      "Phương pháp xét nghiệm không xâm lấn này giúp bác sĩ cá thể hóa phác đồ kháng kết tập tiểu cầu kịp thời."
    ],
    references: [
      "Byrne, R. A., et al. (2017). Stent thrombosis and restenosis: what have we learned? European Heart Journal, 38(45), 3366–3378.",
      "Snyder, M. W., et al. (2016). Cell-free DNA comprises an in vivo nucleosome footprint. Cell, 164(1), 57–68."
    ]
  },

  // ─── 3. TRÍ TUỆ NHÂN TẠO & CNTT (2 bài) ───
  {
    id: "ai-ct3d",
    doi: "10.1016/vjssr.2026.041",
    field: "ai-cntt",
    title: "Mô Hình Transformer Đa Nhánh Tích Hợp Cơ Chế Chú Ý Thưa Trong Chẩn Đoán Tổn Thương Phổi Từ Ảnh CT-Scanner 3D",
    author: "TS. Hoàng Minh Đức (ĐHBK Hà Nội), TS. Trần Thu Hương (BV Bạch Mai), GS. David J. Miller (Stanford)",
    year: 2026,
    readTime: "7 phút đọc",
    citations: 56,
    keywords: "Transformer 3D; Sparse Attention; CT-Scanner phổi; Thị giác máy tính y khoa",
    abstract: "Đề xuất kiến trúc MBS-Trans xử lý thể tích ảnh CT 3D bằng cơ chế chú ý thưa có mặt nạ giải phẫu, đạt AUC-ROC 98.42% với thời gian suy luận chỉ 1.62 giây/ca và tiết kiệm 66% VRAM so với ViT-3D.",
    formulaHtml: "SparseAttention(<i>Q</i>, <i>K</i>, <i>V</i>) = Softmax((<i>QK</i><sub>sparse</sub><sup>T</sup> / √<i>d</i><sub><i>k</i></sub>) + <i>M</i><sub>spatial</sub>)<i>V</i>",
    tableHtml: `
      <table class="data-table">
        <thead><tr><th>Mô Hình</th><th>AUC-ROC</th><th>Dice Score</th><th>Thời Gian / Ca</th><th>VRAM GPU</th></tr></thead>
        <tbody>
          <tr><td>3D-UNet</td><td>91.20%</td><td>82.4%</td><td>3.85 s</td><td>14.2 GB</td></tr>
          <tr><td>ViT-3D</td><td>95.80%</td><td>88.6%</td><td>4.60 s</td><td>22.4 GB</td></tr>
          <tr><td><strong>MBS-Trans (Đề xuất)</strong></td><td><strong>98.42%</strong></td><td><strong>91.8%</strong></td><td><strong>1.62 s</strong></td><td><strong>7.6 GB</strong></td></tr>
        </tbody>
      </table>
    `,
    content: [
      "Mỗi ca chụp CT ngực 3D tạo ra 300–600 lát cắt, gây quá tải cho bác sĩ chẩn đoán hình ảnh ở bệnh viện tuyến cơ sở.",
      "MBS-Trans kết hợp tích chập đa tỉ lệ với ma trận mặt nạ phổi M_spatial, loại bỏ vùng tính toán dư thừa ngoài lồng ngực.",
      "Mô hình vận hành mượt mà trên GPU 8 GB VRAM phổ thông, sẵn sàng triển khai thực tế tại các bệnh viện tuyến tỉnh."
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
    title: "Tối Ưu Hóa Mô Hình Ngôn Ngữ Lớn Cho Truy Xuất Tri Thức Học Thuật Tiếng Việt Bằng Kỹ Thuật RAG Đa Tầng",
    author: "PGS.TS. Vũ Quang Dũng (ĐH Công nghệ - ĐHQGHN), ThS. Nguyễn Hải Yến (Viện AI)",
    year: 2026,
    readTime: "8 phút đọc",
    citations: 24,
    keywords: "LLM tiếng Việt; RAG; Truy xuất ngữ nghĩa; Giảm ảo giác AI",
    abstract: "Nghiên cứu xây dựng hệ thống Retrieval-Augmented Generation (RAG) kết hợp chỉ mục vector BM25 lai nhằm giảm 68% tỷ lệ ảo giác trích dẫn khi hỏi đáp trên kho tài liệu khoa học tiếng Việt.",
    formulaHtml: "Score(q, d) = α · CosineSim(E(q), E(d)) + (1 - α) · BM25(q, d)",
    tableHtml: `
      <table class="data-table">
        <thead><tr><th>Phương Pháp</th><th>Độ Chính Xác Trích Dẫn</th><th>Tỷ Lệ Ảo Giác</th><th>Độ Trễ Trung Bình</th></tr></thead>
        <tbody>
          <tr><td>LLM thuần (Zero-shot)</td><td>54.2%</td><td>34.8%</td><td>1.1 s</td></tr>
          <tr><td><strong>Hybrid RAG (Đề xuất)</strong></td><td><strong>92.6%</strong></td><td><strong>6.1%</strong></td><td><strong>1.4 s</strong></td></tr>
        </tbody>
      </table>
    `,
    content: [
      "Các mô hình ngôn ngữ lớn đa ngôn ngữ thường gặp khó khăn với thuật ngữ chuyên ngành tiếng Việt và dễ bịa đặt mã DOI.",
      "Bằng cách kết hợp tìm kiếm từ khóa BM25 với embedding ngữ nghĩa tiếng Việt trước khi tổng hợp câu trả lời, độ tin cậy trích dẫn tăng từ 54.2% lên 92.6%."
    ],
    references: [
      "Lewis, P., et al. (2020). Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. NeurIPS.",
      "Robertson, S., & Zaragoza, H. (2009). The Probabilistic Relevance Framework: BM25 and Beyond. Foundations and Trends in Information Retrieval."
    ]
  },

  // ─── 4. VẬT LIỆU TIÊN TIẾN & NANO (2 bài) ───
  {
    id: "vatlieu-graphene",
    doi: "10.1016/vjssr.2026.063",
    field: "vat-lieu",
    title: "Chế Tạo Khung Khí Graphene-MXene Siêu Xốp 3D Pha Tạp Dị Nguyên Tố Cho Điện Cực Siêu Tụ Điện Mật Độ Năng Lượng Cao",
    author: "TS. Đỗ Hoàng Long (ĐHBK TP.HCM), PGS.TS. Kim Seok-jin (KAIST), GS. Nguyễn Văn Thành (VAST)",
    year: 2026,
    readTime: "9 phút đọc",
    citations: 62,
    keywords: "Graphene; MXene; Aerogel 3D; Siêu tụ điện; Lưu trữ năng lượng",
    abstract: "Thiết kế cấu trúc aerogel 3D dị cấu trúc từ Graphene và MXene đồng pha tạp Nitơ–Lưu huỳnh, đạt điện dung riêng 485 F/g, mật độ năng lượng 62.4 Wh/kg và giữ lại 96.8% dung lượng sau 20.000 chu kỳ nạp/xả.",
    formulaHtml: "<i>E</i> = ½ <i>C</i><sub>sp</sub> · Δ<i>V</i><sup>2</sup> / 3.6",
    tableHtml: `
      <table class="data-table">
        <thead><tr><th>Vật Liệu Điện Cực</th><th>Diện Tích BET</th><th>Điện Dung Riêng</th><th>Bền 20.000 Chu Kỳ</th><th>Mật Độ Năng Lượng</th></tr></thead>
        <tbody>
          <tr><td>rGO Aerogel</td><td>420 m<sup>2</sup>/g</td><td>210 F/g</td><td>91.2%</td><td>23.4 Wh/kg</td></tr>
          <tr><td>MXene Film</td><td>85 m<sup>2</sup>/g</td><td>295 F/g</td><td>83.5%</td><td>18.6 Wh/kg</td></tr>
          <tr><td><strong>N,S-rGO/MXene 3D</strong></td><td><strong>845 m<sup>2</sup>/g</strong></td><td><strong>485 F/g</strong></td><td><strong>96.8%</strong></td><td><strong>62.4 Wh/kg</strong></td></tr>
        </tbody>
      </table>
    `,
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
    title: "Tổng Hợp Khung Cơ Kim Mg-MOF-74 Biến Tính Amine Cho Ứng Dụng Bắt Giữ Chọn Lọc Khí CO2 Sau Đốt",
    author: "TS. Trần Bảo Ngọc (ĐH KHTN TP.HCM), PGS.TS. Lý Quốc Hưng (Viện Hóa học)",
    year: 2026,
    readTime: "7 phút đọc",
    citations: 19,
    keywords: "MOF-74; Bắt giữ CO2; Vật liệu nano xốp; Hấp phụ khí",
    abstract: "Vật liệu khung cơ kim Mg-MOF-74 gắn nhóm chức ethylenediamine thể hiện dung lượng hấp phụ CO2 đạt 5.8 mmol/g ở 298K và hệ số chọn lọc CO2/N2 vượt 145 trong điều kiện khí thải ẩm.",
    formulaHtml: "<i>S</i><sub>CO2/N2</sub> = (<i>q</i><sub>CO2</sub> / <i>p</i><sub>CO2</sub>) / (<i>q</i><sub>N2</sub> / <i>p</i><sub>N2</sub>)",
    tableHtml: `
      <table class="data-table">
        <thead><tr><th>Vật Liệu</th><th>Hấp Phụ CO2 (1 bar)</th><th>Chọn Lọc CO2/N2</th><th>Độ Bền Tái Sinh (50 chu kỳ)</th></tr></thead>
        <tbody>
          <tr><td>Zeolite 13X</td><td>3.1 mmol/g</td><td>48</td><td>84.0%</td></tr>
          <tr><td><strong>ED-Mg-MOF-74</strong></td><td><strong>5.8 mmol/g</strong></td><td><strong>148</strong></td><td><strong>95.6%</strong></td></tr>
        </tbody>
      </table>
    `,
    content: [
      "Biến tính tâm kim loại mở Mg2+ bằng nhóm amine bậc một giúp hình thành liên kết carbamate thuận nghịch với phân tử CO2 ngay cả ở áp suất riêng phần thấp.",
      "Vật liệu giữ ổn định cấu trúc tinh thể sau 50 chu kỳ hấp phụ – giải hấp nhiệt độ thấp."
    ],
    references: [
      "McDonald, T. M., et al. (2012). Capture of Carbon Dioxide from Air and Flue Gas in the Alkylamine-Appended Metal–Organic Framework mmen-Mg2(dobpdc). JACS, 134(16), 7056–7065."
    ]
  },

  // ─── 5. CÔNG NGHỆ SINH HỌC (2 bài) ───
  {
    id: "biotech-crispr",
    doi: "10.1016/vjssr.2026.052",
    field: "biotech",
    title: "Ứng Dụng Hệ Thống CRISPR-Cas12a Trong Chỉnh Sửa Gen Đích và Ức Chế Kháng Thuốc Ở Tế Bào Ung Thư Tuyến Tụy",
    author: "TS. Phạm Minh Trang (Viện CNSH - VAST), PGS.TS. Klaus Becker (Max Planck), PGS.TS. Lê Hoài Nam",
    year: 2026,
    readTime: "11 phút đọc",
    citations: 48,
    keywords: "CRISPR-Cas12a; KRAS-G12D; Ung thư tuyến tụy; Hạt nano lipid",
    abstract: "Sử dụng enzyme Cas12a đóng gói trong hạt nano lipid gắn phối tử Acid Folic để loại bỏ đột biến KRAS-G12D trên tế bào ung thư tụy, giúp giảm IC50 của thuốc Gemcitabine 8.4 lần và duy trì tỷ lệ cắt lệch đích dưới 0.05%.",
    formulaHtml: "SensitizationRatio = IC<sub>50(Control)</sub> / IC<sub>50(AsCas12a)</sub> = 8.33×",
    tableHtml: `
      <table class="data-table">
        <thead><tr><th>Nhóm Thử Nghiệm</th><th>Hiệu Suất Indel</th><th>Tỷ Lệ Off-Target</th><th>IC50 Gemcitabine</th><th>Apoptosis</th></tr></thead>
        <tbody>
          <tr><td>Đối chứng</td><td>0.0%</td><td>0.000%</td><td>42.5 µM</td><td>4.8%</td></tr>
          <tr><td>SpCas9 truyền thống</td><td>71.2%</td><td>2.450%</td><td>12.6 µM</td><td>38.4%</td></tr>
          <tr><td><strong>FA-LNP/AsCas12a</strong></td><td><strong>84.6%</strong></td><td><strong>&lt; 0.048%</strong></td><td><strong>5.1 µM</strong></td><td><strong>68.9%</strong></td></tr>
        </tbody>
      </table>
    `,
    content: [
      "Hơn 90% ca ung thư biểu mô tuyến tụy mang đột biến sinh ung ở gen KRAS, gây kháng mạnh với phác đồ hóa trị chuẩn.",
      "Hệ vận chuyển FA-LNP/AsCas12a nhận diện đặc hiệu thụ thể folate trên bề mặt tế bào ác tính, giúp phục hồi nhạy cảm hóa trị và tăng tỷ lệ chết theo chương trình lên 68.9%."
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
    title: "Giải Mã Metagenomics Hệ Vi Sinh Vật Vùng Rễ Lúa Thích Nghi Mặn Tại Đồng Bằng Sông Cửu Long",
    author: "TS. Võ Thị Thanh Thảo (ĐH Cần Thơ), PGS.TS. Huỳnh Văn Kiệt (Viện Lúa ĐBSCL)",
    year: 2026,
    readTime: "8 phút đọc",
    citations: 22,
    keywords: "Metagenomics; Vi sinh vật vùng rễ; Lúa chịu mặn; ĐBSCL",
    abstract: "Giải trình tự shotgun metagenomics đất vùng rễ lúa tại Bến Tre và Sóc Trăng cho thấy sự phong phú của nhóm vi khuẩn Halomonas và Azospirillum mang cụm gen tổng hợp osmoprotectant giúp cây lúa chống chịu độ mặn 6‰.",
    formulaHtml: "ShannonIndex <i>H'</i> = -∑ <i>p</i><sub><i>i</i></sub> ln(<i>p</i><sub><i>i</i></sub>)",
    tableHtml: `
      <table class="data-table">
        <thead><tr><th>Vùng Sinh Thái</th><th>Độ Mặn (‰)</th><th>Chiếm Ưu Thế</th><th>Tỷ Lệ Sống Cây Lúa</th></tr></thead>
        <tbody>
          <tr><td>Đất đối chứng không bổ sung</td><td>6.0‰</td><td>Vi khuẩn bản địa thấp</td><td>51.2%</td></tr>
          <tr><td><strong>Bổ sung tổ hợp Halomonas-Azospirillum</strong></td><td><strong>6.0‰</strong></td><td><strong>Tăng 3.4× gen ectoine</strong></td><td><strong>88.7%</strong></td></tr>
        </tbody>
      </table>
    `,
    content: [
      "Xâm nhập mặn ngày càng gay gắt tại ĐBSCL đe dọa trực tiếp an ninh lương thực.",
      "Nghiên cứu phân lập được tổ hợp vi sinh vật cộng sinh vùng rễ giúp điều hòa áp suất thẩm thấu cho rễ lúa mà không cần sử dụng phân bón hóa học liều cao."
    ],
    references: [
      "Edwards, J., et al. (2015). Structure, variation, and assembly of the root-associated microbiomes of rice. PNAS, 112(8), E911–E920."
    ]
  },

  // ─── 6. MÔI TRƯỜNG & NĂNG LƯỢNG (2 bài) ───
  {
    id: "nangluong-perovskite",
    doi: "10.1016/vjssr.2026.077",
    field: "nang-luong",
    title: "Cải Thiện Độ Bền Nhiệt và Hiệu Suất Chuyển Hóa Của Tế Bào Mặt Trời Perovskite Dị Thể Bằng Lớp Thụ Động Hóa 2D",
    author: "TS. Phan Trọng Nghĩa (Viện Năng lượng), PGS.TS. Chen Wei (NUS Singapore), TS. Lê Hoàng Nam",
    year: 2026,
    readTime: "8 phút đọc",
    citations: 45,
    keywords: "Pin Perovskite; Thụ động hóa 2D PEAI; Quang điện; Năng lượng tái tạo",
    abstract: "Lớp phủ mỏng 2D PEAI trên bề mặt tinh thể Perovskite 3D giúp chống ẩm và lấp khuyết tật bẫy ion Iodide, đạt hiệu suất PCE 24.82% và giữ lại 94.2% hiệu suất sau 1.500 giờ thử nghiệm ở 85°C.",
    formulaHtml: "PCE = (<i>V</i><sub>oc</sub> · <i>J</i><sub>sc</sub> · FF) / <i>P</i><sub>in</sub>",
    tableHtml: `
      <table class="data-table">
        <thead><tr><th>Cấu Trúc Tế Bào</th><th>Voc (V)</th><th>Jsc (mA/cm²)</th><th>PCE Đỉnh</th><th>Sau 1500h (85°C)</th></tr></thead>
        <tbody>
          <tr><td>3D Perovskite Nguyên bản</td><td>1.115 V</td><td>23.95</td><td>20.35%</td><td>54.8%</td></tr>
          <tr><td><strong>3D/2D PEAI (Đề xuất)</strong></td><td><strong>1.192 V</strong></td><td><strong>25.58</strong></td><td><strong>24.82%</strong></td><td><strong>94.2%</strong></td></tr>
        </tbody>
      </table>
    `,
    content: [
      "Dù đạt hiệu suất quang điện ấn tượng trên 25%, pin Perovskite vẫn kém bền khi tiếp xúc với hơi ẩm và nhiệt độ cao.",
      "Lớp thụ động hóa 2D tạo hàng rào kỵ nước tự nhiên và tương thích trực tiếp với quy trình phủ quay công nghiệp hiện có."
    ],
    references: [
      "Jiang, Q., et al. (2019). Surface passivation of perovskite film for efficient solar cells. Nature Photonics, 13(7), 460–466."
    ]
  },
  {
    id: "nangluong-hydrogen",
    doi: "10.1016/vjssr.2026.085",
    field: "nang-luong",
    title: "Xúc Tác Điện Phân Nước Biển Trực Tiếp Sản Xuất Hydro Xanh Sử Dụng Hợp Kim NiFe-LDH Không Chứa Kim Loại Quý",
    author: "TS. Nguyễn Đức Thịnh (ĐH Bách Khoa Hà Nội), TS. Park Ji-hoon (POSTECH)",
    year: 2026,
    readTime: "9 phút đọc",
    citations: 29,
    keywords: "Hydro xanh; Điện phân nước biển; NiFe-LDH; Năng lượng sạch",
    abstract: "Phát triển điện cực NiFe-LDH/NiMo chống ăn mòn ion Cl- khi điện phân trực tiếp nước biển tự nhiên, đạt mật độ dòng 500 mA/cm² ở quá thế chỉ 310 mV và vận hành bền bỉ trên 1.000 giờ.",
    formulaHtml: "2 H<sub>2</sub>O(l) → 2 H<sub>2</sub>(g) + O<sub>2</sub>(g) &nbsp;(<i>E</i>° = 1.23 V)",
    tableHtml: `
      <table class="data-table">
        <thead><tr><th>Xúc Tác Anode</th><th>Quá Thế @ 500 mA/cm²</th><th>Độ Chọn Lọc OER</th><th>Thời Gian Bền (giờ)</th></tr></thead>
        <tbody>
          <tr><td>IrO2 thương mại</td><td>390 mV</td><td>91.0%</td><td>220 h</td></tr>
          <tr><td><strong>NiFe-LDH/NiMo (Đề xuất)</strong></td><td><strong>310 mV</strong></td><td><strong>99.1%</strong></td><td><strong>&gt; 1.000 h</strong></td></tr>
        </tbody>
      </table>
    `,
    content: [
      "Điện phân nước ngọt truyền thống tiêu tốn nguồn nước sạch quý giá; điện phân trực tiếp nước biển mở ra hướng kết hợp hoàn hảo với điện gió ngoài khơi Việt Nam.",
      "Lớp anion carbonate xen giữa các lớp NiFe-LDH đẩy lùi ion Cl-, ngăn phản ứng sinh khí clo độc hại."
    ],
    references: [
      "Kuang, Y., et al. (2019). Solar-driven, highly sustained splitting of seawater into hydrogen and oxygen fuels. PNAS, 116(14), 6624–6629."
    ]
  },

  // ─── 7. KINH TẾ SỐ & DỮ LIỆU (2 bài) ───
  {
    id: "kinhte-carbon",
    doi: "10.1016/vjssr.2026.094",
    field: "kinh-te",
    title: "Tác Động Của Thị Trường Tín Chỉ Carbon và Chính Sách Tài Chính Xanh Lên Chuyển Dịch Năng Lượng Tại ASEAN-6",
    author: "PGS.TS. Ngô Bảo Châu (NEU), TS. Alexander Wright (LSE), PGS.TS. Đặng Thu Trang (FTU)",
    year: 2026,
    readTime: "10 phút đọc",
    citations: 38,
    keywords: "Tín chỉ Carbon; Tài chính xanh; System GMM; ASEAN-6; Net Zero 2050",
    abstract: "Nghiên cứu định lượng tác động của thị trường tín chỉ Carbon và trái phiếu xanh lên chuyển dịch năng lượng tại 6 quốc gia ASEAN giai đoạn 2015–2025 bằng mô hình kinh tế lượng bảng động System GMM.",
    formulaHtml: "ln(RE<sub><i>it</i></sub>) = β<sub>0</sub> + ρ ln(RE<sub><i>i,t-1</i></sub>) + β<sub>1</sub> ln(GB<sub><i>it</i></sub>) + β<sub>2</sub> CP<sub><i>it</i></sub> + ε<sub><i>it</i></sub>",
    tableHtml: `
      <table class="data-table">
        <thead><tr><th>Biến Độc Lập</th><th>Hệ Số Hồi Quy (β)</th><th>Sai Số Chuẩn</th><th>Mức Ý Nghĩa</th></tr></thead>
        <tbody>
          <tr><td>ln(GB) (Trái phiếu xanh)</td><td>+0.421</td><td>0.086</td><td><i>p</i> &lt; 0.001***</td></tr>
          <tr><td>CP (Định giá Carbon)</td><td>+0.038</td><td>0.011</td><td><i>p</i> = 0.002**</td></tr>
          <tr><td>ln(FDI) (Dòng vốn FDI)</td><td>+0.152</td><td>0.048</td><td><i>p</i> = 0.004**</td></tr>
        </tbody>
      </table>
    `,
    content: [
      "Phân tích cho thấy khi quy mô phát hành trái phiếu xanh tăng 10%, chi phí vốn WACC cho dự án điện gió ngoài khơi giảm 1.85%.",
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
    title: "Phân Tích Mạng Lưới Giao Dịch Thanh Toán Số và Khả Năng Tiếp Cận Tín Dụng Của Doanh Nghiệp Nhỏ Tại Việt Nam",
    author: "TS. Trần Quốc Bảo (ĐH Kinh tế TP.HCM), ThS. Lê Ngọc Anh (Ngân hàng Nhà nước)",
    year: 2026,
    readTime: "7 phút đọc",
    citations: 16,
    keywords: "Fintech; Thanh toán số; Dữ liệu lớn; Doanh nghiệp SME; Chấm điểm tín dụng",
    abstract: "Ứng dụng phân tích đồ thị dòng tiền thanh toán QR và hóa đơn điện tử giúp nâng cao độ chính xác mô hình chấm điểm tín dụng cho doanh nghiệp siêu nhỏ chưa có tài sản thế chấp.",
    formulaHtml: "CreditScore = σ(<i>w</i><sub>1</sub> · CashflowStability + <i>w</i><sub>2</sub> · NetworkCentrality)",
    tableHtml: `
      <table class="data-table">
        <thead><tr><th>Mô Hình Chấm Điểm</th><th>AUC Dự Báo Rủi Ro</th><th>Tỷ Lệ Tiếp Cận Vốn SME</th></tr></thead>
        <tbody>
          <tr><td>Báo cáo tài chính truyền thống</td><td>0.74</td><td>38.5%</td></tr>
          <tr><td><strong>Dữ liệu giao dịch số + Đồ thị</strong></td><td><strong>0.89</strong></td><td><strong>64.2%</strong></td></tr>
        </tbody>
      </table>
    `,
    content: [
      "Khoảng 60% doanh nghiệp nhỏ và hộ kinh doanh gặp rào cản vay vốn do thiếu hồ sơ tín dụng chuẩn hóa.",
      "Dữ liệu lịch sử giao dịch số phản ánh trung thực sức khỏe dòng tiền theo thời gian thực, giảm tỷ lệ nợ xấu xuống dưới 1.9%."
    ],
    references: [
      "Berg, T., et al. (2020). On the Rise of FinTechs: Credit Scoring Using Digital Footprints. Review of Financial Studies, 33(7), 2845–2897."
    ]
  }
];
