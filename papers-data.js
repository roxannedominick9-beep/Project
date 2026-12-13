/* ==========================================================================
   V-SCHOLAR DATA MODULE
   Quản lý danh mục 7 lĩnh vực và mảng Object dữ liệu bài báo khởi tạo
   (Dữ liệu này sẽ được đồng bộ vào localStorage để quản lý động)
   ========================================================================== */

// Danh sách 7 lĩnh vực nghiên cứu trọng điểm dùng để lọc và truy vấn CrossRef API
window.VSCHOLAR_DISCIPLINES = [
  {
    id: "vat-ly",
    num: "01",
    name: "Vật Lý & Vũ Trụ Học",
    shortName: "Vật Lý",
    desc: "Sóng hấp dẫn, lỗ đen, plasma & vật lý thiên văn.",
    crossrefQuery: "gravitational waves black hole plasma",
    iconSvg: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></svg>`
  },
  {
    id: "y-sinh",
    num: "02",
    name: "Y Sinh & Y Dược",
    shortName: "Y Sinh",
    desc: "Cơ sinh học mô xương, y học lâm sàng & tim mạch.",
    crossrefQuery: "bone remodeling osteocyte biomechanics",
    iconSvg: `<svg viewBox="0 0 24 24"><path d="M12 21C12 21 4 13.5 4 8.5A5 5 0 0 1 12 5.17 5 5 0 0 1 20 8.5C20 13.5 12 21 12 21z"/><path d="M12 8v3M10.5 9.5h3"/></svg>`
  },
  {
    id: "ai-cntt",
    num: "03",
    name: "Trí Tuệ Nhân Tạo & CNTT",
    shortName: "AI & CNTT",
    desc: "Thị giác máy tính 3D, Transformer & học sâu.",
    crossrefQuery: "transformer medical imaging 3D CT segmentation",
    iconSvg: `<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="2" x2="9" y2="4"/><line x1="15" y1="2" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="22"/><line x1="15" y1="20" x2="15" y2="22"/><line x1="2" y1="9" x2="4" y2="9"/><line x1="2" y1="15" x2="4" y2="15"/><line x1="20" y1="9" x2="22" y2="9"/><line x1="20" y1="15" x2="22" y2="15"/></svg>`
  },
  {
    id: "vat-lieu",
    num: "04",
    name: "Vật Liệu Tiên Tiến & Nano",
    shortName: "Vật Liệu",
    desc: "Graphene, MXene 3D & vật liệu siêu tụ điện.",
    crossrefQuery: "graphene MXene supercapacitor electrode",
    iconSvg: `<svg viewBox="0 0 24 24"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5"/><polygon points="12 8 17 11 17 15 12 18 7 15 7 11"/><line x1="12" y1="2" x2="12" y2="8"/><line x1="22" y1="8.5" x2="17" y2="11"/><line x1="22" y1="15.5" x2="17" y2="15"/><line x1="12" y1="22" x2="12" y2="18"/><line x1="2" y1="15.5" x2="7" y2="15"/><line x1="2" y1="8.5" x2="7" y2="11"/></svg>`
  },
  {
    id: "biotech",
    num: "05",
    name: "Công Nghệ Sinh Học",
    shortName: "CNSH",
    desc: "CRISPR-Cas12a, chỉnh sửa gen & sinh học phân tử.",
    crossrefQuery: "CRISPR Cas12a gene editing cancer",
    iconSvg: `<svg viewBox="0 0 24 24"><path d="M2 12c0-3 2-5 5-5s5 2 5 5-2 5-5 5"/><path d="M12 12c0-3 2-5 5-5s5 2 5 5-2 5-5 5"/><line x1="12" y1="7" x2="12" y2="17"/><circle cx="12" cy="7" r="1.5"/><circle cx="12" cy="17" r="1.5"/></svg>`
  },
  {
    id: "nang-luong",
    num: "06",
    name: "Môi Trường & Năng Lượng",
    shortName: "Năng Lượng",
    desc: "Pin mặt trời Perovskite 2D & năng lượng tái tạo.",
    crossrefQuery: "perovskite solar cell 2D passivation",
    iconSvg: `<svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10"/></svg>`
  },
  {
    id: "kinh-te",
    num: "07",
    name: "Kinh Tế Số & Dữ Liệu",
    shortName: "Kinh Tế",
    desc: "Tài chính xanh, tín chỉ Carbon & chuyển dịch năng lượng.",
    crossrefQuery: "carbon credit green finance energy transition",
    iconSvg: `<svg viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="3" y1="20" x2="21" y2="20"/></svg>`
  }
];

// Mảng Object dữ liệu 8 công trình tuyển chọn ban đầu (thay thế 8 file HTML tĩnh cũ)
window.VSCHOLAR_DEFAULT_PAPERS = [
  {
    id: "vatly-songhapdan",
    disciplineId: "vat-ly",
    category: "Vật Lý Lý Thuyết & Vũ Trụ Học",
    doi: "10.1016/vjssr.2026.082",
    year: 2026,
    readTime: "12 phút đọc",
    citations: 51,
    title: "Mô Phỏng Động Lực Học Sóng Hấp Dẫn Từ Sự Sáp Nhập Cặp Lỗ Đen Siêu Khối Lượng Bằng Siêu Máy Tính",
    authorsShort: "TS. Đặng Vũ Tuấn Sơn (VACA) · GS. Kip S. Thorne (Caltech) · PGS.TS. Nguyễn Minh Khang (VAST)",
    authorsHtml: "TS. Đặng Vũ Tuấn Sơn<sup>1*</sup>, GS. Kip S. Thorne<sup>2</sup>, PGS.TS. Nguyễn Minh Khang<sup>3</sup>, TS. Elena Rostova<sup>4</sup>",
    affiliationsHtml: "<sup>1</sup> Hội Thiên văn và Vũ trụ học Việt Nam (VACA) | <sup>2</sup> California Institute of Technology (Caltech), USA | <sup>3</sup> Viện Vật lý, Viện Hàn lâm KH&amp;CN Việt Nam | <sup>4</sup> ETH Zurich, Thụy Sĩ",
    keywords: "Thuyết tương đối rộng số; Sóng hấp dẫn; Lỗ đen siêu khối lượng; BSSN formulation; Siêu máy tính.",
    abstract: "Khi hai lỗ đen siêu khối lượng tại tâm các thiên hà va chạm và sáp nhập, chúng phát ra sóng hấp dẫn ở dải tần rất thấp mà các máy đo trên mặt đất không thể bắt được. Công trình này xây dựng mô phỏng số ba chiều chạy trên siêu máy tính để tái hiện quá trình sáp nhập, hỗ trợ mạng lưới quan trắc sao xung (PTA) và kính thiên văn không gian LISA.",
    citationApa: "Đặng Vũ Tuấn Sơn, Thorne, K. S., Nguyễn Minh Khang, &amp; Rostova, E. (2026). Mô Phỏng Động Lực Học Sóng Hấp Dẫn Từ Sự Sáp Nhập Cặp Lỗ Đen Siêu Khối Lượng Bằng Siêu Máy Tính. <em>Vietnam Journal of Science &amp; Scholarly Research</em>, 14(2), 210-228. https://doi.org/10.1016/vjssr.2026.082",
    nextId: "vatly-plasma",
    nextLabel: "Xem bài tiếp theo: Bão địa từ plasma →",
    bodyHtml: `
      <h2>1. Giới Thiệu &amp; Bối Cảnh Nghiên Cứu</h2>
      <p>Năm 2015, đài quan sát LIGO lần đầu tiên thu được tín hiệu sóng hấp dẫn từ hai lỗ đen hợp nhất. Khi hai thiên hà va chạm, cặp lỗ đen siêu khối lượng ở tâm thiên hà xoắn vào nhau và sáp nhập, giải phóng năng lượng khổng lồ dưới dạng sóng hấp dẫn tần số cực thấp.</p>
      <h2>2. Mô Hình Toán Học &amp; Định Dạng Tiến Hóa BSSN</h2>
      <div class="formula-box"><i>G</i><sub>μν</sub> ≡ <i>R</i><sub>μν</sub> - ½ <i>g</i><sub>μν</sub><i>R</i> = (8π<i>G</i> / <i>c</i><sup>4</sup>) <i>T</i><sub>μν</sub></div>
      <div class="formula-box"><i>ds</i><sup>2</sup> = -α<sup>2</sup><i>dt</i><sup>2</sup> + γ<sub><i>ij</i></sub>(<i>dx</i><sup><i>i</i></sup> + β<sup><i>i</i></sup><i>dt</i>)(<i>dx</i><sup><i>j</i></sup> + β<sup><i>j</i></sup><i>dt</i>)</div>
      <h2>3. Kết Quả Mô Phỏng Trên Siêu Máy Tính</h2>
      <table class="data-table">
        <thead>
          <tr><th>Ca Mô Phỏng</th><th>Tỷ Số Khối (<i>q</i>)</th><th>Spin Lỗ Đen</th><th>Năng Lượng Bức Xạ</th><th>Vận Tốc Giật Lùi</th><th>Spin Mới</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>SMBH-SIM-01</strong></td><td>1.00</td><td>(0.00, 0.00)</td><td>4.82 ± 0.05%</td><td>&lt; 5 km/s</td><td>0.686</td></tr>
          <tr><td><strong>SMBH-SIM-02</strong></td><td>0.75</td><td>(+0.60, +0.60)</td><td>5.32 ± 0.08%</td><td>185 ± 12 km/s</td><td>0.792</td></tr>
          <tr><td><strong>SMBH-SIM-03</strong></td><td>0.50</td><td>(+0.85, -0.40)</td><td>6.14 ± 0.11%</td><td>780 ± 25 km/s</td><td>0.824</td></tr>
          <tr><td><strong>SMBH-SIM-04</strong></td><td>0.20</td><td>(+0.85, +0.85)</td><td>5.91 ± 0.14%</td><td>1.420 ± 45 km/s</td><td>0.715</td></tr>
        </tbody>
      </table>
      <h2>4. Kết Luận &amp; Tài Liệu Tham Khảo</h2>
      <p>Bộ mô phỏng tạo ra thư viện dạng sóng đáng tin cậy để hiệu chỉnh thuật toán tìm kiếm tín hiệu cho LISA và các mạng PTA.</p>
      <ol class="references-list">
        <li>Abbott, B. P., et al. (2016). Observation of Gravitational Waves from a Binary Black Hole Merger. <em>Physical Review Letters</em>, 116(6), 061102.</li>
        <li>Baumgarte, T. W., &amp; Shapiro, S. L. (1998). Numerical relativity: Solving Einstein's equations on the computer. <em>Physical Review D</em>, 59(2), 024007.</li>
      </ol>
    `
  },
  {
    id: "vatly-plasma",
    disciplineId: "vat-ly",
    category: "Vật Lý Địa Cầu & Không Gian Khí Quyển",
    doi: "10.1016/vjssr.2026.089",
    year: 2026,
    readTime: "9 phút đọc",
    citations: 27,
    title: "Khảo Sát Động Lực Học Plasma và Sự Bùng Phát Hạt Tích Điện Trong Cơn Bão Địa Từ Chu Kỳ Mặt Trời 25",
    authorsShort: "TS. Bùi Văn Hùng (VAST) · TS. Sarah Jenkins (NASA GSFC)",
    authorsHtml: "TS. Bùi Văn Hùng<sup>1*</sup>, TS. Sarah Jenkins<sup>2</sup>, GS. Hiroshi Takahashi<sup>3</sup>, ThS. Nguyễn Mai Phương<sup>1</sup>",
    affiliationsHtml: "<sup>1</sup> Viện Vật lý Địa cầu, VAST | <sup>2</sup> NASA Goddard Space Flight Center, USA | <sup>3</sup> Kyoto University, Nhật Bản",
    keywords: "Chu kỳ Mặt Trời 25; Bão địa từ; Tái kết nối từ quyển; Gió Mặt Trời; Vệ tinh LEO.",
    abstract: "Công trình tích hợp dữ liệu đo đạc tại điểm L1 từ vệ tinh DSCOVR và ACE với mạng lưới trạm từ kế Phú Thụy nhằm giải mã cơ chế tái kết nối từ quyển khi thành phần từ trường liên hành tinh hướng nam (Bz) đạt -28.4 nT và chỉ số Dst giảm xuống -312 nT.",
    citationApa: "Bùi Văn Hùng, Jenkins, S., Takahashi, H., &amp; Nguyễn Mai Phương. (2026). Khảo Sát Động Lực Học Plasma và Sự Bùng Phát Hạt Tích Điện Trong Cơn Bão Địa Từ Chu Kỳ Mặt Trời 25. <em>Vietnam Journal of Science &amp; Scholarly Research</em>, 14(2), 229-245. https://doi.org/10.1016/vjssr.2026.089",
    nextId: "hexuong",
    nextLabel: "Xem bài tiếp theo: Cơ chế tái cấu trúc mô xương →",
    bodyHtml: `
      <h2>1. Giới Thiệu &amp; Bối Cảnh Thời Tiết Không Gian</h2>
      <p>Từ quyển Trái Đất là lá chắn tự nhiên ngăn chặn dòng plasma mang năng lượng cao từ gió Mặt Trời. Khi các cấu trúc CME va chạm vào từ quyển, năng lượng từ tính được giải phóng tạo ra các cơn bão địa từ toàn cầu.</p>
      <h2>2. Mô Hình Thủy Động Lực Học Từ (MHD)</h2>
      <div class="formula-box">∂<b>B</b>/∂<i>t</i> = ∇ × (<b>v</b> × <b>B</b>) + η ∇<sup>2</sup><b>B</b></div>
      <h2>3. Dữ Liệu Quan Sát Vệ Tinh &amp; Trạm Mặt Đất</h2>
      <table class="data-table">
        <thead>
          <tr><th>Giai Đoạn</th><th>Vận Tốc Gió MT</th><th>Mật Độ Hạt</th><th>Từ Trường <i>B</i><sub><i>z</i></sub></th><th>Chỉ Số <i>Dst</i></th><th>Cấp Độ</th></tr>
        </thead>
        <tbody>
          <tr><td>Trạng thái tĩnh</td><td>380 km/s</td><td>4.2 cm<sup>-3</sup></td><td>+2.1 nT</td><td>-8 nT</td><td>Kp = 1.2</td></tr>
          <tr><td>Khởi phát (SSC)</td><td>720 km/s</td><td>38.5 cm<sup>-3</sup></td><td>+14.6 nT</td><td>+32 nT</td><td>Kp = 4.7</td></tr>
          <tr><td><strong>Pha chính cực đại</strong></td><td>1.150 km/s</td><td>64.0 cm<sup>-3</sup></td><td>-28.4 nT</td><td><strong>-312 nT</strong></td><td><strong>Kp = 9.0 (G5)</strong></td></tr>
        </tbody>
      </table>
      <h2>4. Tài Liệu Tham Khảo</h2>
      <ol class="references-list">
        <li>Dungey, J. W. (1961). Interplanetary Magnetic Field and the Auroral Zones. <em>Physical Review Letters</em>, 6(2), 47–48.</li>
        <li>Gonzalez, W. D., et al. (1994). What is a geomagnetic storm? <em>Journal of Geophysical Research: Space Physics</em>, 99(A4), 5771–5792.</li>
      </ol>
    `
  },
  {
    id: "hexuong",
    disciplineId: "y-sinh",
    category: "Y Sinh Học & Cơ Sinh Học",
    doi: "10.1016/vjssr.2026.014",
    year: 2026,
    readTime: "6 phút đọc",
    citations: 42,
    title: "Phân Tích Cơ Chế Sinh Học Phân Tử và Động Lực Học Tái Cấu Trúc Khung Xương Người Dưới Tác Động Cơ Học",
    authorsShort: "PGS.TS. Nguyễn Văn An (VAST) · TS. Trần Thị Mai (ĐH Y Hà Nội) · GS. Michael R. Davies (Oxford)",
    authorsHtml: "PGS.TS. Nguyễn Văn An<sup>1*</sup>, TS. Trần Thị Mai<sup>2</sup>, TS. Lê Hoàng Long<sup>1</sup>, GS. Michael R. Davies<sup>3</sup>",
    affiliationsHtml: "<sup>1</sup> Viện Hàn lâm KH&amp;CN Việt Nam | <sup>2</sup> Đại học Y Hà Nội | <sup>3</sup> University of Oxford, UK",
    keywords: "Cơ sinh học mô xương; Osteocyte; Wnt/β-catenin; Hydroxyapatite; Loãng xương.",
    abstract: "Xương người liên tục được phá hủy và tái tạo theo tải trọng cơ học hàng ngày. Nghiên cứu làm rõ con đường tín hiệu mà tế bào xương sử dụng để đọc lực tác động vật lý và chuyển thành phản ứng khoáng hóa.",
    citationApa: "Nguyễn Văn An, Trần Thị Mai, Lê Hoàng Long, &amp; Davies, M. R. (2026). Phân Tích Cơ Chế Sinh Học Phân Tử và Động Lực Học Tái Cấu Trúc Khung Xương Người Dưới Tác Động Cơ Học. <em>Vietnam Journal of Science &amp; Scholarly Research</em>, 14(2), 112-128. https://doi.org/10.1016/vjssr.2026.014",
    nextId: "ai-yhoc",
    nextLabel: "Xem bài tiếp theo: Transformer chẩn đoán CT 3D →",
    bodyHtml: `
      <h2>1. Giới Thiệu</h2>
      <p>Các tế bào trong xương liên tục cân bằng giữa phá hủy và tái tạo, phụ thuộc lớn vào lực cơ học từ bên ngoài theo nguyên lý định luật Wolff.</p>
      <h2>2. Hình Thái Vi Thể Hệ Thống Havers</h2>
      <figure class="article-figure">
        <img src="./assets/bone-structure.webp" onerror="this.onerror=null;this.src='./ảnh/xương.webp';" alt="Cấu trúc giải phẫu vi mô của mô xương người với hệ thống Havers" width="720" height="480" />
        <figcaption>Hình 1: Cấu trúc vi thể hệ thống Havers và các phiến xương đồng tâm trong mô xương đặc.</figcaption>
      </figure>
      <h2>3. Động Học Khoáng Hóa &amp; Bảng Số Liệu</h2>
      <div class="formula-box">10 Ca<sup>2+</sup> + 6 PO<sub>4</sub><sup>3-</sup> + 2 OH<sup>-</sup> &nbsp;→&nbsp; Ca<sub>10</sub>(PO<sub>4</sub>)<sub>6</sub>(OH)<sub>2</sub> ↓</div>
      <table class="data-table">
        <thead>
          <tr><th>Mức Độ Tải Trọng</th><th>Biến Dạng (µε)</th><th>Mật Độ Osteocyte</th><th>Nồng Độ Sclerostin</th><th>Tốc Độ Khoáng Hóa</th></tr>
        </thead>
        <tbody>
          <tr><td>Bất động</td><td>&lt; 100 µε</td><td>Suy giảm 35%</td><td>Tăng vọt</td><td>Tiêu hủy xương ưu thế</td></tr>
          <tr><td><strong>Vận động tối ưu</strong></td><td><strong>800 – 1200 µε</strong></td><td><strong>Hoạt hóa tối đa</strong></td><td><strong>Giảm mạnh (&lt; 15 pg/mL)</strong></td><td><strong>Tạo xương mạnh (+18%)</strong></td></tr>
          <tr><td>Quá tải nguy hiểm</td><td>&gt; 3000 µε</td><td>Vi nứt gãy</td><td>Phản ứng viêm</td><td>Thoái hóa cấu trúc</td></tr>
        </tbody>
      </table>
      <h2>4. Tài Liệu Tham Khảo</h2>
      <ol class="references-list">
        <li>Wolff, J. (1892). <em>Das Gesetz der Transformation der Knochen</em>. Hirschwald, Berlin.</li>
        <li>Bonewald, L. F. (2011). The amazing osteocyte. <em>Journal of Bone and Mineral Research</em>, 26(2), 229–238.</li>
      </ol>
    `
  },
  {
    id: "ai-yhoc",
    disciplineId: "ai-cntt",
    category: "Trí Tuệ Nhân Tạo & Khoa Học Máy Tính",
    doi: "10.1016/vjssr.2026.041",
    year: 2026,
    readTime: "7 phút đọc",
    citations: 56,
    title: "Mô Hình Transformer Đa Nhánh Tích Hợp Cơ Chế Chú Ý Thưa Trong Chẩn Đoán Tổn Thương Phổi Từ Ảnh CT-Scanner 3D",
    authorsShort: "TS. Hoàng Minh Đức (ĐHBK Hà Nội) · TS. Trần Thu Hương (BV Bạch Mai) · GS. David J. Miller (Stanford)",
    authorsHtml: "TS. Hoàng Minh Đức<sup>1*</sup>, TS. Trần Thu Hương<sup>2</sup>, GS. David J. Miller<sup>3</sup>, PGS.TS. Nguyễn Tuấn Khang<sup>1</sup>",
    affiliationsHtml: "<sup>1</sup> Viện CNTT, ĐH Bách Khoa Hà Nội | <sup>2</sup> Bệnh viện Bạch Mai | <sup>3</sup> Stanford AI Laboratory, USA",
    keywords: "Transformer 3D; Sparse Attention; CT-Scanner phổi; Thị giác máy tính y khoa.",
    abstract: "Đề xuất kiến trúc MBS-Trans xử lý thể tích 3D với cơ chế chú ý thưa giúp giảm đáng kể bộ nhớ VRAM. Thử nghiệm trên hơn 12.000 ca CT phổi đạt AUC-ROC 98.42% và suy luận mỗi ca trong 1,62 giây.",
    citationApa: "Hoàng Minh Đức, Trần Thu Hương, Miller, D. J., &amp; Nguyễn Tuấn Khang. (2026). Mô Hình Transformer Đa Nhánh Tích Hợp Cơ Chế Chú Ý Thưa Trong Chẩn Đoán Tổn Thương Phổi Từ Ảnh CT-Scanner 3D. <em>Vietnam Journal of Science &amp; Scholarly Research</em>, 14(2), 150-168. https://doi.org/10.1016/vjssr.2026.041",
    nextId: "vatlieu-graphene",
    nextLabel: "Xem bài tiếp theo: Vật liệu Graphene-MXene →",
    bodyHtml: `
      <h2>1. Giới Thiệu &amp; Đặt Bài Toán</h2>
      <p>Mỗi lần chụp CT phổi 3D tạo ra từ 300 đến 600 lát cắt, gây áp lực lớn cho bác sĩ chẩn đoán hình ảnh. Hệ thống hỗ trợ chẩn đoán tự động giúp phát hiện tổn thương nhanh và chính xác hơn.</p>
      <h2>2. Kiến Trúc Mô Hình MBS-Trans</h2>
      <div class="formula-box">SparseAttention(<i>Q</i>, <i>K</i>, <i>V</i>) = Softmax( (<i>Q</i> <i>K</i><sub>sparse</sub><sup>T</sup> / √<i>d</i><sub><i>k</i></sub>) + <i>M</i><sub>spatial</sub> ) <i>V</i></div>
      <h2>3. Kết Quả Thực Nghiệm</h2>
      <table class="data-table">
        <thead>
          <tr><th>Kiến Trúc</th><th>AUC-ROC</th><th>Dice Score</th><th>Thời Gian Suy Luận</th><th>VRAM</th></tr>
        </thead>
        <tbody>
          <tr><td>3D-UNet</td><td>91.20%</td><td>82.4%</td><td>3.85 s</td><td>14.2 GB</td></tr>
          <tr><td>ViT-3D</td><td>95.80%</td><td>88.6%</td><td>4.60 s</td><td>22.4 GB</td></tr>
          <tr><td><strong>MBS-Trans (Đề xuất)</strong></td><td><strong>98.42%</strong></td><td><strong>91.8%</strong></td><td><strong>1.62 s</strong></td><td><strong>7.6 GB</strong></td></tr>
        </tbody>
      </table>
      <h2>4. Tài Liệu Tham Khảo</h2>
      <ol class="references-list">
        <li>Dosovitskiy, A., et al. (2020). An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale. <em>ICLR</em>.</li>
      </ol>
    `
  },
  {
    id: "vatlieu-graphene",
    disciplineId: "vat-lieu",
    category: "Vật Liệu Tiên Tiến & Công Nghệ Nano",
    doi: "10.1016/vjssr.2026.063",
    year: 2026,
    readTime: "9 phút đọc",
    citations: 62,
    title: "Chế Tạo Khung Khí Graphene-MXene Siêu Xốp 3D Pha Tạp Dị Nguyên Tố Cho Điện Cực Siêu Tụ Điện Có Mật Độ Năng Lượng Cao",
    authorsShort: "TS. Đỗ Hoàng Long (ĐHBK TP.HCM) · PGS.TS. Kim Seok-jin (KAIST)",
    authorsHtml: "TS. Đỗ Hoàng Long<sup>1*</sup>, PGS.TS. Kim Seok-jin<sup>2</sup>, GS. Nguyễn Văn Thành<sup>3</sup>, ThS. Lê Thùy Dung<sup>1</sup>",
    affiliationsHtml: "<sup>1</sup> ĐH Bách Khoa TP.HCM | <sup>2</sup> KAIST, Hàn Quốc | <sup>3</sup> Viện Khoa học Vật liệu, VAST",
    keywords: "Graphene; MXene; Aerogel 3D; Siêu tụ điện; Lưu trữ năng lượng.",
    abstract: "Tạo ra vật liệu điện cực mới từ sự kết hợp giữa Graphene và MXene theo cấu trúc 3D rỗng xốp pha tạp Nitơ-Lưu huỳnh, đạt điện dung 485 F/g và duy trì 96.8% dung lượng sau 20.000 chu kỳ nạp/xả.",
    citationApa: "Đỗ Hoàng Long, Kim, S. J., Nguyễn Văn Thành, &amp; Lê Thùy Dung. (2026). Chế Tạo Khung Khí Graphene-MXene Siêu Xốp 3D Pha Tạp Dị Nguyên Tố Cho Điện Cực Siêu Tụ Điện Có Mật Độ Năng Lượng Cao. <em>Vietnam Journal of Science &amp; Scholarly Research</em>, 14(2), 170-188. https://doi.org/10.1016/vjssr.2026.063",
    nextId: "biotech-crispr",
    nextLabel: "Xem bài tiếp theo: Chỉnh sửa gen CRISPR-Cas12a →",
    bodyHtml: `
      <h2>1. Giới Thiệu</h2>
      <p>Graphene và MXene là hai vật liệu 2D nổi bật giúp thu hẹp khoảng cách mật độ năng lượng giữa siêu tụ điện và pin lithium-ion.</p>
      <h2>2. Kết Quả Đặc Trưng Điện Hóa</h2>
      <table class="data-table">
        <thead>
          <tr><th>Mẫu Vật Liệu</th><th>Diện Tích BET</th><th>Điện Dung Riêng</th><th>Độ Bền 20.000 Chu Kỳ</th><th>Mật Độ Năng Lượng</th></tr>
        </thead>
        <tbody>
          <tr><td>rGO Aerogel</td><td>420 m<sup>2</sup>/g</td><td>210 F/g</td><td>91.2%</td><td>23.4 Wh/kg</td></tr>
          <tr><td>MXene Film</td><td>85 m<sup>2</sup>/g</td><td>295 F/g</td><td>83.5%</td><td>18.6 Wh/kg</td></tr>
          <tr><td><strong>N,S-rGO/MXene 3D</strong></td><td><strong>845 m<sup>2</sup>/g</strong></td><td><strong>485 F/g</strong></td><td><strong>96.8%</strong></td><td><strong>62.4 Wh/kg</strong></td></tr>
        </tbody>
      </table>
      <h2>3. Tài Liệu Tham Khảo</h2>
      <ol class="references-list">
        <li>Naguib, M., et al. (2014). MXenes: a new family of two-dimensional materials. <em>Advanced Materials</em>, 26(7), 992–1005.</li>
      </ol>
    `
  },
  {
    id: "biotech-crispr",
    disciplineId: "biotech",
    category: "Công Nghệ Sinh Học & Y Sinh Phân Tử",
    doi: "10.1016/vjssr.2026.052",
    year: 2026,
    readTime: "11 phút đọc",
    citations: 48,
    title: "Ứng Dụng Hệ Thống CRISPR-Cas12a Trong Chỉnh Sửa Gen Đích và Ức Chế Kháng Thuốc Ở Tế Bào Ung Thư Tuyến Tụy",
    authorsShort: "TS. Phạm Minh Trang (VAST) · PGS.TS. Klaus Becker (Max Planck)",
    authorsHtml: "TS. Phạm Minh Trang<sup>1*</sup>, PGS.TS. Klaus Becker<sup>2</sup>, PGS.TS. Lê Hoài Nam<sup>3</sup>, ThS. Vũ Hoàng Yến<sup>1</sup>",
    affiliationsHtml: "<sup>1</sup> Viện Công nghệ Sinh học, VAST | <sup>2</sup> Max Planck Institute, Đức | <sup>3</sup> ĐH Y Dược TP.HCM",
    keywords: "CRISPR-Cas12a; KRAS-G12D; Ung thư tuyến tụy; Chỉnh sửa gen.",
    abstract: "Nghiên cứu nhắm vào đột biến KRAS-G12D bằng công nghệ chỉnh sửa gen CRISPR-Cas12a đóng gói trong hạt nano lipid (FA-LNP), giúp tế bào ung thư nhạy cảm trở lại với hóa trị Gemcitabine và tỷ lệ cắt lệch đích dưới 0.05%.",
    citationApa: "Phạm Minh Trang, Becker, K., Lê Hoài Nam, &amp; Vũ Hoàng Yến. (2026). Ứng Dụng Hệ Thống CRISPR-Cas12a Trong Chỉnh Sửa Gen Đích và Ức Chế Kháng Thuốc Ở Tế Bào Ung Thư Tuyến Tụy. <em>Vietnam Journal of Science &amp; Scholarly Research</em>, 14(2), 190-208. https://doi.org/10.1016/vjssr.2026.052",
    nextId: "nangluong-perovskite",
    nextLabel: "Xem bài tiếp theo: Năng lượng Pin Perovskite →",
    bodyHtml: `
      <h2>1. Giới Thiệu</h2>
      <p>Hơn 90% bệnh nhân ung thư tuyến tụy mang đột biến ở gen KRAS, gây kháng hóa trị. CRISPR-Cas12a cho phép xóa trực tiếp đoạn DNA đột biến với độ đặc hiệu cao.</p>
      <h2>2. Kết Quả Thử Nghiệm Sinh Học Phân Tử</h2>
      <table class="data-table">
        <thead>
          <tr><th>Nhóm Thử Nghiệm</th><th>Hiệu Suất Indel</th><th>Tỷ Lệ Off-Target</th><th>IC<sub>50</sub> Gemcitabine</th><th>Apoptosis</th></tr>
        </thead>
        <tbody>
          <tr><td>Đối chứng</td><td>0.0%</td><td>0.000%</td><td>42.5 µM</td><td>4.8%</td></tr>
          <tr><td>SpCas9</td><td>71.2%</td><td>2.450%</td><td>12.6 µM</td><td>38.4%</td></tr>
          <tr><td><strong>FA-LNP/AsCas12a</strong></td><td><strong>84.6%</strong></td><td><strong>&lt; 0.048%</strong></td><td><strong>5.1 µM</strong></td><td><strong>68.9%</strong></td></tr>
        </tbody>
      </table>
      <h2>3. Tài Liệu Tham Khảo</h2>
      <ol class="references-list">
        <li>Zetsche, B., et al. (2015). Cpf1 is a single RNA-guided endonuclease of a class 2 CRISPR-Cas system. <em>Cell</em>, 163(3), 759–771.</li>
      </ol>
    `
  },
  {
    id: "nangluong-perovskite",
    disciplineId: "nang-luong",
    category: "Môi Trường & Năng Lượng Tái Tạo",
    doi: "10.1016/vjssr.2026.077",
    year: 2026,
    readTime: "8 phút đọc",
    citations: 45,
    title: "Cải Thiện Độ Bền Nhiệt và Hiệu Suất Chuyển Hóa Của Tế Bào Mặt Trời Perovskite Dị Thể Bằng Lớp Thụ Động Hóa 2D",
    authorsShort: "TS. Phan Trọng Nghĩa (Viện Năng lượng) · PGS.TS. Chen Wei (NUS Singapore)",
    authorsHtml: "TS. Phan Trọng Nghĩa<sup>1*</sup>, PGS.TS. Chen Wei<sup>2</sup>, TS. Lê Hoàng Nam<sup>3</sup>, ThS. Nguyễn Bích Trâm<sup>1</sup>",
    affiliationsHtml: "<sup>1</sup> Viện Năng lượng | <sup>2</sup> National University of Singapore (NUS) | <sup>3</sup> ĐH Bách Khoa Hà Nội",
    keywords: "Pin Perovskite; Thụ động hóa 2D PEAI; Quang điện; Năng lượng tái tạo.",
    abstract: "Phát triển lớp phủ mỏng 2D PEAI phủ lên bề mặt tế bào mặt trời Perovskite giúp đạt hiệu suất 24.82% và duy trì 94.2% hiệu suất sau 1.500 giờ lão hóa nhiệt ở 85°C.",
    citationApa: "Phan Trọng Nghĩa, Chen, W., Lê Hoàng Nam, &amp; Nguyễn Bích Trâm. (2026). Cải Thiện Độ Bền Nhiệt và Hiệu Suất Chuyển Hóa Của Tế Bào Mặt Trời Perovskite Dị Thể Bằng Lớp Thụ Động Hóa 2D. <em>Vietnam Journal of Science &amp; Scholarly Research</em>, 14(2), 246-260. https://doi.org/10.1016/vjssr.2026.077",
    nextId: "kinhte-carbon",
    nextLabel: "Xem bài tiếp theo: Kinh tế tín chỉ Carbon →",
    bodyHtml: `
      <h2>1. Giới Thiệu</h2>
      <p>Lớp phủ 2D mỏng giúp ngăn ẩm xâm nhập và lấp các khuyết tật bẫy ion trong mạng tinh thể Perovskite, cải thiện vượt trội độ bền nhiệt.</p>
      <h2>2. Kết Quả Thông Số Quang Điện</h2>
      <table class="data-table">
        <thead>
          <tr><th>Cấu Trúc Tế Bào</th><th><i>V</i><sub>oc</sub></th><th><i>J</i><sub>sc</sub></th><th>PCE Đỉnh</th><th>Sau 1500h (85°C)</th></tr>
        </thead>
        <tbody>
          <tr><td>3D Perovskite Nguyên bản</td><td>1.115 V</td><td>23.95 mA/cm<sup>2</sup></td><td>20.35%</td><td>54.8%</td></tr>
          <tr><td><strong>3D/2D PEAI (Đề xuất)</strong></td><td><strong>1.192 V</strong></td><td><strong>25.58 mA/cm<sup>2</sup></strong></td><td><strong>24.82%</strong></td><td><strong>94.2%</strong></td></tr>
        </tbody>
      </table>
      <h2>3. Tài Liệu Tham Khảo</h2>
      <ol class="references-list">
        <li>Jiang, Q., et al. (2019). Surface passivation of perovskite film for efficient solar cells. <em>Nature Photonics</em>, 13(7), 460–466.</li>
      </ol>
    `
  },
  {
    id: "kinhte-carbon",
    disciplineId: "kinh-te",
    category: "Kinh Tế Học & Tài Chính Bền Vững",
    doi: "10.1016/vjssr.2026.094",
    year: 2026,
    readTime: "10 phút đọc",
    citations: 38,
    title: "Tác Động Của Thị Trường Tín Chỉ Carbon và Chính Sách Tài Chính Xanh Lên Quá Trình Chuyển Dịch Năng Lượng Tại ASEAN-6",
    authorsShort: "PGS.TS. Ngô Bảo Châu (NEU) · TS. Alexander Wright (LSE)",
    authorsHtml: "PGS.TS. Ngô Bảo Châu<sup>1*</sup>, TS. Alexander Wright<sup>2</sup>, PGS.TS. Đặng Thu Trang<sup>3</sup>, ThS. Trần Đức Minh<sup>1</sup>",
    affiliationsHtml: "<sup>1</sup> ĐH Kinh Tế Quốc Dân | <sup>2</sup> London School of Economics (LSE), UK | <sup>3</sup> ĐH Ngoại Thương",
    keywords: "Tín chỉ Carbon; Tài chính xanh; System GMM; ASEAN-6; Net Zero 2050.",
    abstract: "Đánh giá định lượng tác động của thị trường tín chỉ Carbon và tín dụng xanh lên chuyển dịch năng lượng tại 6 quốc gia ASEAN giai đoạn 2015–2025 bằng mô hình System GMM.",
    citationApa: "Ngô Bảo Châu, Wright, A., Đặng Thu Trang, &amp; Trần Đức Minh. (2026). Tác Động Của Thị Trường Tín Chỉ Carbon và Chính Sách Tài Chính Xanh Lên Quá Trình Chuyển Dịch Năng Lượng Tại ASEAN-6. <em>Vietnam Journal of Science &amp; Scholarly Research</em>, 14(2), 261-278. https://doi.org/10.1016/vjssr.2026.094",
    nextId: "vatly-songhapdan",
    nextLabel: "Xem bài báo Vật lý: Sóng hấp dẫn →",
    bodyHtml: `
      <h2>1. Đặt Vấn Đề</h2>
      <p>Định giá carbon và khung tài chính xanh giúp định hướng dòng vốn tư nhân vào hạ tầng năng lượng tái tạo tại khu vực ASEAN.</p>
      <h2>2. Kết Quả Hồi Quy Dữ Liệu Bảng Động System GMM</h2>
      <table class="data-table">
        <thead>
          <tr><th>Biến Độc Lập</th><th>Hệ Số (β)</th><th>Sai Số Chuẩn</th><th><i>p</i>-value</th></tr>
        </thead>
        <tbody>
          <tr><td>ln(GB) (Trái phiếu xanh)</td><td>+0.421</td><td>0.086</td><td><i>p</i> &lt; 0.001***</td></tr>
          <tr><td>CP (Định giá Carbon)</td><td>+0.038</td><td>0.011</td><td><i>p</i> = 0.002**</td></tr>
          <tr><td>ln(FDI) (Dòng vốn FDI)</td><td>+0.152</td><td>0.048</td><td><i>p</i> = 0.004**</td></tr>
        </tbody>
      </table>
      <h2>3. Tài Liệu Tham Khảo</h2>
      <ol class="references-list">
        <li>Blundell, R., &amp; Bond, S. (1998). Initial conditions and moment restrictions in dynamic panel data models. <em>Journal of Econometrics</em>, 87(1), 115–143.</li>
      </ol>
    `
  }
];
