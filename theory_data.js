// Dữ liệu Ôn tập Lý thuyết & Công thức Kỹ thuật Điện (EE2010 / EE2012 - ĐHBKHN)
// Tổng hợp đầy đủ từ 139 câu trắc nghiệm + 9 bộ Slide bài giảng chính thức (Ch.1–4, Ch.6–10)
// Gắn nhãn rõ các kiến thức & công thức CHỈ CÓ TRONG SLIDE (chưa xuất hiện trong 139 câu)

window.KTD_THEORY_CHAPTERS = [
  { id: 1, part: 1, code: "Chương 1", title: "Khái niệm cơ bản về mạch điện", short: "Ch.1: Khái niệm mạch" },
  { id: 2, part: 1, code: "Chương 2", title: "Mạch điện xoay chiều hình sin 1 pha", short: "Ch.2: Xoay chiều 1 pha" },
  { id: 3, part: 1, code: "Chương 3", title: "Các phương pháp giải mạch điện", short: "Ch.3: PP giải mạch" },
  { id: 4, part: 1, code: "Chương 4", title: "Mạch điện xoay chiều 3 pha", short: "Ch.4: Mạch 3 pha" },
  { id: 6, part: 2, code: "Chương 6", title: "Khái niệm chung về máy điện", short: "Ch.6: Chung về máy điện" },
  { id: 7, part: 2, code: "Chương 7", title: "Máy biến áp (1 pha & 3 pha)", short: "Ch.7: Máy biến áp" },
  { id: 8, part: 2, code: "Chương 8", title: "Máy điện không đồng bộ", short: "Ch.8: Máy KĐB" },
  { id: 9, part: 2, code: "Chương 9", title: "Máy điện đồng bộ", short: "Ch.9: Máy đồng bộ" },
  { id: 10, part: 2, code: "Chương 10", title: "Máy điện một chiều", short: "Ch.10: Máy 1 chiều" }
];

window.KTD_THEORY_TOPICS = [
  // =========================================================================
  // CHƯƠNG 1: KHÁI NIỆM CƠ BẢN VỀ MẠCH ĐIỆN
  // =========================================================================
  {
    id: "c1-1",
    chapter: 1,
    slideOnly: false,
    title: "Kết cấu mạch, quy ước chiều u, i, công suất & phân loại mạch",
    sourceTag: "139 câu + Slide Ch.1 (P.26–36)",
    essence: "Mạch điện gồm 3 yếu tố hình học: <strong>Nhánh</strong> (các phần tử nối tiếp cùng dòng $i$), <strong>Nút</strong> (giao từ 3 nhánh trở lên), <strong>Vòng</strong> (lối đi khép kín). Khi chọn chiều quy ước $u$ và $i$ <strong>cùng chiều</strong>: nếu $p = u\\cdot i > 0$ thì nhánh <em>nhận (tiêu thụ)</em> công suất; nếu $p < 0$ thì nhánh <em>phát</em> công suất.",
    formulas: [
      { name: "Dòng điện & Điện áp", latex: "i = \\dfrac{dq}{dt},\\quad u_{AB} = \\varphi_A - \\varphi_B", note: "Chiều $u$ quy ước đi từ cực điện thế cao (+) sang thấp (-)." },
      { name: "Công suất & Điện năng", latex: "p(t) = u(t)\\cdot i(t),\\quad A = \\int_0^t p\\,dt", note: "Đơn vị: $p$ (W), $A$ (J hoặc Wh, kWh)." },
      { name: "✨ Đếm số PT độc lập (Slide Ch.1 P.40)", latex: "\\text{K1: } (m - 1)\\text{ PT};\\quad \\text{K2: } n - (m - 1)\\text{ PT}", note: "Mạch có $n$ nhánh, $m$ nút $\\Rightarrow$ cần đúng $n$ PT cho $n$ ẩn dòng nhánh." }
    ],
    applySteps: [
      "<strong>Nhận/phát công suất:</strong> Kiểm tra chiều mũi tên $u$ và $i$ trên nhánh. Cùng chiều mà $u>0, i>0 \\Rightarrow$ nhận công suất; ngược chiều mà $u>0, i>0 \\Rightarrow$ phát công suất.",
      "<strong>✨ Phân loại mạch (Slide P.36):</strong> Theo thông số: <em>tuyến tính</em> ($R,L,C=\\text{const}$) vs <em>phi tuyến</em> ($R,L,C=f(U,I)$). Theo quá trình năng lượng: <em>xác lập</em> vs <em>quá độ</em> (chuyển giữa hai chế độ xác lập)."
    ],
    pitfalls: "Đừng nhìn chiều sức điện động $e$ bên trong để đoán nhận/phát — chỉ cần nhìn dấu tích $p = u\\cdot i$ theo chiều quy ước ở hai đầu nhánh (xem Câu #22).",
    relatedQs: [1, 22, 49, 79, 80, 102, 103]
  },
  {
    id: "c1-2",
    chapter: 1,
    slideOnly: false,
    title: "5 phần tử lý tưởng: Nguồn áp e, Nguồn dòng j, R, L, C & Hai định luật Kirchhoff",
    sourceTag: "139 câu + Slide Ch.1 (P.31–35)",
    essence: "<strong>Nguồn áp lý tưởng $e(t)$</strong> có nội trở $r_e = 0$ nên $u = e$ không phụ thuộc dòng $I$. <strong>✨ Nguồn dòng lý tưởng $j(t)$ (Slide P.31)</strong> có nội trở $r_j = \\infty$ nên dòng $i = j$ không phụ thuộc điện áp $U$. Về năng lượng: $R$ chỉ tiêu tán nhiệt, $L$ tích lũy từ trường, $C$ tích lũy điện trường.",
    formulas: [
      { name: "Điện trở $R$ & Điện dẫn $g$", latex: "u_R = R i,\\quad g = \\dfrac{1}{R}\\text{ (S)},\\quad p_R = R i^2 = g u^2 \\ge 0", note: "Chỉ tiêu tán điện năng thành nhiệt năng." },
      { name: "Điện cảm $L$ & Từ thông móc vòng", latex: "\\Psi = w\\Phi = L i,\\quad u_L = L\\dfrac{di}{dt},\\quad W_L = \\dfrac{1}{2}L i^2", note: "Hàng số tự cảm $L$ (H). Dòng giảm 2 lần $\\Rightarrow W_L$ giảm 4 lần." },
      { name: "Điện dung $C$", latex: "q_C = C u_C,\\quad i_C = C\\dfrac{du_C}{dt},\\quad u_C = \\dfrac{1}{C}\\int i\\,dt,\\quad W_C = \\dfrac{1}{2}C u^2", note: "Đơn vị $C$: F, $\\mu$F. Với DC xác lập: $L$ ngắn mạch ($u_L=0$), $C$ hở mạch ($i_C=0$)." },
      { name: "Hai định luật Kirchhoff", latex: "\\text{K1 (tại nút): } \\sum i = 0;\\quad \\text{K2 (vòng kín): } \\sum u_{\\text{phần tử}} = \\sum e", note: "K1: dòng vào (+), ra (-). K2: đi cùng chiều vòng lấy (+), ngược lấy (-)." }
    ],
    applySteps: [
      "Viết điện áp trên nhánh nối tiếp $(R,L,C,e)$ theo quy tắc đi từ đầu mũi tên $u$ tới cuối: cùng chiều $i$ cộng $Ri, L\\frac{di}{dt}, \\frac{1}{C}\\int i dt$; ngược chiều $e$ trừ $e$.",
      "Với tụ điện thực (song song $C$ và $g$) đặt áp 1 chiều $U$: $W_E = \\frac{1}{2}CU^2 \\Rightarrow C = \\frac{2W_E}{U^2}$ và $P = gU^2 \\Rightarrow g = \\frac{P}{U^2}$."
    ],
    pitfalls: "Rất hay bẫy mất dấu đạo hàm $L\\frac{di}{dt}$ (viết thành $Li$) hoặc mất dấu tích phân $\\frac{1}{C}\\int i dt$ (viết thành $Ci$). Luôn kiểm tra kỹ khi làm Câu #1, #80, #102!",
    relatedQs: [1, 2, 49, 50, 69, 79, 80, 102, 103]
  },

  // =========================================================================
  // CHƯƠNG 2: MẠCH ĐIỆN XOAY CHIỀU HÌNH SIN 1 PHA
  // =========================================================================
  {
    id: "c2-1",
    chapter: 2,
    slideOnly: false,
    title: "Trị hiệu dụng, Biểu diễn vectơ & Số phức (Đạo hàm / Tích phân phức)",
    sourceTag: "139 câu + Slide Ch.2 (P.2–12)",
    essence: "Đại lượng xoay chiều hình sin $i(t) = I\\sqrt{2}\\sin(\\omega t + \\psi_i)$ đặc trưng bởi <strong>trị hiệu dụng $I$</strong> (tương đương dòng DC về nhiệt lượng tỏa ra trên $R$ trong 1 chu kỳ) và <strong>góc pha đầu $\\psi_i$</strong>. Dùng số phức biến phép đạo hàm/tích phân phức tạp thành nhân/chia đại số.",
    formulas: [
      { name: "✨ Định nghĩa trị hiệu dụng (Slide P.4)", latex: "I = \\sqrt{\\dfrac{1}{T}\\int_0^T i^2(t)\\,dt} = \\dfrac{I_m}{\\sqrt{2}},\\quad \\omega = 2\\pi f = \\dfrac{2\\pi}{T}", note: "Lưới điện VN: $f = 50\\text{ Hz} \\Rightarrow \\omega = 314\\text{ rad/s}, T = 0{,}02\\text{ s}$." },
      { name: "Hai dạng số phức", latex: "\\dot{A} = a + j b = A e^{j\\varphi},\\quad A = \\sqrt{a^2+b^2},\\quad \\varphi = \\arctan\\dfrac{b}{a}", note: "Nhân $j$ = quay $+90^\\circ$; chia $j$ (nhân $-j$) = quay $-90^\\circ$." },
      { name: "✨ Đạo hàm & Tích phân phức (Slide P.11–12)", latex: "\\dfrac{di}{dt} \\longleftrightarrow j\\omega\\dot{I};\\qquad \\int i\\,dt \\longleftrightarrow \\dfrac{\\dot{I}}{j\\omega} = -j\\dfrac{\\dot{I}}{\\omega}", note: "Suy trực tiếp ra $Z_L = j\\omega L = j X_L$ và $Z_C = \\dfrac{1}{j\\omega C} = -j X_C$." }
    ],
    applySteps: [
      "Cộng/trừ 2 dòng sin cùng tần số: đổi sang dạng phức đại số $a+jb$ (hoặc dùng định lý cosin: $I = \\sqrt{I_1^2 + I_2^2 + 2I_1 I_2\\cos\\Delta\\psi}$).",
      "Xác định tính chất tải từ $\\dot{U}, \\dot{I}$: tính $\\varphi = \\psi_u - \\psi_i$. Nếu $\\varphi > 0$ (cảm), $\\varphi < 0$ (dung), $\\varphi = +90^\\circ$ (thuần cảm), $\\varphi = -90^\\circ$ (thuần dung), $\\varphi = 0$ (thuần trở / cộng hưởng)."
    ],
    pitfalls: "Cẩn thận $\\sqrt{2}$! Trong $u(t) = U_m\\sin(\\omega t + \\psi)$, trị hiệu dụng là $U = U_m/\\sqrt{2}$ (nếu đề ghi sẵn $100\\sqrt{2}$ thì $U = 100\\text{ V}$).",
    relatedQs: [3, 4, 28, 46, 82]
  },
  {
    id: "c2-2",
    chapter: 2,
    slideOnly: false,
    title: "Phản ứng nhánh R, L, C, mạch RLC nối tiếp & Cộng hưởng điện áp / dòng điện",
    sourceTag: "139 câu + Slide Ch.2 (P.13–21) & Ch.3 (P.9)",
    essence: "Trên $R$: $u_R$ cùng pha $i$; trên $L$: $u_L$ <strong>sớm pha</strong> $i$ góc $90^\\circ$; trên $C$: $u_C$ <strong>chậm pha</strong> $i$ góc $90^\\circ$. Cộng hưởng xảy ra khi $X_L = X_C \\Rightarrow \\varphi = 0$: mạch nối tiếp có $Z_{\\min}=R, I_{\\max}=U/R, U_L=U_C$; mạch song song lý tưởng $L\\parallel C$ có $Z=\\infty, I=0$ (hở mạch!).",
    formulas: [
      { name: "Cảm kháng & Dung kháng", latex: "X_L = \\omega L = 2\\pi f L,\\qquad X_C = \\dfrac{1}{\\omega C} = \\dfrac{1}{2\\pi f C}", note: "Khi $f$ tăng: $X_L$ tăng tuyến tính, $X_C$ giảm tỉ lệ nghịch." },
      { name: "Tổng trở phức nhánh RLC nối tiếp", latex: "Z = R + j(X_L - X_C) = |Z|\\,e^{j\\varphi},\\quad |Z| = \\sqrt{R^2 + (X_L - X_C)^2},\\quad \\tan\\varphi = \\dfrac{X_L - X_C}{R}", note: "Điện áp: $U = \\sqrt{U_R^2 + (U_L - U_C)^2}$ (TUYỆT ĐỐI không phải $U_R+U_L+U_C$!)." },
      { name: "Cộng hưởng nối tiếp ($X_L = X_C$)", latex: "f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}},\\quad Z = R,\\quad U_R = U,\\quad U_L = U_C = \\dfrac{U X_L}{R}", note: "Có thể xảy ra quá áp $U_L = U_C \\gg U$ (xem Câu #115)." },
      { name: "Cộng hưởng song song ($X_L = X_C$)", latex: "Z_{L\\parallel C} = \\dfrac{(jX_L)(-jX_C)}{j(X_L - X_C)} \\to \\infty \\implies \\dot{I}_L + \\dot{I}_C = 0", note: "Cặp $X_L = X_C$ mắc song song tương đương <strong>hở mạch</strong> (xem Câu #6, #95, #105, #125)!" }
    ],
    applySteps: [
      "Khi gặp mạch phức tạp có $X_L = X_C$ mắc song song: <strong>bỏ ngay nhánh song song đó</strong> (vì tổng dòng qua nó bằng 0), mạch rút gọn tức thì!",
      "Mẹo đo $L$ của cuộn dây thực ($R$ nối tiếp $L$): cấp nguồn DC tính $R = U_{DC}/I_{DC}$; cấp nguồn AC tính $Z = U_{AC}/I_{AC} \\Rightarrow X_L = \\sqrt{Z^2 - R^2} \\Rightarrow L = X_L/(2\\pi f)$ (Câu #91)."
    ],
    pitfalls: "Cực kỳ dễ nhầm dấu: $u_L(t) = L\\omega I_m\\sin(\\omega t + \\frac{\\pi}{2})$ (dấu CỘNG, Câu #4) và $U = \\sqrt{U_R^2 + (U_L-U_C)^2} \\neq U_R+U_L+U_C$ (Câu #89).",
    relatedQs: [4, 6, 23, 24, 25, 27, 52, 83, 87, 89, 91, 105, 107, 108, 115, 127]
  },
  {
    id: "c2-3",
    chapter: 2,
    slideOnly: false,
    title: "Công suất P, Q, S, Công suất tức thời p(t) & Nâng cao hệ số cos φ (Bù tụ)",
    sourceTag: "139 câu + Slide Ch.2 (P.22–31)",
    essence: "Công suất tác dụng $P$ (W) là năng lượng thực tiêu thụ trên $R$ (đo bằng <strong>Oát kế</strong>); công suất phản kháng $Q$ (VAr) đặc trưng cho trao đổi năng lượng từ/điện trường ($Q_L > 0$ cảm, $Q_C < 0$ dung); công suất biểu kiến $S$ (VA) quyết định kích cỡ thiết bị. Mắc song song tụ $C_b$ giúp triệt bớt $Q_L \\Rightarrow$ giảm dòng $I$ trên đường dây mà <strong>không làm đổi $P$ tải</strong>.",
    formulas: [
      { name: "✨ Công suất tức thời (Slide P.22)", latex: "p(t) = UI\\cos\\varphi - UI\\cos(2\\omega t + \\varphi)", note: "Dao động với tần số gấp đôi $2\\omega$ quanh giá trị trung bình $P = UI\\cos\\varphi$." },
      { name: "Tam giác công suất (1 pha)", latex: "P = UI\\cos\\varphi = \\sum R_k I_k^2;\\quad Q = UI\\sin\\varphi = \\sum X_{Lk} I_k^2 - \\sum X_{Ck} I_k^2;\\quad S = UI = \\sqrt{P^2+Q^2}", note: "Dạng phức: $\\tilde{S} = \\dot{U}\\cdot\\dot{I}^* = P + jQ$ (lấy liên hợp phức của $\\dot{I}$!)." },
      { name: "Tụ bù nâng $\\cos\\varphi_1 \\to \\cos\\varphi_2$", latex: "Q_C = P(\\tan\\varphi_2 - \\tan\\varphi_1) < 0 \\implies C_b = \\dfrac{P(\\tan\\varphi_1 - \\tan\\varphi_2)}{\\omega U^2}", note: "Nếu bù lên $\\cos\\varphi_2 = 1 \\Rightarrow \\tan\\varphi_2 = 0 \\Rightarrow C_b = \\dfrac{P\\tan\\varphi_1}{\\omega U^2}$." },
      { name: "✨ Quan hệ $Q_L, Q_C$ theo $U$ và $f$", latex: "Q_L = \\dfrac{U^2}{2\\pi f L} \\propto \\dfrac{U^2}{f};\\qquad Q_C = -U^2\\cdot 2\\pi f C \\propto -U^2 f", note: "Cực nhanh cho Câu #34: tăng $U$ gấp 2 và $f$ gấp 2 $\\Rightarrow Q_L$ tăng 2 lần, $|Q_C|$ tăng 8 lần!" }
    ],
    applySteps: [
      "<strong>✨ 3 chế độ bù tụ (Slide P.26):</strong> <em>Bù thiếu</em> ($|Q_C| < Q_L$, vẫn cảm $\\varphi_2 > 0$), <em>Bù đủ</em> ($|Q_C| = Q_L, \\cos\\varphi = 1, I_{\\min}$), <em>Bù thừa</em> ($|Q_C| > Q_L$, sang tính dung $\\varphi_2 < 0$).",
      "<strong>✨ Nguyên lý Oát kế (Slide P.23):</strong> Có cuộn dòng (nối tiếp) và cuộn áp (song song) với 2 cực đánh dấu (*). Số chỉ $W = U I\\cos(\\psi_u - \\psi_i) = P$."
    ],
    pitfalls: "Công thức phức công suất là $\\dot{U}\\dot{I}^*$ (KHÔNG phải $\\dot{U}\\dot{I}$). Nếu quên lấy liên hợp của $\\dot{I}$ sẽ tính sai dấu của $Q$ (Câu #70, #106).",
    relatedQs: [5, 32, 33, 34, 51, 57, 70, 77, 78, 84, 101, 106]
  },

  // =========================================================================
  // CHƯƠNG 3: CÁC PHƯƠNG PHÁP GIẢI MẠCH ĐIỆN
  // =========================================================================
  {
    id: "c3-1",
    chapter: 3,
    slideOnly: true,
    title: "✨ Phương pháp Dòng điện vòng (Mắt lưới)",
    sourceTag: "Slide Ch.3 (P.3 & P.6) • Chưa có trong 139 câu",
    essence: "Thay vì đặt ẩn cho mọi dòng nhánh (tốn nhiều phương trình), ta chọn ẩn là các <strong>dòng điện vòng độc lập $\\dot{I}_{v1}, \\dot{I}_{v2}, \\dots$</strong> chạy khép kín trong từng mắt lưới. Số phương trình giảm từ $n$ xuống còn đúng $v = n - (m - 1)$ phương trình Kirchhoff 2!",
    formulas: [
      { name: "Hệ phương trình dòng điện vòng (2 mắt lưới)", latex: "\\begin{cases} Z_{11}\\dot{I}_{v1} + Z_{12}\\dot{I}_{v2} = \\dot{E}_{v1} \\\\ Z_{21}\\dot{I}_{v1} + Z_{22}\\dot{I}_{v2} = \\dot{E}_{v2} \\end{cases}", note: "$Z_{11}, Z_{22}$: tổng trở tự thân (tổng tất cả $Z$ trên vòng, luôn dấu +). $Z_{12}=Z_{21}$: tổng trở nhánh chung (lấy (+) nếu 2 dòng vòng đi cùng chiều qua nhánh chung, (-) nếu ngược chiều)." },
      { name: "Tính ngược lại dòng điện nhánh", latex: "\\dot{I}_{\\text{nhánh}} = \\sum \\pm \\dot{I}_{v,\\text{ đi qua nhánh}}", note: "Cộng đại số các dòng vòng khép qua nhánh đó theo chiều quy ước của dòng nhánh." }
    ],
    applySteps: [
      "Bước 1: Chọn các mắt lưới (vòng cơ bản không chứa vòng con) và quy ước chiều dòng vòng (nên chọn cùng chiều kim đồng hồ).",
      "Bước 2: Lập ma trận tổng trở vòng: đường chéo chính $Z_{kk} = \\sum Z \\text{ trên vòng } k$; ngoài đường chéo $Z_{kj} = -Z_{\\text{chung}}$ (nếu mọi vòng cùng chiều kim đồng hồ).",
      "Bước 3: Vế phải $\\dot{E}_{vk} = \\sum \\pm \\dot{E}$ (cùng chiều vòng lấy +, ngược lấy -). Giải hệ tìm $\\dot{I}_v$, rồi suy ra các dòng nhánh."
    ],
    pitfalls: "Cẩn thận dấu của $Z_{12}$ ở nhánh chung! Nếu vẽ 2 dòng vòng đều thuận chiều kim đồng hồ thì tại nhánh chung chúng luôn <strong>ngược chiều nhau</strong> $\\Rightarrow Z_{12} = -Z_{\\text{chung}}$.",
    relatedQs: []
  },
  {
    id: "c3-2",
    chapter: 3,
    slideOnly: false,
    title: "Phương pháp Điện áp 2 nút, Biến đổi Δ ↔ Y (tổng quát) & Cân bằng công suất",
    sourceTag: "139 câu + Slide Ch.3 (P.4–16)",
    essence: "Khi mạch chỉ có <strong>2 nút $A, B$</strong> (nhiều nhánh song song): chỉ cần <strong>1 công thức duy nhất</strong> tìm $\\dot{U}_{AB}$ rồi chia tổng trở từng nhánh là ra mọi dòng! Khi mạch có hình cầu/tam giác không tách nối tiếp–song song được: dùng <strong>biến đổi $\\Delta \\leftrightarrow Y$</strong>. Khi bài cho trị hiệu dụng các nhánh: dùng <strong>cân bằng công suất</strong> tránh hoàn toàn số phức.",
    formulas: [
      { name: "Công thức Điện áp 2 nút", latex: "\\dot{U}_{AB} = \\dfrac{\\sum_{k=1}^n \\dot{E}_k Y_k}{\\sum_{k=1}^n Y_k},\\quad Y_k = \\dfrac{1}{Z_k},\\quad \\dot{I}_k = \\dfrac{\\dot{U}_{AB} - \\dot{E}_k}{Z_k}", note: "Dấu $\\dot{E}_k$ lấy (+) nếu chiều $\\dot{E}_k$ hướng về nút $A$, lấy (-) nếu hướng về nút $B$." },
      { name: "✨ Biến đổi $\\Delta \\to Y$ tổng quát (Slide P.11)", latex: "Z_1 = \\dfrac{Z_{12}Z_{31}}{Z_{12}+Z_{23}+Z_{31}},\\quad Z_2 = \\dfrac{Z_{12}Z_{23}}{\\sum Z_\\Delta},\\quad Z_3 = \\dfrac{Z_{23}Z_{31}}{\\sum Z_\\Delta}", note: "Trường hợp đối xứng: $Z_Y = \\dfrac{Z_\\Delta}{3}$ (Câu #75, #95)." },
      { name: "✨ Biến đổi $Y \\to \\Delta$ tổng quát (Slide P.10)", latex: "Z_{12} = Z_1 + Z_2 + \\dfrac{Z_1 Z_2}{Z_3},\\quad Z_{23} = Z_2 + Z_3 + \\dfrac{Z_2 Z_3}{Z_1},\\quad Z_{31} = Z_3 + Z_1 + \\dfrac{Z_3 Z_1}{Z_2}", note: "Trường hợp đối xứng: $Z_\\Delta = 3 Z_Y$." },
      { name: "✨ PP Cân bằng công suất (Slide P.15–16)", latex: "P = \\sum R_k I_k^2,\\quad Q = \\sum X_k I_k^2,\\quad S = \\sqrt{P^2+Q^2} \\implies I = \\dfrac{S}{U}\\text{ hoặc } U = \\dfrac{S}{I}", note: "Siêu nhanh khi giải mạch nối tiếp–song song nhiều nhánh mà chỉ cần trị hiệu dụng!" }
    ],
    svg: `<svg viewBox="0 0 380 128" class="theory-svg" role="img" aria-label="Biến đổi tương đương Tam giác và Sao">
      <polygon points="90,20 34,102 146,102" fill="none" stroke="currentColor" stroke-width="2"/>
      <circle cx="90" cy="20" r="3.5" fill="#1d4ed8"/><text x="90" y="13" font-size="11" font-weight="700" fill="#1d4ed8" text-anchor="middle">1</text>
      <circle cx="34" cy="102" r="3.5" fill="#1d4ed8"/><text x="22" y="108" font-size="11" font-weight="700" fill="#1d4ed8" text-anchor="middle">2</text>
      <circle cx="146" cy="102" r="3.5" fill="#1d4ed8"/><text x="158" y="108" font-size="11" font-weight="700" fill="#1d4ed8" text-anchor="middle">3</text>
      <text x="48" y="58" font-size="11" font-weight="700" fill="currentColor" text-anchor="end">Z₁₂</text>
      <text x="132" y="58" font-size="11" font-weight="700" fill="currentColor" text-anchor="start">Z₃₁</text>
      <text x="90" y="118" font-size="11" font-weight="700" fill="currentColor" text-anchor="middle">Z₂₃</text>
      <line x1="168" y1="64" x2="212" y2="64" stroke="#d97706" stroke-width="2.2"/>
      <polygon points="214,64 206,59 206,69" fill="#d97706"/>
      <polygon points="166,64 174,59 174,69" fill="#d97706"/>
      <text x="190" y="54" font-size="10.5" font-weight="800" fill="#d97706" text-anchor="middle">Δ ⇔ Y</text>
      <text x="190" y="82" font-size="9.5" font-weight="700" fill="currentColor" text-anchor="middle">ĐX: ZΔ = 3ZY</text>
      <line x1="290" y1="20" x2="290" y2="68" stroke="currentColor" stroke-width="2"/>
      <line x1="290" y1="68" x2="236" y2="102" stroke="currentColor" stroke-width="2"/>
      <line x1="290" y1="68" x2="344" y2="102" stroke="currentColor" stroke-width="2"/>
      <circle cx="290" cy="68" r="3.5" fill="#d97706"/>
      <circle cx="290" cy="20" r="3.5" fill="#1d4ed8"/><text x="290" y="13" font-size="11" font-weight="700" fill="#1d4ed8" text-anchor="middle">1</text>
      <circle cx="236" cy="102" r="3.5" fill="#1d4ed8"/><text x="224" y="108" font-size="11" font-weight="700" fill="#1d4ed8" text-anchor="middle">2</text>
      <circle cx="344" cy="102" r="3.5" fill="#1d4ed8"/><text x="356" y="108" font-size="11" font-weight="700" fill="#1d4ed8" text-anchor="middle">3</text>
      <text x="303" y="46" font-size="11" font-weight="700" fill="currentColor">Z₁</text>
      <text x="252" y="80" font-size="11" font-weight="700" fill="currentColor" text-anchor="end">Z₂</text>
      <text x="328" y="80" font-size="11" font-weight="700" fill="currentColor" text-anchor="start">Z₃</text>
    </svg>`,
    applySteps: [
      "Mẹo nhớ $\\Delta \\to Y$: <em>\"Cánh sao tại đỉnh nào = tích 2 cạnh tam giác kề đỉnh đó chia tổng 3 cạnh tam giác\"</em>.",
      "Mẹo nhớ $Y \\to \\Delta$: <em>\"Cạnh tam giác nối 2 đỉnh = tổng 2 cánh sao + tích 2 cánh sao chia cánh còn lại\"</em>."
    ],
    pitfalls: "Trong công thức điện áp 2 nút, quên cộng dẫn nạp $Y_3 = 1/R$ của nhánh KHÔNG có nguồn ở mẫu số là lỗi phổ biến nhất (Câu #124).",
    relatedQs: [35, 75, 95, 110, 124]
  },
  {
    id: "c3-3",
    chapter: 3,
    slideOnly: true,
    title: "✨ Phương pháp Xếp chồng & Mạch nguồn chu kỳ KHÔNG SIN (Sóng hài bậc k)",
    sourceTag: "Slide Ch.3 (P.17–22) • Mở rộng ngoài 139 câu",
    essence: "Trong mạch tuyến tính có nhiều nguồn hoặc nguồn tuần hoàn không sin $u(t) = U_0 + \\sum U_k\\sqrt{2}\\sin(k\\omega t + \\psi_k)$, ta <strong>cho từng thành phần tần số tác động riêng rẽ</strong> (tắt các nguồn còn lại: nguồn áp nối tắt, nguồn dòng hở mạch) rồi cộng kết quả ở <strong>dạng tức thời</strong>. Tuyệt đối KHÔNG cộng số phức khác tần số!",
    formulas: [
      { name: "Cảm kháng & Dung kháng ở sóng hài bậc $k$", latex: "X_L(k\\omega) = k\\cdot X_L(\\omega);\\qquad X_C(k\\omega) = \\dfrac{X_C(\\omega)}{k}", note: "Với thành phần một chiều ($k=0$): $X_L(0) = 0$ (ngắn mạch), $X_C(0) = \\infty$ (hở mạch tụ!)." },
      { name: "Tổng đáp ứng (CHỈ cộng dạng tức thời)", latex: "i(t) = I_0 + i_1(t) + i_2(t) + \\dots + i_k(t)", note: "KHÔNG được cộng $\\dot{I}_1 + \\dot{I}_3$ vì chúng quay với tốc độ góc khác nhau ($\\omega \\neq 3\\omega$)." },
      { name: "✨ Trị hiệu dụng & Công suất dòng không sin (Slide P.20–22)", latex: "I = \\sqrt{I_0^2 + I_1^2 + I_2^2 + \\dots + I_k^2};\\qquad P = P_0 + P_1 + P_2 + \\dots + P_k", note: "Tương tự cho điện áp: $U = \\sqrt{U_0^2 + U_1^2 + U_2^2 + \\dots}$ và $P_k = U_k I_k \\cos\\varphi_k$." }
    ],
    applySteps: [
      "Bước 1: Giải với thành phần DC $U_0$: thay cuộn cảm bằng dây dẫn ($X_L=0$), thay tụ bằng hở mạch ($X_C=\\infty$) $\\Rightarrow$ tìm $I_0$.",
      "Bước 2: Giải với sóng hài bậc 1 ($\\omega$): dùng $X_L(\\omega), X_C(\\omega) \\Rightarrow$ đổi về dạng tức thời $i_1(t)$.",
      "Bước 3: Giải với sóng hài bậc $k$ ($k\\omega$, vd $3\\omega$): nhân $X_L$ với $k$, chia $X_C$ cho $k \\Rightarrow$ đổi về $i_k(t)$.",
      "Bước 4: Ghép $i(t) = I_0 + i_1(t) + i_k(t)$ và tính trị hiệu dụng $I = \\sqrt{I_0^2 + I_1^2 + I_k^2}$ (Xem ví dụ mẫu Slide Ch.3 P.21–22!)."
    ],
    pitfalls: "Trong Câu #111 chỉ có DC + 1 sóng sin bậc 1; nhưng đề thi cuối kỳ HUST rất hay ra thêm sóng hài bậc 3 ($3\\omega$) hỏi $I$ hiệu dụng theo công thức căn bậc hai tổng bình phương!",
    relatedQs: [111]
  },

  // =========================================================================
  // CHƯƠNG 4: MẠCH ĐIỆN XOAY CHIỀU 3 PHA
  // =========================================================================
  {
    id: "c4-1",
    chapter: 4,
    slideOnly: false,
    title: "Quan hệ Dây–Pha (Trị hiệu dụng & ✨ Góc pha 30°), Công suất 3 pha",
    sourceTag: "139 câu + Slide Ch.4 (P.2–13)",
    essence: "Nguồn 3 pha đối xứng gồm 3 sđđ bằng nhau, lệch pha nhau $120^\\circ$ ($\\dot{E}_A + \\dot{E}_B + \\dot{E}_C = 0$). Trong mạch đối xứng: nối <strong>Sao (Y)</strong> cho $U_d = \\sqrt{3}U_p, I_d = I_p$; nối <strong>Tam giác ($\\Delta$)</strong> cho $U_d = U_p, I_d = \\sqrt{3}I_p$. Cùng tải $Z$ đấu lại từ $\\Delta \\to Y$ làm $I_d$ giảm <strong>3 lần</strong> và $P$ giảm <strong>3 lần</strong>!",
    formulas: [
      { name: "Nối Sao (Y) — Trị hiệu dụng & ✨ Góc pha (Slide P.6)", latex: "U_d = \\sqrt{3}\\,U_p,\\quad I_d = I_p;\\qquad \\dot{U}_{AB} = \\sqrt{3}\\,\\dot{U}_A\\,e^{+j30^\\circ}", note: "Điện áp dây <strong>vượt trước</strong> điện áp pha tương ứng góc $30^\\circ$ ($U_{AB}$ trước $U_A$, $U_{BC}$ trước $U_B$)." },
      { name: "Nối Tam giác ($\\Delta$) — Trị hiệu dụng & ✨ Góc pha (Slide P.8)", latex: "U_d = U_p,\\quad I_d = \\sqrt{3}\\,I_p;\\qquad \\dot{I}_A = \\sqrt{3}\\,\\dot{I}_{AB}\\,e^{-j30^\\circ}", note: "Dòng điện dây <strong>chậm sau</strong> dòng điện pha tương ứng góc $30^\\circ$ ($I_A$ sau $I_{AB}$)." },
      { name: "Công suất mạch 3 pha đối xứng (mọi kiểu nối $Y$ hay $\\Delta$)", latex: "P = 3 P_p = \\sqrt{3}\\,U_d I_d\\cos\\varphi_p,\\quad Q = \\sqrt{3}\\,U_d I_d\\sin\\varphi_p,\\quad S = \\sqrt{3}\\,U_d I_d", note: "Chú ý: $\\varphi_p$ LUÔN là góc lệch pha giữa $\\dot{U}_p$ và $\\dot{I}_p$ (không phải góc giữa $U_d$ và $I_d$!)." },
      { name: "Đổi nối cùng tải $Z$ từ $\\Delta \\to Y$ trên cùng $U_d$", latex: "I_{pY} = \\dfrac{I_{p\\Delta}}{\\sqrt{3}},\\qquad I_{dY} = \\dfrac{1}{3}I_{d\\Delta},\\qquad P_Y = \\dfrac{1}{3}P_\\Delta", note: "Áp dụng trực tiếp cho Câu #132 và mở máy $Y/\\Delta$ động cơ KĐB (Câu #17)!" }
    ],
    applySteps: [
      "Luôn nhớ cặp số chuẩn lưới hạ áp VN: $U_d = 380\\text{ V} \\iff U_p = 220\\text{ V}$; hoặc $U_d = 220\\text{ V} \\iff U_p = 127\\text{ V}$.",
      "Khi có 2 tải nối song song (1 tải $Y$, 1 tải $\\Delta$) và có tổng trở đường dây $Z_d$: quy đổi tải $\\Delta$ về $Y$ ($Z_Y = Z_\\Delta / 3$) rồi giải trên 1 pha duy nhất!"
    ],
    pitfalls: "Rất hay nhầm hệ số $3$ vs $\\sqrt{3}$: $P = 3 U_p I_p\\cos\\varphi_p = \\sqrt{3} U_d I_d\\cos\\varphi_p$ (cẩn thận không viết nhầm $3 U_d I_d$ hay $\\sqrt{3} U_p I_p$!).",
    relatedQs: [8, 16, 45, 61, 63, 68, 99, 126, 132]
  },
  {
    id: "c4-2",
    chapter: 4,
    slideOnly: true,
    title: "✨ Đo công suất 3 pha bằng 2 Oát kế & Giải mạch 3 pha KHÔNG ĐỐI XỨNG (Dịch chuyển trung tính)",
    sourceTag: "Slide Ch.4 (P.11–24) • Chưa có trong 139 câu",
    essence: "<strong>1) Phương pháp 2 Oát kế</strong> đo đúng tổng công suất $P$ của <em>bất kỳ tải 3 pha 3 dây nào</em> (đối xứng hoặc không đối xứng, nối $Y$ hay $\\Delta$). <strong>2) Mạch 3 pha không đối xứng nối Y</strong>: nếu có dây trung tính lý tưởng ($Z_N = 0$) thì $\\dot{U}_{O'O} = 0$, các pha độc lập nhau; nếu <strong>đứt dây trung tính</strong> (hoặc $Z_N \\neq 0$) thì xuất hiện <strong>điện áp dịch chuyển điểm trung tính $\\dot{U}_{O'O} \\neq 0$</strong> làm điện áp các pha lệch mạnh (pha quá áp cháy bóng, pha tối om)!",
    formulas: [
      { name: "✨ Phương pháp 2 Oát kế (Slide P.11)", latex: "P = P_{W1} + P_{W2}\\quad (\\text{hay } P_{W1} - P_{W2}\\text{ nếu 1 đồng hồ quay ngược})", note: "Mắc cuộn dòng ở 2 dây pha (vd A, C), cuộn áp nối về dây pha thứ 3 (B). Với tải đối xứng: $P_{1,2} = U_d I_d\\cos(\\varphi \\pm 30^\\circ)$ và $\\tan\\varphi = \\sqrt{3}\\dfrac{P_1 - P_2}{P_1 + P_2}$." },
      { name: "✨ Điện áp dịch chuyển trung tính $\\dot{U}_{O'O}$ (Slide P.15–19)", latex: "\\dot{U}_{O'O} = \\dfrac{\\dot{E}_A Y_A + \\dot{E}_B Y_B + \\dot{E}_C Y_C}{Y_A + Y_B + Y_C + Y_N}", note: "Khi không có dây trung tính (đứt dây N): đặt $Y_N = 0$. Khi có dây trung tính lý tưởng ($Z_N=0 \\Rightarrow Y_N=\\infty$): $\\dot{U}_{O'O} = 0$." },
      { name: "✨ Điện áp & dòng từng pha khi không đối xứng", latex: "\\dot{U}_A = \\dot{E}_A - \\dot{U}_{O'O},\\quad \\dot{I}_A = \\dfrac{\\dot{U}_A}{Z_A};\\qquad \\dot{I}_N = \\dot{I}_A + \\dot{I}_B + \\dot{I}_C", note: "Vai trò dây trung tính: giữ $\\dot{U}_{O'O} = 0$ để điện áp pha luôn ổn định bằng $U_d/\\sqrt{3}$ dù tải 3 pha lệch nhau!" }
    ],
    svg: `<svg viewBox="0 0 380 124" class="theory-svg" role="img" aria-label="Phương pháp 2 Oát kế đo công suất 3 pha">
      <line x1="20" y1="24" x2="255" y2="24" stroke="currentColor" stroke-width="1.8"/>
      <line x1="20" y1="62" x2="255" y2="62" stroke="currentColor" stroke-width="1.8"/>
      <line x1="20" y1="100" x2="255" y2="100" stroke="currentColor" stroke-width="1.8"/>
      <text x="12" y="28" font-size="11" font-weight="800" fill="#1d4ed8">A</text>
      <text x="12" y="66" font-size="11" font-weight="800" fill="#1d4ed8">B</text>
      <text x="12" y="104" font-size="11" font-weight="800" fill="#1d4ed8">C</text>
      <circle cx="110" cy="24" r="14" fill="var(--surface,#fff)" stroke="#d97706" stroke-width="2"/>
      <text x="110" y="28" font-size="10.5" font-weight="800" fill="#d97706" text-anchor="middle">W₁</text>
      <line x1="110" y1="38" x2="110" y2="62" stroke="#d97706" stroke-width="1.5" stroke-dasharray="3,2"/>
      <circle cx="110" cy="62" r="3" fill="#d97706"/>
      <circle cx="170" cy="100" r="14" fill="var(--surface,#fff)" stroke="#d97706" stroke-width="2"/>
      <text x="170" y="104" font-size="10.5" font-weight="800" fill="#d97706" text-anchor="middle">W₂</text>
      <line x1="170" y1="86" x2="170" y2="62" stroke="#d97706" stroke-width="1.5" stroke-dasharray="3,2"/>
      <circle cx="170" cy="62" r="3" fill="#d97706"/>
      <rect x="255" y="14" width="110" height="96" rx="8" fill="var(--primary-soft,rgba(29,78,216,.08))" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="310" y="54" font-size="11" font-weight="800" fill="#1d4ed8" text-anchor="middle">Tải 3 pha 3 dây</text>
      <text x="310" y="72" font-size="9.8" font-weight="600" fill="currentColor" text-anchor="middle">(Y hoặc Δ, ĐX/KĐX)</text>
      <text x="310" y="92" font-size="10.5" font-weight="800" fill="#15803d" text-anchor="middle">P = P₁ ± P₂</text>
    </svg>`,
    applySteps: [
      "<strong>Quy tắc nhanh đóng/cắt khóa $K$ trong mạch 3 pha 4 dây (có $N$):</strong> Các pha KHÔNG có khóa $K$ luôn có $U_p = \\text{const} \\Rightarrow$ dòng của chúng <strong>không đổi</strong>! Chỉ có dòng pha bị đóng/cắt và dòng dây trung tính $I_N$ thay đổi (từ $0 \\to >0$ nên $I_N$ luôn <strong>tăng</strong>!).",
      "<strong>Quy tắc nhanh đóng/cắt khóa $K$ trên 1 nhánh tải $\\Delta$ (vd nhánh $AC$):</strong> Dòng dây ở đỉnh đối diện (đỉnh $B$) <strong>không đổi</strong> vì 2 nhánh $AB, BC$ không đổi! Hai dòng dây $I_A, I_C$ tính theo $\\dot{I}_A = \\dot{I}_{AB} - \\dot{I}_{CA}$ và $\\dot{I}_C = \\dot{I}_{CA} - \\dot{I}_{BC}$."
    ],
    pitfalls: "Cực dễ mất điểm ở các câu đóng/ngắt khóa $K$ trong tải $\\Delta$ (Câu #14, #114, #125, #133): khi cắt hẳn 1 nhánh ($I_{CA}=0$), hai dòng dây nối đỉnh đó giảm từ $\\sqrt{3}I_p \\to I_p$, còn dòng đỉnh kia không đổi!",
    relatedQs: [14, 53, 58, 62, 114, 125, 133]
  },

  // =========================================================================
  // CHƯƠNG 6: KHÁI NIỆM CHUNG VỀ MÁY ĐIỆN
  // =========================================================================
  {
    id: "c6-1",
    chapter: 6,
    slideOnly: false,
    title: "Phân loại máy điện, 3 định luật nền tảng & Vật liệu chế tạo (✨ + Quy trình 4 bước)",
    sourceTag: "139 câu + Slide Ch.6 (P.4–18)",
    essence: "<strong>Máy điện tĩnh</strong> (MBA, cuộn kháng): dây quấn đứng yên, chỉ biến đổi thông số điện năng ($U, I$), <em>không</em> biến đổi dạng năng lượng. <strong>Máy điện quay</strong> (ĐCKĐB, đồng bộ, 1 chiều): có phần quay, biến đổi cơ năng $\\leftrightarrow$ điện năng và đều có <strong>tính thuận nghịch</strong> (vừa chạy máy phát vừa chạy động cơ được).",
    formulas: [
      { name: "Định luật cảm ứng điện từ (Faraday)", latex: "e = -w\\dfrac{d\\Phi}{dt};\\qquad e = B l v", note: "Phải có biến thiên từ thông hoặc chuyển động TƯƠNG ĐỐI giữa thanh dẫn và từ trường (Câu #26). Chiều: quy tắc bàn tay phải." },
      { name: "Định luật lực điện từ (Laplace)", latex: "F_{\\text{đt}} = B i l", note: "Chiều xác định theo <strong>quy tắc bàn tay trái</strong> (Câu #128): từ trường xuyên lòng bàn tay, 4 ngón chiều $i$, ngón cái chỉ $F$." },
      { name: "✨ Định luật toàn dòng điện (Slide Ch.6 P.11)", latex: "\\oint_L H\\,dl = \\sum w i", note: "Nền tảng lập phương trình cân bằng từ của MBA và ĐCKĐB." },
      { name: "Hiệu suất & Tổn hao sắt từ", latex: "\\eta = \\dfrac{P_2}{P_1} = \\dfrac{P_2}{P_2 + \\sum\\Delta P};\\qquad \\Delta P_{st} = \\Delta P_{\\text{trễ}} + \\Delta P_{\\text{Phucô}} \\propto B_m^2", note: "Chú ý: $P_2$ là công suất TÁC DỤNG (điện $P$ ở máy phát, cơ ở động cơ), KHÔNG phải công suất biểu kiến $S$ (Câu #98)!" }
    ],
    applySteps: [
      "<strong>Phân biệt 2 mục đích chế tạo lõi thép (hay bẫy ở Câu #10, #116, #130):</strong><br>• Dùng <strong>thép kỹ thuật điện</strong> (pha Silic, độ từ thẩm cao, vòng trễ hẹp) $\\Rightarrow$ dẫn từ tốt, tăng hỗ cảm, giảm $I_0$, giảm <strong>tổn hao từ trễ</strong>.<br>• <strong>Cán lá mỏng $0{,}2\\div 0{,}5\\text{ mm}$ ghép cách điện</strong> $\\Rightarrow$ giảm <strong>tổn hao dòng điện xoáy Phucô</strong>.",
      "<strong>✨ 4 nhóm vật liệu & Quy trình 4 bước (Slide P.12–18):</strong> Dẫn điện (Cu, Al), Dẫn từ (thép lá KTĐ), Kết cấu (gang, thép), Cách điện (cách điện giữa các phần mang điện, KHÔNG phải hạn chế dòng trong dây quấn — Câu #64). Quy trình nghiên cứu: <em>Hiện tượng vật lý $\\to$ Mô hình toán $\\to$ Sơ đồ thay thế $\\to$ Đặc tính</em>."
    ],
    pitfalls: "Cẩn thận Câu #129: Từ trường trong máy điện quay KHÔNG nhất thiết là từ trường quay (ví dụ: máy điện 1 chiều có từ trường phần cảm đứng yên ở stato!).",
    relatedQs: [9, 10, 26, 64, 96, 98, 116, 128, 129, 130]
  },
  {
    id: "c6-2",
    chapter: 6,
    slideOnly: true,
    title: "✨ Mạch từ, Tính chất thuận nghịch, Phát nóng–Làm mát & So sánh 4 loại Máy điện",
    sourceTag: "Slide Ch.6 (P.6–18) • Chưa có trong 139 câu",
    essence: "Tất cả máy điện đều gồm <strong>mạch từ</strong> (dẫn từ thông $\\Phi$) và <strong>mạch điện</strong> (dây quấn dẫn dòng $I$). Mọi máy điện quay đều có <strong>tính chất thuận nghịch</strong>: cấp cơ năng quay trục $\\to$ máy phát điện; cấp điện năng vào dây quấn $\\to$ động cơ điện. Nhiệt độ làm việc bị giới hạn bởi <strong>cấp chịu nhiệt của vật liệu cách điện</strong>.",
    formulas: [
      { name: "✨ Định luật Ohm cho mạch từ & Định luật toàn dòng điện", latex: "\\Phi = \\dfrac{F_m}{R_m} = \\dfrac{w\\,i}{R_m};\\qquad R_m = \\dfrac{l}{\\mu\\,S};\\qquad \\oint H\\,dl = \\sum w\\,i", note: "Khe hở không khí có $\\mu_0$ rất nhỏ $\\Rightarrow$ từ trở $R_m$ lớn $\\Rightarrow$ cần dòng từ hóa $I_0$ lớn (giải thích vì sao $i_0\\%$ của ĐCKĐB $\\gg$ MBA)." },
      { name: "✨ Bảng phân biệt nhanh 4 loại Máy điện chính", latex: "\\begin{aligned} &\\text{• MBA (tĩnh): } f_2 = f_1,\\; \\text{từ trường đập mạch},\\; i_0\\% \\approx 2\\div 6\\% \\\\ &\\text{• ĐCKĐB: } n < n_1,\\; f_2 = s f_1,\\; \\text{rẻ/bền},\\; \\cos\\varphi\\text{ thấp},\\; \\text{khó chỉnh tốc} \\\\ &\\text{• Đồng bộ: } n = n_1 = \\text{const},\\; \\text{kích từ DC ở rôto},\\; \\text{chỉnh được }\\cos\\varphi/Q \\\\ &\\text{• 1 chiều: } \\text{vành góp–chổi than},\\; \\text{chỉnh tốc độ trơn/rộng nhất},\\; \\text{đắt/bảo dưỡng nhiều} \\end{aligned}", note: "Nhớ bảng này giúp làm đúng ngay toàn bộ câu lý thuyết so sánh các loại máy điện!" }
    ],
    applySteps: [
      "<strong>✨ 4 bước chuẩn nghiên cứu & giải bài tập máy điện (Slide Ch.6 P.18):</strong> (1) Hiểu hiện tượng vật lý $\\to$ (2) Viết phương trình cân bằng điện/từ $\\to$ (3) Vẽ sơ đồ thay thế $\\to$ (4) Tính đặc tính ($\\Delta U\\%, \\eta, M(s), n(M)$).",
      "<strong>✨ 4 yêu cầu vật liệu cách điện (Slide Ch.6 P.15):</strong> Cường độ cách điện cao, chịu nhiệt & dẫn nhiệt tốt, chống ẩm, bền cơ học."
    ],
    pitfalls: "Đừng nhầm công suất định mức $P_{\\text{đm}}$ trên nhãn: <strong>MBA</strong> ghi công suất biểu kiến $S_{\\text{đm}}$ (VA/kVA); <strong>Máy phát</strong> ghi công suất điện tác dụng đầu ra; <strong>Động cơ</strong> ghi công suất CƠ hữu ích đầu trục!",
    relatedQs: []
  },

  // =========================================================================
  // CHƯƠNG 7: MÁY BIẾN ÁP
  // =========================================================================
  {
    id: "c7-1",
    chapter: 7,
    slideOnly: false,
    title: "Nguyên lý MBA, Công thức sđđ, Quy đổi & Sơ đồ thay thế, Thí nghiệm Không tải – Ngắn mạch",
    sourceTag: "139 câu + Slide Ch.7 (P.4–24)",
    essence: "MBA biến đổi điện áp xoay chiều, giữ nguyên tần số $f$. Quy đổi phía thứ cấp về sơ cấp theo nguyên tắc <strong>bảo toàn năng lượng</strong> giúp vẽ được sơ đồ thay thế hình T (hoặc gần đúng hình $\\Gamma$). Thí nghiệm <strong>Không tải</strong> xác định thông số lõi thép ($r_{th}, x_{th}, P_0 = \\Delta P_{st}$); Thí nghiệm <strong>Ngắn mạch</strong> xác định thông số dây quấn ($r_n, x_n, P_n = \\Delta P_{\\text{đ,đm}}$).",
    formulas: [
      { name: "Sđđ cảm ứng & Tỉ số biến áp $k$", latex: "E_1 = 4{,}44\\,f\\,W_1\\,\\Phi_m = 4{,}44\\,f\\,W_1\\,B_m S;\\qquad k = \\dfrac{W_1}{W_2} \\approx \\dfrac{U_{1\\text{đm}}}{U_{2\\text{đm}}} \\approx \\dfrac{I_2}{I_1}", note: "$k > 1$: máy hạ áp; $k < 1$: máy tăng áp. Khi $U_1, f$ không đổi $\\Rightarrow \\Phi_m \\approx \\text{const}$." },
      { name: "Quy đổi thứ cấp về sơ cấp (có dấu phẩy)", latex: "U_2' = k U_2,\\quad I_2' = \\dfrac{I_2}{k},\\quad R_2' = k^2 R_2,\\quad X_2' = k^2 X_2,\\quad Z_t' = k^2 Z_t", note: "Trong MBA thường lấy gần đúng $R_1 \\approx R_2' = R_n/2$ và $X_1 \\approx X_2' = X_n/2$." },
      { name: "Thí nghiệm Không tải ($I_2 = 0, U_1 = U_{1\\text{đm}}$)", latex: "Z_0 = \\dfrac{U_{1\\text{đm}}}{I_0},\\quad r_{th} \\approx r_0 = \\dfrac{P_0}{I_0^2},\\quad x_{th} \\approx x_0 = \\sqrt{Z_0^2 - r_0^2},\\quad i_0\\% = \\dfrac{I_0}{I_{1\\text{đm}}}\\cdot 100\\%", note: "$\\cos\\varphi_0 \\approx 0{,}1\\div 0{,}2$ rất thấp nên không nên để MBA chạy không tải hoặc quá non tải." },
      { name: "Thí nghiệm Ngắn mạch ($U_2 = 0, I_1 = I_{1\\text{đm}}$)", latex: "Z_n = \\dfrac{U_{1n}}{I_{1\\text{đm}}},\\quad r_n = \\dfrac{P_n}{I_{1\\text{đm}}^2},\\quad x_n = \\sqrt{Z_n^2 - r_n^2},\\quad u_n\\% = \\dfrac{U_{1n}}{U_{1\\text{đm}}}\\cdot 100\\%", note: "✨ <strong>Dòng ngắn mạch sự cố (Slide P.21):</strong> $I_{1n\\text{ sự cố}} = \\dfrac{100}{u_n\\%}\\,I_{1\\text{đm}} \\approx (10\\div 33)\\,I_{1\\text{đm}}$!" }
    ],
    svg: `<svg viewBox="0 0 380 120" class="theory-svg" role="img" aria-label="Sơ đồ thay thế gần đúng của Máy biến áp">
      <line x1="24" y1="28" x2="345" y2="28" stroke="currentColor" stroke-width="1.8"/>
      <line x1="24" y1="100" x2="345" y2="100" stroke="currentColor" stroke-width="1.8"/>
      <line x1="24" y1="28" x2="24" y2="100" stroke="#dc2626" stroke-width="1.6"/>
      <polygon points="24,100 21,93 27,93" fill="#dc2626"/>
      <text x="14" y="68" font-size="11" font-weight="800" fill="#dc2626" text-anchor="middle">U₁</text>
      <line x1="90" y1="28" x2="90" y2="100" stroke="currentColor" stroke-width="1.6"/>
      <circle cx="90" cy="28" r="2.8" fill="currentColor"/><circle cx="90" cy="100" r="2.8" fill="currentColor"/>
      <rect x="83" y="40" width="14" height="20" fill="var(--surface,#fff)" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="77" y="54" font-size="9.5" font-weight="700" fill="#1d4ed8" text-anchor="end">r_th</text>
      <path d="M 90,66 q 8,5 0,10 q 8,5 0,10 q 8,5 0,10" fill="none" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="77" y="84" font-size="9.5" font-weight="700" fill="#1d4ed8" text-anchor="end">x_th</text>
      <rect x="135" y="21" width="44" height="14" fill="var(--surface,#fff)" stroke="#d97706" stroke-width="1.8"/>
      <text x="157" y="15" font-size="10" font-weight="700" fill="#d97706" text-anchor="middle">rₙ = r₁+r₂'</text>
      <path d="M 205,28 q 6,-9 12,0 q 6,-9 12,0 q 6,-9 12,0 q 6,-9 12,0" fill="none" stroke="#d97706" stroke-width="1.8"/>
      <text x="229" y="15" font-size="10" font-weight="700" fill="#d97706" text-anchor="middle">xₙ = x₁+x₂'</text>
      <line x1="345" y1="28" x2="345" y2="100" stroke="currentColor" stroke-width="1.8"/>
      <rect x="336" y="46" width="18" height="36" fill="var(--primary-soft,rgba(29,78,216,.1))" stroke="#15803d" stroke-width="1.8"/>
      <text x="345" y="68" font-size="10" font-weight="800" fill="#15803d" text-anchor="middle">Z'ₜ</text>
      <text x="315" y="68" font-size="11" font-weight="800" fill="#15803d" text-anchor="middle">U'₂</text>
      <text x="115" y="45" font-size="9.5" font-weight="700" fill="currentColor">I₀</text>
      <text x="285" y="21" font-size="10" font-weight="700" fill="#15803d">I'₂ →</text>
    </svg>`,
    applySteps: [
      "<strong>Chú ý cực quan trọng với MBA 3 pha (Slide P.34–36 & Câu #38):</strong> Luôn quy đổi $U_d, I_d$ về <strong>đại lượng pha</strong> ($U_{1f}, I_{1f}$) trước khi tính $Z_n, r_n, x_n$! Công thức cho 1 pha: $r_n = \\dfrac{P_n}{3 I_{1f\\text{đm}}^2}$, $Z_n = \\dfrac{u_n\\%\\cdot U_{1f\\text{đm}}}{100\\cdot I_{1f\\text{đm}}}$.",
      "Tìm điện áp $U_2$ khi biết $Z_t'$ và $U_1$ (Câu #92): $I_1 \\approx I_2' = \\dfrac{U_1}{|Z_n + Z_t'|}$, rồi $U_2' = I_2'|Z_t'| \\Rightarrow U_2 = U_2'/k$."
    ],
    pitfalls: "Trong Câu #137, $r_{th}$ phải tính bằng $P_0/I_0^2$ (thí nghiệm không tải), TUYỆT ĐỐI không dùng $P_n$! Và trong Câu #117 nhớ đổi $S = 18\\text{ cm}^2 = 18\\times 10^{-4}\\text{ m}^2$.",
    relatedQs: [11, 13, 38, 81, 92, 117, 118, 137]
  },
  {
    id: "c7-2",
    chapter: 7,
    slideOnly: true,
    title: "✨ Chế độ có tải MBA: Độ biến thiên điện áp ΔU%, Đặc tính ngoài & Hiệu suất cực đại η_max",
    sourceTag: "Slide Ch.7 (P.25–30 & P.37–38) • Bổ sung quan trọng từ Slide!",
    essence: "Khi MBA mang tải với hệ số tải $\\beta = I_2/I_{2\\text{đm}}$, điện áp thứ cấp $U_2$ bị sụt đi một lượng $\\Delta U\\%$ phụ thuộc vào <strong>độ lớn tải $\\beta$</strong> và <strong>tính chất tải $\\varphi_2$</strong> (tải cảm $R-L$ sụt áp nhiều nhất; tải dung $R-C$ điện áp thậm chí có thể tăng $\\Delta U\\% < 0$!). Tổn hao gồm 2 phần: $\\Delta P_{st} = P_0$ (không đổi) và $\\Delta P_{\\text{đ}} = \\beta^2 P_n$ (tỉ lệ $\\beta^2$).",
    formulas: [
      { name: "✨ Thành phần điện áp ngắn mạch (Slide P.24)", latex: "u_{nr}\\% = \\dfrac{R_n I_{1\\text{đm}}}{U_{1\\text{đm}}}\\cdot 100\\%,\\qquad u_{nx}\\% = \\dfrac{X_n I_{1\\text{đm}}}{U_{1\\text{đm}}}\\cdot 100\\%,\\qquad u_n\\% = \\sqrt{(u_{nr}\\%)^2 + (u_{nx}\\%)^2}", note: "Nhanh hơn: $u_{nr}\\% = \\dfrac{P_n}{S_{\\text{đm}}}\\cdot 100\\%$ và $u_{nx}\\% = \\sqrt{(u_n\\%)^2 - (u_{nr}\\%)^2}$!" },
      { name: "✨ Độ biến thiên điện áp $\\Delta U\\%$ (Slide P.27–28)", latex: "\\Delta U\\% = \\beta\\,(u_{nr}\\%\\cos\\varphi_2 + u_{nx}\\%\\sin\\varphi_2) = \\beta\\,u_n\\%\\cos(\\varphi_n - \\varphi_2)", note: "Tải $R-L$: $\\sin\\varphi_2 > 0$ ($\\Delta U\\% > 0$, $U_2$ giảm). Tải $R-C$: $\\sin\\varphi_2 < 0$ (có thể $\\Delta U\\% < 0$, $U_2 > U_{2\\text{đm}}$)." },
      { name: "✨ Điện áp thứ cấp thực tế $U_2$", latex: "U_2 = U_{2\\text{đm}}\\left(1 - \\dfrac{\\Delta U\\%}{100}\\right)", note: "Muốn giữ $U_2$ ổn định khi tải thay đổi: chỉnh đầu phân áp ở cuộn <strong>cao áp</strong> (vì dòng nhỏ, dễ đổi số vòng)." },
      { name: "✨ Hiệu suất MBA & Điều kiện $\\eta_{\\max}$ (Slide P.29–30)", latex: "\\eta = \\dfrac{\\beta S_{\\text{đm}}\\cos\\varphi_2}{\\beta S_{\\text{đm}}\\cos\\varphi_2 + P_0 + \\beta^2 P_n};\\qquad \\eta = \\eta_{\\max} \\iff \\Delta P_{\\text{đ}} = \\Delta P_{st} \\iff \\beta_{\\text{opt}} = \\sqrt{\\dfrac{P_0}{P_n}}", note: "Cùng hệ số tải $\\beta$, tải có $\\cos\\varphi_2$ càng cao thì hiệu suất $\\eta$ càng lớn (Câu #60)!" }
    ],
    applySteps: [
      "Khi đề cho $S_{\\text{đm}}, P_0, P_n, \\beta, \\cos\\varphi_2$: tính ngay $\\Delta P_{st} = P_0$ (giữ nguyên!), $\\Delta P_{\\text{đ}} = \\beta^2 P_n$ (Câu #97), và $P_2 = \\beta S_{\\text{đm}}\\cos\\varphi_2$.",
      "Nếu đề hỏi tải nào cho hiệu suất lớn nhất: lấy ngay $\\beta_{\\text{opt}} = \\sqrt{P_0/P_n}$ (thường vào khoảng $0{,}5\\div 0{,}6$)."
    ],
    pitfalls: "Tổn hao sắt từ $\\Delta P_{st} = P_0$ KHÔNG phụ thuộc hệ số tải $\\beta$ (chỉ phụ thuộc $U_1, f$). Rất nhiều bạn nhân nhầm $P_0$ với $\\beta$ hoặc $\\beta^2$ ở Câu #97!",
    relatedQs: [15, 60, 97]
  },
  {
    id: "c7-3",
    chapter: 7,
    slideOnly: false,
    title: "MBA 3 pha (Tổ nối dây, Song song) & MBA đặc biệt (Tự ngẫu, ✨ Biến điện áp BU, Biến dòng BI)",
    sourceTag: "139 câu + Slide Ch.7 (P.31–41)",
    essence: "<strong>MBA 3 pha</strong> có tỉ số điện áp dây phụ thuộc cách nối sơ/thứ cấp ($Y/Y, \\Delta/\\Delta, Y/\\Delta, \\Delta/Y$). Khi ghép <strong>song song</strong> nhiều MBA phải thỏa mãn 3 điều kiện để tránh dòng cân bằng lớn và phân tải hợp lý. <strong>MBA đo lường</strong> gồm BU (hạ áp về 100 V) và BI (hạ dòng về 5 A).",
    formulas: [
      { name: "Tỉ số điện áp dây MBA 3 pha ($k_p = W_1/W_2$)", latex: "Y/Y,\\, \\Delta/\\Delta: \\dfrac{U_{1d}}{U_{2d}} = k_p;\\qquad \\Delta/Y: \\dfrac{U_{1d}}{U_{2d}} = \\dfrac{k_p}{\\sqrt{3}};\\qquad Y/\\Delta: \\dfrac{U_{1d}}{U_{2d}} = \\sqrt{3}\\,k_p", note: "✨ <strong>Tổ nối dây (Slide P.32):</strong> Số giờ $\\times 30^\\circ$ = góc lệch pha giữa $\\dot{U}_{1d}$ và $\\dot{U}_{2d}$ (vd $Y/Y-12$: $0^\\circ$; $Y/\\Delta-11$: $330^\\circ$)." },
      { name: "Phân chia tải MBA làm việc song song", latex: "\\dfrac{\\beta_I}{\\beta_{II}} = \\dfrac{u_{nII}\\%}{u_{nI}\\%} \\implies \\text{Máy nào } u_n\\% \\text{ nhỏ hơn sẽ mang tải (dòng) LỚN hơn}", note: "✨ <strong>3 điều kiện ghép song song (Slide P.33):</strong> (1) Cùng tổ nối dây; (2) Cùng tỉ số biến áp $k$; (3) $u_n\\%$ bằng nhau (sai khác $\\le 10\\%$)." },
      { name: "MBA tự ngẫu & Máy biến dòng BI", latex: "\\text{Tự ngẫu: } \\dfrac{U_2}{U_1} = \\dfrac{W_2}{W_1} = \\dfrac{I_1}{I_2};\\qquad \\text{BI: } I_1 W_1 = I_2 W_2\\; (I_{2\\text{đm}} = 5\\text{ A})", note: "✨ <strong>BU (Slide P.40):</strong> $U_{2\\text{đm}} = 100\\text{ V}$, luôn làm việc <strong>không tải</strong> (nối Vôn kế, cấm ngắn mạch). <strong>BI (Slide P.41):</strong> luôn làm việc <strong>ngắn mạch</strong> (nối Ampe kế, <strong>CẤM HỞ MẠCH</strong> thứ cấp vì sinh quá áp nguy hiểm!)." }
    ],
    applySteps: [
      "Mẹo tính nhanh điện áp dây $U_{2d}$ ở Câu #71: luôn tính qua 1 pha: $U_{1p} \\xrightarrow{\\div k_p} U_{2p} \\to U_{2d}$. (Sơ cấp nối $Y$ thì $U_{1p}=U_{1d}/\\sqrt{3}$; thứ cấp nối $Y$ thì $U_{2d}=\\sqrt{3}U_{2p}$).",
      "Trong máy biến dòng BI (Câu #120): sơ cấp thường chỉ có $W_1 = 1\\div 2$ vòng thanh dẫn xuyên lõi $\\Rightarrow W_2 = W_1 \\cdot (I_1 / I_2)$."
    ],
    pitfalls: "Ngược nhau hoàn toàn giữa BU và BI: BU cấm ngắn mạch thứ cấp (như MBA thường), còn BI <strong>cấm hở mạch</strong> thứ cấp!",
    relatedQs: [12, 13, 71, 72, 120]
  },

  // =========================================================================
  // CHƯƠNG 8: MÁY ĐIỆN KHÔNG ĐỒNG BỘ
  // =========================================================================
  {
    id: "c8-1",
    chapter: 8,
    slideOnly: false,
    title: "Từ trường quay, Hệ số trượt s, Sơ đồ thay thế & Giản đồ năng lượng ĐCKĐB 3 pha",
    sourceTag: "139 câu + Slide Ch.8 (P.2–25)",
    essence: "Dòng 3 pha đối xứng trong dây quấn stato tạo <strong>từ trường quay tròn</strong> biên độ không đổi $\\Phi_{\\text{tổng}} = \\frac{3}{2}\\Phi_m$, quay tốc độ $n_1 = 60f/p$. Từ trường quay cắt thanh dẫn rôto sinh $e_2, i_2$ và mômen kéo rôto quay cùng chiều với tốc độ $n < n_1$. Đổi chiều quay động cơ bằng cách <strong>đảo 2 trong 3 dây pha nguồn</strong>.",
    formulas: [
      { name: "Tốc độ đồng bộ, Hệ số trượt & Tần số rôto", latex: "n_1 = \\dfrac{60 f_1}{p}\\text{ (v/p)},\\quad s = \\dfrac{n_1 - n}{n_1},\\quad n = (1-s)n_1,\\quad f_2 = s f_1", note: "Mở máy: $n=0 \\Rightarrow s=1$. Không tải lý tưởng: $n=n_1 \\Rightarrow s=0$. Định mức: $s_{\\text{đm}} \\approx 0{,}02\\div 0{,}06$." },
      { name: "✨ Sđđ, Điện kháng rôto & Quy đổi (Slide P.20–24)", latex: "E_1 = 4{,}44 f_1 W_1 k_{dq1}\\Phi_m;\\quad E_{2s} = s E_2;\\quad X_{2s} = s X_2;\\quad R_{\\text{giả}} = r_2'\\dfrac{1-s}{s}", note: "Điện trở giả $r_2'\\frac{1-s}{s}$ trong sơ đồ thay thế đặc trưng cho <strong>công suất cơ $P_{\\text{cơ}}$</strong> (KHÔNG phải $P_{\\text{đt}}$ — Câu #138!)." },
      { name: "Giản đồ năng lượng (Cực hay thi!)", latex: "P_1 = \\sqrt{3}U_d I_d\\cos\\varphi = \\dfrac{P_{\\text{đm}}}{\\eta_{\\text{đm}}};\\quad P_{\\text{đt}} = 3 I_2'^2\\dfrac{r_2'}{s};\\quad \\Delta P_{\\text{đ}2} = s\\,P_{\\text{đt}} = 3 I_2'^2 r_2';\\quad P_{\\text{cơ}} = (1-s)P_{\\text{đt}}", note: "Công suất hữu ích đầu trục: $P_2 = P_{\\text{cơ}} - \\Delta P_{cf}$ (tổn hao cơ + phụ)." },
      { name: "Mômen định mức & Mômen điện từ", latex: "M_{\\text{đm}} = \\dfrac{P_{\\text{đm}}(\\text{W})}{\\omega} = \\dfrac{9550\\,P_{\\text{đm}}(\\text{kW})}{n_{\\text{đm}}};\\qquad M_{\\text{đt}} = \\dfrac{P_{\\text{đt}}}{\\omega_1} = \\dfrac{3 I_2'^2 r_2'}{s\\,\\omega_1}", note: "Tốc độ góc từ trường quay: $\\omega_1 = \\dfrac{2\\pi n_1}{60} = \\dfrac{2\\pi f_1}{p} = \\dfrac{\\omega}{p}$." }
    ],
    svg: `<svg viewBox="0 0 380 112" class="theory-svg" role="img" aria-label="Giản đồ năng lượng Động cơ KĐB 3 pha">
      <rect x="8" y="18" width="68" height="36" rx="7" fill="var(--primary-soft,rgba(29,78,216,.1))" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="42" y="34" font-size="10.5" font-weight="800" fill="#1d4ed8" text-anchor="middle">P₁ (Điện)</text>
      <text x="42" y="47" font-size="8.5" fill="currentColor" text-anchor="middle">√3 U I cosφ</text>
      <line x1="76" y1="36" x2="104" y2="36" stroke="currentColor" stroke-width="1.8"/><polygon points="106,36 99,32 99,40" fill="currentColor"/>
      <line x1="88" y1="36" x2="88" y2="74" stroke="#dc2626" stroke-width="1.5"/><polygon points="88,77 84,70 92,70" fill="#dc2626"/>
      <text x="88" y="92" font-size="8.8" font-weight="700" fill="#dc2626" text-anchor="middle">ΔPđ1+ΔPst</text>

      <rect x="108" y="18" width="76" height="36" rx="7" fill="var(--accent-bg,#fffbeb)" stroke="#d97706" stroke-width="1.6"/>
      <text x="146" y="34" font-size="10.5" font-weight="800" fill="#d97706" text-anchor="middle">Pđt</text>
      <text x="146" y="47" font-size="8.5" fill="currentColor" text-anchor="middle">3 I₂'² r₂'/s</text>
      <line x1="184" y1="36" x2="212" y2="36" stroke="currentColor" stroke-width="1.8"/><polygon points="214,36 207,32 207,40" fill="currentColor"/>
      <line x1="196" y1="36" x2="196" y2="74" stroke="#dc2626" stroke-width="1.5"/><polygon points="196,77 192,70 200,70" fill="#dc2626"/>
      <text x="196" y="92" font-size="8.8" font-weight="700" fill="#dc2626" text-anchor="middle">ΔPđ2 = s·Pđt</text>

      <rect x="216" y="18" width="74" height="36" rx="7" fill="var(--primary-soft,rgba(29,78,216,.1))" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="253" y="34" font-size="10.5" font-weight="800" fill="#1d4ed8" text-anchor="middle">Pcơ</text>
      <text x="253" y="47" font-size="8.5" fill="currentColor" text-anchor="middle">(1−s)·Pđt</text>
      <line x1="290" y1="36" x2="314" y2="36" stroke="currentColor" stroke-width="1.8"/><polygon points="316,36 309,32 309,40" fill="currentColor"/>
      <line x1="300" y1="36" x2="300" y2="74" stroke="#dc2626" stroke-width="1.5"/><polygon points="300,77 296,70 304,70" fill="#dc2626"/>
      <text x="300" y="92" font-size="8.8" font-weight="700" fill="#dc2626" text-anchor="middle">ΔPcf</text>

      <rect x="318" y="18" width="56" height="36" rx="7" fill="var(--correct-bg,#f0fdf4)" stroke="#15803d" stroke-width="1.8"/>
      <text x="346" y="34" font-size="10.5" font-weight="800" fill="#15803d" text-anchor="middle">P₂</text>
      <text x="346" y="47" font-size="8.5" fill="currentColor" text-anchor="middle">Đầu trục</text>
    </svg>`,
    applySteps: [
      "<strong>✨ So sánh ĐCKĐB 3 pha vs MBA 3 pha (Slide P.19):</strong> ĐCKĐB có khe hở không khí nên $i_0\\% = 20\\div 50\\%$ lớn hơn nhiều so với MBA ($2\\div 6\\%$, Câu #86); từ trường ĐCKĐB là từ trường quay (MBA đập mạch); rôto ĐCKĐB nối ngắn mạch ($U_2=0$) và $f_2 = sf_1 \\neq f_1$.",
      "Chú ý ký hiệu nhãn động cơ $Y/\\Delta - 380/220\\text{ V}$: điện áp <strong>pha định mức</strong> của cuộn dây là $220\\text{ V}$. Nếu lưới $380\\text{ V}$ phải nối $Y$; nếu lưới $220\\text{ V}$ phải nối $\\Delta$!"
    ],
    pitfalls: "Cực hay nhầm ở Câu #56 vs #66: $I_{\\text{đm}}$ trên nhãn là <strong>dòng dây</strong>; nếu lưới 380 V (nối Y) thì $I_p = I_d$, còn lưới 220 V (nối $\\Delta$) thì $I_p = I_d/\\sqrt{3}$!",
    relatedQs: [19, 56, 66, 73, 76, 85, 86, 88, 100, 138, 139]
  },
  {
    id: "c8-2",
    chapter: 8,
    slideOnly: false,
    title: "Mômen quay M(s), ✨ Công thức s_k & M_max, Đặc tính cơ & Các phương pháp Mở máy",
    sourceTag: "139 câu + Slide Ch.8 (P.26–36 & P.48–50)",
    essence: "Mômen ĐCKĐB tỉ lệ với <strong>bình phương điện áp ($M \\propto U_1^2$)</strong> nên rất nhạy với sụt áp lưới. Khi thêm điện trở phụ $R_f$ vào mạch rôto (động cơ rôto dây quấn): <strong>$M_{\\max}$ KHÔNG ĐỔI</strong>, còn $s_k$ tăng tỉ lệ thuận với $(r_2'+R_f')$ giúp tăng $M_{\\text{mở}}$ và giảm $I_{\\text{mở}}$!",
    formulas: [
      { name: "Biểu thức mômen điện từ $M(s)$", latex: "M = \\dfrac{3 p\\,U_1^2\\,(r_2'/s)}{\\omega\\left[(r_1 + r_2'/s)^2 + (X_1 + X_2')^2\\right]}", note: "Mở máy thay $s=1$ (Câu #7, #76). Nhớ mẫu là $(X_1 + X_2')^2$ (dấu CỘNG!)." },
      { name: "✨ Độ trượt tới hạn $s_k$ & Mômen cực đại $M_{\\max}$ (Slide P.27–28)", latex: "s_k = \\dfrac{r_2'}{\\sqrt{r_1^2 + (X_1+X_2')^2}};\\qquad M_{\\max} = \\dfrac{3p\\,U_1^2}{2\\omega\\left[r_1 + \\sqrt{r_1^2 + (X_1+X_2')^2}\\right]}", note: "$M_{\\max}$ <strong>KHÔNG phụ thuộc $r_2'$</strong>! Trên đặc tính cơ $n(M)$: đoạn $0 < s < s_k$ là vùng <strong>ổn định</strong> (làm việc), đoạn $s_k < s \\le 1$ là vùng <strong>không ổn định</strong>." },
      { name: "3 phương pháp giảm $U_1$ mở máy ĐC lồng sóc (ĐK: $M_{\\text{mở}} > M_c$)", latex: "\\begin{aligned} &\\text{• Đổi nối } Y\\to\\Delta\\; (\\text{chỉ dùng khi bình thường chạy }\\Delta):\\; I_{d\\text{,mở}} \\downarrow 3\\text{ lần},\\; I_{p\\text{,mở}} \\downarrow \\sqrt{3}\\text{ lần},\\; M_{\\text{mở}} \\downarrow 3\\text{ lần} \\\\ &\\text{• Cuộn kháng } (U_{\\text{đc}} = k\\,U_{\\text{đm}},\\, k<1):\\; I_{\\text{mở}} = k\\,I_{\\text{mở,tt}},\\; M_{\\text{mở}} = k^2\\,M_{\\text{mở,tt}} \\\\ &\\text{• MBA tự ngẫu tỉ số } K>1\\; (U_{\\text{đc}} = U_{\\text{đm}}/K):\\; I_{\\text{lưới}} = \\dfrac{I_{\\text{mở,tt}}}{K^2},\\; M_{\\text{mở}} = \\dfrac{M_{\\text{mở,tt}}}{K^2} \\end{aligned}", note: "MBA tự ngẫu lợi hơn cuộn kháng ở chỗ dòng lấy từ LƯỚI giảm $K^2$ lần (cùng tỉ lệ giảm $M_{\\text{mở}}$)!" }
    ],
    applySteps: [
      "<strong>Kiểm tra bài toán chọn phương pháp mở máy (Câu #7, #39, #65 & Slide P.48–50):</strong><br>1) Tính $M_{\\text{đm}} = 9550 P_{\\text{đm}}/n_{\\text{đm}}$ và $M_{\\text{mở,tt}} = k_m M_{\\text{đm}}$.<br>2) Kiểm tra đổi nối $Y/\\Delta$: chỉ dùng được nếu lưới $U_d = U_{\\Delta}$ (bình thường chạy $\\Delta$).<br>3) Tính $M_{\\text{mở}}$ sau giảm áp và so sánh phải thỏa mãn $M_{\\text{mở}} > M_c$!",
      "<strong>Động cơ rôto dây quấn thêm $R_f$ (Câu #18, #59):</strong> $R_f$ càng lớn $\\Rightarrow$ đặc tính cơ càng dốc xuống, $M_{\\max}$ vẫn giữ nguyên chiều ngang, còn dòng mở máy $I_{\\text{mở}}$ càng nhỏ."
    ],
    pitfalls: "Cực hay bẫy Câu #17: Khi đổi từ $\\Delta \\to Y$ mở máy, <strong>dòng dây giảm 3 lần</strong> và <strong>mômen giảm 3 lần</strong>, nhưng <strong>dòng PHA chỉ giảm $\\sqrt{3}$ lần</strong>!",
    relatedQs: [7, 17, 18, 39, 59, 65]
  },
  {
    id: "c8-3",
    chapter: 8,
    slideOnly: true,
    title: "✨ 3 nhóm PP Điều chỉnh tốc độ ĐCKĐB & Động cơ KĐB 1 pha",
    sourceTag: "Slide Ch.8 (P.37–47) • Phần lớn CHỈ CÓ TRONG SLIDE!",
    essence: "Từ $n = (1-s)\\frac{60f_1}{p}$, ta có đúng <strong>3 cách điều chỉnh tốc độ ĐCKĐB</strong>: thay đổi $p$, thay đổi $f_1$, hoặc thay đổi $s$. Đối với <strong>ĐCKĐB 1 pha</strong>, dây quấn 1 pha chỉ sinh ra <em>từ trường đập mạch</em> = tổng 2 từ trường quay ngược chiều nhau $\\Rightarrow$ tại $s=1\\,(n=0)$ thì $M = M_A + M_B = 0$, nên <strong>không tự mở máy được</strong>!",
    formulas: [
      { name: "✨ PP1: Đổi số đôi cực $p$ (Slide P.37–38)", latex: "n_1 = \\dfrac{60f_1}{p} \\quad (p=1\\to 3000,\\; p=2\\to 1500,\\; p=3\\to 1000\\text{ v/p})", note: "Điều chỉnh <strong>nhảy cấp</strong>, chỉ dùng cho động cơ rôto <strong>lồng sóc</strong> (đổi nối dây quấn stato hoặc 2 bộ dây quấn riêng)." },
      { name: "✨ PP2: Đổi tần số $f_1$ bằng Biến tần (Slide P.39–40)", latex: "\\dfrac{U_1}{f_1} = \\text{const} \\implies \\Phi_m = \\text{const},\\quad M_{\\max} = \\text{const}", note: "<strong>Tốt nhất:</strong> điều chỉnh trơn, dải rộng, hiệu suất cao, tiết kiệm điện năng (ứng dụng HVAC, bơm, quạt)." },
      { name: "✨ PP3: Thay đổi độ trượt $s$ (Slide P.41–42)", latex: "\\text{a) Giảm } U_1\\; (\\text{dải hẹp, tải quạt gió});\\qquad \\text{b) Thêm } R_f\\text{ rôto (chỉ ĐC dây quấn, }\\Delta P\\text{ lớn, }\\eta\\downarrow)", note: "Cả hai cách đều chỉ điều chỉnh dưới tốc độ định mức và làm giảm hiệu suất." },
      { name: "✨ ĐCKĐB 1 pha — Hai từ trường quay ngược (Slide P.43–47)", latex: "s_A = s,\\qquad s_B = 2 - s,\\qquad M(s) = M_A(s) + M_B(2-s) \\implies M(1) = 0", note: "<strong>2 cách tạo mômen mở máy:</strong> (1) Dùng <strong>dây quấn phụ</strong> đặt lệch $90^\\circ$ nối tiếp tụ lệch pha $C_{mm}/C_{lv}$; (2) Dùng <strong>vòng ngắn mạch</strong> trên mặt cực (động cơ công suất nhỏ như quạt nhỏ)." }
    ],
    applySteps: [
      "Nhận diện đặc tính cơ ĐCKĐB 1 pha (Câu #134): đường cong <strong>đi qua gốc tọa độ $O(0,0)$</strong> (vì $M=0$ khi $n=0$) và là tổng hợp hình học của 2 đường thuận–ngược đối xứng qua gốc $O$.",
      "Khi hỏi cách giữ $M_{\\max}=\\text{const}$ lúc giảm tần số $f_1$: phải giảm đồng thời $U_1$ sao cho tỉ số $U_1/f_1 = \\text{const}$."
    ],
    pitfalls: "Động cơ 1 pha có tụ điện làm việc $C_{lv}$ (hoặc tụ mở máy $C_{mm}$) thực chất để tạo ra dòng điện lệch pha gần $90^\\circ$ giữa cuộn chính và cuộn phụ, sinh ra từ trường quay elip/tròn giúp rôto tự khởi động!",
    relatedQs: [134]
  },

  // =========================================================================
  // CHƯƠNG 9: MÁY ĐIỆN ĐỒNG BỘ
  // =========================================================================
  {
    id: "c9-1",
    chapter: 9,
    slideOnly: false,
    title: "Cấu tạo (Cực ẩn vs Cực lồi), Phản ứng phần ứng & Đồ thị vectơ Máy điện đồng bộ",
    sourceTag: "139 câu + Slide Ch.9 (P.2–20)",
    essence: "Máy đồng bộ có tốc độ rôto <strong>luôn bằng tốc độ từ trường quay $n = n_1 = 60f/p$</strong> (không phụ thuộc tải!). Rôto là nam châm điện kích từ bằng <strong>dòng điện một chiều (DC)</strong>. Khi có tải, từ trường dòng stato tương tác với từ trường kích từ gọi là <strong>phản ứng phần ứng</strong> — tính chất của nó phụ thuộc hoàn toàn vào góc lệch pha giữa $\\dot{I}$ và $\\dot{E}_0$!",
    formulas: [
      { name: "✨ Rôto cực ẩn vs cực lồi (Slide P.3)", latex: "\\text{Cực ẩn: } D\\text{ nhỏ},\\, L\\text{ lớn},\\, n\\text{ cao (nhiệt điện)};\\qquad \\text{Cực lồi: } D\\text{ lớn},\\, L\\text{ nhỏ},\\, n\\text{ thấp (thủy điện)}", note: "Cực ẩn có khe hở đều nên $X_d = X_q = X_{\\text{đb}}$. Cực lồi có $X_d > X_q$." },
      { name: "Quy tắc nhớ Phản ứng phần ứng (Máy phát)", latex: "\\begin{aligned} &\\text{• Tải thuần trở } R\\; (\\dot{I}\\text{ cùng pha }\\dot{E}_0):\\; \\textbf{Ngang trục} \\\\ &\\text{• Tải thuần cảm } L\\; (\\dot{I}\\text{ trễ }90^\\circ):\\; \\textbf{Dọc trục khử từ}\\; (U\\text{ giảm mạnh}) \\\\ &\\text{• Tải thuần dung } C\\; (\\dot{I}\\text{ sớm }90^\\circ):\\; \\textbf{Dọc trục trợ từ}\\; (U\\text{ tăng!}) \\end{aligned}", note: "Tải hỗn hợp $R-L$: ngang trục + dọc trục khử từ. Tải $R-C$: ngang trục + dọc trục trợ từ (Câu #29, #37, #40, #112, #122)." },
      { name: "PT cân bằng điện áp máy cực ẩn (bỏ qua $R$)", latex: "\\text{Máy phát: } \\dot{E}_0 = \\dot{U} + j\\dot{I}X_{\\text{đb}}\\; (\\theta > 0:\\, \\dot{E}_0\\text{ sớm hơn }\\dot{U});\\qquad \\text{Động cơ: } \\dot{U} = \\dot{E}_0 + j\\dot{I}X_{\\text{đb}}\\; (\\theta < 0:\\, \\dot{U}\\text{ sớm hơn }\\dot{E}_0)", note: "✨ <strong>Máy cực lồi (Slide P.17–18):</strong> $\\dot{E}_0 = \\dot{U} + R\\dot{I} + j\\dot{I}_d X_d + j\\dot{I}_q X_q$." }
    ],
    applySteps: [
      "<strong>Mẹo đọc đồ thị vectơ trong 3 giây (Câu #41, #42, #43):</strong><br>1) Nhìn góc giữa $\\dot{U}$ và $\\dot{E}_0$: nếu $\\dot{U}$ <strong>vượt trước</strong> $\\dot{E}_0$ (ngược kim đồng hồ) $\\Rightarrow$ <strong>Động cơ</strong>; nếu $\\dot{E}_0$ vượt trước $\\dot{U} \\Rightarrow$ <strong>Máy phát</strong>.<br>2) Với Động cơ, nhìn $\\dot{I}$ so với $\\dot{U}$: $\\dot{I}$ sớm pha $\\dot{U}$ (phát $Q$) $\\Rightarrow$ <strong>Quá kích từ</strong>; $\\dot{I}$ chậm pha $\\dot{U}$ (nhận $Q$) $\\Rightarrow$ <strong>Thiếu kích từ</strong>; $\\dot{I}$ trùng pha $\\dot{U} \\Rightarrow \\cos\\varphi = 1$!",
      "<strong>Đặc tính ngoài $U(I)$ máy phát (Câu #44):</strong> đường đi lên là tải thuần dung $C$ (trợ từ), giảm nhẹ là tải $R$, giảm dốc nhất là tải cảm $L$ (khử từ)."
    ],
    pitfalls: "Đừng nhầm hướng điều chỉnh tần số với kích từ! Tần số $f = pn/60$ chỉ phụ thuộc <strong>tốc độ quay $n$</strong> (Câu #113), còn dòng kích từ $I_{kt}$ điều chỉnh <strong>điện áp $U$ / công suất phản kháng $Q$</strong>, KHÔNG điều chỉnh được tốc độ (Câu #48)!",
    relatedQs: [29, 36, 37, 40, 41, 42, 43, 44, 47, 74, 112, 113, 122]
  },
  {
    id: "c9-2",
    chapter: 9,
    slideOnly: true,
    title: "✨ Đặc tính góc công suất P(θ), Q(θ), Mở máy Động cơ đồng bộ & Máy bù đồng bộ",
    sourceTag: "Slide Ch.9 (P.21–29) • Công thức P(θ), Q(θ) & Máy bù chỉ có trong Slide!",
    essence: "Công suất tác dụng của máy đồng bộ tỉ lệ với $\\sin\\theta$ (góc công suất $\\theta$ giữa $\\dot{E}_0$ và $\\dot{U}$), đạt cực đại ở $\\theta = 90^\\circ$ (góc làm việc định mức $\\theta_{lv} = 20^\\circ\\div 30^\\circ$ để dự trữ ổn định). Động cơ đồng bộ <strong>không tự mở máy được</strong> vì mômen đổi dấu liên tục 100 lần/giây; ưu điểm lớn nhất là <strong>chỉnh $I_{kt}$ để nâng $\\cos\\varphi$ / phát $Q$</strong> vào lưới.",
    formulas: [
      { name: "✨ Đặc tính góc công suất tác dụng $P(\\theta)$ (Slide P.21–22)", latex: "\\text{Cực ẩn: } P = \\dfrac{m U E_0}{X_{\\text{đb}}}\\sin\\theta;\\qquad \\text{Cực lồi: } P = \\dfrac{m U E_0}{X_d}\\sin\\theta + \\dfrac{m U^2}{2}\\left(\\dfrac{1}{X_q} - \\dfrac{1}{X_d}\\right)\\sin 2\\theta", note: "$m=3$ (3 pha), $U, E_0$ là trị hiệu dụng pha. Thành phần thứ hai ở cực lồi là công suất phản kháng cơ học (mômen từ trở)." },
      { name: "✨ Đặc tính góc công suất phản kháng $Q(\\theta)$ (Slide P.23)", latex: "Q = \\dfrac{m U}{X_{\\text{đb}}}(E_0\\cos\\theta - U)", note: "Với động cơ ($P=\\text{const} \\Rightarrow E_0\\sin\\theta=\\text{const}$): tăng $I_{kt} \\Rightarrow E_0\\cos\\theta > U \\Rightarrow$ động cơ <strong>quá kích từ</strong>, dòng sớm pha $\\dot{U}$ ($\\varphi<0$), <strong>phát $Q$</strong> vào lưới!" },
      { name: "✨ Mở máy động cơ đồng bộ & Bảo vệ kích từ (Slide P.25–26)", latex: "R_T = (10\\div 15)\\,r_{kt}\\quad (\\text{điện trở phóng điện nối kín mạch kích từ lúc mở máy})", note: "3 cách mở máy: (1) <strong>Không đồng bộ</strong> dùng lồng sóc mở máy đặt trong <strong>rãnh mặt cực rôto</strong> (KHÔNG phải rãnh stato — Câu #119!); (2) Động cơ phụ trợ nối trục; (3) Biến tần." }
    ],
    svg: `<svg viewBox="0 0 380 124" class="theory-svg" role="img" aria-label="Điều chỉnh cos phi động cơ đồng bộ bằng dòng kích từ">
      <line x1="28" y1="96" x2="352" y2="96" stroke="currentColor" stroke-width="1.6"/><polygon points="355,96 348,92 348,100" fill="currentColor"/>
      <text x="355" y="110" font-size="10.5" font-weight="800" fill="currentColor" text-anchor="end">I_kt</text>
      <line x1="36" y1="104" x2="36" y2="14" stroke="currentColor" stroke-width="1.6"/><polygon points="36,11 32,18 40,18" fill="currentColor"/>
      <text x="26" y="20" font-size="10.5" font-weight="800" fill="currentColor" text-anchor="end">I</text>
      <path d="M 74,26 Q 170,108 296,24" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
      <line x1="176" y1="18" x2="176" y2="96" stroke="#15803d" stroke-width="1.5" stroke-dasharray="4,3"/>
      <circle cx="176" cy="67" r="4" fill="#15803d"/>
      <text x="176" y="14" font-size="9.8" font-weight="800" fill="#15803d" text-anchor="middle">cosφ = 1 (I min, Q = 0)</text>
      <text x="108" y="48" font-size="9.5" font-weight="700" fill="#dc2626" text-anchor="middle">Thiếu kích từ</text>
      <text x="108" y="61" font-size="8.8" fill="currentColor" text-anchor="middle">φ &gt; 0 • Nhận Q (cảm)</text>
      <text x="256" y="48" font-size="9.5" font-weight="700" fill="#d97706" text-anchor="middle">Quá kích từ</text>
      <text x="256" y="61" font-size="8.8" fill="currentColor" text-anchor="middle">φ &lt; 0 • Phát Q (dung)</text>
      <text x="298" y="88" font-size="9" font-weight="700" fill="#1d4ed8" text-anchor="middle">Đặc tính chữ V (P = const)</text>
    </svg>`,
    applySteps: [
      "<strong>✨ Máy bù đồng bộ (Slide P.29):</strong> Là động cơ đồng bộ chạy không tải ($P \\approx 0$) ở chế độ quá kích từ, chuyên phát $Q$ vào lưới như một bộ tụ bù 3 pha khổng lồ điều chỉnh trơn được.",
      "<strong>Ưu/nhược điểm so với ĐCKĐB lồng sóc (Câu #48, #123):</strong> Ưu điểm = $\\cos\\varphi$ cao (tới 1 hoặc phát $Q$), tốc độ không đổi. Nhược điểm = cấu tạo phức tạp, đắt hơn, khó mở máy, không đổi được tốc độ bằng kích từ."
    ],
    pitfalls: "Cẩn thận Câu #93: Động cơ đồng bộ quá kích từ làm dòng điện <strong>SỚM pha</strong> điện áp ($\\varphi < 0$, tính dung), KHÔNG phải chậm pha ($\\varphi > 0$)!",
    relatedQs: [48, 93, 119, 123]
  },

  // =========================================================================
  // CHƯƠNG 10: MÁY ĐIỆN MỘT CHIỀU
  // =========================================================================
  {
    id: "c10-1",
    chapter: 10,
    slideOnly: false,
    title: "Cấu tạo, Công thức E_u, M, Tia lửa vành góp & 4 kiểu Kích từ (Độc lập, Song song, Nối tiếp)",
    sourceTag: "139 câu + Slide Ch.10 (P.1–21)",
    essence: "Máy điện 1 chiều có <strong>Stato là phần cảm</strong> (cực từ chính sinh từ trường đứng yên), <strong>Rôto là phần ứng</strong> gắn <strong>vành góp + chổi than</strong> (đóng vai trò chỉnh lưu cơ khí). Phản ứng phần ứng làm méo từ trường gây tia lửa trên vành góp — khắc phục bằng <strong>cực từ phụ</strong> (mắc nối tiếp phần ứng) và <strong>dây quấn bù</strong>.",
    formulas: [
      { name: "Sđđ phần ứng, Mômen & Công suất điện từ", latex: "E_u = \\dfrac{p N}{60 a}\\Phi n = K_E\\Phi n;\\qquad M_{\\text{đt}} = \\dfrac{p N}{2\\pi a}\\Phi I_u = K_M\\Phi I_u;\\qquad P_{\\text{đt}} = E_u I_u = M_{\\text{đt}}\\omega", note: "✨ Quan hệ hằng số: $\\dfrac{K_M}{K_E} = \\dfrac{30}{\\pi} \\approx 9{,}55$. Chú ý: $M$ tỉ lệ bậc 1 với $\\Phi$ (KHÔNG phải $\\Phi^2$ — Câu #136!)." },
      { name: "PT điện áp Máy phát vs Động cơ", latex: "\\text{Máy phát: } U = E_u - R_u I_u;\\qquad \\text{Động cơ: } U = E_u + R_u I_u", note: "Dễ nhớ: Máy phát có $E_u > U$ (phát ra ngoài bị sụt áp $R_u I_u$); Động cơ có $U > E_u$ (lấy áp ngoài cấp vào)." },
      { name: "✨ Dòng điện theo kiểu Kích từ (Slide P.20–21)", latex: "\\begin{aligned} &\\text{• KT Độc lập: } I_u = I \\\\ &\\text{• KT Song song: } I_{kt} = \\dfrac{U}{R_{kt}};\\; \\text{Máy phát } I_u = I + I_{kt};\\; \\text{Động cơ } I_u = I - I_{kt} \\\\ &\\text{• Định mức: } \\text{Máy phát } I_{\\text{đm}} = \\dfrac{P_{\\text{đm}}}{U_{\\text{đm}}};\\quad \\text{Động cơ } I_{\\text{đm}} = \\dfrac{P_{\\text{đm}}}{\\eta_{\\text{đm}} U_{\\text{đm}}} \\end{aligned}", note: "Động cơ có thêm $\\eta_{\\text{đm}}$ ở mẫu vì $P_{\\text{đm}}$ của động cơ là công suất CƠ đầu ra (Câu #31, #121)!" }
    ],
    applySteps: [
      "<strong>Tính $E_u$ máy phát KT song song (Câu #21):</strong> Tính $I = P_{\\text{đm}}/U_{\\text{đm}}$, tính $I_{kt} = U_{\\text{đm}}/R_{kt}$, cộng ra $I_u = I + I_{kt}$, rồi thay $E_u = U_{\\text{đm}} + R_u I_u$.",
      "<strong>✨ Chuyển động cơ sang chạy máy phát khi $I_{kt} = \\text{const}$ (Bài tập Slide Ch.10 P.33–35):</strong> Vì $\\Phi = \\text{const}$ nên $\\dfrac{n_F}{n_{\\text{Đ}}} = \\dfrac{E_{uF}}{E_{u\\text{Đ}}}$!"
    ],
    pitfalls: "Cực hay nhầm dấu giữa Máy phát ($I_u = I + I_{kt}$, $E_u = U + R_u I_u$) và Động cơ ($I_u = I - I_{kt}$, $E_u = U - R_u I_u$). Cực từ phụ mắc NỐI TIẾP với phần ứng, còn dây quấn phần ứng KHÔNG có tác dụng bù phản ứng phần ứng (Câu #30).",
    relatedQs: [21, 30, 31, 54, 90, 104, 109, 121, 131, 136]
  },
  {
    id: "c10-2",
    chapter: 10,
    slideOnly: false,
    title: "Máy phát 1 chiều tự kích (4 điều kiện), Mở máy & ✨ 3 PP Điều chỉnh tốc độ Động cơ 1 chiều",
    sourceTag: "139 câu + Slide Ch.10 (P.22–32)",
    essence: "<strong>Máy phát kích từ song song</strong> muốn tự thành lập điện áp phải thỏa mãn đủ <strong>4 điều kiện</strong> (chạy không tải vẫn thành lập điện áp bình thường — Câu #94!). <strong>Động cơ 1 chiều</strong> có ưu điểm vượt trội là <strong>điều chỉnh tốc độ trơn, dải rộng</strong> bằng 3 cách trực tiếp từ phương trình đặc tính cơ $n(M)$.",
    formulas: [
      { name: "4 điều kiện tự kích của Máy phát KT song song (Slide P.22)", latex: "(1)\\;\\Phi_{\\text{dư}} \\neq 0;\\quad (2)\\;\\Phi_{kt}\\uparrow\\uparrow\\Phi_{\\text{dư}};\\quad (3)\\;R_{kt} < R_{\\text{tới hạn}};\\quad (4)\\;n\\text{ đủ lớn}", note: "KHÔNG cần nối tải để thành lập điện áp (thậm chí nối tải quá nặng/ngắn mạch còn làm mất kích từ!)." },
      { name: "Mở máy ĐC 1 chiều ($n=0 \\Rightarrow E_u = 0$)", latex: "I_{u,\\text{mở}} = \\dfrac{U_{\\text{đm}}}{R_u + R_f} \\le (2\\div 2{,}5)I_{\\text{đm}} \\implies R_f = \\dfrac{U_{\\text{đm}}}{I_{u,\\text{mở}}} - R_u", note: "Với KT song song: $I_{\\text{mở}} = I_{u,\\text{mở}} + I_{kt}$. Với KT nối tiếp: $R_u$ là tổng điện trở phần ứng + cuộn KT nối tiếp (Câu #55)." },
      { name: "Phương trình đặc tính cơ $n(M)$ (KT độc lập & song song)", latex: "n = \\dfrac{U}{K_E\\Phi} - \\dfrac{R_u + R_f}{K_E K_M\\Phi^2}\\,M = n_0 - b\\,M", note: "Đường thẳng có tốc độ không tải lý tưởng $n_0 = \\dfrac{U}{K_E\\Phi}$ và độ dốc $b = \\dfrac{R_u + R_f}{K_E K_M\\Phi^2}$ (dấu TRỪ — Câu #135!)." },
      { name: "✨ So sánh 3 PP điều chỉnh tốc độ (Slide P.29–31)", latex: "\\begin{aligned} &\\text{1) Thêm } R_f\\text{ phần ứng: } n_0\\text{ không đổi, dốc } b\\uparrow,\\; n < n_{\\text{đm}},\\; \\text{tổn hao lớn} \\\\ &\\text{2) Giảm } U\\text{ phần ứng: } n_0\\downarrow,\\; b\\text{ KHÔNG ĐỔI (song song!), } n < n_{\\text{đm}}\\text{ (dùng rộng rãi nhất)} \\\\ &\\text{3) Giảm từ thông } \\Phi\\text{: } n_0\\uparrow,\\; b\\uparrow,\\; n > n_{\\text{đm}}\\text{ (hiệu suất cao, giới hạn } n \\le 2 n_{\\text{đm}}\\text{)} \\end{aligned}", note: "Khi giảm $U$ mà $I_u, \\Phi$ không đổi (Câu #67): $\\dfrac{n_2}{n_1} = \\dfrac{E_{u2}}{E_{u1}} = \\dfrac{U_2 - I_u R_u}{U_1 - I_u R_u}$!" }
    ],
    svg: `<svg viewBox="0 0 380 124" class="theory-svg" role="img" aria-label="3 phương pháp điều chỉnh tốc độ động cơ 1 chiều">
      <!-- Panel 1: Thêm Rf -->
      <line x1="16" y1="100" x2="112" y2="100" stroke="currentColor" stroke-width="1.4"/>
      <line x1="22" y1="106" x2="22" y2="18" stroke="currentColor" stroke-width="1.4"/>
      <text x="15" y="24" font-size="9" font-weight="700" fill="currentColor">n</text>
      <text x="110" y="112" font-size="9" font-weight="700" fill="currentColor">M</text>
      <line x1="22" y1="36" x2="104" y2="46" stroke="#1d4ed8" stroke-width="2"/>
      <line x1="22" y1="36" x2="104" y2="68" stroke="#d97706" stroke-width="1.8" stroke-dasharray="3,2"/>
      <line x1="22" y1="36" x2="104" y2="90" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="3,2"/>
      <text x="64" y="14" font-size="9.5" font-weight="800" fill="#1d4ed8" text-anchor="middle">1) Thêm R_f (n &lt; nđm)</text>
      <text x="64" y="114" font-size="8.2" fill="currentColor" text-anchor="middle">Chung n₀, mềm hơn</text>

      <!-- Panel 2: Giảm U -->
      <line x1="142" y1="100" x2="238" y2="100" stroke="currentColor" stroke-width="1.4"/>
      <line x1="148" y1="106" x2="148" y2="18" stroke="currentColor" stroke-width="1.4"/>
      <text x="141" y="24" font-size="9" font-weight="700" fill="currentColor">n</text>
      <text x="236" y="112" font-size="9" font-weight="700" fill="currentColor">M</text>
      <line x1="148" y1="34" x2="230" y2="44" stroke="#1d4ed8" stroke-width="2"/>
      <line x1="148" y1="54" x2="230" y2="64" stroke="#15803d" stroke-width="1.8" stroke-dasharray="3,2"/>
      <line x1="148" y1="74" x2="230" y2="84" stroke="#15803d" stroke-width="1.8" stroke-dasharray="3,2"/>
      <text x="190" y="14" font-size="9.5" font-weight="800" fill="#15803d" text-anchor="middle">2) Giảm U (n &lt; nđm)</text>
      <text x="190" y="114" font-size="8.2" fill="currentColor" text-anchor="middle">Song song, độ cứng = const</text>

      <!-- Panel 3: Giảm Phi -->
      <line x1="268" y1="100" x2="364" y2="100" stroke="currentColor" stroke-width="1.4"/>
      <line x1="274" y1="106" x2="274" y2="18" stroke="currentColor" stroke-width="1.4"/>
      <text x="267" y="24" font-size="9" font-weight="700" fill="currentColor">n</text>
      <text x="362" y="112" font-size="9" font-weight="700" fill="currentColor">M</text>
      <line x1="274" y1="62" x2="356" y2="70" stroke="#1d4ed8" stroke-width="2"/>
      <line x1="274" y1="44" x2="356" y2="58" stroke="#d97706" stroke-width="1.8" stroke-dasharray="3,2"/>
      <line x1="274" y1="26" x2="356" y2="50" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="3,2"/>
      <text x="316" y="14" font-size="9.5" font-weight="800" fill="#d97706" text-anchor="middle">3) Giảm Φ (n &gt; nđm)</text>
      <text x="316" y="114" font-size="8.2" fill="currentColor" text-anchor="middle">Tăng n₀, dốc tăng mạnh</text>
    </svg>`,
    applySteps: [
      "<strong>Tìm $R_f$ chuyển đường đặc tính tốc độ (Câu #20):</strong> Từ cùng $n_0$ và cùng dòng $I$: độ sụt tốc độ $\\Delta n = n_0 - n \\propto (R_u + R_f) \\implies \\dfrac{\\Delta n_b}{\\Delta n_a} = \\dfrac{R_u + R_f}{R_u}$ (tính trong 1 dòng!).",
      "<strong>✨ Lưu ý giảm $\\Phi$ (Slide P.31):</strong> Khi $M_c = \\text{const}$ mà giảm $\\Phi$ quá sâu $\\Rightarrow I_u = M_c/(K_M\\Phi)$ tăng vọt gây tia lửa mạnh và tốc độ quá cao làm rung hỏng trục $\\Rightarrow$ chỉ cho phép $n \\le 2 n_{\\text{đm}}$."
    ],
    pitfalls: "Trong Câu #67 (giảm điện áp $U$ từ $200\\text{ V} \\to 160\\text{ V}$): KHÔNG được lấy tỉ lệ $160/200$ (ra nhầm 960 v/p!), mà phải trừ sụt áp $I_u R_u$: $\\dfrac{160 - 73\\times 0{,}15}{200 - 73\\times 0{,}15} \\times 1200 = 946\\text{ v/p}$!",
    relatedQs: [20, 55, 67, 94, 135]
  },
  {
    id: "c10-3",
    chapter: 10,
    slideOnly: true,
    title: "✨ Đặc tính ngoài & Đặc tính điều chỉnh Máy phát 1 chiều • Bài toán chuyển Động cơ ↔ Máy phát",
    sourceTag: "Slide Ch.10 (P.23–25 & P.33–35) • Chưa có trong 139 câu",
    essence: "<strong>Đặc tính ngoài $U = f(I)$</strong> (khi $n, R_{kt} = \\text{const}$) của máy phát KT song song sụt áp nhanh hơn máy phát KT độc lập vì khi $U$ giảm $\\Rightarrow I_{kt} = U/R_{kt}$ giảm $\\Rightarrow \\Phi$ giảm $\\Rightarrow E_u$ càng giảm thêm (hiệu ứng dây chuyền!). <strong>Đặc tính điều chỉnh $I_{kt} = f(I)$</strong> (giữ $U, n = \\text{const}$) cho biết phải tăng $I_{kt}$ khi tải $I$ tăng.",
    formulas: [
      { name: "✨ Bài toán chuyển Động cơ $\\leftrightarrow$ Máy phát (Slide P.33–35)", latex: "\\text{Khi } I_{kt} = \\text{const} \\implies \\Phi = \\text{const} \\implies \\dfrac{n_F}{n_{\\text{Đ}}} = \\dfrac{E_{uF}}{E_{u\\text{Đ}}}", note: "Động cơ: $E_{u\\text{Đ}} = U_{\\text{Đ}} - R_u I_{u\\text{Đ}}$ (với $I_{u\\text{Đ}} = I_{\\text{Đ}} - I_{kt}$). Máy phát: $E_{uF} = U_F + R_u I_{uF}$ (với $I_{uF} = I_F + I_{kt}$)." },
      { name: "✨ Mở máy ĐC KT song song (Bài tập Slide P.33–34)", latex: "I_{\\text{mở}} = I_{u,\\text{mở}} + I_{kt} = \\dfrac{U_{\\text{đm}}}{R_u + R_f} + \\dfrac{U_{\\text{đm}}}{R_{kt}} \\le 2{,}5\\,I_{\\text{đm}} \\implies R_f \\ge \\dfrac{U_{\\text{đm}}}{2{,}5\\,I_{\\text{đm}} - I_{kt}} - R_u", note: "Chú ý trừ $I_{kt} = U_{\\text{đm}}/R_{kt}$ trước khi chia cho $U_{\\text{đm}}$ (không quên nhánh kích từ song song!)." }
    ],
    applySteps: [
      "Bước 1 (Chế độ Động cơ): $I_{\\text{đm,Đ}} = \\dfrac{P_{\\text{đm,Đ}}}{\\eta_{\\text{đm}} U_{\\text{đm,Đ}}}$, $I_{kt} = \\dfrac{U_{\\text{đm,Đ}}}{R_{kt}}$, $I_{u\\text{Đ}} = I_{\\text{đm,Đ}} - I_{kt} \\Rightarrow E_{u\\text{Đ}} = U_{\\text{đm,Đ}} - R_u I_{u\\text{Đ}}$.",
      "Bước 2 (Chế độ Máy phát): $I_{\\text{đm,F}} = \\dfrac{P_{\\text{đm,F}}}{U_{\\text{đm,F}}}$ (KHÔNG chia $\\eta$!), $I_{uF} = I_{\\text{đm,F}} + I_{kt} \\Rightarrow E_{uF} = U_{\\text{đm,F}} + R_u I_{uF}$.",
      "Bước 3: Suy tốc độ máy phát $n_F = n_{\\text{Đ}}\\cdot\\dfrac{E_{uF}}{E_{u\\text{Đ}}}$ (luôn ra $n_F > n_{\\text{Đ}}$ vì $E_{uF} > E_{u\\text{Đ}}$!)."
    ],
    pitfalls: "Bài tập mẫu trang 33–35 Slide Ch.10 là dạng bài thi cực chuẩn của Viện Điện BKHN: nhớ rằng cùng 1 máy chuyển từ Động cơ sang Máy phát (cùng $U, I_{kt}$), tốc độ quay máy phát $n_F$ <strong>luôn lớn hơn</strong> tốc độ động cơ $n_{\\text{Đ}}$!",
    relatedQs: []
  }
];
