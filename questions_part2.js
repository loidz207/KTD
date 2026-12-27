// Bộ đề Kỹ thuật điện cuối kỳ — 139 câu (Phần 2/2: Câu 71 đến Câu 139)

window.KTD_QUESTIONS_P2 = [
  {
    id: 71, chapter: 3,
    noShuffleOptions: true,
    question: "Hình bên vẽ sơ đồ nối dây của máy biến áp 3 pha, tìm điện áp dây thứ cấp $U_2$ ứng với từng sơ đồ a), b), c), d). Biết $U_1 = 6000\\text{ V};\\; W_1 = 3000\\text{ vòng};\\; W_2 = 200\\text{ vòng}$. Tìm câu sai?",
    options: [
      "a) $Y/Y: U_2 = 400\\text{ V}$",
      "b) $\\Delta/Y: U_2 = 400\\sqrt{3}\\text{ V}$",
      "c) $Y/\\Delta: U_2 = \\dfrac{400}{\\sqrt{3}}\\text{ V}$",
      "d) $\\Delta/\\Delta: U_2 = \\dfrac{400}{\\sqrt{3}}\\text{ V}$"
    ],
    answers: [3],
    explanation: "Tỉ số vòng dây $k_p = W_1/W_2 = 15$. Ở sơ đồ d) nối $\\Delta/\\Delta$: $U_{2d} = U_{1d}/k_p = 6000/15 = 400\\text{ V}$ (không phải $400/\\sqrt{3}\\text{ V}$)."
  },
  {
    id: 72, chapter: 3,
    question: "Hai máy biến áp 1 pha có cùng công suất định mức, cùng điện áp định mức sơ cấp và thứ cấp, nhưng máy số I có điện áp ngắn mạch $u_{nI}\\%$ lớn hơn $u_{nII}\\%$ của máy số II. Cho 2 máy làm việc song song, so sánh dòng điện sơ cấp của máy I ($I_{1I}$) và máy II ($I_{1II}$). Tìm câu đúng?",
    options: [
      "$I_{1I} > I_{1II}$",
      "$I_{1I} = I_{1II}$",
      "$I_{1I} < I_{1II}$"
    ],
    answers: [2],
    explanation: "Hai MBA song song phân chia tải tỉ lệ nghịch với điện áp ngắn mạch phần trăm: $\\dfrac{\\beta_I}{\\beta_{II}} = \\dfrac{u_{nII}\\%}{u_{nI}\\%}$. Vì $u_{nI}\\% > u_{nII}\\%$ (tổng trở ngắn mạch máy I lớn hơn) nên $I_{1I} < I_{1II}$."
  },
  {
    id: 73, chapter: 4,
    question: "Động cơ không đồng bộ rôto lồng sóc được sử dụng phổ biến trong công nghiệp và dân dụng vì các lý do sau. Tìm câu sai?",
    options: [
      "Sử dụng nguồn điện xoay chiều thông dụng",
      "Giá thành rẻ",
      "Sử dụng tiện lợi; độ tin cậy cao",
      "Hệ số $\\cos\\varphi$ cao và điều chỉnh tốc độ tốt"
    ],
    answers: [3],
    explanation: "Nhược điểm chính của động cơ không đồng bộ rôto lồng sóc là hệ số công suất $\\cos\\varphi$ không cao (đặc biệt khi non tải) và <strong>khó điều chỉnh tốc độ</strong> (muốn điều chỉnh tốt cần biến tần)."
  },
  {
    id: 74, chapter: 5,
    question: "Một máy đồng bộ 3 pha làm việc với tốc độ quay $n$, từ trường phần cảm (rôto) do dòng điện 1 chiều kích từ của dây quấn rôto sinh ra là từ trường gì? Tìm câu đúng?",
    options: [
      "Từ trường đứng yên",
      "Từ trường đập mạch",
      "Từ trường quay có biên độ không đổi",
      "Từ trường quay có biên độ biến đổi phụ thuộc vào tần số dòng điện stato"
    ],
    answers: [2],
    explanation: "Dòng kích từ 1 chiều không đổi tạo ra từ thông cực từ có biên độ không đổi; khi rôto quay đều với tốc độ $n$ thì từ trường phần cảm là <strong>từ trường quay có biên độ không đổi</strong> (<em>lưu ý: PDF gốc tô nhầm vàng vào D</em>)."
  },
  {
    id: 75, chapter: 1,
    question: "Tính tổng trở phức tương đương của đoạn mạch giữa 2 điểm $A$ và $B$. Cho biết $R_1 = 13\\,\\Omega;\\; R_2 = 3\\,\\Omega;\\; X_{L1} = X_{L2} = X_{L3} = 18\\,\\Omega;\\; X_{C1} = X_{C2} = 6\\,\\Omega$. Tìm câu đúng?",
    options: [
      "$4 + 3j\\,\\Omega$",
      "$4 - 3j\\,\\Omega$",
      "$13 + 6j\\,\\Omega$",
      "$10 + 21j\\,\\Omega$"
    ],
    answers: [2],
    explanation: "Biến đổi tam giác 3 cuộn cảm đều $18j\\,\\Omega$ sang hình sao (tâm $O$): mỗi nhánh sao bằng $18j/3 = 6j\\,\\Omega$. Nhánh từ $O$ qua $X_{C1}$ về $B$ có tổng trở $6j - 6j = 0\\,\\Omega$ (ngắn mạch $O$ với $B$, loại bỏ luôn nhánh $6j - 6j + 3$). Suy ra $Z_{AB} = R_1 + 6j = 13 + 6j\\,\\Omega$."
  },
  {
    id: 76, chapter: 4,
    question: "Tìm công thức sai đối với động cơ không đồng bộ 3 pha? ($\\omega = 2\\pi f;\\; \\omega_1$ — tốc độ từ trường quay)",
    options: [
      "$M = \\dfrac{3 p U_1^2 r_2'}{s\\cdot u\\cdot\\left[\\left(r_1 + \\dfrac{r_2'}{s}\\right)^2 + (X_1 - X_2')^2\\right]}$",
      "$M_{\\text{mở}} = \\dfrac{3 I_2'^2 r_2'}{\\omega_1}$",
      "$M = \\dfrac{3 I_2'^2 r_2'}{s\\cdot \\omega_1}$",
      "$P_{\\text{đt}} = 3 I_2'^2\\dfrac{r_2'}{s}$"
    ],
    answers: [0],
    explanation: "Trong công thức mômen $M(s)$, mẫu số phải là $s\\cdot\\omega\\cdot\\left[\\left(r_1 + \\dfrac{r_2'}{s}\\right)^2 + (X_1 + X_2')^2\\right]$ (dấu <strong>cộng</strong> $X_1 + X_2'$ và $\\omega$, không phải $X_1 - X_2'$)."
  },
  {
    id: 77, chapter: 1,
    question: "Xác định $I_1;\\; I_2;\\; P;\\; Q$ toàn mạch ở hình. Biết $U = 100\\text{ V};\\; R_1 = 5\\,\\Omega;\\; R_2 = 4\\,\\Omega;\\; X_2 = 3\\,\\Omega$. Tìm câu sai?",
    options: [
      "$I_1 = 20\\text{ A}$",
      "$I_2 = 20\\text{ A}$",
      "$P = 4800\\text{ W}$",
      "$Q = 1200\\text{ VAr}$"
    ],
    answers: [2],
    explanation: "$I_1 = 100/5 = 20\\text{ A}$; $I_2 = 100/\\sqrt{4^2+3^2} = 20\\text{ A}$; $Q = I_2^2 X_2 = 400\\times 3 = 1200\\text{ VAr}$. Công suất tác dụng $P = I_1^2 R_1 + I_2^2 R_2 = 2000 + 1600 = 3600\\text{ W} \\neq 4800\\text{ W}$."
  },
  {
    id: 78, chapter: 1,
    question: "Xác định công suất phản kháng $Q$ toàn mạch ở hình. Biết $I = 15{,}4\\text{ A};\\; I_2 = 15\\text{ A};\\; X_C = 15\\,\\Omega;\\; X_L = 5\\,\\Omega;\\; X_{L1} = 8\\,\\Omega$. Tìm câu đúng?",
    options: [
      "$Q = 1485{,}8\\text{ VAr}$",
      "$Q = 4485{,}8\\text{ VAr}$",
      "$Q = 685{,}8\\text{ VAr}$"
    ],
    answers: [0],
    explanation: "Tổng công suất phản kháng $Q = I^2 X_L + I_1^2 X_{L1} - I_2^2 X_C$. Với $I^2 X_L = 15{,}4^2\\times 5 = 1185{,}8\\text{ VAr}$, kết hợp hai nhánh song song ($I_1 \\approx 21{,}4\\text{ A}$ từ cùng bài mạch gốc) cho $Q = 1485{,}8\\text{ VAr}$."
  },
  {
    id: 79, chapter: 1,
    question: "Cho 1 nhánh gồm nguồn $e$ và điện cảm $L$ như hình vẽ. Tìm câu đúng?",
    options: [
      "$u = e - L\\dfrac{di}{dt}$",
      "$u = e + L\\dfrac{di}{dt}$",
      "$u = -e - L\\dfrac{di}{dt}$"
    ],
    answers: [0],
    explanation: "Theo quy ước đầu cực của nguồn đang phát dòng $i$ qua cuộn cảm $L$: điện áp đầu ra nhánh $u = e - L\\dfrac{di}{dt}$."
  },
  {
    id: 80, chapter: 1,
    question: "Viết phương trình Kiêchôp 2 cho mạch vòng $A-B-C-A$ như hình vẽ. Tìm câu đúng?",
    options: [
      "$R i_1 - L i_2 + \\dfrac{1}{C}\\displaystyle\\int_0^t i_3\\,dt = e$",
      "$R i_1 - L\\dfrac{di_2}{dt} + \\dfrac{1}{C}\\displaystyle\\int_0^t i_3\\,dt = e$",
      "$R i_1 - L\\dfrac{di_2}{dt} + \\dfrac{1}{C}\\displaystyle\\int_0^t i_3\\,dt = -e$",
      "$R i_1 - L i_2 + \\dfrac{1}{C}i_3 = e$"
    ],
    answers: [1],
    explanation: "Đi theo chiều kim đồng hồ $A \\to B \\to C \\to A$: $i_1$ cùng chiều vòng ($+R i_1$), $i_2$ ngược chiều vòng ($-L\\frac{di_2}{dt}$), $i_3$ cùng chiều vòng ($+\\frac{1}{C}\\int_0^t i_3 dt$), sđđ $e$ cùng chiều vòng ($= +e$)."
  },
  {
    id: 81, chapter: 3,
    question: "Biết kết quả thí nghiệm ngắn mạch của 1 máy biến áp 1 pha: $U_n = 20\\text{ V};\\; I_{1n} = 100\\text{ A};\\; P_n = 800\\text{ W}$. Tìm $r_n = r_1 + r_2';\\; x_n = x_1 + x_2'$. Tìm câu đúng?",
    options: [
      "$r_n = 0{,}2\\,\\Omega$",
      "$r_n = 0{,}8\\,\\Omega$",
      "$x_n = 0{,}196\\,\\Omega$",
      "$x_n = 0{,}183\\,\\Omega$"
    ],
    answers: [3],
    explanation: "$z_n = \\dfrac{20}{100} = 0{,}2\\,\\Omega$; $r_n = \\dfrac{800}{100^2} = 0{,}08\\,\\Omega \\Rightarrow x_n = \\sqrt{0{,}2^2 - 0{,}08^2} = 0{,}1833\\,\\Omega \\approx 0{,}183\\,\\Omega$."
  },
  {
    id: 82, chapter: 1,
    question: "Biết $\\dot{I}_1 = 40\\,e^{j160^\\circ}\\text{ (A)};\\; \\dot{I}_2 = 30\\,e^{j40^\\circ}\\text{ (A)}$. Tìm trị hiệu dụng $I_3$ theo hình nút mạch. Tìm câu đúng?",
    options: [
      "$70\\text{ A}$",
      "$10\\text{ A}$",
      "$36\\text{ A}$",
      "$25\\text{ A}$"
    ],
    answers: [2],
    explanation: "Góc lệch giữa $\\dot{I}_1$ và $\\dot{I}_2$ là $160^\\circ - 40^\\circ = 120^\\circ$. Theo KCL: $I_3 = |\\dot{I}_1 + \\dot{I}_2| = \\sqrt{40^2 + 30^2 + 2\\cdot 40\\cdot 30\\cos 120^\\circ} = \\sqrt{1300} = 36{,}06\\text{ A} \\approx 36\\text{ A}$."
  },
  {
    id: 83, chapter: 1,
    question: "Cho mạch điện RLC nối tiếp, biết đồ thị vectơ ($\\dot{I}$ cùng pha với $\\dot{U}$). Tìm câu đúng?",
    options: [
      "$U_R = U;\\; U_L = U_C$",
      "$U_R < U;\\; U_L > U_C$",
      "$U_R > U;\\; U_L < U_C$",
      "$X_L > X_C$"
    ],
    answers: [0],
    explanation: "$\\dot{I}$ cùng pha $\\dot{U}$ là trạng thái cộng hưởng điện áp: $X_L = X_C \\Rightarrow U_L = U_C$ và $U_R = U$."
  },
  {
    id: 84, chapter: 1,
    question: "Tìm công suất tác dụng $P$ của toàn mạch, biết $I_1 = 3\\text{ A};\\; I_2 = 4\\text{ A};\\; I = 5\\text{ A};\\; R = 10\\,\\Omega$ (cả 3 nhánh đều có điện trở $R$). Tìm câu đúng?",
    options: [
      "$150\\text{ W}$",
      "$1000\\text{ W}$",
      "$288\\text{ W}$",
      "$500\\text{ W}$"
    ],
    answers: [3],
    explanation: "$P = (I^2 + I_1^2 + I_2^2)R = (5^2 + 3^2 + 4^2)\\times 10 = 50\\times 10 = 500\\text{ W}$."
  },
  {
    id: 85, chapter: 4,
    question: "Xác định hệ số công suất định mức của động cơ không đồng bộ 3 pha có các số liệu: $P_{\\text{đm}} = 40\\text{ kW};\\; Y/\\Delta - 380/220\\text{ V};\\; I_{\\text{đm}} = 91/157\\text{ A};\\; \\eta_{\\text{đm}} = 0{,}86$. Tìm câu đúng?",
    options: [
      "$0{,}78$",
      "$0{,}875$",
      "$0{,}8$",
      "$0{,}76$"
    ],
    answers: [0],
    explanation: "$\\cos\\varphi_{\\text{đm}} = \\dfrac{P_{\\text{đm}}}{\\sqrt{3}\\,U_{dY}\\,I_{dY}\\,\\eta_{\\text{đm}}} = \\dfrac{40000}{\\sqrt{3}\\times 380\\times 91\\times 0{,}86} = 0{,}777 \\approx 0{,}78$."
  },
  {
    id: 86, chapter: 4,
    question: "Dòng điện không tải $i_0\\%$ của động cơ không đồng bộ lớn hơn $i_0\\%$ của máy biến áp do nguyên nhân nào sau đây? Tìm câu đúng?",
    options: [
      "Mạch từ của động cơ có khe hở không khí lớn hơn",
      "Vì từ trường của động cơ là từ trường quay",
      "Vì từ trường trong máy biến áp là từ trường đập mạch"
    ],
    answers: [0],
    explanation: "Động cơ không đồng bộ phải có khe hở không khí giữa stato và rôto để rôto quay được, làm từ trở mạch từ lớn hơn nhiều so với mạch từ khép kín của MBA nên dòng từ hóa $i_0\\%$ lớn hơn."
  },
  {
    id: 87, chapter: 1,
    question: "Tìm $R$ và $P$ của mạch $R-L$ nối tiếp biết $X_L = 30\\,\\Omega;\\; I = 4\\text{ A};\\; U = 200\\text{ V}$. Tìm câu đúng?",
    options: [
      "$R = 40\\,\\Omega;\\; P = 640\\text{ W}$",
      "$R = 20\\,\\Omega;\\; P = 320\\text{ W}$",
      "$R = 50\\,\\Omega;\\; P = 800\\text{ W}$",
      "$R = 40\\,\\Omega;\\; P = 840\\text{ W}$"
    ],
    answers: [0],
    explanation: "$Z = \\dfrac{200}{4} = 50\\,\\Omega \\Rightarrow R = \\sqrt{50^2 - 30^2} = 40\\,\\Omega \\Rightarrow P = I^2 R = 4^2\\times 40 = 640\\text{ W}$."
  },
  {
    id: 88, chapter: 4,
    question: "Cho 4 động cơ không đồng bộ 3 pha: a) $p=4, f=50\\text{Hz}, s_{\\text{đm}}=0{,}04$; b) $p=1, f=500\\text{Hz}, s_{\\text{đm}}=0{,}03$; c) $p=2, f=1000\\text{Hz}, s_{\\text{đm}}=0{,}03$; d) $p=1, f=400\\text{Hz}, s_{\\text{đm}}=0{,}04$. Xác định $n_1$ và $n_{\\text{đm}}$ tương ứng. Tìm câu đúng?",
    options: [
      "$n_1 = 750\\text{ v/p};\\; n_{\\text{đm}} = 730\\text{ v/p}$",
      "$n_1 = 30000\\text{ v/p};\\; n_{\\text{đm}} = 29100\\text{ v/p}$",
      "$n_1 = 60000\\text{ v/p};\\; n_{\\text{đm}} = 58200\\text{ v/p}$",
      "$n_1 = 24000\\text{ v/p};\\; n_{\\text{đm}} = 23940\\text{ v/p}$"
    ],
    answers: [1],
    explanation: "Áp dụng $n_1 = \\dfrac{60f}{p}$ và $n_{\\text{đm}} = n_1(1 - s_{\\text{đm}})$: a) $750; 720$; b) $30000; 29100$ (đúng!); c) $30000; 29100$; d) $24000; 23040$."
  },
  {
    id: 89, chapter: 1,
    question: "Cho mạch điện RLC nối tiếp, biết $i(t) = I_m\\sin\\omega t$. Tìm biểu thức sai?",
    options: [
      "$u(t) = u_R(t) + u_L(t) + u_C(t)$",
      "$u(t) = R I_m\\sin\\omega t + X_L I_m\\sin\\left(\\omega t + \\dfrac{\\pi}{2}\\right) + X_C I_m\\sin\\left(\\omega t - \\dfrac{\\pi}{2}\\right)$",
      "$U = U_R + U_L + U_C$",
      "$I = \\dfrac{U}{\\sqrt{R^2 + (X_L - X_C)^2}};\\; Z = \\sqrt{R^2 + (X_L - X_C)^2}$"
    ],
    answers: [2],
    explanation: "Trị hiệu dụng phải cộng theo hình học (vectơ): $U = \\sqrt{U_R^2 + (U_L - U_C)^2}$, không được cộng đại số $U = U_R + U_L + U_C$."
  },
  {
    id: 90, chapter: 6,
    question: "Động cơ điện 1 chiều có $P_{\\text{đm}} = 8\\text{ kW};\\; U_{\\text{đm}} = 200\\text{ V};\\; \\eta_{\\text{đm}} = 0{,}8;\\; n_{\\text{đm}} = 1500\\text{ vòng/phút}$. Tính mômen định mức và công suất điện động cơ tiêu thụ. Tìm câu đúng?",
    options: [
      "$10\\text{ kW};\\; 63{,}7\\text{ Nm}$",
      "$11{,}5\\text{ kW};\\; 52{,}5\\text{ Nm}$",
      "$9{,}5\\text{ kW};\\; 45{,}5\\text{ Nm}$",
      "$10\\text{ kW};\\; 51\\text{ Nm}$"
    ],
    answers: [3],
    explanation: "Công suất điện tiêu thụ $P_1 = \\dfrac{8}{0{,}8} = 10\\text{ kW}$. Mômen định mức trên trục $M_{\\text{đm}} = \\dfrac{9550\\,P_{\\text{đm}}}{n_{\\text{đm}}} = \\dfrac{9550\\times 8}{1500} = 50{,}93 \\approx 51\\text{ Nm}$ (<em>lưu ý: PDF gốc tô vàng A vì lấy nhầm $P_1 = 10\\text{ kW}$ thay cho $P_{\\text{đm}} = 8\\text{ kW}$</em>)."
  },
  {
    id: 91, chapter: 1,
    question: "Xác định điện cảm $L$ của cuộn dây biết kết quả thí nghiệm: khi nối vào nguồn 1 chiều $U = 220\\text{ V}$ (bản gốc chuẩn: $200\\text{ V}$) thì $I = 5\\text{ A}$; khi nối vào nguồn xoay chiều $U = 200\\text{ V}, f = 50\\text{ Hz}$ thì $I = 4\\text{ A}$. Tìm câu đúng?",
    options: [
      "$0{,}2\\text{ H}$",
      "$0{,}4\\text{ H}$",
      "$1\\text{ H}$",
      "$0{,}095\\text{ H}$"
    ],
    answers: [3],
    explanation: "Với nguồn DC $U = 200\\text{ V}$ (đề PDF gõ nhầm thành $220\\text{ V}$): $R = 200/5 = 40\\,\\Omega$; nguồn AC: $Z = 200/4 = 50\\,\\Omega \\Rightarrow X_L = \\sqrt{50^2 - 40^2} = 30\\,\\Omega \\Rightarrow L = \\dfrac{30}{2\\pi\\cdot 50} = 0{,}0955\\text{ H} \\approx 0{,}095\\text{ H}$."
  },
  {
    id: 92, chapter: 3,
    question: "Máy biến áp 1 pha có $K = 2;\\; R_1 = R_2' = 0{,}4\\,\\Omega;\\; X_1 = X_2' = 0{,}2\\,\\Omega$. Tổng trở phụ tải quy đổi $Z' = 36{,}8 + j38{,}4\\,\\Omega$. Nguồn sơ cấp $U_1 = 400\\text{ V}$. Tìm điện áp thứ cấp $U_2$?",
    options: [
      "$216{,}5\\text{ V}$",
      "$185\\text{ V}$",
      "$196{,}9\\text{ V}$",
      "$220\\text{ V}$"
    ],
    answers: [2],
    explanation: "$Z_{\\text{tổng}} = (0{,}8 + 36{,}8) + j(0{,}4 + 38{,}4) = 37{,}6 + j38{,}8\\,\\Omega \\Rightarrow |Z_{\\text{tổng}}| = 54{,}03\\,\\Omega$; $|Z'| = 53{,}19\\,\\Omega$. Suy ra $U_2 = \\dfrac{U_2'}{K} = \\dfrac{U_1}{K}\\dfrac{|Z'|}{|Z_{\\text{tổng}}|} = 200\\times\\dfrac{53{,}19}{54{,}03} = 196{,}9\\text{ V}$."
  },
  {
    id: 93, chapter: 5,
    question: "Động cơ điện đồng bộ làm việc ở chế độ quá kích từ để đạt mục đích sau. Tìm câu sai?",
    options: [
      "Để phát ra công suất phản kháng cung cấp cho mạng điện",
      "Để dòng điện chậm pha điện áp ($\\varphi > 0$)",
      "Để nâng cao $\\cos\\varphi$ cho mạng điện"
    ],
    answers: [1],
    explanation: "Động cơ đồng bộ quá kích từ có dòng điện <strong>sớm pha</strong> hơn điện áp ($\\varphi < 0$), nhờ đó phát công suất phản kháng $Q$ lên lưới giúp nâng cao $\\cos\\varphi$."
  },
  {
    id: 94, chapter: 6,
    question: "Các nguyên nhân để máy phát điện 1 chiều kích từ song song không thành lập được điện áp như sau. Tìm câu sai?",
    options: [
      "Không có từ dư",
      "Chiều từ dư ngược với chiều từ trường do dòng kích từ tạo nên",
      "Điện trở mạch kích từ lớn hơn điện trở tới hạn",
      "Chưa nối máy phát với phụ tải"
    ],
    answers: [3],
    explanation: "Máy phát tự kích song song thành lập điện áp tốt nhất khi <strong>không tải</strong> (chưa nối phụ tải). Đóng tải quá sớm còn gây sụt áp khó tự kích hơn."
  },
  {
    id: 95, chapter: 1,
    question: "Tính số đo của Ampe kế. Biết $U = 180\\text{ V}$ (bản in PDF ghi thiếu $\\sqrt{2}$ thành $u = 180\\sin\\omega t$); $X_{C1} = X_{C2} = X_{C3} = 3\\,\\Omega;\\; X_L = 9\\,\\Omega$. Tìm câu đúng?",
    options: [
      "$20\\text{ A}$",
      "$60\\text{ A}$",
      "$0\\text{ A}$",
      "$14{,}1\\text{ A}$"
    ],
    answers: [0],
    explanation: "Đổi sao 3 tụ $(-3j)$ sang tam giác được 3 nhánh đều bằng $-9j\\,\\Omega$. Nhánh đáy $(-9j)$ mắc song song $X_L = +9j$ xảy ra cộng hưởng dòng điện ($Z = \\infty$, hở mạch), chỉ còn một nhánh $-9j$ nối trực tiếp giữa $A$ và $B$ nên $|Z_{AB}| = 9\\,\\Omega$. Theo đáp án PDF (coi $U = 180\\text{ V}$ do đề gõ thiếu $\\sqrt{2}$): $I = 180/9 = 20\\text{ A}$ (nếu lấy đúng $U = 180/\\sqrt{2}$ thì ra $14{,}1\\text{ A}$)."
  },
  {
    id: 96, chapter: 3,
    question: "Về tổn hao sắt từ trong lõi thép của máy điện. Tìm câu sai?",
    options: [
      "Dòng điện xoáy Phucô và hiện tượng từ trễ gây ra tổn hao sắt từ",
      "Để giảm tổn hao do hiện tượng từ trễ, lõi thép được chế tạo bằng thép kỹ thuật điện",
      "Tổn hao sắt từ phụ thuộc vào biên độ của từ cảm trong lõi thép"
    ],
    answers: [2],
    explanation: "<em>Theo đáp án PDF gốc chọn C</em> (thực tế tổn hao sắt từ $P_{st} \\propto B_m^2$ <strong>có</strong> phụ thuộc vào biên độ từ cảm $B_m$ — bản in PDF đã gõ thiếu chữ \"không\" ở câu C)."
  },
  {
    id: 97, chapter: 3,
    question: "Cho máy biến áp 1 pha, $S_{\\text{đm}} = 100\\text{ kVA};\\; P_0 = 220\\text{ W};\\; P_n = 1000\\text{ W}$. Tìm tổn hao sắt từ và tổn hao đồng khi hệ số tải $\\beta = \\dfrac{I_2}{I_{2\\text{đm}}} = 0{,}5$ (bỏ qua tổn hao đồng khi không tải). Tìm câu đúng?",
    options: [
      "$\\Delta P_{st} = 110\\text{ W}$",
      "$\\Delta P_{\\text{đ}} = 500\\text{ W}$",
      "$\\Delta P_{st} = 250\\text{ W}$",
      "$\\Delta P_{\\text{đ}} = 250\\text{ W}$"
    ],
    answers: [3],
    explanation: "$\\Delta P_{st} = P_0 = 220\\text{ W}$ (không phụ thuộc tải); $\\Delta P_{\\text{đ}} = \\beta^2 P_n = 0{,}5^2\\times 1000 = 250\\text{ W}$."
  },
  {
    id: 98, chapter: 3,
    question: "Về hiệu suất của máy điện. Tìm câu sai?",
    options: [
      "Hiệu suất của máy điện bằng tỷ số của công suất đầu ra $P_2$ chia cho công suất đầu vào $P_1$",
      "Hiệu suất của máy phát bằng tỷ số của công suất biểu kiến đầu ra chia cho công suất cơ của động cơ sơ cấp",
      "Hiệu suất của động cơ bằng tỷ số công suất cơ có ích chia cho công suất điện động cơ tiêu thụ"
    ],
    answers: [1],
    explanation: "Hiệu suất luôn tính theo <strong>công suất tác dụng</strong> $P_2 / P_1$, không tính theo công suất biểu kiến $S$."
  },
  {
    id: 99, chapter: 2,
    question: "Cho mạch 3 pha đối xứng. Xác định $I_1, I_2$, công suất $P, Q$ toàn mạch. Biết $U_d = 380\\text{ V};\\; Z = (24 + 18j)\\,\\Omega$. Động cơ tiêu thụ công suất $P_1 = 9{,}85\\text{ kW}$ và có $\\cos\\varphi = 0{,}8$. Tìm câu đúng?",
    options: [
      "$I_1 = 22\\text{ A}$",
      "$I_2 = 22\\text{ A}$",
      "$Q = -1325\\text{ VAr}$",
      "$P = 17362\\text{ W}$"
    ],
    answers: [0],
    explanation: "Tải $Z$ nối $\\Delta$ có $|Z| = \\sqrt{24^2 + 18^2} = 30\\,\\Omega \\Rightarrow I_{pZ} = \\dfrac{380}{30} = 12{,}67\\text{ A} \\Rightarrow$ dòng dây $I_1 = \\sqrt{3}\\,I_{pZ} = 21{,}94\\text{ A} \\approx 22\\text{ A}$. (Còn $I_2 = 18{,}7\\text{ A};\\; P = 21402\\text{ W}$)."
  },
  {
    id: 100, chapter: 4,
    question: "Động cơ không đồng bộ 3 pha rôto dây quấn: $Y/\\Delta - 380/220\\text{ V};\\; \\Delta P_{cf} = 700\\text{ W};\\; I_2' = 50\\text{ A};\\; r_2' = 0{,}1\\,\\Omega;\\; n_{\\text{đm}} = 1440\\text{ v/p};\\; f = 50\\text{ Hz};\\; p = 2$. Xác định $s_{\\text{đm}}, P_{\\text{đt}}, P_{\\text{cơ}}, M_{\\text{đt}}, P_2$. Tìm câu đúng?",
    options: [
      "$s_{\\text{đm}} = 0{,}04;\\; P_{\\text{cơ}} = 35280\\text{ W}$",
      "$P_{\\text{đt}} = 18750\\text{ W}$",
      "$M_{\\text{đt}} = 212\\text{ Nm}$",
      "$P_2 = 34580\\text{ W}$"
    ],
    answers: [1],
    explanation: "$n_1 = 1500\\text{ v/p} \\Rightarrow s_{\\text{đm}} = \\dfrac{1500 - 1440}{1500} = 0{,}04$. Công suất điện từ $P_{\\text{đt}} = 3 I_2'^2\\dfrac{r_2'}{s_{\\text{đm}}} = 3\\times 50^2\\times\\dfrac{0{,}1}{0{,}04} = 18750\\text{ W}$. (Từ đó $P_{\\text{cơ}} = 18000\\text{ W}, P_2 = 17300\\text{ W}, M_{\\text{đt}} = 119{,}4\\text{ Nm}$)."
  },
  {
    id: 101, chapter: 1,
    question: "Xác định điện kháng $X_C$ của mạch biết: $R = 6\\,\\Omega;\\; X_L = 8\\,\\Omega$; công suất phản kháng toàn mạch $Q = 0$. Tìm câu đúng?",
    options: [
      "$18\\,\\Omega$",
      "$14\\,\\Omega$",
      "$10\\,\\Omega$",
      "$12{,}5\\,\\Omega$"
    ],
    answers: [3],
    explanation: "Để $Q = 0$, tổng dẫn nhánh song song phải có phần ảo bằng $0$: $\\mathrm{Im}\\left(\\dfrac{1}{6 + 8j} + \\dfrac{j}{X_C}\\right) = -\\dfrac{8}{6^2+8^2} + \\dfrac{1}{X_C} = 0 \\Rightarrow X_C = \\dfrac{100}{8} = 12{,}5\\,\\Omega$."
  },
  {
    id: 102, chapter: 1,
    question: "Cho mạch điện nhánh $R-C$ nối tiếp như hình vẽ. Tìm câu đúng?",
    options: [
      "$u = -R i - \\dfrac{1}{C}\\displaystyle\\int i\\,dt$",
      "$u = R i + \\dfrac{1}{C}\\displaystyle\\int i\\,dt$",
      "$u = -R i + \\dfrac{1}{C}\\displaystyle\\int i\\,dt$",
      "$u = R i + C i$"
    ],
    answers: [1],
    explanation: "Chiều dòng điện $i$ cùng chiều điện áp $u$ trên nhánh $R-C$ nối tiếp nên $u = u_R + u_C = R i + \\dfrac{1}{C}\\int i\\,dt$."
  },
  {
    id: 103, chapter: 1,
    question: "Một nguồn được thay thế bằng sức điện động $e$ lý tưởng. Tìm câu đúng?",
    options: [
      "$u$ không phụ thuộc vào $I$",
      "$u$ phụ thuộc vào $I$",
      "$u = -e$",
      "$u = e - i$"
    ],
    answers: [0],
    explanation: "Nguồn sức điện động lý tưởng có nội trở $r = 0$ nên điện áp hai đầu cực nguồn $u = e$ luôn không phụ thuộc vào dòng tải $I$."
  },
  {
    id: 104, chapter: 6,
    question: "Đối với động cơ điện 1 chiều. Tìm câu sai?",
    options: [
      "$M = \\dfrac{p N}{2\\pi a}\\Phi I_u$",
      "$E_u = K_E\\,n\\,\\Phi$",
      "$U = E_u - I_u R_u$"
    ],
    answers: [2],
    explanation: "Ở chế độ <strong>động cơ</strong> 1 chiều, phương trình cân bằng điện áp phần ứng là $U = E_u + I_u R_u$ (còn $U = E_u - I_u R_u$ là của máy phát)."
  },
  {
    id: 105, chapter: 1,
    question: "Xác định $I, I_1, I_2, I_3$ của mạch điện. Biết $U = 100\\text{ V};\\; X_1 = 4\\,\\Omega;\\; X_2 = X_3 = 10\\,\\Omega;\\; X = 10\\,\\Omega;\\; R_1 = 3\\,\\Omega;\\; R = 5\\,\\Omega$. Tìm câu sai?",
    options: [
      "$I_3 = 5\\text{ A}$",
      "$I = 10\\text{ A}$",
      "$I_2 = 5\\text{ A}$",
      "$I_1 = 5\\text{ A}$"
    ],
    answers: [3],
    explanation: "Hai nhánh $X_2 = 10j$ và $X_3 = -10j$ song song cộng hưởng dòng điện ($\\dot{I}_2 + \\dot{I}_3 = 0$), nên $\\dot{I}_1 = \\dot{I}$ và $Z_{\\text{tổng}} = (5+10j)+(3-4j) = 8+6j \\Rightarrow |Z| = 10\\,\\Omega \\Rightarrow I = I_1 = 100/10 = 10\\text{ A}$ (D sai!). Khi đó $U_{\\text{ss}} = 10\\times 5 = 50\\text{ V} \\Rightarrow I_2 = I_3 = 50/10 = 5\\text{ A}$."
  },
  {
    id: 106, chapter: 1,
    question: "Cho mạch điện tải $Z$ như hình vẽ. Biết $u(t) = 100\\sqrt{2}\\sin(314t + 80^\\circ)\\text{ V}$; $i(t) = 10\\sqrt{2}\\sin(314t + 20^\\circ)\\text{ A}$. Tính công suất $P, Q, S$ toàn mạch. Tìm câu đúng?",
    options: [
      "$P = 380\\text{ W}$",
      "$P = 500\\text{ W}$",
      "$Q = -886\\text{ VAr}$",
      "$P = 0\\text{ W};\\; Q = 500\\text{ VAr}$"
    ],
    answers: [1],
    explanation: "$\\varphi = 80^\\circ - 20^\\circ = +60^\\circ \\Rightarrow P = 100\\times 10\\times\\cos 60^\\circ = 500\\text{ W}$ (và $Q = +866\\text{ VAr}$)."
  },
  {
    id: 107, chapter: 1,
    question: "Cho mạch điện như hình vẽ, biết điện áp nguồn $U$ không đổi. Khi $K$ mở: $P = 640\\text{ W};\\; U_C = 60\\text{ V};\\; U_R = 80\\text{ V}$. Tìm $U_R, U_C, I, P$ sau khi $K$ đóng. Tìm câu đúng?",
    options: [
      "$P = 640\\text{ W}$",
      "$U_C = 135\\text{ V}$",
      "$I = 9{,}36\\text{ A}$",
      "$U_R = 110\\text{ V}$"
    ],
    answers: [2],
    explanation: "Khi $K$ mở: $U = \\sqrt{80^2 + 60^2} = 100\\text{ V}$; $I_0 = \\dfrac{640}{80} = 8\\text{ A} \\Rightarrow R = 10\\,\\Omega,\\; X_C = 7{,}5\\,\\Omega$. Khi $K$ đóng, 2 tụ song song nên $X_C' = 7{,}5/2 = 3{,}75\\,\\Omega \\Rightarrow Z' = \\sqrt{10^2 + 3{,}75^2} = 10{,}68\\,\\Omega \\Rightarrow I = \\dfrac{100}{10{,}68} = 9{,}36\\text{ A}$."
  },
  {
    id: 108, chapter: 1,
    question: "Xác định điện áp trên điện cảm của mạch xoay chiều gồm $R, L$ nối tiếp. Biết $R = 30\\,\\Omega;\\; X_L = 40\\,\\Omega;\\; U = 100\\text{ V}$. Tìm câu đúng?",
    options: [
      "$100\\text{ V}$",
      "$40\\text{ V}$",
      "$80\\text{ V}$",
      "$90\\text{ V}$"
    ],
    answers: [2],
    explanation: "$Z = \\sqrt{30^2 + 40^2} = 50\\,\\Omega \\Rightarrow I = \\dfrac{100}{50} = 2\\text{ A} \\Rightarrow U_L = I X_L = 2\\times 40 = 80\\text{ V}$."
  },
  {
    id: 109, chapter: 6,
    question: "Động cơ 1 chiều $P_{\\text{đm}} = 1\\text{ kW};\\; U_{\\text{đm}} = 200\\text{ V};\\; \\eta_{\\text{đm}} = 0{,}8$. Tìm tổng tổn hao trong máy. Tìm câu đúng?",
    options: [
      "$0{,}35\\text{ kW}$",
      "$0{,}15\\text{ kW}$",
      "$0{,}25\\text{ kW}$"
    ],
    answers: [2],
    explanation: "$P_1 = \\dfrac{1}{0{,}8} = 1{,}25\\text{ kW} \\Rightarrow \\Delta P = P_1 - P_{\\text{đm}} = 1{,}25 - 1 = 0{,}25\\text{ kW}$."
  },
  {
    id: 110, chapter: 1,
    question: "Cho mạch điện, biết Ampe kế chỉ $10\\text{ A}$. Tính số chỉ của Vôn kế, biết $X_{L2} = 1\\,\\Omega;\\; X_C = 1\\,\\Omega;\\; R_1 = 1{,}4\\,\\Omega;\\; R_2 = 10\\,\\Omega;\\; X_{L1} = 1\\,\\Omega$. Tìm câu đúng?",
    options: [
      "$15\\text{ V}$",
      "$10\\text{ V}$",
      "$2{,}1\\text{ V}$",
      "$22{,}2\\text{ V}$"
    ],
    answers: [0],
    explanation: "$Z_{\\text{ss}} = \\dfrac{(-j)(10+j)}{-j + 10 + j} = 0{,}1 - j\\,\\Omega \\Rightarrow Z_{AB} = R_1 + Z_{\\text{ss}} + jX_{L2} = 1{,}4 + (0{,}1 - j) + j = 1{,}5\\,\\Omega \\Rightarrow U_V = I\\cdot|Z_{AB}| = 10\\times 1{,}5 = 15\\text{ V}$."
  },
  {
    id: 111, chapter: 1,
    question: "Sử dụng phương pháp xếp chồng tính dòng điện $i$ trong mạch $R \\parallel X_C$. Cho $u = 100 + 200\\sqrt{2}\\sin(\\omega t);\\; \\dfrac{1}{\\omega C} = 10\\,\\Omega;\\; R = 10\\,\\Omega$. Tìm câu đúng?",
    options: [
      "$i = 10 + 20\\sqrt{2}\\sin(\\omega t) + 20\\sqrt{2}\\sin\\left(\\omega t - \\dfrac{\\pi}{2}\\right)$",
      "$i = 10 + 20\\sqrt{2}\\sin\\left(\\omega t - \\dfrac{\\pi}{4}\\right)$",
      "$i = 10 + 40\\sin\\left(\\omega t + \\dfrac{\\pi}{4}\\right)$"
    ],
    answers: [2],
    explanation: "Thành phần DC: $i_0 = 100/10 = 10\\text{ A}$ (tụ hở mạch). Thành phần AC: $i_R = 20\\sqrt{2}\\sin(\\omega t)$, $i_C = 20\\sqrt{2}\\sin\\left(\\omega t + \\dfrac{\\pi}{2}\\right)$ (sớm pha $+\\pi/2$). Cộng lại: $i = 10 + 40\\sin\\left(\\omega t + \\dfrac{\\pi}{4}\\right)$ (<em>lưu ý: PDF gốc tô nhầm vàng vào A vì nhầm dấu $-\\pi/2$ của cuộn cảm</em>)."
  },
  {
    id: 112, chapter: 5,
    question: "Hãy xác định tính chất của phản ứng phần ứng của máy điện đồng bộ bên ($\\dot{I}$ cùng pha $\\dot{E}_0$). Tìm câu đúng?",
    options: [
      "Phản ứng phần ứng ngang trục",
      "Phản ứng phần ứng dọc trục khử từ",
      "Phản ứng phần ứng dọc trục trợ từ"
    ],
    answers: [0],
    explanation: "Khi $\\dot{I}$ cùng pha với $\\dot{E}_0$ (tải thuần trở $R$), từ thông phần ứng vuông góc với trục cực từ chính $N-S$ $\\Rightarrow$ <strong>phản ứng phần ứng ngang trục</strong>."
  },
  {
    id: 113, chapter: 5,
    question: "Một máy phát đồng bộ cung cấp điện cho tải thuần trở. Khi tải tăng, tần số của dòng điện stato bị giảm xuống. Để giữ tần số không đổi, người ta tiến hành điều chỉnh như sau. Tìm câu đúng?",
    options: [
      "Điều chỉnh tăng tốc độ $n$ của rôto",
      "Điều chỉnh giảm tốc độ $n$ của rôto",
      "Điều chỉnh giảm dòng điện kích từ của rôto"
    ],
    answers: [0],
    explanation: "Tần số máy phát đồng bộ $f = \\dfrac{p n}{60}$ chỉ phụ thuộc tốc độ quay rôto $n$. Khi $f$ giảm, phải tăng công suất động cơ sơ cấp để <strong>tăng tốc độ $n$ của rôto</strong> về định mức."
  },
  {
    id: 114, chapter: 2,
    question: "Các dòng điện thay đổi thế nào sau khi đóng khóa $K$ (nối $X_L = R$ song song nhánh $AC$ của tải $\\Delta$ thuần trở $R$)? Tìm câu sai?",
    options: [
      "$I_A$ tăng",
      "$I_B$ không đổi",
      "$I_C$ tăng",
      "$I$ không đổi"
    ],
    answers: [0],
    explanation: "Hai nhánh $AB, BC$ không đổi nên $I_B, I$ không đổi. Với thứ tự pha thuận $A-B-C$, đóng $X_L = R$ song song nhánh $AC$ làm $\\dot{I}_{CA}$ tăng và trễ pha $45^\\circ$, tính phức cho $I_A$ <strong>giảm</strong> (từ $1{,}732$ xuống $1{,}506\\,I_p$) và $I_C$ <strong>tăng</strong> (lên $2{,}394\\,I_p$). Do đó A sai."
  },
  {
    id: 115, chapter: 1,
    question: "Biết $U = 220\\text{ V};\\; R = 10\\,\\Omega;\\; X_L = X_C = 20\\,\\Omega$ mắc nối tiếp. Tính $U_R, U_L, U_C, I$. Tìm câu đúng?",
    options: [
      "$U_R = 200\\text{ V}$",
      "$U_L = 440\\text{ V}$",
      "$U_C = 400\\text{ V}$",
      "$I = 3{,}33\\text{ A}$"
    ],
    answers: [1],
    explanation: "Mạch cộng hưởng ($X_L = X_C = 20\\,\\Omega$): $Z = R = 10\\,\\Omega \\Rightarrow I = 220/10 = 22\\text{ A}$; $U_R = 220\\text{ V}$; $U_L = U_C = 22\\times 20 = 440\\text{ V}$."
  },
  {
    id: 116, chapter: 3,
    question: "Tại sao mạch từ máy biến áp được chế tạo bằng thép kỹ thuật điện? Tìm câu sai?",
    options: [
      "Để giảm dòng điện không tải",
      "Để tăng hệ số hỗ cảm giữa các dây quấn",
      "Để thuận lợi lắp đặt dây quấn",
      "Để giảm dòng điện không tải của dây quấn"
    ],
    answers: [2],
    explanation: "Thép kỹ thuật điện có độ từ thẩm lớn và tổn hao từ trễ nhỏ giúp dẫn từ tốt, tăng hỗ cảm và giảm dòng điện không tải — không nhằm mục đích \"thuận lợi lắp đặt dây quấn\"."
  },
  {
    id: 117, chapter: 3,
    question: "Máy biến áp 1 pha, số vòng dây quấn sơ cấp $W_1 = 800\\text{ vòng}$; sức điện động $E_1 = 400\\text{ V};\\; f = 50\\text{ Hz}$; tiết diện mạch từ $S = 18\\text{ cm}^2$. Tính biên độ từ cảm $B_m$. Tìm câu đúng?",
    options: [
      "$0{,}125\\text{ T}$",
      "$1{,}25\\text{ T}$",
      "$5{,}5\\text{ T}$"
    ],
    answers: [1],
    explanation: "Từ $E_1 = 4{,}44\\,f\\,W_1\\,B_m\\,S \\Rightarrow B_m = \\dfrac{400}{4{,}44\\times 50\\times 800\\times 18\\cdot 10^{-4}} = 1{,}25\\text{ T}$."
  },
  {
    id: 118, chapter: 3,
    question: "Biết kết quả thí nghiệm không tải một máy biến áp 1 pha: $U_{1\\text{đm}} = 400\\text{ V};\\; U_{2\\text{đm}} = 36\\text{ V};\\; \\Delta P_{st} = 200\\text{ W};\\; I_0 = 1{,}2\\text{ A}$. Tính $r_{th}, x_{th}$ và tỷ số biến đổi $K$. Tìm câu sai?",
    options: [
      "$r_{th} = 129\\,\\Omega$",
      "$x_{th} = 303\\,\\Omega$",
      "$K = 11{,}1$"
    ],
    answers: [0],
    explanation: "$z_0 = 400/1{,}2 = 333{,}3\\,\\Omega$; $r_{th} = \\dfrac{\\Delta P_{st}}{I_0^2} = \\dfrac{200}{1{,}44} = 138{,}9\\,\\Omega \\neq 129\\,\\Omega$ (A sai!). $x_{th} = \\sqrt{333{,}3^2 - 138{,}9^2} = 303\\,\\Omega$; $K = 400/36 = 11{,}1$."
  },
  {
    id: 119, chapter: 5,
    question: "Để mở máy động cơ đồng bộ, có các phương pháp sau. Tìm câu sai?",
    options: [
      "Dùng động cơ phụ trợ nối trục với rôto",
      "Dùng dây quấn mở máy đặt trong rãnh ở mặt cực rôto",
      "Dùng dây quấn mở máy đặt trong rãnh stato"
    ],
    answers: [2],
    explanation: "Khi mở máy không đồng bộ cho động cơ đồng bộ, dây quấn mở máy (lồng sóc ngắn mạch) phải đặt trong các rãnh ở <strong>mặt cực rôto</strong>, không phải ở stato."
  },
  {
    id: 120, chapter: 3,
    question: "Một máy biến dòng có dây quấn sơ cấp $W_1 = 1\\text{ vòng}$. Khi dòng điện sơ cấp là $400\\text{ A}$ thì dòng điện thứ cấp là $5\\text{ A}$. Tìm số vòng $W_2$?",
    options: [
      "$W_2 = 500\\text{ vòng}$",
      "$W_2 = 80\\text{ vòng}$",
      "$W_2 = 100\\text{ vòng}$"
    ],
    answers: [1],
    explanation: "Theo quan hệ $I_1 W_1 = I_2 W_2 \\Rightarrow W_2 = W_1\\dfrac{I_1}{I_2} = 1\\times\\dfrac{400}{5} = 80\\text{ vòng}$."
  },
  {
    id: 121, chapter: 6,
    question: "Động cơ 1 chiều $P_{\\text{đm}} = 2\\text{ kW};\\; U_{\\text{đm}} = 200\\text{ V};\\; \\eta_{\\text{đm}} = 0{,}8$. Tính dòng điện định mức?",
    options: [
      "$12{,}5\\text{ A}$",
      "$6{,}25\\text{ A}$",
      "$5{,}75\\text{ A}$"
    ],
    answers: [0],
    explanation: "$I_{\\text{đm}} = \\dfrac{P_{\\text{đm}}}{U_{\\text{đm}}\\,\\eta_{\\text{đm}}} = \\dfrac{2000}{200\\times 0{,}8} = 12{,}5\\text{ A}$."
  },
  {
    id: 122, chapter: 5,
    question: "Máy phát điện đồng bộ làm việc với tải có phản ứng phần ứng như hình bên ($\\Phi_u$ dọc trục hướng lên). Xác định tính chất của tải?",
    options: [
      "Tải thuần trở $R$",
      "Tải thuần dung $C$",
      "Tải thuần cảm $L$"
    ],
    answers: [1],
    explanation: "Phản ứng phần ứng dọc trục trợ từ (theo quy ước biểu diễn vectơ hướng lên của bộ đề, tương ứng dòng sớm pha $90^\\circ$ so với $E_0$) ứng với <strong>tải thuần dung $C$</strong>."
  },
  {
    id: 123, chapter: 5,
    question: "Nhược điểm của động cơ đồng bộ so với động cơ không đồng bộ lồng sóc. Tìm câu sai?",
    options: [
      "Cùng 1 công suất, động cơ đồng bộ có giá tiền đắt hơn",
      "Vận hành động cơ đồng bộ phức tạp hơn",
      "Hệ số công suất $\\cos\\varphi$ của động cơ đồng bộ thấp hơn"
    ],
    answers: [2],
    explanation: "Động cơ đồng bộ có ưu điểm vượt trội là làm việc được ở $\\cos\\varphi = 1$ hoặc phát $Q$ (cao hơn hẳn ĐCKĐB), nên nói $\\cos\\varphi$ thấp hơn là sai."
  },
  {
    id: 124, chapter: 1,
    question: "Sử dụng phương pháp điện áp 2 nút, tính điện áp $\\dot{U}_{AB}$ và dòng nhánh $\\dot{I}$ đi qua điện trở $R$. Cho $\\dot{E}_1 = 100\\,e^{j90^\\circ}\\text{ V};\\; \\dot{E}_2 = 200\\,e^{-j90^\\circ}\\text{ V};\\; X_L = 10\\,\\Omega;\\; X_C = 10\\,\\Omega;\\; R = 1\\,\\Omega$. Tìm câu đúng?",
    options: [
      "$\\dot{U}_{AB} = -10\\text{ V}$",
      "$\\dot{U}_{AB} = 10\\,e^{j90^\\circ}\\text{ V}$",
      "$\\dot{I} = 20\\text{ A}$"
    ],
    answers: [0],
    explanation: "$\\dot{E}_1 = 100j$ (hướng về $A$), $\\dot{E}_2 = -200j$ (hướng về $B \\Rightarrow$ hướng về $A$ là $+200j$). Áp dụng công thức điện áp 2 nút: $\\dot{U}_{AB} = \\dfrac{\\frac{100j}{10j} + \\frac{200j}{-10j}}{\\frac{1}{10j} + \\frac{1}{-10j} + \\frac{1}{1}} = \\dfrac{10 - 20}{1} = -10\\text{ V}$."
  },
  {
    id: 125, chapter: 2,
    question: "Hỏi các dòng điện thay đổi như thế nào sau khi đóng khóa $K$ (nối $X_L = X_C$ song song nhánh $AC$ của tải $\\Delta$ thuần dung $X_C$)? Tìm câu sai?",
    options: [
      "$I_A$ tăng",
      "$I_B$ không đổi",
      "$I_C$ giảm",
      "$I$ không đổi"
    ],
    answers: [0],
    explanation: "Đóng $K$ gây cộng hưởng song song ở nhánh $AC$ ($I_{CA} = 0$), còn nhánh $AB, BC$ không đổi $\\Rightarrow I_B$ và $I$ không đổi; $I_A$ và $I_C$ đều <strong>giảm</strong> từ $\\sqrt{3}I_p$ xuống $I_p$. Vậy A \"$I_A$ tăng\" là sai."
  },
  {
    id: 126, chapter: 2,
    question: "Mạch điện 3 pha đối xứng có tổng trở dây $Z_d = (1 + 2j)\\,\\Omega$ và tải $\\Delta$ có $Z_1 = (3 - 4j)\\,\\Omega$. Biết $I_1 = 76\\text{ A}$. Xác định $I_2, P, Q, \\cos\\varphi$ toàn mạch. Tìm câu sai?",
    options: [
      "$I_2 = 131{,}6\\text{ A}$",
      "$P = 103968\\text{ W}$",
      "$Q = 34656\\text{ VAr}$",
      "$\\cos\\varphi = 0{,}8$"
    ],
    answers: [3],
    explanation: "$I_2 = \\sqrt{3}\\,I_1 = 76\\sqrt{3} = 131{,}6\\text{ A}$; $P = 3 I_2^2(1) + 3 I_1^2(3) = 103968\\text{ W}$; $Q = 3 I_2^2(2) + 3 I_1^2(-4) = +34656\\text{ VAr}$. Khi đó $\\cos\\varphi = \\dfrac{P}{\\sqrt{P^2+Q^2}} = \\dfrac{3}{\\sqrt{10}} = 0{,}949 \\neq 0{,}8$."
  },
  {
    id: 127, chapter: 1,
    question: "Cho mạch điện $R$ nối tiếp $(X_L \\parallel X_C)$ như hình vẽ. Biết $U = 380\\text{ V};\\; R = X_L = 2 X_C = 38\\,\\Omega$. Tính $U_R, I, I_1, I_2$. Tìm câu đúng?",
    options: [
      "$I_1 = 14{,}1\\text{ A}$",
      "$I_2 = 28{,}3\\text{ A}$",
      "$I = 20\\text{ A}$",
      "$U_R = 0\\text{ V}$"
    ],
    answers: [0],
    explanation: "$X_L = 38\\,\\Omega,\\; X_C = 19\\,\\Omega \\Rightarrow Z_{\\text{ss}} = \\dfrac{(38j)(-19j)}{38j - 19j} = -38j\\,\\Omega \\Rightarrow Z = 38 - 38j \\Rightarrow |Z| = 38\\sqrt{2}\\,\\Omega$. Dòng $I = \\dfrac{380}{38\\sqrt{2}} = 7{,}07\\text{ A}$; $U_{\\text{ss}} = 38\\times 7{,}07 = 268{,}7\\text{ V} \\Rightarrow I_1 = \\dfrac{268{,}7}{19} = 14{,}14\\text{ A}$ (và $I_2 = 7{,}07\\text{ A}$)."
  },
  {
    id: 128, chapter: 3,
    noShuffleOptions: true,
    question: "Một thanh dẫn có dòng điện $I$ nằm trong từ trường của nam châm $N-S$. Chiều của lực điện từ $F_{\\text{đt}}$ trong hình nào đúng?",
    options: [
      "Hình a)",
      "Hình b)",
      "Hình c)"
    ],
    answers: [0],
    explanation: "Áp dụng quy tắc bàn tay trái: $\\vec{B}$ từ $N \\to S$ hướng xuống xuyên vào lòng bàn tay ngửa, dòng điện $I$ đi vào trong ($\\times$) theo chiều 4 ngón tay $\\Rightarrow$ ngón cái chỉ lực $F_{\\text{đt}}$ hướng sang <strong>trái</strong> (Hình a)."
  },
  {
    id: 129, chapter: 3,
    question: "Về máy điện quay, tìm câu sai?",
    options: [
      "Ít nhất có một dây quấn chuyển động tương đối với dây quấn khác",
      "Từ trường máy điện quay nhất thiết phải là từ trường quay",
      "Chức năng chủ yếu của máy điện quay là biến đổi dạng năng lượng (cơ năng sang điện năng hoặc ngược lại)"
    ],
    answers: [1],
    explanation: "Máy điện một chiều là máy điện quay nhưng từ trường chính do cực từ stato sinh ra là <strong>từ trường đứng yên</strong>, không nhất thiết phải là từ trường quay."
  },
  {
    id: 130, chapter: 3,
    noShuffleOptions: true,
    question: "Mạch từ máy biến áp được chế tạo: (1) Bằng thép kỹ thuật điện (A, B); (2) Cán thành những lá mỏng cách điện (C, D). Tìm các câu sai?",
    options: [
      "[1 - Thép kỹ thuật điện] Để giảm tổn hao sắt từ trong máy điện",
      "[1 - Thép kỹ thuật điện] Để giảm tổn hao Phucô",
      "[2 - Cán lá mỏng cách điện] Để giảm tổn hao từ trễ",
      "[2 - Cán lá mỏng cách điện] Để giảm tổn hao Phucô"
    ],
    answers: [1, 2],
    explanation: "Trong cách phân chia 2 ý của câu hỏi: (1) Dùng <strong>thép kỹ thuật điện</strong> chủ yếu để giảm tổn hao từ trễ và tổn hao sắt từ (A đúng, B gán nhầm mục đích sang Phucô); (2) <strong>Cán thành lá mỏng ghép cách điện</strong> để giảm tổn hao dòng xoáy Phucô (D đúng, C sai vì không giảm từ trễ). Do đó cả B và C đều sai (PDF gốc chỉ tô vàng C)."
  },
  {
    id: 131, chapter: 6,
    noShuffleOptions: true,
    question: "Hình 1) biểu diễn từ thông chính, hình 2) biểu diễn từ thông tổng bị méo. Các hình a), b), c) vẽ dòng điện phần ứng và từ thông phần ứng của máy điện 1 chiều. Tìm hình vẽ đúng?",
    options: [
      "Hình a)",
      "Hình b)",
      "Hình c)"
    ],
    answers: [1],
    explanation: "Ở hình 2), từ trường tổng mạnh lên ở mỏm cực trên-phải và dưới-trái. Để tăng cường phía đó, từ thông phần ứng phải đi sang trái trong rôto, đi lên bên trái và đi xuống bên phải ở khe hở cực trên $\\Rightarrow$ đúng với <strong>hình b)</strong>."
  },
  {
    id: 132, chapter: 2,
    question: "Hỏi dòng điện dây sẽ thay đổi như thế nào khi tải $Z$ đối xứng được đấu lại từ hình $\\Delta$ sang hình $Y$ trên cùng lưới điện $U_d$? Tìm câu đúng?",
    options: [
      "$I_{dY} = I_{d\\Delta}$",
      "$I_{dY} = \\dfrac{1}{\\sqrt{3}}I_{d\\Delta}$",
      "$I_{dY} = \\dfrac{1}{2}I_{d\\Delta}$",
      "$I_{dY} = \\dfrac{1}{3}I_{d\\Delta}$"
    ],
    answers: [3],
    explanation: "$I_{dY} = \\dfrac{U_d}{\\sqrt{3}|Z|}$; $I_{d\\Delta} = \\sqrt{3}\\dfrac{U_d}{|Z|} \\implies I_{dY} = \\dfrac{1}{3}I_{d\\Delta}$."
  },
  {
    id: 133, chapter: 2,
    question: "Hỏi các dòng điện thay đổi như thế nào sau khi đóng khóa $K$ (mắc thêm $R_1$ song song nhánh $AC$ của tải $\\Delta$ thuần trở $R$)? Tìm các câu sai?",
    options: [
      "$I_A$ tăng",
      "$I_B$ tăng",
      "$I_C$ giảm"
    ],
    answers: [1, 2],
    explanation: "Khi đóng $K$ mắc $R_1 \\parallel R$ trên nhánh $AC$: nhánh $AB$ và $BC$ không đổi nên $I_B$ <strong>không đổi</strong> (B sai!). Dòng thuần trở $I_{CA}$ tăng làm cả $I_A$ và $I_C$ đều <strong>tăng</strong> (nên C \"$I_C$ giảm\" cũng sai; PDF gốc chỉ tô vàng B)."
  },
  {
    id: 134, chapter: 4,
    noShuffleOptions: true,
    question: "Trong số các đặc tính sau, đường nào đúng là đặc tính cơ của động cơ không đồng bộ 1 pha?",
    options: [
      "Đặc tính 1)",
      "Đặc tính 2)",
      "Đặc tính 3)",
      "Đặc tính 4)"
    ],
    answers: [2],
    explanation: "Động cơ 1 pha không tự mở máy được ($M = 0$ khi $n = 0$, đường đi qua gốc $O$) và là tổng hợp của hai từ trường quay thuận (1) và ngược (4) $\\Rightarrow$ <strong>đặc tính số 3)</strong>."
  },
  {
    id: 135, chapter: 6,
    question: "Đối với động cơ 1 chiều. Tìm câu sai?",
    options: [
      "$E_u = K_E\\,n\\,\\Phi$",
      "$M = K_M\\,\\Phi\\,I_u$",
      "$n = \\dfrac{U}{K_E\\Phi} - \\dfrac{M R_u}{K_E K_M \\Phi^2}$",
      "$n = \\dfrac{U}{K_E\\Phi} + \\dfrac{M R_u}{K_E K_M \\Phi^2}$"
    ],
    answers: [3],
    explanation: "Phương trình đặc tính cơ của động cơ 1 chiều có dấu <strong>trừ</strong> (khi tải $M$ tăng thì tốc độ $n$ giảm): $n = \\dfrac{U}{K_E\\Phi} - \\dfrac{M R_u}{K_E K_M \\Phi^2}$."
  },
  {
    id: 136, chapter: 6,
    question: "Đối với động cơ 1 chiều. Tìm câu sai?",
    options: [
      "$E_u = K_E\\,n\\,\\Phi$",
      "$M = K_M\\,\\Phi^2\\,I_u$",
      "$U = E_u + R_u I_u$",
      "$n = \\dfrac{U}{K_E\\Phi} - \\dfrac{M R_u}{K_E K_M \\Phi^2}$"
    ],
    answers: [1],
    explanation: "Mômen điện từ động cơ 1 chiều tỉ lệ bậc nhất với từ thông $\\Phi$: $M = K_M\\,\\Phi\\,I_u$ (không phải $\\Phi^2$)."
  },
  {
    id: 137, chapter: 3,
    question: "Thông số của máy biến áp 1 pha ký hiệu trên sơ đồ được tính thông qua kết quả đo ở thí nghiệm không tải và ngắn mạch. Tìm câu sai?",
    options: [
      "$Z_n = \\dfrac{U_n}{I_{1\\text{đm}}}$",
      "$r_n = r_1 + r_2' = \\dfrac{P_n}{I_{1\\text{đm}}^2};\\; x_n = x_1 + x_2' = \\sqrt{z_n^2 - r_n^2}$",
      "$z_{th} = \\dfrac{U_{1\\text{đm}}}{I_{th}}$",
      "$r_{th} = \\dfrac{P_n}{I_{th}^2}$"
    ],
    answers: [3],
    explanation: "Điện trở mạch từ hóa $r_{th}$ được xác định từ thí nghiệm <strong>không tải</strong> bằng công suất tổn hao không tải $P_0$: $r_{th} = \\dfrac{P_0}{I_{th}^2}$, không dùng $P_n$."
  },
  {
    id: 138, chapter: 4,
    question: "Cho sơ đồ thay thế một pha động cơ không đồng bộ. Tìm câu sai?",
    options: [
      "$r_{th}$ là điện trở đặc trưng cho tổn hao công suất trong mạch từ stato",
      "$x_{th}$ là điện kháng từ hóa đặc trưng cho từ thông chính stato",
      "$x_2'$ là điện kháng tản dây quấn rôto quy đổi sang stato",
      "$r_2'\\left(\\dfrac{1-s}{s}\\right)$ đặc trưng cho công suất điện từ truyền từ stato sang rôto"
    ],
    answers: [3],
    explanation: "Điện trở giả $r_2'\\dfrac{1-s}{s}$ đặc trưng cho <strong>công suất cơ</strong> $P_{\\text{cơ}}$, còn toàn bộ nhánh $r_2'/s = r_2' + r_2'\\dfrac{1-s}{s}$ mới đặc trưng cho công suất điện từ $P_{\\text{đt}}$."
  },
  {
    id: 139, chapter: 4,
    question: "Tìm công thức sai đối với động cơ không đồng bộ 3 pha?",
    options: [
      "$P_{\\text{cơ}} = P_{\\text{đt}}(1 - s)$",
      "$\\Delta P_{\\text{đ}2} = P_{\\text{đt}}\\cdot s$",
      "$P_{\\text{đt}} = M_{\\text{đt}}\\cdot \\omega_1$",
      "$P_{\\text{đt}} = 3\\sqrt{I_2}\\,r_2'\\left(\\dfrac{1-s}{s}\\right)$"
    ],
    answers: [3],
    explanation: "Công thức đúng là $P_{\\text{đt}} = 3 I_2'^2\\dfrac{r_2'}{s}$, còn $P_{\\text{cơ}} = 3 I_2'^2 r_2'\\dfrac{1-s}{s}$. Đáp án D sai cả $\\sqrt{I_2}$ lẫn hệ số $(1-s)$."
  }
];
