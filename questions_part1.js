// Bộ đề Kỹ thuật điện cuối kỳ — 139 câu (Phần 1/2: Chương & Câu 1 đến Câu 70)
// Mỗi câu dùng mảng answers: [...] để hỗ trợ đầy đủ cả câu 1 đáp án lẫn câu nhiều đáp án đúng

window.KTD_CHAPTERS = [
  {
    id: 1,
    code: "Ch.1",
    title: "Mạch điện 1 pha & Khái niệm cơ bản",
    desc: "Kirchhoff, R-L-C, công suất, đồ thị vectơ, dòng nhánh, điện áp 2 nút, xếp chồng, tụ bù"
  },
  {
    id: 2,
    code: "Ch.2",
    title: "Mạch điện 3 pha",
    desc: "Đấu Y/Δ, công suất 3 pha, bù cos φ, đóng/ngắt khóa K trên mạch 3 dây & 4 dây, Oát kế"
  },
  {
    id: 3,
    code: "Ch.3",
    title: "Đại cương Máy điện & Máy biến áp",
    desc: "Máy điện tĩnh/quay, lõi thép kỹ thuật điện, tổn hao, MBA 1 pha – 3 pha – tự ngẫu – biến dòng"
  },
  {
    id: 4,
    code: "Ch.4",
    title: "Động cơ Không đồng bộ (3 pha & 1 pha)",
    desc: "Tốc độ đồng bộ, độ trượt, sơ đồ thay thế, mở máy Y/Δ & điện trở phụ, đặc tính cơ"
  },
  {
    id: 5,
    code: "Ch.5",
    title: "Máy điện Đồng bộ",
    desc: "Phản ứng phần ứng, chế độ quá/thiếu kích từ, đặc tính ngoài, mở máy & điều chỉnh tần số"
  },
  {
    id: 6,
    code: "Ch.6",
    title: "Máy điện Một chiều",
    desc: "Cấu tạo, phản ứng phần ứng 1 chiều, công thức E, M, n, điều chỉnh tốc độ, khởi động & tự kích"
  }
];

window.KTD_QUESTIONS_P1 = [
  {
    id: 1, chapter: 1,
    question: "Cho 1 nhánh như hình vẽ. Tìm câu đúng?",
    options: [
      "$u_{ab} = R i_1 + L\\dfrac{di_2}{dt}$",
      "$u_{ab} = R i_1 - L i_2$",
      "$i_1 + i_2 + i_3 = 0$",
      "$i_1 + i_2 + i_3 > 0$"
    ],
    answers: [2],
    explanation: "Tại nút giao của 3 nhánh, cả 3 dòng điện $i_1, i_2, i_3$ đều hướng đi vào nút nên theo định luật Kiêchôp 1: $i_1 + i_2 + i_3 = 0$. (Còn $u_{ab} = R i_1 - L\\frac{di_2}{dt}$ do $i_2$ ngược chiều đi từ $a \\to b$)."
  },
  {
    id: 2, chapter: 1,
    question: "Một điện cảm tuyến tính. Nếu dòng điện chạy qua giảm 2 lần. Tìm câu đúng?",
    options: [
      "Từ thông tăng 4 lần",
      "Năng lượng từ trường giảm 4 lần",
      "Năng lượng từ trường tăng 4 lần",
      "Năng lượng điện trường tăng 4 lần"
    ],
    answers: [1],
    explanation: "Năng lượng từ trường trong cuộn cảm tuyến tính: $W_L = \\dfrac{1}{2}L i^2$. Khi $i$ giảm 2 lần thì $W_L$ giảm $2^2 = 4$ lần."
  },
  {
    id: 3, chapter: 1,
    question: "Áp và dòng của 1 mạch điện có các giá trị sau. Xác định tính chất của tải. Tìm câu sai?",
    options: [
      "$\\dot{U} = U e^{j60^\\circ}\\text{ (V)};\\; \\dot{I} = I e^{j30^\\circ}\\text{ (A)} \\rightarrow$ Tải có tính chất điện cảm",
      "$\\dot{U} = U e^{-j60^\\circ}\\text{ (V)};\\; \\dot{I} = I e^{-j30^\\circ}\\text{ (A)} \\rightarrow$ Tải có tính chất điện dung",
      "$\\dot{U} = 50 + 50j\\text{ (V)};\\; \\dot{I} = 5 - 5j\\text{ (A)} \\rightarrow$ Tải có tính chất thuần dung",
      "$\\dot{U} = 40 - 30j\\text{ (V)};\\; \\dot{I} = 12 + 16j\\text{ (A)} \\rightarrow$ Tải có tính chất thuần dung"
    ],
    answers: [2],
    explanation: "Ở đáp án C: $\\varphi_u = +45^\\circ, \\varphi_i = -45^\\circ \\Rightarrow \\varphi = \\varphi_u - \\varphi_i = +90^\\circ$ nên tải có tính chất <strong>thuần cảm</strong>, không phải thuần dung."
  },
  {
    id: 4, chapter: 1,
    question: "Dòng điện qua cuộn dây lý tưởng có điện cảm $L$ có dạng $i_L(t) = I_m\\sin(\\omega t)$. Tìm câu sai?",
    options: [
      "$u_L(t) = L\\dfrac{di(t)}{dt} = L I_m\\dfrac{d(\\sin\\omega t)}{dt}$",
      "$L\\omega I_m = U_m$",
      "$u_L(t) = L\\omega I_m\\sin\\left(\\omega t - \\dfrac{\\pi}{2}\\right)$",
      "$X_L I = U_L;\\; X_L = \\omega L = 2\\pi f L$"
    ],
    answers: [2],
    explanation: "Đạo hàm của $\\sin(\\omega t)$ là $\\omega\\cos(\\omega t) = \\omega\\sin\\left(\\omega t + \\dfrac{\\pi}{2}\\right)$. Điện áp trên cuộn cảm thuần <strong>sớm pha</strong> $\\pi/2$ so với dòng điện, nên dấu trừ ở C là sai."
  },
  {
    id: 5, chapter: 1,
    question: "Cho $\\begin{cases} u(t) = 100\\sqrt{2}\\sin(314t + 80^\\circ)\\text{ (V)} \\\\ i(t) = 10\\sqrt{2}\\sin(314t - 10^\\circ)\\text{ (A)} \\end{cases}$. Tìm công suất tác dụng $P$ toàn mạch:",
    options: [
      "$308\\text{ W}$",
      "$616\\text{ W}$",
      "$1000\\text{ W}$",
      "$0\\text{ W}$"
    ],
    answers: [3],
    explanation: "Góc lệch pha $\\varphi = 80^\\circ - (-10^\\circ) = 90^\\circ \\Rightarrow P = UI\\cos 90^\\circ = 0\\text{ W}$."
  },
  {
    id: 6, chapter: 1,
    question: "Tìm $I$, biết $X_L = X_C = R = 20\\,\\Omega;\\; U = 200\\text{ V}$.",
    options: [
      "$10\\text{ A}$",
      "$15{,}4\\text{ A}$",
      "$\\dfrac{10}{\\sqrt{2}}\\text{ A}$",
      "$5{,}75\\text{ A}$"
    ],
    answers: [0],
    explanation: "Nhánh dưới mắc nối tiếp $X_L$ và $X_C$ có $X_L = X_C = 20\\,\\Omega \\Rightarrow Z_{\\text{nhánh}} = j20 - j20 = 0\\,\\Omega$ (ngắn mạch phần song song). Tổng trở toàn mạch chỉ còn $Z = R = 20\\,\\Omega \\Rightarrow I = \\dfrac{200}{20} = 10\\text{ A}$."
  },
  {
    id: 7, chapter: 4,
    question: "Cho động cơ không đồng bộ 3 pha rôto dây quấn $Y/\\Delta - 380/220\\text{V}$; $R_1 = 0{,}36\\,\\Omega$; $X_1 = 0{,}955\\,\\Omega$; $R_2' = 0{,}245\\,\\Omega$; $X_2' = 0{,}94\\,\\Omega$; $p = 2$; $f = 50\\text{ Hz}$; $U_1 = 380\\text{ V}$. Khi mở máy giảm điện áp đi $20\\%\\,U_{\\text{đm}}$ thì có thể mở được máy với $M_c$ lớn nhất bằng bao nhiêu?",
    options: [
      "$M_c < 36{,}6\\text{ Nm}$",
      "$M_c < 40\\text{ Nm}$",
      "$M_c < 56{,}6\\text{ Nm}$"
    ],
    answers: [0],
    explanation: "Lưới $380\\text{V}$ nên động cơ nối $Y$: $U_{1p} = 220\\text{V}$, giảm $20\\% \\Rightarrow U_{\\text{mở}} = 0{,}8\\times 220 = 176\\text{V}$; $\\omega_1 = \\dfrac{2\\pi f}{p} = 50\\pi\\text{ rad/s}$. Mômen mở máy $M_{\\text{mở}} = \\dfrac{3 U_{\\text{mở}}^2 R_2'}{\\omega_1[(R_1+R_2')^2+(X_1+X_2')^2]} \\approx 36{,}4\\text{ Nm}$. Để mở được máy cần $M_c < M_{\\text{mở}} \\approx 36{,}6\\text{ Nm}$."
  },
  {
    id: 8, chapter: 2,
    question: "Xác định $P, Q$ toàn mạch và dòng $I_1, I$. Biết $U_d = 380\\text{V}$, phụ tải 3 pha đối xứng có $P_1 = 35540\\text{W}, \\cos\\varphi_1 = 0{,}6$. Tải $Z_2$ có $P_2 = 10000\\text{W}$. Hệ số công suất toàn mạch $\\cos\\varphi = 0{,}9\\;(\\varphi > 0)$. Tìm câu đúng?",
    options: [
      "$P = 35540\\text{ W}$",
      "$I_1 = 100\\text{ A}$",
      "$Q = 22056\\text{ VAr}$",
      "$I = 125\\text{ A}$"
    ],
    answers: [2],
    explanation: "Tổng công suất tác dụng $P = P_1 + P_2 = 35540 + 10000 = 45540\\text{ W}$. Do $\\cos\\varphi = 0{,}9\\;(\\varphi > 0) \\Rightarrow \\tan\\varphi \\approx 0{,}4843 \\Rightarrow Q = P\\tan\\varphi = 45540\\times 0{,}4843 = 22056\\text{ VAr}$. (Còn $I_1 = 90\\text{A}, I = 76{,}9\\text{A}$)."
  },
  {
    id: 9, chapter: 3,
    question: "Tìm câu sai về máy điện tĩnh?",
    options: [
      "Các dây quấn không có chuyển động tương đối với nhau",
      "Máy điện tĩnh dùng để biến đổi thông số của điện năng",
      "Máy điện tĩnh dùng để biến đổi thông số của điện năng và đồng thời biến đổi dạng năng lượng (cơ năng sang điện năng hoặc ngược lại)"
    ],
    answers: [2],
    explanation: "Máy điện tĩnh (ví dụ máy biến áp) chỉ biến đổi thông số của điện năng ($U, I$), <strong>không</strong> biến đổi dạng năng lượng giữa cơ năng và điện năng (chức năng đó thuộc về máy điện quay)."
  },
  {
    id: 10, chapter: 3,
    question: "Mạch từ của máy điện thường được làm bằng thép kỹ thuật điện. Tìm câu sai?",
    options: [
      "Để giảm dòng điện không tải của máy",
      "Để liên hệ từ giữa các dây quấn tốt hơn",
      "Để tăng từ thông tải (tản) của máy"
    ],
    answers: [2],
    explanation: "Lõi thép kỹ thuật điện có độ từ thẩm lớn giúp dẫn từ thông chính tốt, tăng hỗ cảm, giảm dòng không tải và <strong>giảm</strong> từ thông tản — không phải để tăng từ thông tản."
  },
  {
    id: 11, chapter: 3,
    question: "Chỉ số các đồng hồ đo ở hình thay đổi như thế nào khi ta chuyển khóa $K$ từ $a$ sang $b$? Biết điện áp nguồn $U$ không đổi. Tìm câu sai?",
    options: [
      "$I_1$ tăng",
      "$I_2$ tăng",
      "Chỉ số W kế giảm",
      "$U_2$ tăng"
    ],
    answers: [2],
    explanation: "Chuyển $K$ từ $a \\to b$ làm giảm số vòng dây sơ cấp $W_1$, nên tỉ số $k = W_1/W_2$ giảm $\\Rightarrow U_2 = U_1/k$ tăng $\\Rightarrow I_2 = U_2/R_{\\text{pt}}$ tăng, $I_1$ tăng và công suất $P \\approx U_2^2/R_{\\text{pt}}$ (chỉ số W kế) phải <strong>tăng</strong>."
  },
  {
    id: 12, chapter: 3,
    question: "Dòng điện của máy biến áp tự ngẫu hình bên thay đổi như thế nào khi ta điều chỉnh tăng số vòng dây $W_2$? Biết điện áp nguồn $U_1$ không đổi. Tìm câu đúng?",
    options: [
      "$I_1, I_2$ cùng giảm",
      "$I_1$ giảm, $I_2$ tăng",
      "$I_1, I_2$ cùng tăng"
    ],
    answers: [2],
    explanation: "Tăng $W_2$ khi $U_1, W_1$ không đổi làm $U_2 = U_1\\dfrac{W_2}{W_1}$ tăng $\\Rightarrow I_2 = U_2/R$ tăng $\\Rightarrow I_1 = I_2\\dfrac{W_2}{W_1}$ cũng tăng."
  },
  {
    id: 13, chapter: 3,
    question: "Dây quấn sơ cấp máy biến áp ba pha đáng lẽ phải nối $\\Delta$ lại nối nhầm thành $Y$, dây quấn thứ cấp vẫn giữ nguyên. Hỏi dòng điện không tải $I_0$, điện áp thứ cấp $U_2$, tổn hao công suất $\\Delta P$ thay đổi như thế nào? Tìm câu đúng?",
    options: [
      "$I_0$ không thay đổi",
      "$U_2$ giảm $\\sqrt{3}$ lần",
      "$\\Delta P$ tăng",
      "$\\Delta P$ không đổi"
    ],
    answers: [1],
    explanation: "Đấu nhầm sơ cấp từ $\\Delta \\to Y$ làm điện áp đặt lên mỗi pha sơ cấp giảm $\\sqrt{3}$ lần $\\Rightarrow$ từ thông chính $\\Phi_m$ giảm $\\sqrt{3}$ lần $\\Rightarrow U_2$ giảm $\\sqrt{3}$ lần, $I_0$ và tổn hao sắt từ $\\Delta P_{st}$ đều giảm."
  },
  {
    id: 14, chapter: 2,
    question: "Xác định sự thay đổi của các dòng sau khi ngắt khóa $K$ (trên nhánh $BC$ của tải đối xứng $R$ nối $\\Delta$). Tìm các câu sai?",
    options: [
      "$I_A$ giảm",
      "$I_B$ tăng",
      "$I_C$ giảm",
      "$I$ không đổi"
    ],
    answers: [0, 1],
    explanation: "Khi ngắt $K$ trên nhánh $BC$: hai nhánh $AB$ và $AC$ vẫn nối trực tiếp với điện áp dây không đổi nên $I_{AB}, I_{AC} (=I)$ không đổi $\\Rightarrow \\dot{I}_A = \\dot{I}_{AB} - \\dot{I}_{CA}$ <strong>không đổi</strong> (A sai). Đồng thời $I_B$ và $I_C$ đều <strong>giảm</strong> từ $\\sqrt{3}I_p$ xuống $I_p$ (nên B \"$I_B$ tăng\" cũng sai; trong PDF gốc chỉ tô vàng A)."
  },
  {
    id: 15, chapter: 3,
    question: "Máy biến áp 1 pha $S_{\\text{đm}} = 2\\text{ kVA};\\; U_{1\\text{đm}} = 380\\text{ V};\\; U_{2\\text{đm}} = 27\\text{ V}$. Khi có tải $I_2 = I_{2\\text{đm}};\\; \\cos\\varphi = 0{,}8$ thì hiệu suất là $0{,}97$. Xác định $I_{1\\text{đm}}$, công suất của tải và tổn hao trong máy biến áp tương ứng với tải. Tìm câu sai?",
    options: [
      "$I_{1\\text{đm}} = 5{,}26\\text{ (A)}$",
      "$P_{\\text{tải}} = 1{,}6\\text{ (kW)}$",
      "$\\Delta P = 400\\text{ (W)}$"
    ],
    answers: [2],
    explanation: "$I_{1\\text{đm}} = \\dfrac{2000}{380} = 5{,}26\\text{ A}$; $P_{\\text{tải}} = S_{\\text{đm}}\\cos\\varphi = 2\\times 0{,}8 = 1{,}6\\text{ kW}$. Tổn hao $\\Delta P = P_{\\text{tải}}\\left(\\dfrac{1}{\\eta} - 1\\right) = 1600\\left(\\dfrac{1}{0{,}97} - 1\\right) \\approx 49{,}5\\text{ W} \\neq 400\\text{ W}$."
  },
  {
    id: 16, chapter: 2,
    question: "Xác định $P, Q$ toàn mạch và $Q_c$ của bộ tụ. Biết mạch 3 pha đối xứng, $U_d = 380\\text{ V};\\; I_1 = 100\\text{ A};\\; \\cos\\varphi_1 = 0{,}6$. Hệ số công suất toàn mạch $\\cos\\varphi = 0{,}8$ (điện cảm). Tìm câu đúng?",
    options: [
      "$P = 35490\\text{ W}$",
      "$Q = 29618\\text{ VAr}$",
      "$Q_c = -35310\\text{ VAr}$"
    ],
    answers: [1],
    explanation: "$P = \\sqrt{3}\\cdot 380\\cdot 100\\cdot 0{,}6 = 39491\\text{ W}$; $Q_1 = P\\tan\\varphi_1 = 52654\\text{ VAr}$; $Q = P\\tan\\varphi = 39491\\times 0{,}75 = 29618\\text{ VAr}$; $Q_c = Q - Q_1 = -23036\\text{ VAr}$. Chỉ có B đúng."
  },
  {
    id: 17, chapter: 4,
    question: "Động cơ không đồng bộ 3 pha có ký hiệu $Y/\\Delta - 380/220\\text{ V}$ (bản in ghi $\\Delta/Y - 380/220\\text{ V}$) làm việc với lưới điện $U_d = 220\\text{ V}$. Khi mở máy dây quấn stato được nối $Y$. Xác định dòng mở máy dây, dòng mở máy pha và mômen mở máy của động cơ. Tìm các câu sai?",
    options: [
      "Dòng mở máy pha giảm $\\sqrt{3}$ lần; dòng mở máy dây giảm $3$ lần",
      "Dòng mở máy pha giảm $3$ lần; mômen mở máy dây giảm $3$ lần",
      "Mômen mở máy pha giảm $\\sqrt{3}$ lần; dòng mở máy pha giảm $\\sqrt{3}$ lần",
      "Dòng mở máy dây giảm $3$ lần"
    ],
    answers: [1, 2],
    explanation: "Khi đổi từ $\\Delta$ sang $Y$ để mở máy: điện áp pha giảm $\\sqrt{3}$ lần $\\Rightarrow$ <strong>dòng mở máy pha giảm $\\sqrt{3}$ lần</strong>, <strong>dòng mở máy dây giảm $3$ lần</strong>, và <strong>mômen mở máy giảm $3$ lần</strong> ($M \\propto U_p^2$). Do đó cả B (nói dòng pha giảm 3 lần) và C (nói mômen giảm $\\sqrt{3}$ lần) đều là phát biểu sai (PDF gốc chỉ tô vàng C)."
  },
  {
    id: 18, chapter: 4,
    question: "Động cơ không đồng bộ 3 pha rôto dây quấn, mở máy bằng điện trở mở máy $r_m$ trong mạch rôto. Đặc tính cơ mở máy trình bày ở hình: 1) là đường đặc tính cơ tự nhiên; 2) và 3) là có điện trở mở máy. Tìm câu đúng?",
    options: [
      "$I_{\\text{mở}2} = I_{\\text{mở}3}$",
      "$I_{\\text{mở}2} > I_{\\text{mở}3};\\; r_{\\text{mở}2} < r_{\\text{mở}3}$",
      "$I_{\\text{mở}2} < I_{\\text{mở}3};\\; r_{\\text{mở}2} < r_{\\text{mở}3}$",
      "$I_{\\text{mở}2} > I_{\\text{mở}3};\\; r_{\\text{mở}2} > r_{\\text{mở}3}$"
    ],
    answers: [1],
    explanation: "Khi tăng điện trở phụ $r_m$ trong mạch rôto thì độ trượt tới hạn $s_{\\text{th}}$ tăng (đường đặc tính dốc xuống hơn) đồng thời dòng mở máy giảm. Đường 3 dốc hơn đường 2 nên $r_{\\text{mở}3} > r_{\\text{mở}2}$ và $I_{\\text{mở}2} > I_{\\text{mở}3}$."
  },
  {
    id: 19, chapter: 4,
    question: "Trong các biểu thức quan hệ sau đây giữa công suất điện từ $P_{\\text{đt}}$, mômen điện từ $M_{\\text{đt}}$, công suất cơ $P_{\\text{cơ}}$, tổn hao trong dây quấn rôto $\\Delta P_{\\text{đ}2}$ của động cơ không đồng bộ 3 pha (bỏ qua $\\Delta P_{st2}$). Tìm câu sai?",
    options: [
      "$P_{\\text{đt}} - P_{\\text{cơ}} = \\Delta P_{\\text{đ}2} = 3 I_2'^2 r_2'$",
      "$M_{\\text{đt}} \\omega_1 s = \\Delta P_{\\text{đ}2} = s P_{\\text{đt}}$",
      "$s P_{\\text{đt}} = P_{\\text{cơ}}$"
    ],
    answers: [2],
    explanation: "Công suất cơ là $P_{\\text{cơ}} = (1 - s)P_{\\text{đt}}$, còn $s P_{\\text{đt}} = \\Delta P_{\\text{đ}2}$ (tổn hao đồng trên dây quấn rôto). Do đó C sai."
  },
  {
    id: 20, chapter: 6,
    question: "Xác định điện trở mắc nối tiếp vào mạch phần ứng của động cơ một chiều kích từ song song để chuyển đặc tính tốc độ đường a) sang đường b). Điện trở phần ứng $r_u = 0{,}15\\,\\Omega$. Tìm câu đúng?",
    options: [
      "$0{,}25\\,\\Omega$",
      "$0{,}45\\,\\Omega$",
      "$0{,}64\\,\\Omega$",
      "$0{,}36\\,\\Omega$"
    ],
    answers: [1],
    explanation: "Từ đồ thị, tại $I = 40\\text{ A}$: độ sụt tốc đường a là $\\Delta n_a = 1000 - 900 = 100\\text{ v/p}$, đường b là $\\Delta n_b = 1000 - 600 = 400\\text{ v/p}$. Vì $\\Delta n \\propto R_{\\text{tổng}} \\Rightarrow \\dfrac{r_u + R_f}{r_u} = \\dfrac{400}{100} = 4 \\Rightarrow R_f = 3 r_u = 0{,}45\\,\\Omega$."
  },
  {
    id: 21, chapter: 6,
    question: "Máy phát điện 1 chiều kích từ song song có $P_{\\text{đm}} = 1\\text{ kW};\\; U_{\\text{đm}} = 200\\text{ V}$. Điện trở mạch kích từ $R_{kt} = 200\\,\\Omega$, điện trở mạch phần ứng $R_u = 1{,}5\\,\\Omega$. Tìm $E_u$?",
    options: [
      "$209\\text{ V}$",
      "$206\\text{ V}$",
      "$203\\text{ V}$",
      "$215\\text{ V}$"
    ],
    answers: [0],
    explanation: "$I_{\\text{đm}} = \\dfrac{P_{\\text{đm}}}{U_{\\text{đm}}} = \\dfrac{1000}{200} = 5\\text{ A}$; $I_{kt} = \\dfrac{U_{\\text{đm}}}{R_{kt}} = \\dfrac{200}{200} = 1\\text{ A}$; $I_u = I_{\\text{đm}} + I_{kt} = 6\\text{ A} \\Rightarrow E_u = U_{\\text{đm}} + I_u R_u = 200 + 6\\times 1{,}5 = 209\\text{ V}$."
  },
  {
    id: 22, chapter: 1,
    question: "Cho 1 nhánh như hình vẽ a) và b). Ở thời điểm $t$: $u > 0;\\; i > 0$. Tìm câu đúng?",
    options: [
      "Nhánh a phát công suất",
      "Nhánh b phát công suất",
      "Nhánh a nhận công suất"
    ],
    answers: [2],
    explanation: "Ở cả hai hình a) và b), chiều quy ước của $u$ và $i$ cùng chiều nhau (hướng vào nhánh). Khi $u > 0, i > 0$ thì công suất tức thời $p = u\\cdot i > 0$ nên nhánh <strong>nhận công suất</strong>."
  },
  {
    id: 23, chapter: 1,
    question: "Hỏi sự thay đổi của chỉ số các đồng hồ như thế nào khi $f$ tăng, biết $U = \\text{const}$? Tìm các câu sai?",
    options: [
      "Oát kế tăng",
      "Vôn kế giảm",
      "$I_2$ tăng",
      "$I_1$ giảm"
    ],
    answers: [1, 3],
    explanation: "Khi $f$ tăng: $X_C = \\dfrac{1}{2\\pi f C}$ giảm $\\Rightarrow I_2 = \\dfrac{U}{\\sqrt{R^2+X_C^2}}$ <strong>tăng</strong> (C đúng) $\\Rightarrow$ chỉ số Oát kế $P = I_2^2 R$ <strong>tăng</strong> (A đúng) và Vôn kế mắc song song $R$ đo $U_V = I_2 R$ cũng <strong>tăng</strong> (nên <strong>B sai</strong>). Đồng thời $I_1$ là dòng <strong>tổng</strong> ($\\dot{I}_1 = \\dot{I}_2 + \\dot{I}_3$, chỉ có $I_3 = U/X_L$ luôn giảm): khi $f$ tăng vượt quá tần số cộng hưởng song song thì $I_1$ <strong>tăng</strong> chứ không luôn giảm (nên <strong>D cũng sai</strong>; PDF gốc chỉ tô vàng B)."
  },
  {
    id: 24, chapter: 1,
    question: "Cho mạch điện RLC nối tiếp, biết đồ thị vectơ ($\\dot{I}$ sớm pha hơn $\\dot{U}$ một góc $\\alpha$). Tìm câu sai?",
    options: [
      "$\\vec{U} = \\vec{U}_R + \\vec{U}_L + \\vec{U}_C$",
      "$U_L < U_C$",
      "$U_L = U_C$",
      "$U_R < U$"
    ],
    answers: [2],
    explanation: "Vì $\\dot{I}$ sớm pha hơn $\\dot{U}$ góc $\\alpha > 0$ nên mạch có tính dung: $U_C > U_L$ và $U_R = U\\cos\\alpha < U$. Do đó $U_L = U_C$ là sai."
  },
  {
    id: 25, chapter: 1,
    question: "Cho mạch điện RLC nối tiếp, biết đồ thị vectơ ($\\dot{I}$ chậm pha hơn $\\dot{U}$ một góc $\\alpha$). Tìm câu sai?",
    options: [
      "$X_L > X_C$",
      "$U > U_R$",
      "$U_L > U_C$",
      "$X_L < X_C$"
    ],
    answers: [3],
    explanation: "Vì $\\dot{I}$ chậm pha sau $\\dot{U}$ nên mạch có tính cảm: $X_L > X_C,\\; U_L > U_C,\\; U > U_R$. Do đó $X_L < X_C$ là sai."
  },
  {
    id: 26, chapter: 3,
    question: "Để có sức điện động cảm ứng trong dây quấn. Tìm câu sai?",
    options: [
      "Cho thanh dẫn chuyển động trong từ trường không đổi",
      "Cho từ trường không đổi chuyển động cắt các thanh dẫn đứng yên",
      "Cho từ trường biến thiên xuyên qua các vòng dây đứng yên",
      "Cho từ trường không đổi chuyển động đồng bộ với thanh dẫn"
    ],
    answers: [3],
    explanation: "Nếu từ trường không đổi chuyển động <strong>đồng bộ</strong> (cùng vận tốc) với thanh dẫn thì vận tốc tương đối bằng 0, từ thông không biến thiên nên không sinh ra sđđ cảm ứng."
  },
  {
    id: 27, chapter: 1,
    question: "Tìm $I$, biết $X_L = X_C = 20\\,\\Omega;\\; R = 10\\,\\Omega;\\; U = 100\\text{ V}$.",
    options: [
      "$5\\text{ A}$",
      "$5\\sqrt{2}\\text{ A}$",
      "$10\\sqrt{2}\\text{ A}$",
      "$10\\text{ A}$"
    ],
    answers: [3],
    explanation: "Nhánh dưới $X_L - X_C = 20 - 20 = 0\\,\\Omega$ làm ngắn mạch nhánh song song $\\Rightarrow Z = R = 10\\,\\Omega \\Rightarrow I = \\dfrac{100}{10} = 10\\text{ A}$."
  },
  {
    id: 28, chapter: 1,
    noShuffleOptions: true,
    question: "Cho $i_1 = I_1\\sqrt{2}\\sin(\\omega t);\\; i_2 = I_2\\sqrt{2}\\sin\\left(\\omega t - \\dfrac{\\pi}{6}\\right)$. Biểu diễn $\\vec{I} = \\vec{I}_1 + \\vec{I}_2$ như các hình a), b), c). Tìm câu sai?",
    options: [
      "Hình a)",
      "Hình b)",
      "Hình c)"
    ],
    answers: [2],
    explanation: "Vì $i_2$ <strong>chậm pha</strong> hơn $i_1$ góc $\\pi/6$ nên vectơ $\\vec{I}_2$ phải quay theo chiều kim đồng hồ (hướng xuống) so với $\\vec{I}_1$. Hình c) vẽ $\\vec{I}_2$ hướng lên (sớm pha) nên sai."
  },
  {
    id: 29, chapter: 5,
    question: "Xác định tính chất của phản ứng phần ứng của máy điện đồng bộ theo hình vẽ. Tìm câu đúng?",
    options: [
      "Phản ứng phần ứng ngang trục",
      "Phản ứng phần ứng dọc trục trợ từ",
      "Phản ứng phần ứng dọc trục khử từ"
    ],
    answers: [2],
    explanation: "Dòng $\\dot{I}$ chậm pha $90^\\circ$ sau $\\dot{E}_0$ (hướng thẳng xuống, tải thuần cảm $L$) nên từ thông phần ứng ngược chiều từ trường kích từ chính $\\Rightarrow$ <strong>phản ứng phần ứng dọc trục khử từ</strong>."
  },
  {
    id: 30, chapter: 6,
    question: "Đối với máy điện một chiều. Tìm câu sai?",
    options: [
      "Dây quấn kích từ tạo nên từ trường chính",
      "Dây quấn cực từ phụ được mắc nối tiếp với dây quấn phần ứng",
      "Cực từ phụ có tác dụng hạn chế tia lửa điện giữa chổi than và vành góp",
      "Dây quấn phần ứng có tác dụng bù phản ứng phần ứng"
    ],
    answers: [3],
    explanation: "Dây quấn phần ứng sinh ra sđđ và mômen điện từ (cũng chính là nguyên nhân gây phản ứng phần ứng). Để bù phản ứng phần ứng phải dùng <strong>dây quấn bù</strong> đặt ở mặt cực chính, không phải dây quấn phần ứng."
  },
  {
    id: 31, chapter: 6,
    question: "Động cơ 1 chiều có $P_{\\text{đm}} = 1\\text{ kW};\\; U_{\\text{đm}} = 200\\text{ V};\\; \\eta_{\\text{đm}} = 0{,}8$. Tìm dòng điện định mức?",
    options: [
      "$7{,}55\\text{ A}$",
      "$6{,}25\\text{ A}$",
      "$5{,}75\\text{ A}$"
    ],
    answers: [1],
    explanation: "Công suất điện tiêu thụ $P_1 = \\dfrac{P_{\\text{đm}}}{\\eta_{\\text{đm}}} = \\dfrac{1000}{0{,}8} = 1250\\text{ W} \\Rightarrow I_{\\text{đm}} = \\dfrac{P_1}{U_{\\text{đm}}} = \\dfrac{1250}{200} = 6{,}25\\text{ A}$."
  },
  {
    id: 32, chapter: 1,
    question: "Xác định dòng điện $I_2, I$, công suất toàn mạch $Q, S$ ở hình bên. Biết $I_1 = 10\\text{ A};\\; R_1 = R_2 = X_1 = X_2 = X_C = 5\\,\\Omega$. Tìm câu sai?",
    options: [
      "$I_2 = 10\\text{ A}$",
      "$I = 14{,}1\\text{ A}$",
      "$Q = -1000\\text{ VAr}$",
      "$S = 2000\\text{ VA}$"
    ],
    answers: [3],
    explanation: "$|Z_1| = |5+5j| = 5\\sqrt{2} = |Z_2| = |5-5j| \\Rightarrow I_2 = I_1 = 10\\text{ A}$. Hai dòng lệch nhau $90^\\circ$ nên $I = \\sqrt{10^2 + 10^2} = 14{,}14\\text{ A}$. $P = 10^2\\cdot 5 + 10^2\\cdot 5 = 1000\\text{ W}$; $Q = 10^2\\cdot 5 - 10^2\\cdot 5 - (10\\sqrt{2})^2\\cdot 5 = -1000\\text{ VAr} \\Rightarrow S = \\sqrt{P^2+Q^2} = 1414\\text{ VA} \\neq 2000\\text{ VA}$."
  },
  {
    id: 33, chapter: 1,
    question: "Xác định $R$ và $X_C$. Biết $P = 90\\text{ W};\\; I = 5\\text{ A};\\; I_2 = 4\\text{ A}$. Tìm câu đúng?",
    options: [
      "$R = 90\\,\\Omega;\\; X_C = 22{,}5\\,\\Omega$",
      "$R = 7{,}5\\,\\Omega;\\; X_C = 10\\,\\Omega$",
      "$R = 10\\,\\Omega;\\; X_C = 7{,}5\\,\\Omega$",
      "$R = 22{,}5\\,\\Omega;\\; X_C = 90\\,\\Omega$"
    ],
    answers: [2],
    explanation: "$I_1 \\perp I_2 \\Rightarrow I_1 = \\sqrt{I^2 - I_2^2} = \\sqrt{5^2 - 4^2} = 3\\text{ A}$. Từ $P = I_1^2 R \\Rightarrow R = \\dfrac{90}{9} = 10\\,\\Omega \\Rightarrow U = I_1 R = 30\\text{ V} \\Rightarrow X_C = \\dfrac{U}{I_2} = \\dfrac{30}{4} = 7{,}5\\,\\Omega$."
  },
  {
    id: 34, chapter: 1,
    question: "Cho mạch điện $X_C \\parallel X_L$. Khi $U = 100\\text{ V};\\; f = 50\\text{ Hz}$ thì $Q_L = 200\\text{ VAr};\\; Q_C = -400\\text{ VAr}$. Xác định $Q_L$ và $Q_C$ khi $U = 200\\text{ V};\\; f = 100\\text{ Hz}$. Tìm câu đúng?",
    options: [
      "$Q_L = 400\\text{ VAr};\\; Q_C = -3200\\text{ VAr}$",
      "$Q_L = 800\\text{ VAr};\\; Q_C = -800\\text{ VAr}$",
      "$Q_L = 100\\text{ VAr};\\; Q_C = -800\\text{ VAr}$"
    ],
    answers: [0],
    explanation: "$Q_L = \\dfrac{U^2}{2\\pi f L}$: $U$ tăng 2, $f$ tăng 2 $\\Rightarrow Q_L$ tăng $\\dfrac{2^2}{2} = 2$ lần $= 400\\text{ VAr}$. $Q_C = -U^2\\cdot 2\\pi f C$: $U$ tăng 2, $f$ tăng 2 $\\Rightarrow Q_C$ tăng $2^2\\times 2 = 8$ lần $= -3200\\text{ VAr}$."
  },
  {
    id: 35, chapter: 1,
    question: "Giải mạch điện bằng phương pháp dòng điện nhánh. Biết $R = 10\\,\\Omega;\\; R_1 = 9\\,\\Omega;\\; R_2 = 4\\,\\Omega;\\; X_L = 8\\,\\Omega;\\; X_C = 12\\,\\Omega;\\; U = 100\\text{ V}$. Tìm câu sai?",
    options: [
      "$\\dot{I} - \\dot{I}_1 - \\dot{I}_2 = 0$",
      "$10\\dot{I} + (4 - 12j)\\dot{I}_2 = -100$",
      "$10\\dot{I} + (9 + 8j)\\dot{I}_1 = 100$"
    ],
    answers: [1],
    explanation: "Áp dụng KVL cho vòng ngoài chứa $R$ và nhánh $2$ ($R_2, X_C$) cùng chiều nguồn $U$: $10\\dot{I} + (4 - 12j)\\dot{I}_2 = +100$ (không phải $-100$)."
  },
  {
    id: 36, chapter: 5,
    question: "Một máy phát đồng bộ có $p$ đôi cực, tốc độ từ trường quay $n_1$. Xác định tốc độ rôto $n$. Tìm câu đúng?",
    options: [
      "$n = \\dfrac{n_1}{p}$",
      "$n = p\\cdot n_1$",
      "$n = n_1$",
      "$n$ thay đổi phụ thuộc vào tải ($f = \\text{const}$)"
    ],
    answers: [2],
    explanation: "Ở máy điện đồng bộ, rôto luôn quay đúng bằng tốc độ từ trường quay stato: $n = n_1 = \\dfrac{60f}{p}$."
  },
  {
    id: 37, chapter: 5,
    question: "Xác định tính chất của phản ứng phần ứng của máy điện đồng bộ theo hình vẽ. Tìm câu đúng?",
    options: [
      "Phản ứng phần ứng dọc trục khử từ",
      "Phản ứng phần ứng ngang trục",
      "Phản ứng phần ứng dọc trục trợ từ"
    ],
    answers: [2],
    explanation: "Dòng $\\dot{I}$ sớm pha $90^\\circ$ so với $\\dot{E}_0$ (hướng thẳng lên, tải thuần dung $C$) $\\Rightarrow$ <strong>phản ứng phần ứng dọc trục trợ từ</strong>."
  },
  {
    id: 38, chapter: 3,
    question: "Có 3 máy biến áp 1 pha giống nhau có thông số $S_{\\text{đm}} = 100\\text{ kVA};\\; U_{1\\text{đm}} = 10000\\text{ V};\\; U_{2\\text{đm}} = 400\\text{ V};\\; P_n = 1050\\text{ W}$ (bản in ghi $P_0$); $u_n = 4\\%$. Ghép thành tổ MBA 3 pha nối $\\Delta/Y$. Tìm $R_1, X_1, R_2', X_2'$ của máy biến áp, biết $R_1 = R_2';\\; X_1 = X_2'$. Tìm câu đúng?",
    options: [
      "$R_1 = R_2' = 9{,}1\\,\\Omega;\\; X_1 = X_2' = 33{,}4\\,\\Omega$",
      "$R_1 = R_2' = 5{,}25\\,\\Omega;\\; X_1 = X_2' = 19{,}3\\,\\Omega$",
      "$R_1 = R_2' = 3{,}03\\,\\Omega;\\; X_1 = X_2' = 11{,}14\\,\\Omega$",
      "$R_1 = R_2' = 5{,}25\\,\\Omega;\\; X_1 = X_2' = 33{,}4\\,\\Omega$"
    ],
    answers: [1],
    explanation: "Với mỗi MBA 1 pha: $I_{1\\text{đm}} = \\dfrac{100000}{10000} = 10\\text{ A}$; $Z_n = 0{,}04\\times\\dfrac{10000}{10} = 40\\,\\Omega$; $R_n = \\dfrac{1050}{10^2} = 10{,}5\\,\\Omega \\Rightarrow R_1 = R_2' = 5{,}25\\,\\Omega$; $X_n = \\sqrt{40^2 - 10{,}5^2} = 38{,}6\\,\\Omega \\Rightarrow X_1 = X_2' = 19{,}3\\,\\Omega$."
  },
  {
    id: 39, chapter: 4,
    question: "Động cơ không đồng bộ 3 pha rôto lồng sóc có $P_{\\text{đm}} = 22\\text{ kW};\\; Y/\\Delta - 380/220\\text{ V};\\; \\cos\\varphi = 0{,}91;\\; \\eta = 0{,}91;\\; n = 1461\\text{ v/p};\\; p = 2;\\; f = 50\\text{ Hz};\\; I_{\\text{đm}} = 40{,}36\\text{ A};\\; I_{\\text{mở}}/I_{\\text{đm}} = 2;\\; M_{\\text{mở}}/M_{\\text{đm}} = 1{,}2;\\; U_d = 380\\text{ V}$. Tìm $I_{\\text{mở}}, M_{\\text{mở}}$ khi điện áp giảm $5\\%\\,U_{\\text{đm}}$; Tính $M_{\\max}$ khi $U_{\\text{đc}} = U_{\\text{đm}}$. Tìm câu sai?",
    options: [
      "$I_{\\text{mở}} = 268{,}4\\text{ A}$",
      "$M_{\\text{mở}} = 155{,}7\\text{ Nm}$",
      "$M_{\\max} = 259{,}5\\text{ Nm}$"
    ],
    answers: [0],
    explanation: "$M_{\\text{đm}} = \\dfrac{9550\\times 22}{1461} = 143{,}8\\text{ Nm} \\Rightarrow M_{\\text{mở}} = 1{,}2\\times 143{,}8\\times 0{,}95^2 = 155{,}7\\text{ Nm}$ (B đúng); với hệ số quá tải mômen chuẩn $M_{\\max}/M_{\\text{đm}} = 1{,}8$ thì $M_{\\max} \\approx 259\\text{ Nm}$ (C đúng). Còn với tỉ số đề cho $I_{\\text{mở}}/I_{\\text{đm}} = 2$ thì $I_{\\text{mở}} = 2\\times 40{,}36\\times 0{,}95 = 76{,}7\\text{ A} \\neq 268{,}4\\text{ A}$ (A sai)."
  },
  {
    id: 40, chapter: 5,
    question: "Xác định tính chất phản ứng phần ứng của máy điện đồng bộ theo hình vẽ. Tìm câu đúng?",
    options: [
      "Phản ứng phần ứng chỉ có thành phần ngang",
      "Phản ứng phần ứng gồm thành phần ngang trục và thành phần dọc trục khử từ",
      "Phản ứng phần ứng gồm thành phần ngang trục và thành phần dọc trục trợ từ"
    ],
    answers: [2],
    explanation: "Vectơ dòng $\\dot{I}$ nằm ở góc phần tư thứ I (sớm pha góc nhọn so với $\\dot{E}_0$, tải $R-C$), phân tích được thành hai thành phần: cùng chiều $\\dot{E}_0$ (ngang trục) và hướng lên (dọc trục trợ từ)."
  },
  {
    id: 41, chapter: 5,
    question: "Một máy điện đồng bộ cực ẩn, bỏ qua điện trở phần ứng, có đồ thị vectơ như hình vẽ. Máy đồng bộ đang làm việc ở chế độ nào? Tìm câu đúng?",
    options: [
      "Chế độ máy phát quá kích từ",
      "Chế độ động cơ quá kích từ",
      "Chế độ động cơ thiếu kích từ"
    ],
    answers: [1],
    explanation: "Trên đồ thị, $\\dot{E}_0$ chậm pha sau $\\dot{U}$ ($\\theta < 0$) nên máy làm việc ở chế độ <strong>động cơ</strong>; đồng thời $E_0 > U$ và dòng $\\dot{I}$ sớm pha hơn $\\dot{U}$ nên là <strong>quá kích từ</strong>."
  },
  {
    id: 42, chapter: 5,
    question: "Một máy điện đồng bộ cực ẩn, bỏ qua điện trở phần ứng có đồ thị như hình. Máy đồng bộ đang làm việc ở chế độ nào? Tìm câu đúng?",
    options: [
      "Chế độ máy phát thiếu kích từ",
      "Chế độ động cơ thiếu kích từ",
      "Chế độ động cơ quá kích từ"
    ],
    answers: [1],
    explanation: "$\\dot{E}_0$ chậm pha sau $\\dot{U}$ (động cơ), độ lớn $E_0 < U$ và $\\dot{I}$ chậm pha sau $\\dot{U}$ $\\Rightarrow$ <strong>chế độ động cơ thiếu kích từ</strong>."
  },
  {
    id: 43, chapter: 5,
    question: "Máy điện đồng bộ cực ẩn, bỏ qua điện trở phần ứng, có đồ thị như hình. Máy đang làm việc ở chế độ nào? Tìm câu đúng?",
    options: [
      "Chế độ máy phát với $\\cos\\varphi = 1$",
      "Chế độ động cơ với $\\cos\\varphi = 1$",
      "Chế độ động cơ tiêu thụ công suất $Q$ của mạch điện"
    ],
    answers: [1],
    explanation: "$\\dot{E}_0$ chậm pha sau $\\dot{U}$ (chế độ động cơ) và $\\dot{I}$ cùng pha với $\\dot{U}$ ($\\varphi = 0 \\Rightarrow \\cos\\varphi = 1$, $Q = 0$)."
  },
  {
    id: 44, chapter: 5,
    question: "Đường đặc tính ngoài $U(I)$ của máy phát đồng bộ cho ở hình. Tìm câu đúng?",
    options: [
      "Đường 3 khi tải thuần trở $R$",
      "Đường 2 khi tải thuần cảm $L$",
      "Đường 1 khi tải thuần dung $C$"
    ],
    answers: [1],
    explanation: "Tải thuần dung $C$ (trợ từ) làm $U$ tăng theo $I$ (đường 3); tải thuần trở $R$ làm $U$ giảm nhẹ (đường 1); tải thuần cảm $L$ (khử từ) làm $U$ giảm mạnh nhất (đường 2)."
  },
  {
    id: 45, chapter: 2,
    question: "Tìm số chỉ Oát kế trong mạch 3 pha 4 dây đối xứng. Biết $U_d = 220\\text{ V};\\; Z = 20 + 20j\\,\\Omega$. Tìm câu đúng?",
    options: [
      "$1860\\text{ W}$",
      "$1210\\text{ W}$",
      "$2407\\text{ W}$",
      "$403\\text{ W}$"
    ],
    answers: [3],
    explanation: "Oát kế đo công suất tác dụng của 1 pha $A$: $U_p = \\dfrac{220}{\\sqrt{3}} \\approx 127{,}02\\text{ V}$; $|Z| = 20\\sqrt{2}\\,\\Omega \\Rightarrow P_W = I_p^2 R = \\dfrac{U_p^2}{|Z|^2}R = \\dfrac{220^2/3}{800}\\times 20 = 403{,}3\\text{ W}$."
  },
  {
    id: 46, chapter: 1,
    noShuffleOptions: true,
    question: "Một nhánh có tổng trở phức $Z = 10\\,e^{-j36,9^\\circ}\\,\\Omega$; $R_1 = 10\\,\\Omega;\\; X_{L1} = 10\\,\\Omega;\\; R_2 = R_3 = 8\\,\\Omega;\\; X_C = X_{L2} = 6\\,\\Omega$. Tìm sơ đồ đúng?",
    options: [
      "Sơ đồ a) ($R_1$)",
      "Sơ đồ b) ($X_{L1}$)",
      "Sơ đồ c) ($R_2$ nối tiếp $X_C$)",
      "Sơ đồ d) ($R_3$ nối tiếp $X_{L2}$)"
    ],
    answers: [2],
    explanation: "$Z = 10(\\cos 36{,}9^\\circ - j\\sin 36{,}9^\\circ) = 8 - 6j\\,\\Omega$, tương ứng điện trở $R_2 = 8\\,\\Omega$ mắc nối tiếp điện dung $X_C = 6\\,\\Omega$ (sơ đồ c)."
  },
  {
    id: 47, chapter: 5,
    question: "Dòng điện trong dây quấn rôto của máy điện đồng bộ là dòng điện gì? Tìm câu đúng?",
    options: [
      "Dòng điện xoay chiều có cùng tần số với dòng điện stato",
      "Dòng điện xoay chiều có tần số nhỏ hơn tần số dòng điện stato",
      "Dòng điện 1 chiều",
      "Dòng điện cảm ứng có tần số $f_2 = s\\cdot f$"
    ],
    answers: [2],
    explanation: "Dây quấn rôto (phần cảm) của máy điện đồng bộ được cấp nguồn kích từ bằng <strong>dòng điện một chiều (DC)</strong>."
  },
  {
    id: 48, chapter: 5,
    question: "Ưu điểm của động cơ đồng bộ so với động cơ không đồng bộ rôto lồng sóc. Tìm câu sai?",
    options: [
      "Có thể điều chỉnh dòng điện kích từ để nâng cao $\\cos\\varphi$ cho mạng điện",
      "Có thể điều chỉnh dòng điện kích từ để cung cấp công suất phản kháng cho mạng điện",
      "Có thể điều chỉnh dòng điện kích từ để điều chỉnh tốc độ quay trong phạm vi rộng"
    ],
    answers: [2],
    explanation: "Tốc độ động cơ đồng bộ luôn cứng $n = 60f/p$, chỉ phụ thuộc tần số $f$ và số đôi cực $p$, <strong>không thể</strong> điều chỉnh bằng dòng điện kích từ."
  },
  {
    id: 49, chapter: 1,
    question: "Cho 1 nhánh gồm 2 nguồn sđđ như hình vẽ ($e_1$ sang phải, $e_2$ sang trái, $u$ sang phải). Tìm câu đúng?",
    options: [
      "$u = e_1 + e_2$",
      "$u = e_1 - e_2$",
      "$u = e_2 - e_1$",
      "$u = e_1 - e_2 - i$"
    ],
    answers: [2],
    explanation: "Đi dọc theo chiều điện áp $u$ từ trái sang phải (trừ nguồn cùng chiều, cộng nguồn ngược chiều): $u = -e_1 + e_2 = e_2 - e_1$."
  },
  {
    id: 50, chapter: 1,
    question: "Hiện tượng năng lượng của các phần tử lý tưởng $R, L, C$ được phát biểu như sau. Tìm câu đúng?",
    options: [
      "Điện trở $R$ tích lũy điện năng",
      "Điện cảm $L$ nhận điện năng tích lũy thành năng lượng từ trường",
      "Điện dung $C$ nhận điện năng và biến thành nhiệt năng",
      "Điện trở $R$ vừa tích lũy điện năng vừa biến đổi thành nhiệt năng"
    ],
    answers: [1],
    explanation: "Điện trở $R$ chỉ tiêu tán điện năng thành nhiệt năng; điện dung $C$ tích lũy năng lượng điện trường; điện cảm $L$ tích lũy năng lượng từ trường."
  },
  {
    id: 51, chapter: 1,
    question: "Tải $R, L$ có $\\cos\\varphi = 0{,}866;\\; U = 380\\text{ V};\\; I = 24\\text{ A};\\; f = 50\\text{ Hz}$. Tìm $C$ của bộ tụ bù để nâng cao $\\cos\\varphi = 1$. Tìm câu đúng?",
    options: [
      "$C = 50\\,\\mu\\text{F}$",
      "$C = 150\\,\\mu\\text{F}$",
      "$C = 100\\,\\mu\\text{F}$",
      "$C = 200\\,\\mu\\text{F}$"
    ],
    answers: [2],
    explanation: "$\\cos\\varphi = 0{,}866 \\Rightarrow \\sin\\varphi = 0{,}5$. Công suất phản kháng cần bù $Q_C = U I\\sin\\varphi = 380\\times 24\\times 0{,}5 = 4560\\text{ VAr} \\Rightarrow C = \\dfrac{Q_C}{2\\pi f U^2} = \\dfrac{4560}{314{,}16\\times 380^2} \\approx 100{,}5\\,\\mu\\text{F}$."
  },
  {
    id: 52, chapter: 1,
    question: "Cho mạch điện RLC nối tiếp. Điện áp trên các phần tử sẽ thay đổi như thế nào nếu $R$ không đổi, tần số $f$ trong mạch tăng và dòng điện $I$ không đổi? Tìm câu đúng?",
    options: [
      "$U_R$ không đổi, $U_L$ tăng, $U_C$ giảm",
      "$U_R$ không đổi, $U_L$ giảm, $U_C$ tăng",
      "$U_R$ giảm, $U_L$ tăng, $U_C$ không đổi",
      "$U_R$ tăng, $U_L$ không đổi, $U_C$ giảm"
    ],
    answers: [0],
    explanation: "Khi $I = \\text{const}$ và $f$ tăng: $U_R = I R$ không đổi; $U_L = I\\cdot 2\\pi f L$ tăng; $U_C = \\dfrac{I}{2\\pi f C}$ giảm."
  },
  {
    id: 53, chapter: 2,
    question: "Tìm sự thay đổi của các dòng sau khi đóng khóa $K$ (nối $X_C$ song song $X_L$ ở pha $A$ của mạch 3 pha 4 dây). Biết $X_L = X_C$. Tìm câu sai?",
    options: [
      "$I_A$ giảm",
      "$I_B$ không đổi",
      "$I_C$ không đổi",
      "$I_N$ tăng"
    ],
    answers: [0],
    explanation: "<em>Lưu ý theo đáp án PDF gốc chọn A</em> (thực tế khi đóng $K$ nối song song $X_C = X_L$ vào pha $A$, xảy ra cộng hưởng dòng điện khiến $I_A$ giảm về $0$, $I_B, I_C$ không đổi, $I_N$ tăng từ $0$ lên $I_p$ — bản in PDF nhiều khả năng gõ nhầm từ \"tăng\" thành \"giảm\" ở phương án A)."
  },
  {
    id: 54, chapter: 6,
    question: "Động cơ điện 1 chiều có $P_{\\text{đm}} = 8\\text{ kW};\\; U_{\\text{đm}} = 200\\text{ V};\\; \\eta_{\\text{đm}} = 0{,}8;\\; n_{\\text{đm}} = 1500\\text{ vòng/phút}$. Tính mômen định mức và công suất điện động cơ tiêu thụ. Tìm câu đúng?",
    options: [
      "$10\\text{ kW};\\; 63{,}7\\text{ Nm}$",
      "$11{,}5\\text{ kW};\\; 52{,}5\\text{ Nm}$",
      "$6{,}4\\text{ kW};\\; 45{,}5\\text{ Nm}$",
      "$10\\text{ kW};\\; 65\\text{ Nm}$"
    ],
    answers: [0],
    explanation: "Công suất điện tiêu thụ $P_1 = \\dfrac{P_{\\text{đm}}}{\\eta_{\\text{đm}}} = \\dfrac{8}{0{,}8} = 10\\text{ kW}$. (Trong câu này bộ đề tính mômen theo $P_1$: $M = \\dfrac{9550\\times 10}{1500} = 63{,}7\\text{ Nm}$; lưu ý mômen trục chuẩn theo $P_{\\text{đm}}$ là $50{,}9\\text{ Nm}$)."
  },
  {
    id: 55, chapter: 6,
    question: "Động cơ 1 chiều kích từ nối tiếp có $U_{\\text{đm}} = 220\\text{ V};\\; I_{\\text{đm}} = 25\\text{ A}$. Điện trở phần ứng và mạch kích từ nối tiếp là $0{,}15\\,\\Omega$. Tìm điện trở mở máy để $I_{\\text{mở}} = 1{,}5\\,I_{\\text{đm}}$. Tìm câu đúng?",
    options: [
      "$4{,}1\\,\\Omega$",
      "$5{,}7\\,\\Omega$",
      "$3{,}2\\,\\Omega$",
      "$4{,}2\\,\\Omega$"
    ],
    answers: [1],
    explanation: "$I_{\\text{mở}} = 1{,}5\\times 25 = 37{,}5\\text{ A}$. Khi mở máy $E_u = 0 \\Rightarrow R_m = \\dfrac{U_{\\text{đm}}}{I_{\\text{mở}}} - (R_u + R_{kt}) = \\dfrac{220}{37{,}5} - 0{,}15 = 5{,}72\\,\\Omega \\approx 5{,}7\\,\\Omega$."
  },
  {
    id: 56, chapter: 4,
    question: "Xác định dòng định mức pha của động cơ không đồng bộ 3 pha có: $P_{\\text{đm}} = 10\\text{ kW};\\; Y/\\Delta - 380/220\\text{ V};\\; \\eta_{\\text{đm}} = 0{,}75;\\; \\cos\\varphi_{\\text{đm}} = 0{,}84$. Tìm câu đúng?",
    options: [
      "$36\\text{ A}$",
      "$40\\text{ A}$",
      "$24\\text{ A}$",
      "$46\\text{ A}$"
    ],
    answers: [2],
    explanation: "Ở chế độ đấu $Y$ ($U_d = 380\\text{ V}$), dòng pha bằng dòng dây: $I_p = I_{dY} = \\dfrac{P_{\\text{đm}}}{\\sqrt{3}\\,U_d\\,\\eta_{\\text{đm}}\\cos\\varphi_{\\text{đm}}} = \\dfrac{10000}{\\sqrt{3}\\times 380\\times 0{,}75\\times 0{,}84} = 24{,}1\\text{ A} \\approx 24\\text{ A}$."
  },
  {
    id: 57, chapter: 1,
    question: "Xác định công suất $P, Q_L, Q_C$ và dòng điện $I$. Biết $u = 220\\sqrt{2}\\sin(\\omega t);\\; i_1 = 22\\sqrt{2}\\sin(\\omega t - 45^\\circ);\\; \\cos\\varphi_{\\text{tm}} = 1$. Tìm câu sai?",
    options: [
      "$P = 3422\\text{ W}$",
      "$Q_L = 3422\\text{ VAr}$",
      "$Q_C = -3422\\text{ VAr}$",
      "$I = 22\\text{ A}$"
    ],
    answers: [3],
    explanation: "$P = 220\\times 22\\times\\cos 45^\\circ = 3422\\text{ W}$; $Q_L = 220\\times 22\\times\\sin 45^\\circ = 3422\\text{ VAr}$; để $\\cos\\varphi_{\\text{tm}} = 1$ thì $Q_C = -Q_L = -3422\\text{ VAr}$. Khi đó $I = \\dfrac{P}{U} = \\dfrac{3422}{220} = 15{,}56\\text{ A} \\neq 22\\text{ A}$."
  },
  {
    id: 58, chapter: 2,
    question: "Tìm sự thay đổi của các dòng khi đóng khóa $K$ (nối $X_C$ song song $R$ ở pha $A$ của mạch 3 pha 4 dây thuần trở). Tìm câu sai?",
    options: [
      "$I_A$ tăng",
      "$I_B$ không đổi",
      "$I_C$ không đổi",
      "$I_N$ không đổi"
    ],
    answers: [3],
    explanation: "Ban đầu 3 pha đối xứng nên $I_N = 0$. Khi đóng $K$, nhánh pha $A$ có thêm dòng qua tụ $X_C$ nên $I_A = \\sqrt{I_R^2 + I_C^2}$ tăng, $I_B, I_C$ không đổi (nhờ dây trung tính $N$), còn $I_N$ tăng từ $0$ lên $I_C$. Do đó \"$I_N$ không đổi\" là sai."
  },
  {
    id: 59, chapter: 4,
    question: "Đường 2) trên hình bên vẽ đặc tính cơ tự nhiên của động cơ không đồng bộ 3 pha. Hãy chỉ ra đặc tính cơ của động cơ khi thêm điện trở phụ vào mạch rôto. Tìm câu đúng?",
    options: [
      "Đặc tính số 1)",
      "Đặc tính số 3)",
      "Đặc tính số 4)"
    ],
    answers: [1],
    explanation: "Thêm điện trở phụ vào mạch rôto giữ nguyên mômen cực đại $M_{\\max}$ nhưng làm tăng độ trượt tới hạn $s_{\\text{th}}$ (tốc độ giảm sâu hơn). Trên hình, đường 3) có cùng $M_{\\max}$ với đường 2) nhưng thấp hơn."
  },
  {
    id: 60, chapter: 3,
    question: "Hình bên vẽ đặc tính hiệu suất 1 máy biến áp ứng với hệ số công suất khác nhau của tải. Tìm quan hệ các hệ số công suất tương ứng với các đường cong $a, b, c$. Tìm câu đúng?",
    options: [
      "$\\cos\\varphi_a = \\cos\\varphi_b = \\cos\\varphi_c$",
      "$\\cos\\varphi_c > \\cos\\varphi_b > \\cos\\varphi_a$",
      "$\\cos\\varphi_a > \\cos\\varphi_b > \\cos\\varphi_c$"
    ],
    answers: [2],
    explanation: "Hiệu suất MBA $\\eta = \\dfrac{\\beta S_{\\text{đm}}\\cos\\varphi}{\\beta S_{\\text{đm}}\\cos\\varphi + P_0 + \\beta^2 P_n}$ tăng khi $\\cos\\varphi$ tăng. Vì $\\eta_a > \\eta_b > \\eta_c$ nên $\\cos\\varphi_a > \\cos\\varphi_b > \\cos\\varphi_c$."
  },
  {
    id: 61, chapter: 2,
    question: "Cho mạch 3 pha đối xứng gồm tải hình sao $R$ song song tải tam giác $R$. Xác định dòng điện dây $I_d$. Biết $U_d = 220\\text{ V}$. Tìm câu đúng?",
    options: [
      "$\\dfrac{2\\cdot 220}{\\sqrt{3}\\,R}$",
      "$\\dfrac{220}{R} + \\dfrac{220}{2R\\sqrt{3}}$",
      "$\\dfrac{220}{R\\sqrt{3}} + \\dfrac{220\\sqrt{3}}{R}$",
      "$\\dfrac{220}{2R\\sqrt{3}}$"
    ],
    answers: [2],
    explanation: "Cả hai tải đều thuần trở (dòng cùng pha): tải $Y$ có $I_{dY} = \\dfrac{U_p}{R} = \\dfrac{220}{R\\sqrt{3}}$; tải $\\Delta$ có $I_{d\\Delta} = \\sqrt{3}\\dfrac{U_d}{R} = \\dfrac{220\\sqrt{3}}{R}$. Cộng đại số được $I_d = \\dfrac{220}{R\\sqrt{3}} + \\dfrac{220\\sqrt{3}}{R}$."
  },
  {
    id: 62, chapter: 2,
    question: "Nêu sự thay đổi của các dòng trong mạch 3 pha 4 dây thuần trở khi ngắt khóa $K$ trên dây pha $A$. Tìm câu sai?",
    options: [
      "$I_B$ không đổi",
      "$I_C$ không đổi",
      "$I_N$ giảm",
      "$I_N$ tăng"
    ],
    answers: [2],
    explanation: "Ban đầu mạch đối xứng 3 pha 4 dây nên $I_N = 0$. Khi ngắt pha $A$, $I_B$ và $I_C$ không đổi (nhờ dây trung tính $N$), còn $I_N = |\\dot{I}_B + \\dot{I}_C| = I_p > 0$ tức $I_N$ <strong>tăng</strong>. Vậy C \"$I_N$ giảm\" là câu sai (<em>lưu ý: PDF gốc tô nhầm vàng vào D</em>)."
  },
  {
    id: 63, chapter: 2,
    question: "Cho mạch 3 pha đối xứng. Xác định $I_3, P, Q, \\cos\\varphi_{\\text{tm}}$. Biết $Z_1 = (6 + 6j)\\,\\Omega;\\; I_1 = 26\\text{ A};\\; Z_2 = (4 - 12j)\\,\\Omega;\\; I_2 = 30\\text{ A}$. Tìm câu sai?",
    options: [
      "$I_3 = 52\\text{ A}$",
      "$P = 22970\\text{ W}$",
      "$Q = 44568\\text{ VAr}$",
      "$\\cos\\varphi_{\\text{tm}} = 0{,}75$"
    ],
    answers: [2],
    explanation: "$I_3 = \\sqrt{3}I_2 = 30\\sqrt{3} \\approx 52\\text{ A}$; $P = 3\\cdot 26^2\\cdot 6 + 3\\cdot 30^2\\cdot 4 = 12168 + 10800 = 22968\\text{ W}$; $Q = 3\\cdot 26^2\\cdot 6 + 3\\cdot 30^2\\cdot (-12) = 12168 - 32400 = -20232\\text{ VAr} \\neq 44568\\text{ VAr}$; $\\cos\\varphi_{\\text{tm}} = \\dfrac{22968}{\\sqrt{22968^2 + 20232^2}} = 0{,}75$."
  },
  {
    id: 64, chapter: 3,
    question: "Về chức năng các bộ phận của máy điện. Tìm câu sai?",
    options: [
      "Mạch từ làm bằng thép kỹ thuật điện dùng để dẫn từ thông của máy",
      "Dây quấn dùng để dẫn dòng điện",
      "Cách điện để hạn chế dòng điện chạy trong dây quấn"
    ],
    answers: [2],
    explanation: "Vật liệu cách điện dùng để ngăn cách các phần tử mang điện với nhau và với lõi thép/vỏ máy (tránh ngắn mạch, rò điện), không phải để hạn chế cường độ dòng điện chạy trong dây quấn."
  },
  {
    id: 65, chapter: 4,
    question: "Động cơ không đồng bộ 3 pha rôto lồng sóc có $M_{\\text{đm}} = 140\\text{ Nm}$, $M_{\\text{mở}}/M_{\\text{đm}} = 1{,}4$; $Y/\\Delta - 380/220\\text{ V}$; mômen cản ban đầu khi mở máy $M_c = 100\\text{ Nm}$; điện áp lưới $U_1 = 220\\text{ V}$. Tìm phương án đúng để mở máy động cơ?",
    options: [
      "Đổi nối $Y \\to \\Delta$",
      "Dùng cuộn kháng mở máy với $U_{\\text{mở}} = 0{,}7\\,U_{\\text{đm}}$",
      "Dùng máy biến áp tự ngẫu với tỉ số biến đổi $K = 1{,}5$",
      "Dùng cuộn kháng mở máy với $U_{\\text{mở}} = 0{,}8\\,U_{\\text{đm}}$"
    ],
    answers: [3],
    explanation: "$M_{\\text{mở đm}} = 1{,}4\\times 140 = 196\\text{ Nm}$. Điều kiện mở máy: $M'_{\\text{mở}} > M_c = 100\\text{ Nm}$. Kiểm tra: A cho $196/3 = 65{,}3$; B cho $196\\times 0{,}49 = 96{,}0$; C cho $196/1{,}5^2 = 87{,}1$; D cho $196\\times 0{,}8^2 = 125{,}4 > 100\\text{ Nm}$ (thỏa mãn!)."
  },
  {
    id: 66, chapter: 4,
    question: "Động cơ không đồng bộ 3 pha rôto lồng sóc có $P_{\\text{đm}} = 7{,}5\\text{ kW};\\; Y/\\Delta - 380/220\\text{ V};\\; \\eta_{\\text{đm}} = 0{,}8;\\; \\cos\\varphi_{\\text{đm}} = 0{,}83$. Điện áp lưới $U_d = 380\\text{ V}$. Tính dòng điện động cơ tiêu thụ từ lưới ở chế độ định mức?",
    options: [
      "$17{,}2\\text{ A}$",
      "$18{,}1\\text{ A}$",
      "$29{,}7\\text{ A}$",
      "$30{,}2\\text{ A}$"
    ],
    answers: [0],
    explanation: "$I_{\\text{đm}} = \\dfrac{P_{\\text{đm}}}{\\sqrt{3}\\,U_d\\,\\eta_{\\text{đm}}\\cos\\varphi_{\\text{đm}}} = \\dfrac{7500}{\\sqrt{3}\\times 380\\times 0{,}8\\times 0{,}83} = 17{,}16\\text{ A} \\approx 17{,}2\\text{ A}$."
  },
  {
    id: 67, chapter: 6,
    question: "Cho động cơ điện một chiều kích từ song song với $U_{\\text{đm}} = 200\\text{ V};\\; I_{u\\text{đm}} = 73\\text{ A};\\; R_u = 0{,}15\\,\\Omega;\\; n_{\\text{đm}} = 1200\\text{ vòng/phút}$. Để điều chỉnh tốc độ người ta giảm điện áp. Biết $I_u, I_{kt}$ và tình trạng mạch từ không đổi. Tính tốc độ khi điện áp $U = 160\\text{ V}$?",
    options: [
      "$961\\text{ vòng/phút}$",
      "$1100\\text{ vòng/phút}$",
      "$700\\text{ vòng/phút}$",
      "$946\\text{ vòng/phút}$"
    ],
    answers: [3],
    explanation: "$E_{\\text{đm}} = 200 - 73\\times 0{,}15 = 189{,}05\\text{ V}$; $E = 160 - 73\\times 0{,}15 = 149{,}05\\text{ V}$. Do từ thông $\\Phi$ không đổi: $n = n_{\\text{đm}}\\dfrac{E}{E_{\\text{đm}}} = 1200\\times\\dfrac{149{,}05}{189{,}05} = 946{,}1\\text{ vòng/phút}$."
  },
  {
    id: 68, chapter: 2,
    question: "Mạch 3 pha đối xứng nối hình sao như hình bên, mỗi pha có $10$ bóng đèn, công suất tiêu thụ mỗi đèn là $100\\text{ W}$, $U_d = 380\\text{ V}$. Tìm dòng điện từng pha $I$?",
    options: [
      "$4{,}56\\text{ A}$",
      "$2{,}63\\text{ A}$",
      "$3{,}15\\text{ A}$",
      "$6{,}20\\text{ A}$"
    ],
    answers: [0],
    explanation: "Mỗi pha nối $Y$ có $P_p = 10\\times 100 = 1000\\text{ W}$ và $U_p = \\dfrac{380}{\\sqrt{3}} \\approx 219{,}4\\text{ V} \\Rightarrow I = \\dfrac{P_p}{U_p} = \\dfrac{1000}{219{,}4} = 4{,}56\\text{ A}$."
  },
  {
    id: 69, chapter: 1,
    question: "Sơ đồ thay thế của tụ điện gồm điện dung $C$ và điện dẫn $g$ ghép song song. Đặt điện áp 1 chiều $U = 200\\text{ V}$ lên tụ điện. Ở chế độ xác lập tụ điện tích lũy năng lượng điện trường $W_E = 2\\cdot 10^{-2}\\text{ J}$ và tiêu thụ công suất $P = 4\\cdot 10^{-2}\\text{ W}$. Tính điện dung $C$ và điện dẫn $g$. Tìm câu đúng?",
    options: [
      "$C = 2\\cdot 10^{-6}\\text{ F}$",
      "$C = 1\\cdot 10^{-6}\\text{ F}$",
      "$g = 2\\cdot 10^{-8}\\text{ S}$",
      "$g = 1\\cdot 10^{-8}\\text{ S}$"
    ],
    answers: [1],
    explanation: "$W_E = \\dfrac{1}{2}CU^2 \\Rightarrow C = \\dfrac{2\\times 2\\cdot 10^{-2}}{200^2} = 10^{-6}\\text{ F}$. (Còn $g = P/U^2 = 10^{-6}\\text{ S}$, cả C và D đều sai số mũ)."
  },
  {
    id: 70, chapter: 1,
    question: "Biết dòng và áp của 1 mạch điện $\\dot{I} = 40 - 30j = 50\\,e^{-j37^\\circ}\\text{ (A)};\\; \\dot{U} = 60 - 80j = 100\\,e^{-j53^\\circ}\\text{ (V)}$. Xác định $S, P, Q, \\cos\\varphi$ của mạch. Tìm câu sai?",
    options: [
      "$S = 5000\\text{ VA}$",
      "$P = 2400\\text{ W}$",
      "$Q = -1378\\text{ VAr}$",
      "$\\cos\\varphi = 0{,}96$"
    ],
    answers: [1],
    explanation: "$\\varphi = -53^\\circ - (-37^\\circ) = -16^\\circ$; $S = UI = 100\\times 50 = 5000\\text{ VA}$; $P = 60\\cdot 40 + (-80)(-30) = 4800\\text{ W} \\neq 2400\\text{ W}$; $Q = 5000\\sin(-16^\\circ) = -1378\\text{ VAr}$; $\\cos\\varphi = 4800/5000 = 0{,}96$."
  }
];
