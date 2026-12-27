// Thư viện sơ đồ mạch điện, đồ thị vectơ & đặc tính máy điện (SVG sắc nét, tự thích ứng Sáng/Tối)
// Phủ đầy đủ toàn bộ các câu có hình vẽ trong Bộ đề 139 câu Kỹ thuật điện
(function () {
  "use strict";

  const C = "currentColor";
  const RED = "#dc2626";
  const BLUE = "#2563eb";
  const GREEN = "#16a34a";
  const AMBER = "#d97706";

  // Helper primitives for crisp schematic SVGs
  function svg(w, h, body, label) {
    return `<svg viewBox="0 0 ${w} ${h}" class="question-svg" style="max-width:${Math.min(w + 40, 480)}px" role="img" aria-label="${label || "Sơ đồ mạch điện"}">${body}</svg>`;
  }
  const ln = (x1, y1, x2, y2, sw = 1.8, col = C, dash = "") =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
  const dot = (x, y, r = 2.6, col = C, fill = null) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill || col}" stroke="${col}" stroke-width="1.2"/>`;
  const term = (x, y, r = 3) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--surface, #fff)" stroke="${C}" stroke-width="1.8"/>`;
  const txt = (x, y, s, sz = 11.5, col = C, anchor = "middle", w = 600) =>
    `<text x="${x}" y="${y}" font-size="${sz}" font-weight="${w}" fill="${col}" text-anchor="${anchor}">${s}</text>`;

  // Arrow head pointing along direction (x1,y1)->(x2,y2) at tip (x2,y2)
  function arr(x1, y1, x2, y2, col = C, sw = 1.7, head = 7) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const p1x = (x2 - head * Math.cos(a - 0.45)).toFixed(1);
    const p1y = (y2 - head * Math.sin(a - 0.45)).toFixed(1);
    const p2x = (x2 - head * Math.cos(a + 0.45)).toFixed(1);
    const p2y = (y2 - head * Math.sin(a + 0.45)).toFixed(1);
    return `${ln(x1, y1, x2, y2, sw, col)}<polygon points="${x2},${y2} ${p1x},${p1y} ${p2x},${p2y}" fill="${col}"/>`;
  }
  function openArr(x, y, dir = "r", col = C) {
    if (dir === "r") return `<polyline points="${x - 6},${y - 4} ${x},${y} ${x - 6},${y + 4}" fill="none" stroke="${col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (dir === "l") return `<polyline points="${x + 6},${y - 4} ${x},${y} ${x + 6},${y + 4}" fill="none" stroke="${col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (dir === "d") return `<polyline points="${x - 4},${y - 6} ${x},${y} ${x + 4},${y - 6}" fill="none" stroke="${col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
    return `<polyline points="${x - 4},${y + 6} ${x},${y} ${x + 4},${y + 6}" fill="none" stroke="${col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  // Resistor (IEC rectangle) horizontal centered at (cx,cy), length len=34, height=13
  function resH(cx, cy, label = "", dy = -11, len = 34) {
    const x = cx - len / 2, y = cy - 6.5;
    return `<rect x="${x}" y="${y}" width="${len}" height="13" fill="var(--surface, #fff)" stroke="${C}" stroke-width="1.8"/>` +
      (label ? txt(cx, cy + dy, label) : "");
  }
  function resV(cx, cy, label = "", dx = 16, len = 32) {
    const x = cx - 6.5, y = cy - len / 2;
    return `<rect x="${x}" y="${y}" width="13" height="${len}" fill="var(--surface, #fff)" stroke="${C}" stroke-width="1.8"/>` +
      (label ? txt(cx + dx, cy + 4, label, 11.5, C, dx >= 0 ? "start" : "end") : "");
  }

  // Inductor (3 bumps) horizontal centered at (cx,cy), span 36
  function indH(cx, cy, label = "", dy = -12) {
    const x0 = cx - 18;
    const d = `M ${x0},${cy} q 6,-11 12,0 q 6,-11 12,0 q 6,-11 12,0`;
    return `<rect x="${x0}" y="${cy - 4}" width="36" height="8" fill="var(--surface, #fff)"/>` +
      `<path d="${d}" fill="none" stroke="${C}" stroke-width="1.8"/>` +
      (label ? txt(cx, cy + dy, label) : "");
  }
  function indV(cx, cy, label = "", dx = 15) {
    const y0 = cy - 18;
    const d = `M ${cx},${y0} q 11,6 0,12 q 11,6 0,12 q 11,6 0,12`;
    return `<rect x="${cx - 4}" y="${y0}" width="8" height="36" fill="var(--surface, #fff)"/>` +
      `<path d="${d}" fill="none" stroke="${C}" stroke-width="1.8"/>` +
      (label ? txt(cx + dx, cy + 4, label, 11.5, C, dx >= 0 ? "start" : "end") : "");
  }

  // Capacitor horizontal centered at (cx,cy)
  function capH(cx, cy, label = "", dy = -13) {
    return `<rect x="${cx - 4}" y="${cy - 10}" width="8" height="20" fill="var(--surface, #fff)"/>` +
      ln(cx - 4, cy - 10, cx - 4, cy + 10, 2.2) +
      ln(cx + 4, cy - 10, cx + 4, cy + 10, 2.2) +
      (label ? txt(cx, cy + dy, label) : "");
  }
  function capV(cx, cy, label = "", dx = 15) {
    return `<rect x="${cx - 10}" y="${cy - 4}" width="20" height="8" fill="var(--surface, #fff)"/>` +
      ln(cx - 10, cy - 4, cx + 10, cy - 4, 2.2) +
      ln(cx - 10, cy + 4, cx + 10, cy + 4, 2.2) +
      (label ? txt(cx + dx, cy + 4, label, 11.5, C, dx >= 0 ? "start" : "end") : "");
  }

  // Meter circle (A, V, W)
  function meter(cx, cy, sym, r = 12) {
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--surface, #fff)" stroke="${C}" stroke-width="1.8"/>` +
      txt(cx, cy + 4, sym, 11.5, C, "middle", 700);
  }

  // Voltage source circle with arrow inside
  function emf(cx, cy, dir = "u", label = "", lx = 0, ly = 0) {
    let a = "";
    if (dir === "u") a = arr(cx, cy + 8, cx, cy - 8, C, 1.6, 5);
    else if (dir === "d") a = arr(cx, cy - 8, cx, cy + 8, C, 1.6, 5);
    else if (dir === "r") a = arr(cx - 8, cy, cx + 8, cy, C, 1.6, 5);
    else a = arr(cx + 8, cy, cx - 8, cy, C, 1.6, 5);
    return `<circle cx="${cx}" cy="${cy}" r="12" fill="var(--surface, #fff)" stroke="${C}" stroke-width="1.8"/>` +
      a + (label ? txt(cx + lx, cy + ly, label) : "");
  }

  // Switch K (horizontal open switch centered at cx,cy)
  function swH(cx, cy, label = "K", dy = -12) {
    return `<rect x="${cx - 11}" y="${cy - 3}" width="22" height="6" fill="var(--surface, #fff)"/>` +
      dot(cx - 10, cy, 2.2) + dot(cx + 10, cy, 2.2) +
      ln(cx - 10, cy, cx + 8, cy - 10, 1.8) +
      (label ? txt(cx, cy + dy, label, 11) : "");
  }
  function swV(cx, cy, label = "K", dx = 14) {
    return `<rect x="${cx - 3}" y="${cy - 11}" width="6" height="22" fill="var(--surface, #fff)"/>` +
      dot(cx, cy - 10, 2.2) + dot(cx, cy + 10, 2.2) +
      ln(cx, cy - 10, cx + 10, cy + 8, 1.8) +
      (label ? txt(cx + dx, cy + 3, label, 11, C, "start") : "");
  }

  // Salient-pole N-S synchronous machine stator/rotor sketch for armature reaction (Q29,37,40,112,122)
  function syncPole(vecCode, title) {
    // N on top, S on bottom
    const frame = `
      <path d="M 48,26 C 48,10 112,10 112,26 L 106,36 L 90,36 L 90,94 L 106,94 L 112,104 C 112,120 48,120 48,104 L 54,94 L 70,94 L 70,36 L 54,36 Z"
        fill="var(--surface-2, #f1f5f9)" stroke="${C}" stroke-width="2"/>
      ${txt(80, 27, "N", 13, RED, "middle", 800)}
      ${txt(80, 113, "S", 13, BLUE, "middle", 800)}
    `;
    return svg(168, 130, frame + vecCode, title);
  }

  const D = {};

  // Q1: Node with a-R(i1)->node, b-L(i2 up)->node, c-C(i3 left)->node
  D[1] = svg(280, 115,
    ln(24, 34, 250, 34) + ln(150, 34, 150, 102) +
    resH(84, 34, "R", 20) + indV(150, 68, "L", -14) + capH(206, 34, "C", 22) +
    term(24, 34) + term(150, 102) + term(250, 34) + dot(150, 34) +
    openArr(52, 34, "r", BLUE) + txt(52, 52, "i₁", 11.5, BLUE) +
    openArr(150, 44, "u", BLUE) + txt(166, 52, "i₂", 11.5, BLUE) +
    openArr(180, 34, "l", BLUE) + txt(182, 23, "i₃", 11.5, BLUE) +
    txt(24, 24, "a") + txt(160, 106, "b") + txt(250, 24, "c"),
    "Mạch nút 3 nhánh R, L, C"
  );

  // Q4: Pure inductor L with i entering top, uL pointing down
  D[4] = svg(165, 115,
    ln(34, 24, 114, 24) + ln(114, 24, 114, 92) + ln(114, 92, 34, 92) +
    indV(114, 58, "L", -18) +
    arr(34, 24, 34, 92, RED, 1.6) + txt(47, 62, "u_L", 11.5, RED) +
    openArr(74, 24, "r", BLUE) + txt(74, 16, "i", 11.5, BLUE) +
    dot(34, 24) + dot(34, 92),
    "Cuộn dây lý tưởng L"
  );

  // Q5 & Q106: Single-phase load Z with u down, i right
  const svgLoadZ = svg(165, 110,
    ln(34, 24, 118, 24) + ln(118, 24, 118, 88) + ln(118, 88, 34, 88) +
    resV(118, 56, "Z", -16) +
    arr(34, 24, 34, 88, RED, 1.6) + txt(46, 58, "u", 11.5, RED) +
    openArr(76, 24, "r", BLUE) + txt(76, 16, "i", 11.5, BLUE) +
    term(34, 24) + term(34, 88),
    "Mạch 1 pha tải Z"
  );
  D[5] = svgLoadZ;
  D[106] = svgLoadZ;

  // Q6 & Q27: R in series with [ XL || (XL + XC) ]
  const svgResBridge = svg(285, 120,
    ln(24, 34, 146, 34) + ln(146, 20, 246, 20) + ln(146, 62, 246, 62) +
    ln(146, 20, 146, 62) + ln(246, 20, 246, 62) +
    ln(246, 40, 266, 40) + ln(266, 40, 266, 102) + ln(266, 102, 24, 102) +
    resH(96, 34, "R", -12) + indH(196, 20, "X_L", -12) +
    indH(174, 62, "X_L", 19) + capH(222, 62, "X_C", 19) +
    arr(24, 34, 24, 102, RED, 1.6) + txt(36, 72, "U", 11.5, RED) +
    openArr(58, 34, "r", BLUE) + txt(58, 24, "I", 11.5, BLUE),
    "Mạch R nối tiếp [XL song song (XL nối tiếp XC)]"
  );
  D[6] = svgResBridge;
  D[27] = svgResBridge;

  // Q8: 3-phase balanced load P1 || 3-phase Z2
  D[8] = svg(315, 130,
    ln(24, 24, 224, 24) + ln(24, 48, 224, 48) + ln(24, 72, 224, 72) +
    txt(14, 28, "A") + txt(14, 52, "B") + txt(14, 76, "C") +
    arr(36, 24, 36, 48, RED, 1.5, 5) + txt(47, 41, "U_d", 10.5, RED) +
    openArr(64, 24, "r", BLUE) + txt(64, 16, "I", 11, BLUE) +
    openArr(152, 24, "r", BLUE) + txt(152, 16, "I₁", 11, BLUE) +
    // Load 1 box
    `<rect x="224" y="16" width="76" height="64" rx="4" fill="var(--surface-2, #f8fafc)" stroke="${C}" stroke-width="1.8"/>` +
    txt(262, 36, "Tải 3 pha", 10.5) + txt(262, 52, "đối xứng", 10.5) + txt(262, 68, "P₁, cosφ₁", 10, BLUE) +
    // Z2 branch (Delta/3-phase)
    ln(92, 24, 92, 112) + ln(136, 48, 136, 100) + ln(184, 72, 184, 112) +
    ln(92, 112, 184, 112) + ln(92, 100, 184, 100) +
    resH(114, 100, "", 0, 22) + resH(162, 100, "", 0, 22) + resH(138, 112, "Z₂", 15, 26) +
    openArr(92, 86, "d", BLUE) + txt(104, 88, "I₂", 10.5, BLUE) +
    dot(92, 24) + dot(136, 48) + dot(184, 72),
    "Mạch 3 pha đối xứng gồm tải 1 và tải Z2"
  );

  // Q11: Transformer with tap switch K (a->b) and W, A, V meters
  D[11] = svg(335, 115,
    ln(20, 32, 118, 32) + ln(20, 92, 152, 92) +
    arr(20, 32, 20, 92, RED, 1.6) + txt(34, 65, "U~", 11, RED) +
    meter(54, 32, "A") + meter(96, 32, "W") +
    ln(96, 44, 96, 92, 1.3) + dot(96, 92) +
    ln(118, 32, 118, 52) + dot(118, 52) + ln(118, 52, 136, 40) + txt(112, 58, "K", 10.5) +
    dot(138, 38, 2.2) + txt(138, 30, "a", 10.5, RED) +
    dot(138, 54, 2.2) + txt(128, 60, "b", 10.5, RED) +
    ln(138, 38, 152, 38) + ln(138, 54, 152, 54) +
    // Primary & core & secondary
    indV(152, 65, "", 0) + ln(152, 38, 152, 47) + ln(152, 83, 152, 92) +
    ln(168, 36, 168, 90, 2.4) + ln(173, 36, 173, 90, 2.4) +
    indV(188, 65, "", 0) + ln(188, 34, 188, 47) + ln(188, 83, 188, 92) +
    // Secondary circuit
    ln(188, 34, 310, 34) + ln(188, 92, 310, 92) + ln(310, 34, 310, 92) +
    meter(236, 34, "A") + ln(268, 34, 268, 92) + meter(268, 63, "V") +
    resV(310, 63, "R_pt", -16) + dot(268, 34) + dot(268, 92) +
    txt(171, 106, "MBA", 10.5),
    "Sơ đồ máy biến áp với khóa K chuyển từ a sang b"
  );

  // Q12: Autotransformer with adjustable W2
  D[12] = svg(250, 115,
    ln(24, 48, 126, 48) + ln(24, 96, 224, 96) +
    arr(24, 48, 24, 96, RED, 1.6) + txt(37, 74, "U₁", 11, RED) +
    openArr(78, 48, "r", BLUE) + txt(78, 62, "I₁", 11, BLUE) +
    // Auto coil
    ln(126, 22, 126, 96) + indV(126, 44, "", 0) + indV(126, 74, "", 0) +
    ln(116, 22, 116, 92, 2.4) +
    // Sliding tap arrow for W2
    arr(148, 22, 130, 22, RED, 1.8, 5) + ln(148, 22, 224, 22) + ln(224, 22, 224, 96) +
    openArr(186, 22, "r", BLUE) + txt(186, 14, "I₂", 11, BLUE) +
    resV(224, 58, "R", -16),
    "Máy biến áp tự ngẫu điều chỉnh số vòng W2"
  );

  // Q14: 3-phase Delta of R with switch K on bottom branch BC
  D[14] = svg(265, 130,
    ln(24, 20, 174, 20) + ln(24, 96, 120, 96) + ln(24, 114, 232, 114) + ln(232, 114, 232, 96) +
    txt(14, 24, "A") + txt(14, 100, "B") + txt(14, 118, "C") +
    openArr(82, 20, "r", BLUE) + txt(82, 33, "I_A", 11, BLUE) +
    openArr(82, 96, "r", BLUE) + txt(82, 88, "I_B", 11, BLUE) +
    openArr(82, 114, "r", BLUE) + txt(82, 108, "I_C", 11, BLUE) +
    // Triangle vertices: top(174,20), bl(120,96), br(232,96)
    ln(174, 20, 120, 96) + ln(174, 20, 232, 96) + ln(120, 96, 232, 96) +
    resH(198, 96, "R", -12, 28) + swH(150, 96, "K", 16) +
    txt(136, 54, "R", 11.5) + txt(216, 54, "R", 11.5) +
    arr(196, 36, 214, 62, BLUE, 1.5, 5) + txt(222, 42, "I", 11, BLUE),
    "Tải 3 pha nối tam giác R có khóa K trên nhánh BC"
  );

  // Q16: 3-phase balanced load + Delta capacitor bank Xc
  D[16] = svg(315, 128,
    ln(24, 24, 224, 24) + ln(24, 48, 224, 48) + ln(24, 72, 224, 72) +
    txt(14, 28, "A") + txt(14, 52, "B") + txt(14, 76, "C") +
    arr(36, 24, 36, 48, RED, 1.5, 5) + txt(47, 41, "U_d", 10.5, RED) +
    openArr(64, 24, "r", BLUE) + txt(64, 16, "I", 11, BLUE) +
    openArr(152, 24, "r", BLUE) + txt(152, 16, "I₁", 11, BLUE) +
    `<rect x="224" y="16" width="76" height="64" rx="4" fill="var(--surface-2, #f8fafc)" stroke="${C}" stroke-width="1.8"/>` +
    txt(262, 38, "Tải 3 pha", 10.5) + txt(262, 54, "đối xứng", 10.5) +
    // Cap bank
    ln(96, 24, 96, 112) + ln(136, 48, 136, 98) + ln(176, 72, 176, 112) +
    ln(96, 98, 176, 98) + ln(96, 112, 176, 112) +
    capH(116, 98, "", 0) + capH(156, 98, "", 0) + capH(136, 112, "X_C", 16) +
    openArr(96, 86, "d", BLUE) + txt(108, 88, "I₂", 10.5, BLUE) +
    dot(96, 24) + dot(136, 48) + dot(176, 72),
    "Mạch 3 pha có bộ tụ bù Xc"
  );

  // Q18: Induction motor n-M curves 1, 2, 3 with rotor starting resistance
  D[18] = svg(260, 155,
    arr(34, 136, 34, 14, C, 1.8) + arr(34, 136, 242, 136, C, 1.8) +
    txt(46, 22, "n", 12, C, "start", 700) + txt(238, 128, "M", 12, C, "end", 700) +
    txt(22, 42, "n₁", 11.5) + txt(24, 144, "O", 11) +
    // Curve 1 (natural)
    `<path d="M 34,38 C 125,40 184,52 184,68 C 184,84 156,108 134,136" fill="none" stroke="${C}" stroke-width="2"/>` +
    txt(196, 62, "1)", 11.5, C, "start", 700) +
    // Curve 2 (rm2)
    `<path d="M 34,38 C 102,52 184,78 184,96 C 184,112 162,126 150,136" fill="none" stroke="${RED}" stroke-width="2"/>` +
    txt(196, 96, "2)", 11.5, RED, "start", 700) +
    // Curve 3 (rm3 > rm2)
    `<path d="M 34,38 C 82,66 154,102 184,122 C 194,128 196,133 192,136" fill="none" stroke="${BLUE}" stroke-width="2"/>` +
    txt(206, 124, "3)", 11.5, BLUE, "start", 700),
    "Đặc tính cơ mở máy động cơ rôto dây quấn"
  );

  // Q20: DC shunt motor n(I) lines a and b
  D[20] = svg(260, 150,
    arr(42, 130, 42, 14, C, 1.8) + arr(42, 130, 240, 130, C, 1.8) +
    txt(50, 20, "n (vòng/phút)", 10.5, C, "start", 700) + txt(238, 122, "I (A)", 10.5, C, "end", 700) +
    // 1000, 900, 600 ticks
    txt(36, 40, "1000", 10, C, "end") + txt(36, 56, "900", 10, C, "end") + txt(36, 92, "600", 10, C, "end") + txt(36, 134, "0", 10, C, "end") +
    txt(120, 144, "20", 10) + txt(198, 144, "40", 10) +
    ln(42, 36, 198, 36, 1.1, C, "3 3") + ln(42, 52, 198, 52, 1.1, C, "3 3") + ln(42, 88, 198, 88, 1.1, C, "3 3") +
    ln(198, 36, 198, 130, 1.1, C, "3 3") +
    // Line a: (0,1000)->(40,900)
    ln(42, 36, 198, 52, 2.2, BLUE) + txt(208, 56, "a)", 11.5, BLUE, "start", 700) +
    // Line b: (0,1000)->(40,600)
    ln(42, 36, 198, 88, 2.2, RED) + txt(208, 92, "b)", 11.5, RED, "start", 700),
    "Đặc tính tốc độ động cơ một chiều đường a và b"
  );

  // Q22: Two branches a) and b) with R and e (down vs up)
  D[22] = svg(250, 125,
    // Branch a
    ln(24, 22, 86, 22) + ln(86, 22, 86, 98) + ln(86, 98, 24, 98) +
    arr(24, 22, 24, 98, RED, 1.6) + txt(35, 62, "u", 11.5, RED) +
    openArr(54, 22, "r", BLUE) + txt(54, 15, "i", 11.5, BLUE) +
    resV(86, 46, "R", 12, 24) + emf(86, 80, "d", "e", 17, 4) + txt(55, 116, "a)", 11.5, C, "middle", 700) +
    // Branch b
    ln(144, 22, 206, 22) + ln(206, 22, 206, 98) + ln(206, 98, 144, 98) +
    arr(144, 22, 144, 98, RED, 1.6) + txt(155, 62, "u", 11.5, RED) +
    openArr(174, 22, "r", BLUE) + txt(174, 15, "i", 11.5, BLUE) +
    resV(206, 46, "R", 12, 24) + emf(206, 80, "u", "e", 17, 4) + txt(175, 116, "b)", 11.5, C, "middle", 700),
    "Nhánh a và b chứa R và sđđ e"
  );

  // Q23: W meter, V meter, (C-R-A2) || (L-A3)
  D[23] = svg(285, 140,
    ln(24, 28, 250, 28) + ln(24, 124, 250, 124) +
    arr(24, 28, 24, 124, RED, 1.6) + txt(36, 78, "U", 11.5, RED) +
    meter(76, 28, "W") + ln(76, 40, 76, 124, 1.2) + dot(76, 124) +
    openArr(136, 28, "r", BLUE) + txt(136, 20, "I₁", 11, BLUE) +
    // V meter across R + A2 (connected below C at y=60 to bottom rail y=124, matching PDF p.5)
    ln(146, 60, 198, 60) + ln(146, 60, 146, 124) + meter(146, 92, "V") + dot(198, 60) + dot(146, 124) +
    // Branch 2: C + R + A2
    ln(198, 28, 198, 124) + capV(198, 48, "C", -15) + resV(198, 80, "R", 12, 24) + meter(198, 110, "A₂", 11) +
    txt(213, 98, "I₂", 10.5, BLUE) + dot(198, 28) + dot(198, 124) +
    // Branch 3: L + A3
    ln(250, 28, 250, 124) + indV(250, 68, "L", 13) + meter(250, 110, "A₃", 11) +
    txt(266, 98, "I₃", 10.5, BLUE),
    "Mạch xoay chiều có Oát kế, Vôn kế, nhánh C-R và nhánh L"
  );

  // Q24, Q25, Q83: Series RLC + Phasor diagram (lead / lag / in-phase)
  function svgRlcPhasor(mode) {
    const ckt =
      ln(18, 24, 118, 24) + ln(118, 24, 118, 90) + ln(118, 90, 18, 90) +
      arr(18, 24, 18, 90, RED, 1.6) + txt(30, 60, "U", 11, RED) +
      resH(68, 24, "R", -12, 30) + indV(118, 56, "L", -15) + capH(68, 90, "C", -13) +
      openArr(44, 90, "l", BLUE) + txt(44, 80, "I", 10.5, BLUE);
    let vec = "";
    if (mode === "lead") {
      vec = arr(156, 76, 260, 76, RED, 2) + txt(262, 68, "U̇", 12, RED) +
        arr(156, 76, 206, 30, BLUE, 2) + txt(212, 28, "İ", 12, BLUE) +
        txt(188, 66, "α", 11);
    } else if (mode === "lag") {
      vec = arr(156, 40, 260, 40, RED, 2) + txt(262, 32, "U̇", 12, RED) +
        arr(156, 40, 214, 82, BLUE, 2) + txt(222, 84, "İ", 12, BLUE) +
        txt(190, 56, "α", 11);
    } else {
      vec = arr(156, 62, 262, 62, RED, 2) + txt(264, 54, "U̇", 12, RED) +
        arr(156, 54, 224, 54, BLUE, 2) + txt(222, 46, "İ", 12, BLUE);
    }
    return svg(285, 112, ckt + vec, "Mạch RLC nối tiếp và đồ thị vectơ");
  }
  D[24] = svgRlcPhasor("lead");
  D[25] = svgRlcPhasor("lag");
  D[83] = svgRlcPhasor("same");

  // Q28: Three vector addition diagrams a/, b/, c/
  D[28] = svg(360, 112,
    // a/ triangle: I1 right, I2 down-right, I sum
    arr(16, 26, 68, 26, BLUE, 2) + txt(42, 18, "I₁", 11, BLUE) +
    arr(68, 26, 102, 74, GREEN, 2) + txt(94, 48, "I₂", 11, GREEN) +
    arr(16, 26, 102, 74, RED, 2) + txt(52, 62, "I", 11, RED) + txt(56, 102, "a)", 11.5, C, "middle", 700) +
    // b/ parallelogram: I1 right, I2 down-right
    arr(134, 26, 186, 26, BLUE, 2) + txt(160, 18, "I₁", 11, BLUE) +
    arr(134, 26, 168, 74, GREEN, 2) + txt(142, 60, "I₂", 11, GREEN) +
    ln(186, 26, 220, 74, 1.3, C, "3 3") + ln(168, 74, 220, 74, 1.3, C, "3 3") +
    arr(134, 26, 220, 74, RED, 2) + txt(224, 66, "I", 11, RED) + txt(178, 102, "b)", 11.5, C, "middle", 700) +
    // c/ parallelogram with I2 UP-right (WRONG!)
    arr(256, 74, 308, 74, BLUE, 2) + txt(282, 88, "I₁", 11, BLUE) +
    arr(256, 74, 290, 26, GREEN, 2) + txt(262, 42, "I₂", 11, GREEN) +
    ln(308, 74, 342, 26, 1.3, C, "3 3") + ln(290, 26, 342, 26, 1.3, C, "3 3") +
    arr(256, 74, 342, 26, RED, 2) + txt(344, 22, "I", 11, RED) + txt(298, 102, "c)", 11.5, C, "middle", 700),
    "Ba cách biểu diễn tổng vectơ dòng điện"
  );

  // Synchronous machine armature reaction sketches (Q29, Q37, Q40, Q112, Q122)
  D[29] = syncPole(arr(80, 62, 138, 62, RED, 2) + txt(138, 54, "E₀", 11.5, RED) + arr(80, 62, 80, 92, BLUE, 2.2) + txt(68, 82, "I", 11.5, BLUE), "Phản ứng phần ứng I hướng xuống");
  D[37] = syncPole(arr(80, 66, 138, 66, RED, 2) + txt(138, 58, "E₀", 11.5, RED) + arr(80, 66, 80, 36, BLUE, 2.2) + txt(68, 50, "I", 11.5, BLUE), "Phản ứng phần ứng I hướng lên");
  D[40] = syncPole(arr(80, 68, 138, 68, RED, 2) + txt(138, 60, "E₀", 11.5, RED) + arr(80, 68, 120, 40, BLUE, 2.2) + txt(124, 36, "I", 11.5, BLUE), "Phản ứng phần ứng I xiên lên phải");
  D[112] = syncPole(arr(80, 64, 144, 64, RED, 2) + txt(146, 55, "E₀", 11.5, RED) + arr(80, 56, 122, 56, BLUE, 2.2) + txt(112, 48, "I", 11.5, BLUE), "Phản ứng phần ứng I cùng chiều E0");
  D[122] = syncPole(arr(80, 88, 80, 38, BLUE, 2.2) + txt(96, 62, "Φ_ư", 11.5, BLUE, "start"), "Phản ứng phần ứng từ thông Φư hướng lên");

  // Q32: XC + (R2-X2) || (R1-X1)
  D[32] = svg(280, 128,
    ln(24, 24, 240, 24) + ln(24, 112, 240, 112) +
    arr(24, 24, 24, 112, RED, 1.6) + txt(36, 70, "U", 11.5, RED) +
    openArr(64, 24, "r", BLUE) + txt(64, 16, "I", 11, BLUE) +
    capH(104, 24, "X_C", 20) +
    // Branch 2 (middle): R2 + cap X2
    ln(166, 24, 166, 112) + resV(166, 48, "R₂", 11, 24) + capV(166, 90, "X₂", 13) +
    openArr(166, 70, "d", BLUE) + txt(178, 72, "I₂", 10.5, BLUE) + dot(166, 24) + dot(166, 112) +
    // Branch 1 (right): R1 + ind X1
    ln(240, 24, 240, 112) + resV(240, 48, "R₁", 11, 24) + indV(240, 90, "X₁", 13) +
    openArr(240, 70, "d", BLUE) + txt(252, 72, "I₁", 10.5, BLUE),
    "Mạch XC nối tiếp hai nhánh song song R2-X2 và R1-X1"
  );

  // Q33 & Q111: R || XC
  const svgRparXC = svg(215, 115,
    ln(24, 22, 180, 22) + ln(24, 96, 180, 96) +
    arr(24, 22, 24, 96, RED, 1.6) + txt(37, 62, "U~", 11, RED) +
    openArr(66, 22, "r", BLUE) + txt(66, 14, "I", 11, BLUE) +
    ln(116, 22, 116, 96) + resV(116, 60, "R", 12, 28) + openArr(116, 36, "d", BLUE) + txt(104, 38, "I₁", 10.5, BLUE) +
    ln(180, 22, 180, 96) + capV(180, 60, "X_C", 13) + openArr(180, 36, "d", BLUE) + txt(193, 38, "I₂", 10.5, BLUE) +
    dot(116, 22) + dot(116, 96),
    "Mạch R song song XC"
  );
  D[33] = svgRparXC;
  D[111] = svgRparXC;

  // Q34: XC || XL
  D[34] = svg(205, 105,
    ln(24, 22, 168, 22) + ln(24, 86, 168, 86) +
    arr(24, 22, 24, 86, RED, 1.6) + txt(36, 56, "U", 11.5, RED) +
    ln(102, 22, 102, 86) + capV(102, 54, "X_C", -15) + dot(102, 22) + dot(102, 86) +
    ln(168, 22, 168, 86) + indV(168, 54, "X_L", -15),
    "Mạch XC song song XL"
  );

  // Q35: R + (XL-R1) || (XC-R2)
  D[35] = svg(265, 128,
    ln(24, 24, 224, 24) + ln(24, 112, 224, 112) +
    arr(24, 24, 24, 112, RED, 1.6) + txt(36, 70, "U", 11.5, RED) +
    resH(78, 24, "R", 20, 30) + openArr(112, 24, "r", BLUE) + txt(112, 16, "I", 11, BLUE) +
    ln(142, 24, 142, 112) + indV(142, 48, "X_L", 13) + resV(142, 90, "R₁", 12, 24) +
    openArr(142, 70, "d", BLUE) + txt(155, 72, "I₁", 10.5, BLUE) + dot(142, 24) + dot(142, 112) +
    ln(224, 24, 224, 112) + capV(224, 48, "X_C", 13) + resV(224, 90, "R₂", 12, 24) +
    openArr(224, 70, "d", BLUE) + txt(237, 72, "I₂", 10.5, BLUE),
    "Mạch phương pháp dòng điện nhánh"
  );

  // Q41, Q42, Q43: Synchronous motor phasor diagrams
  D[41] = svg(220, 120,
    arr(26, 62, 152, 62, RED, 2) + txt(154, 52, "U̇", 12, RED) +
    arr(26, 62, 192, 98, C, 2) + txt(162, 108, "Ė₀", 12, C) +
    arr(192, 98, 152, 62, AMBER, 1.6) +
    arr(26, 62, 54, 18, BLUE, 2) + txt(42, 18, "İ", 12, BLUE),
    "Đồ thị vectơ động cơ đồng bộ quá kích từ"
  );
  D[42] = svg(220, 120,
    arr(28, 52, 174, 26, RED, 2) + txt(176, 20, "U̇", 12, RED) +
    arr(28, 52, 152, 86, C, 2) + txt(166, 94, "Ė₀", 12, C) +
    arr(152, 86, 174, 26, AMBER, 1.6) +
    arr(28, 52, 74, 104, BLUE, 2) + txt(84, 104, "İ", 12, BLUE),
    "Đồ thị vectơ động cơ đồng bộ thiếu kích từ"
  );
  D[43] = svg(220, 112,
    arr(24, 28, 182, 28, RED, 2) + txt(186, 24, "U̇", 12, RED) +
    arr(24, 38, 132, 38, BLUE, 2) + txt(136, 48, "İ", 12, BLUE) +
    arr(24, 28, 182, 90, C, 2) + txt(190, 96, "Ė₀", 12, C) +
    arr(182, 90, 182, 28, AMBER, 1.6),
    "Đồ thị vectơ động cơ đồng bộ cos phi = 1"
  );

  // Q44: Synchronous generator external characteristics U(I)
  D[44] = svg(225, 130,
    arr(34, 114, 34, 14, C, 1.8) + arr(34, 114, 208, 114, C, 1.8) +
    txt(22, 20, "U", 12, C, "middle", 700) + txt(204, 105, "I", 12, C, "middle", 700) +
    txt(20, 62, "E₀", 11.5) + txt(24, 118, "0", 10.5) +
    ln(34, 58, 166, 24, 2.2, GREEN) + txt(176, 28, "3", 12, GREEN, "start", 700) +
    ln(34, 58, 166, 78, 2.2, BLUE) + txt(176, 82, "1", 12, BLUE, "start", 700) +
    ln(34, 58, 166, 98, 2.2, RED) + txt(176, 102, "2", 12, RED, "start", 700),
    "Đường đặc tính ngoài của máy phát đồng bộ"
  );

  // Q45: 3-phase 4-wire Y load with Wattmeter on phase A
  D[45] = svg(265, 118,
    ln(26, 24, 224, 24) + ln(26, 48, 224, 48) + ln(26, 72, 224, 72) + ln(26, 96, 224, 96) +
    ln(224, 24, 224, 96) +
    txt(16, 28, "A") + txt(16, 52, "B") + txt(16, 76, "C") + txt(16, 100, "N") +
    arr(42, 48, 42, 72, RED, 1.5, 5) + txt(54, 65, "U_d", 10.5, RED) +
    meter(112, 24, "W") + ln(112, 36, 112, 96, 1.2) + dot(112, 96) +
    openArr(78, 24, "r", BLUE) + txt(78, 16, "I", 11, BLUE) +
    resH(178, 24, "Z", -11, 28) + resH(178, 48, "Z", -11, 28) + resH(178, 72, "Z", -11, 28),
    "Mạch 3 pha 4 dây có Oát kế đo công suất pha A"
  );

  // Q46: Four single-branch circuits a/, b/, c/, d/
  D[46] = svg(370, 74,
    ln(10, 26, 82, 26) + resH(46, 26, "R₁", 20, 30) + txt(46, 64, "a)", 11.5, C, "middle", 700) +
    ln(98, 26, 170, 26) + indH(134, 26, "X_L1", 20) + txt(134, 64, "b)", 11.5, C, "middle", 700) +
    ln(186, 26, 268, 26) + resH(212, 26, "R₂", 20, 24) + capH(248, 26, "X_C", 20) + txt(227, 64, "c)", 11.5, C, "middle", 700) +
    ln(284, 26, 364, 26) + resH(308, 26, "R₃", 20, 22) + indH(344, 26, "X_L2", 20) + txt(324, 64, "d)", 11.5, C, "middle", 700),
    "Bốn sơ đồ nhánh a, b, c, d"
  );

  // Q49: Branch with e1 (right) and e2 (left), u pointing right
  D[49] = svg(235, 92,
    ln(24, 34, 210, 34) + ln(24, 34, 24, 66) + ln(210, 34, 210, 66) +
    openArr(48, 34, "r", BLUE) + txt(48, 24, "i", 11.5, BLUE) +
    emf(90, 34, "r", "e₁", 0, -17) + emf(154, 34, "l", "e₂", 0, -17) +
    arr(24, 66, 210, 66, RED, 1.8) + txt(117, 58, "u", 11.5, RED) + dot(24, 66) + dot(210, 66),
    "Nhánh gồm hai nguồn e1 ngược chiều e2"
  );

  // Q51 & Q57: Capacitor C in parallel with R-L load
  const svgCapComp = svg(225, 118,
    ln(24, 22, 188, 22) + ln(24, 98, 188, 98) +
    arr(24, 22, 24, 98, RED, 1.6) + txt(36, 62, "U", 11.5, RED) +
    openArr(64, 22, "r", BLUE) + txt(64, 14, "I", 11, BLUE) +
    ln(108, 22, 108, 98) + capV(108, 60, "C", 13) + dot(108, 22) + dot(108, 98) +
    ln(188, 22, 188, 98) + resV(188, 46, "R", 12, 24) + indV(188, 80, "X_L", 13) +
    openArr(152, 22, "r", BLUE) + txt(152, 14, "I₁", 11, BLUE),
    "Tải R-L mắc song song tụ bù C"
  );
  D[51] = svgCapComp;
  D[57] = svgCapComp;

  // Q52 & Q89: Series R-L-C loop
  const svgRlcLoop = svg(225, 112,
    ln(24, 24, 184, 24) + ln(184, 24, 184, 88) + ln(184, 88, 24, 88) +
    arr(24, 24, 24, 88, RED, 1.6) + txt(36, 58, "U", 11.5, RED) +
    resH(104, 24, "R", -12, 34) + indV(184, 56, "L", -16) + capH(116, 88, "C", -13) +
    openArr(62, 88, "l", BLUE) + txt(62, 102, "I", 11, BLUE) +
    arr(88, 38, 120, 38, AMBER, 1.3, 5) + txt(104, 50, "U_R", 10, AMBER) +
    arr(198, 42, 198, 70, AMBER, 1.3, 5) + txt(211, 58, "U_L", 10, AMBER),
    "Mạch RLC mắc nối tiếp"
  );
  D[52] = svgRlcLoop;
  D[89] = svgRlcLoop;

  // Q53: 3-phase 4-wire XL, XL, XL with (K + XC) parallel to phase A
  D[53] = svg(260, 128,
    ln(24, 42, 232, 42) + ln(24, 68, 232, 68) + ln(24, 94, 232, 94) + ln(24, 118, 232, 118) + ln(232, 20, 232, 118) +
    ln(102, 42, 102, 20) + ln(102, 20, 232, 20) + dot(102, 42) +
    swH(138, 20, "K", -10) + capH(190, 20, "X_C", -11) +
    indH(184, 42, "X_L", 16) + indH(184, 68, "X_L", 16) + indH(184, 94, "X_L", 16) +
    txt(14, 46, "A") + txt(14, 72, "B") + txt(14, 98, "C") + txt(14, 122, "N") +
    openArr(64, 42, "r", BLUE) + txt(64, 34, "I_A", 10.5, BLUE) +
    openArr(64, 68, "r", BLUE) + txt(64, 60, "I_B", 10.5, BLUE) +
    openArr(64, 94, "r", BLUE) + txt(64, 86, "I_C", 10.5, BLUE) +
    openArr(64, 118, "l", BLUE) + txt(64, 110, "I_N", 10.5, BLUE),
    "Mạch 3 pha 4 dây thuần cảm, đóng K nối XC song song pha A"
  );

  // Q58: 3-phase 4-wire R, R, R with (K + XC) parallel to phase A
  D[58] = svg(260, 128,
    ln(24, 42, 232, 42) + ln(24, 68, 232, 68) + ln(24, 94, 232, 94) + ln(24, 118, 232, 118) + ln(232, 20, 232, 118) +
    ln(102, 42, 102, 20) + ln(102, 20, 232, 20) + dot(102, 42) +
    swH(138, 20, "K", -10) + capH(190, 20, "X_C", -11) +
    resH(184, 42, "R", 17, 28) + resH(184, 68, "R", 17, 28) + resH(184, 94, "R", 17, 28) +
    txt(14, 46, "A") + txt(14, 72, "B") + txt(14, 98, "C") + txt(14, 122, "N") +
    openArr(64, 42, "r", BLUE) + txt(64, 34, "I_A", 10.5, BLUE) +
    openArr(64, 68, "r", BLUE) + txt(64, 60, "I_B", 10.5, BLUE) +
    openArr(64, 94, "r", BLUE) + txt(64, 86, "I_C", 10.5, BLUE) +
    openArr(64, 118, "l", BLUE) + txt(64, 110, "I_N", 10.5, BLUE),
    "Mạch 3 pha 4 dây thuần trở, đóng K nối XC song song pha A"
  );

  // Q59: Induction motor curves 1, 2, 3, 4 (2=natural, 3=rotor R added, 1 & 4=reduced U)
  D[59] = svg(260, 160,
    arr(34, 140, 34, 14, C, 1.8) + arr(34, 140, 240, 140, C, 1.8) +
    txt(22, 22, "n", 12, C, "middle", 700) + txt(236, 132, "M", 12, C, "end", 700) +
    // Curve 2 (natural, rightmost top peak)
    `<path d="M 34,34 C 138,38 192,46 192,62 C 192,82 142,102 128,140" fill="none" stroke="${C}" stroke-width="2.1"/>` +
    txt(202, 56, "2)", 11.5, C, "start", 700) +
    // Curve 3 (rotor resistance added: SAME Mmax, lower n!)
    `<path d="M 34,34 C 98,64 192,98 192,118 C 192,130 182,136 174,140" fill="none" stroke="${AMBER}" stroke-width="2.1"/>` +
    txt(202, 116, "3)", 11.5, AMBER, "start", 700) +
    // Curve 1 (reduced U, smaller Mmax)
    `<path d="M 34,34 C 96,40 132,48 132,62 C 132,80 96,104 88,140" fill="none" stroke="${RED}" stroke-width="1.8"/>` +
    txt(140, 56, "1)", 11, RED, "start", 700) +
    // Curve 4 (more reduced U)
    `<path d="M 34,34 C 72,40 90,50 90,64 C 90,82 66,104 60,140" fill="none" stroke="${BLUE}" stroke-width="1.8"/>` +
    txt(94, 48, "4)", 11, BLUE, "start", 700),
    "Các đường đặc tính cơ 1, 2, 3, 4 của động cơ không đồng bộ"
  );

  // Q60: Transformer efficiency curves a, b, c vs I2
  D[60] = svg(235, 138,
    arr(32, 120, 32, 14, C, 1.8) + arr(32, 120, 212, 120, C, 1.8) +
    txt(20, 22, "η", 12, C, "middle", 700) + txt(210, 112, "I₂", 12, C, "end", 700) +
    `<path d="M 32,120 C 48,54 78,34 182,26" fill="none" stroke="${C}" stroke-width="2"/>` + txt(190, 29, "a", 11.5, C, "start", 700) +
    `<path d="M 32,120 C 52,66 86,48 182,42" fill="none" stroke="${RED}" stroke-width="2"/>` + txt(190, 45, "b", 11.5, RED, "start", 700) +
    `<path d="M 32,120 C 56,82 94,66 182,60" fill="none" stroke="${BLUE}" stroke-width="2"/>` + txt(190, 63, "c", 11.5, BLUE, "start", 700),
    "Đặc tính hiệu suất máy biến áp ứng với hệ số công suất a, b, c"
  );

  // Q61: 3-phase Y-load R || Delta-load R
  D[61] = svg(285, 128,
    ln(24, 24, 228, 24) + ln(24, 48, 228, 48) + ln(24, 72, 228, 72) +
    txt(14, 28, "A") + txt(14, 52, "B") + txt(14, 76, "C") +
    arr(38, 24, 38, 48, RED, 1.5, 5) + txt(50, 40, "U_d", 10.5, RED) +
    openArr(64, 24, "r", BLUE) + txt(64, 16, "I_d", 11, BLUE) +
    // Bottom Y load of R
    ln(94, 24, 94, 114) + ln(124, 48, 124, 114) + ln(154, 72, 154, 114) + ln(94, 114, 154, 114) +
    resV(94, 96, "R", -14, 22) + resV(124, 96, "", 0, 22) + resV(154, 96, "", 0, 22) +
    dot(94, 24) + dot(124, 48) + dot(154, 72) +
    // Right Delta load of R
    ln(228, 24, 260, 24) + ln(260, 24, 260, 48) + ln(260, 48, 228, 48) +
    ln(228, 48, 260, 48) + ln(260, 48, 260, 72) + ln(260, 72, 228, 72) +
    ln(228, 72, 228, 92) + ln(228, 92, 272, 92) + ln(272, 92, 272, 24) + ln(272, 24, 260, 24) +
    resH(212, 24, "R", -11, 24) + resH(212, 48, "R", -11, 24) + resH(212, 72, "R", -11, 24),
    "Mạch 3 pha tải hình sao R song song tải tam giác R"
  );

  // Q62: 3-phase 4-wire R, R, R with switch K on phase A line
  D[62] = svg(250, 115,
    ln(24, 24, 220, 24) + ln(24, 50, 220, 50) + ln(24, 76, 220, 76) + ln(24, 102, 220, 102) + ln(220, 24, 220, 102) +
    txt(14, 28, "A") + txt(14, 54, "B") + txt(14, 80, "C") + txt(14, 106, "N") +
    swH(76, 24, "K", -11) +
    openArr(126, 24, "r", BLUE) + txt(126, 16, "I_A", 10.5, BLUE) +
    openArr(126, 50, "r", BLUE) + txt(126, 42, "I_B", 10.5, BLUE) +
    openArr(126, 76, "r", BLUE) + txt(126, 68, "I_C", 10.5, BLUE) +
    openArr(126, 102, "l", BLUE) + txt(126, 94, "I_N", 10.5, BLUE) +
    resH(182, 24, "R", -11, 26) + resH(182, 50, "R", -11, 26) + resH(182, 76, "R", -11, 26),
    "Mạch 3 pha 4 dây thuần trở có khóa K trên dây pha A"
  );

  // Q63: 3-phase Y-load Z1 (I1) || Delta-load Z2 (line I3, phase I2)
  D[63] = svg(285, 134,
    ln(24, 22, 246, 22) + ln(24, 50, 220, 50) + ln(24, 78, 220, 78) +
    txt(14, 26, "A") + txt(14, 54, "B") + txt(14, 82, "C") +
    arr(36, 22, 36, 50, RED, 1.5, 5) + txt(48, 40, "U_d", 10.5, RED) +
    // Z1 (Y)
    ln(94, 22, 94, 120) + ln(124, 50, 124, 120) + ln(154, 78, 154, 120) + ln(94, 120, 154, 120) +
    resV(94, 100, "", 0, 22) + resV(124, 100, "", 0, 22) + resV(154, 100, "Z₁", 12, 22) +
    openArr(94, 42, "d", BLUE) + txt(82, 44, "I₁", 10.5, BLUE) + dot(94, 22) + dot(124, 50) + dot(154, 78) +
    // Z2 (Delta)
    openArr(186, 22, "r", BLUE) + txt(186, 14, "I₃", 10.5, BLUE) +
    openArr(218, 22, "r", BLUE) + txt(218, 14, "I₂", 10.5, BLUE) +
    ln(220, 22, 220, 104) + ln(246, 22, 246, 104) + ln(220, 104, 246, 104) +
    resV(220, 36, "", 0, 18) + resV(220, 64, "", 0, 18) + resV(246, 62, "Z₂", 12, 22),
    "Mạch 3 pha đối xứng gồm tải Z1 nối sao và Z2 nối tam giác"
  );

  // Q68: 3-phase Y lamps (10 bulbs per phase connected to common right bus)
  function bulb(cx, cy, r = 7) {
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="var(--surface, #fff)" stroke="${C}" stroke-width="1.5"/>` +
      ln(cx - 5, cy - 5, cx + 5, cy + 5, 1.3) + ln(cx + 5, cy - 5, cx - 5, cy + 5, 1.3);
  }
  D[68] = svg(240, 142,
    // Phase A (y=24)
    ln(24, 24, 90, 24) + txt(14, 28, "A") + openArr(58, 24, "r", BLUE) + txt(58, 16, "I", 10.5, BLUE) +
    ln(90, 14, 90, 36) + ln(90, 14, 184, 14) + ln(90, 36, 184, 36) + bulb(136, 14) + bulb(136, 36) + txt(166, 28, "10 đèn", 9.5) +
    // Phase B (y=72)
    ln(24, 72, 90, 72) + txt(14, 76, "B") + openArr(58, 72, "r", BLUE) + txt(58, 64, "I", 10.5, BLUE) +
    ln(90, 60, 90, 82) + ln(90, 60, 184, 60) + ln(90, 82, 184, 82) + bulb(136, 60) + bulb(136, 82) + txt(166, 74, "10 đèn", 9.5) +
    // Phase C (y=118)
    ln(24, 118, 90, 118) + txt(14, 122, "C") + openArr(58, 118, "r", BLUE) + txt(58, 110, "I", 10.5, BLUE) +
    ln(90, 106, 90, 128) + ln(90, 106, 184, 106) + ln(90, 128, 184, 128) + bulb(136, 106) + bulb(136, 128) + txt(166, 120, "10 đèn", 9.5) +
    // Common neutral right bus
    ln(184, 14, 184, 128, 2.2) + txt(206, 74, "Nối Y", 11, RED, "middle", 700),
    "Mạch 3 pha nối sao mỗi pha gồm 10 bóng đèn song song"
  );

  // Q71: 4 3-phase transformer windings a) Y/Y, b) Δ/Y, c) Y/Δ, d) Δ/Δ
  function tx3(ox, topType, botType, lbl) {
    const c1 = ox + 10, c2 = ox + 32, c3 = ox + 54;
    let s =
      indV(c1, 30, "", 0) + indV(c2, 30, "", 0) + indV(c3, 30, "", 0) +
      ln(ox + 4, 56, ox + 62, 56, 2) + ln(ox + 4, 60, ox + 62, 60, 2) +
      indV(c1, 86, "", 0) + indV(c2, 86, "", 0) + indV(c3, 86, "", 0);
    // Top connection
    if (topType === "Y") {
      s += ln(c1, 48, c3, 48) + txt(c2, 11, "Y", 10, BLUE, "middle", 700);
    } else {
      s += ln(c1, 48, c2, 12, 1.2) + ln(c2, 48, c3, 12, 1.2) + ln(c3, 48, ox + 62, 48, 1.2) + ln(ox + 62, 48, ox + 62, 12, 1.2) + ln(ox + 62, 12, c1, 12, 1.2) + txt(c2, 11, "Δ", 10, RED, "middle", 700);
    }
    // Bottom connection
    if (botType === "Y") {
      s += ln(c1, 68, c3, 68) + txt(c2, 115, "Y", 10, BLUE, "middle", 700);
    } else {
      s += ln(c1, 104, c2, 68, 1.2) + ln(c2, 104, c3, 68, 1.2) + ln(c3, 104, ox + 62, 104, 1.2) + ln(ox + 62, 104, ox + 62, 68, 1.2) + ln(ox + 62, 68, c1, 68, 1.2) + txt(c2, 115, "Δ", 10, RED, "middle", 700);
    }
    s += txt(c2, 130, lbl, 11.5, C, "middle", 700);
    return s;
  }
  D[71] = svg(340, 140,
    tx3(10, "Y", "Y", "a) Y/Y") + tx3(92, "D", "Y", "b) Δ/Y") +
    tx3(174, "Y", "D", "c) Y/Δ") + tx3(256, "D", "D", "d) Δ/Δ"),
    "Bốn sơ đồ nối dây máy biến áp 3 pha a, b, c, d"
  );

  // Q75: R1 + Delta(XL1,XL2,XL3) + XC1 || (XC2 + R2)
  D[75] = svg(310, 132,
    term(20, 26) + txt(14, 18, "A") + ln(20, 26, 122, 26) + resH(66, 26, "R₁", -11, 32) +
    // Triangle of XL1(top), XL2(left), XL3(right)
    ln(122, 26, 276, 26) + indH(200, 26, "X_L1", -12) +
    ln(122, 26, 198, 76) + txt(146, 62, "X_L2", 10.5) +
    ln(276, 26, 198, 76) + txt(248, 62, "X_L3", 10.5) +
    // Node B to XC1 -> center bottom (198,76) and XC2 + R2 -> right (276,26)
    term(20, 96) + txt(14, 90, "B") + ln(20, 96, 86, 96) +
    ln(86, 76, 86, 114) + ln(86, 76, 198, 76) + capH(142, 76, "X_C1", 19) +
    ln(86, 114, 276, 114) + ln(276, 114, 276, 26) + capH(142, 114, "X_C2", 16) + resH(222, 114, "R₂", -11, 30) +
    dot(122, 26) + dot(276, 26) + dot(198, 76) + dot(86, 96),
    "Mạch gồm R1, tam giác cuộn cảm XL1-XL2-XL3, tụ XC1, XC2 và R2"
  );

  // Q77: R1 || (R2 + X2)
  D[77] = svg(235, 118,
    ln(24, 22, 196, 22) + ln(24, 98, 196, 98) +
    arr(24, 22, 24, 98, RED, 1.6) + txt(36, 62, "U", 11.5, RED) +
    openArr(64, 22, "r", BLUE) + txt(64, 14, "I", 11, BLUE) +
    ln(116, 22, 116, 98) + resV(116, 62, "R₁", 12, 28) + openArr(116, 36, "d", BLUE) + txt(128, 38, "I₁", 10.5, BLUE) +
    ln(196, 22, 196, 98) + resV(196, 46, "R₂", 12, 22) + indV(196, 80, "X₂", 13) + openArr(160, 22, "r", BLUE) + txt(160, 14, "I₂", 10.5, BLUE) +
    dot(116, 22) + dot(116, 98),
    "Mạch R1 song song nhánh R2-X2"
  );

  // Q78: W + R + [(R1-XL1) || (R-XC)] + XL on return
  D[78] = svg(295, 134,
    ln(24, 28, 256, 28) + ln(24, 114, 256, 114) +
    arr(24, 28, 24, 114, RED, 1.6) + txt(36, 74, "U~", 11, RED) +
    meter(68, 28, "W") + ln(68, 40, 68, 114, 1.2) + dot(68, 114) +
    resH(120, 28, "R", -12, 28) + openArr(152, 28, "r", BLUE) + txt(152, 19, "I", 10.5, BLUE) +
    ln(180, 28, 180, 114) + resV(180, 52, "", 0, 22) + indV(180, 90, "X_L1", 13) +
    openArr(180, 72, "d", BLUE) + txt(193, 73, "I₁", 10.5, BLUE) + dot(180, 28) + dot(180, 114) +
    ln(256, 28, 256, 114) + resV(256, 52, "R", 11, 22) + capV(256, 90, "X_C", 13) +
    openArr(222, 28, "r", BLUE) + txt(222, 19, "I₂", 10.5, BLUE) +
    indH(120, 114, "X_L", -12),
    "Mạch có Oát kế, điện trở R, hai nhánh song song và điện cảm XL"
  );

  // Q79: Branch with e (right) + L, u pointing right
  D[79] = svg(225, 90,
    ln(24, 34, 196, 34) + ln(24, 34, 24, 66) + ln(196, 34, 196, 66) +
    openArr(48, 34, "r", BLUE) + txt(48, 24, "i", 11.5, BLUE) +
    emf(86, 34, "r", "e", 0, -17) + indH(148, 34, "L", -13) +
    arr(24, 66, 196, 66, RED, 1.8) + txt(110, 58, "u", 11.5, RED),
    "Nhánh gồm nguồn e và cuộn cảm L"
  );

  // Q80: KVL loop A-B-C with R(i1->), L(i2 up), e(<-), C(i3 up)
  D[80] = svg(245, 118,
    ln(34, 26, 204, 26) + ln(204, 26, 204, 94) + ln(204, 94, 34, 94) + ln(34, 94, 34, 26) +
    txt(24, 22, "A", 11) + txt(212, 22, "B", 11) + txt(212, 102, "C", 11) +
    resH(122, 26, "R", 20, 32) + openArr(68, 26, "r", BLUE) + txt(68, 40, "i₁", 11, BLUE) +
    indV(204, 60, "L", -16) + openArr(204, 42, "u", BLUE) + txt(218, 46, "i₂", 11, BLUE) +
    emf(160, 94, "l", "e", 0, -17) + capH(74, 94, "C", -13) +
    openArr(34, 72, "u", BLUE) + txt(46, 76, "i₃", 11, BLUE),
    "Mạch vòng Kiêchôp 2 gồm R, L, e, C"
  );

  // Q82: Node with i1 + i2 = i3
  D[82] = svg(205, 88,
    term(24, 24) + ln(24, 24, 114, 24) + openArr(72, 24, "r", BLUE) + txt(72, 16, "i₁", 11.5, BLUE) +
    term(24, 66) + ln(24, 66, 114, 66) + openArr(72, 66, "r", BLUE) + txt(72, 58, "i₂", 11.5, BLUE) +
    ln(114, 24, 114, 66) + dot(114, 45) + ln(114, 45, 182, 45) + term(182, 45) +
    openArr(152, 45, "r", RED) + txt(152, 36, "i₃", 11.5, RED),
    "Nút mạch điện i1 + i2 = i3"
  );

  // Q84: R + (R-XL) || (R-XC)
  D[84] = svg(285, 120,
    ln(24, 34, 132, 34) + ln(132, 20, 264, 20) + ln(132, 62, 264, 62) +
    ln(132, 20, 132, 62) + ln(264, 20, 264, 102) + ln(264, 102, 24, 102) +
    arr(24, 34, 24, 102, RED, 1.6) + txt(36, 70, "U", 11.5, RED) +
    openArr(54, 34, "r", BLUE) + txt(54, 24, "I", 11, BLUE) + resH(92, 34, "R", -12, 28) +
    openArr(152, 20, "r", BLUE) + txt(152, 13, "I₁", 10.5, BLUE) + resH(182, 20, "R", -11, 24) + indH(232, 20, "X_L", -11) +
    openArr(152, 62, "r", BLUE) + txt(152, 54, "I₂", 10.5, BLUE) + resH(182, 62, "R", -11, 24) + capH(232, 62, "X_C", -12),
    "Mạch gồm R nối tiếp hai nhánh (R-XL) song song (R-XC)"
  );

  // Q87 & Q108: Series R-L
  const svgRL = svg(215, 96,
    ln(24, 24, 174, 24) + ln(174, 24, 174, 78) + ln(174, 78, 24, 78) +
    arr(24, 24, 24, 78, RED, 1.6) + txt(36, 54, "U", 11.5, RED) +
    resH(102, 24, "R", -12, 34) + indV(174, 52, "L", -15),
    "Mạch R-L mắc nối tiếp"
  );
  D[87] = svgRL;
  D[108] = svgRL;

  // Q95: Ammeter + Y(XC1,XC2,XC3) with XL across bottom legs
  D[95] = svg(250, 126,
    term(24, 24) + txt(16, 18, "A") + term(24, 96) + txt(16, 102, "B") +
    arr(24, 24, 24, 96, RED, 1.6) + txt(36, 62, "U", 11, RED) +
    ln(24, 24, 166, 24) + meter(84, 24, "A") +
    ln(166, 24, 166, 60) + capV(166, 42, "X_C1", 14) + dot(166, 60) +
    // Slanted caps XC2 & XC3
    ln(166, 60, 104, 96) + txt(118, 72, "X_C2", 10.5) +
    ln(166, 60, 228, 96) + txt(214, 72, "X_C3", 10.5) +
    ln(24, 96, 104, 96) + ln(104, 96, 104, 114) + ln(104, 114, 228, 114) + ln(228, 114, 228, 96) +
    indH(166, 114, "X_L", -11) + dot(104, 96) + dot(228, 96),
    "Mạch Ampe kế nối sao tụ điện XC1, XC2, XC3 và cuộn cảm XL"
  );

  // Q99: 3-phase Motor ĐC || Delta load Z
  D[99] = svg(285, 134,
    ln(24, 22, 232, 22) + ln(24, 48, 214, 48) + ln(24, 74, 214, 74) +
    txt(14, 26, "A") + txt(14, 52, "B") + txt(14, 78, "C") +
    arr(36, 22, 36, 48, RED, 1.5, 5) + txt(48, 39, "U_d", 10.5, RED) +
    // Motor circle ĐC
    ln(94, 22, 94, 104) + ln(114, 48, 114, 104) + ln(134, 74, 134, 104) +
    `<circle cx="114" cy="112" r="16" fill="var(--surface, #fff)" stroke="${C}" stroke-width="1.8"/>` +
    txt(114, 116, "ĐC", 10.5, C, "middle", 700) +
    openArr(134, 38, "d", BLUE) + txt(146, 40, "I₂", 10.5, BLUE) +
    // Delta Z on right
    openArr(176, 22, "r", BLUE) + txt(176, 14, "I₁", 10.5, BLUE) +
    ln(214, 22, 214, 96) + ln(256, 22, 256, 96) + ln(214, 96, 256, 96) + ln(232, 22, 256, 22) +
    resV(214, 36, "", 0, 18) + resV(214, 62, "Z", 12, 18) + resV(256, 56, "Z", 12, 22),
    "Mạch 3 pha gồm động cơ và tải Z nối tam giác"
  );

  // Q101: R + [ XC || (R + XL) ]
  D[101] = svg(285, 118,
    ln(24, 38, 134, 38) + ln(134, 20, 254, 20) + ln(134, 64, 254, 64) +
    ln(134, 20, 134, 64) + ln(254, 20, 254, 100) + ln(254, 100, 24, 100) +
    arr(24, 38, 24, 100, RED, 1.6) + txt(36, 72, "U", 11.5, RED) +
    resH(82, 38, "R", -12, 30) + capH(194, 20, "X_C", 19) +
    resH(168, 64, "R", -12, 26) + indH(222, 64, "X_L", -12),
    "Mạch R nối tiếp [XC song song (R-XL)]"
  );

  // Q102: Branch R-C series with i right, u right
  D[102] = svg(230, 86,
    ln(24, 30, 200, 30) + ln(24, 30, 24, 62) + ln(200, 30, 200, 62) +
    resH(76, 30, "R", -12, 32) + capH(134, 30, "C", -13) +
    openArr(168, 30, "r", BLUE) + txt(168, 21, "i", 11.5, BLUE) +
    arr(24, 62, 200, 62, RED, 1.8) + txt(112, 54, "u", 11.5, RED),
    "Nhánh R-C mắc nối tiếp"
  );

  // Q103: Ideal EMF source e
  D[103] = svg(160, 105,
    ln(34, 22, 114, 22) + ln(114, 22, 114, 86) + ln(114, 86, 34, 86) +
    arr(34, 86, 34, 22, RED, 1.6) + txt(46, 56, "u", 11.5, RED) +
    openArr(74, 22, "r", BLUE) + txt(74, 14, "i", 11.5, BLUE) +
    emf(114, 54, "d", "e", 18, 4) + dot(34, 22) + dot(34, 86),
    "Nguồn sức điện động e lý tưởng"
  );

  // Q105: R-X + [(R1-X1) || X2 || X3]
  D[105] = svg(295, 130,
    ln(24, 26, 264, 26) + ln(24, 114, 264, 114) +
    arr(24, 26, 24, 114, RED, 1.6) + txt(36, 72, "U", 11.5, RED) +
    resH(66, 26, "R", -12, 26) + indH(114, 26, "X", -12) +
    openArr(72, 114, "l", BLUE) + txt(72, 104, "I", 10.5, BLUE) +
    // Branch 1: R1 + cap X1
    ln(156, 26, 156, 114) + resV(156, 52, "R₁", -15, 22) + capV(156, 92, "X₁", 13) +
    openArr(156, 40, "d", BLUE) + txt(169, 44, "I₁", 10.5, BLUE) + dot(156, 26) + dot(156, 114) +
    // Branch 2: ind X2
    ln(212, 26, 212, 114) + indV(212, 74, "X₂", 13) +
    openArr(212, 40, "d", BLUE) + txt(225, 44, "I₂", 10.5, BLUE) + dot(212, 26) + dot(212, 114) +
    // Branch 3: cap X3
    ln(264, 26, 264, 114) + capV(264, 74, "X₃", 13) +
    openArr(264, 40, "d", BLUE) + txt(277, 44, "I₃", 10.5, BLUE),
    "Mạch R-X nối tiếp 3 nhánh song song (R1-X1), X2, X3"
  );

  // Q107: R + [ XC || (XC + K) ]
  D[107] = svg(265, 118,
    ln(24, 28, 232, 28) + ln(232, 28, 232, 98) + ln(232, 98, 24, 98) +
    arr(24, 28, 24, 98, RED, 1.6) + txt(36, 66, "U", 11.5, RED) +
    resH(84, 28, "R", -12, 32) + arr(68, 42, 100, 42, AMBER, 1.3, 5) + txt(84, 54, "U_R", 10, AMBER) +
    capH(162, 28, "X_C", 18) +
    // Parallel bottom XC + K
    ln(132, 28, 132, 66) + ln(132, 66, 232, 66) + dot(132, 28) + dot(232, 66) +
    capH(162, 66, "X_C", 18) + swH(202, 66, "K", -10) +
    openArr(84, 98, "l", BLUE) + txt(84, 88, "I", 10.5, BLUE),
    "Mạch R nối tiếp hai tụ XC mắc song song qua khóa K"
  );

  // Q110: A - R1 - [XC || (R2-XL1)] - XL2 - Ammeter - B with Voltmeter across A-B
  D[110] = svg(325, 122,
    term(20, 32) + txt(14, 24, "A") + term(304, 32) + txt(310, 24, "B") +
    ln(20, 32, 104, 32) + resH(62, 32, "R₁", -12, 28) +
    // Parallel XC (top) || R2 + XL1 (bottom)
    ln(104, 32, 212, 32) + capH(158, 32, "X_C", -12) +
    ln(104, 32, 104, 68) + ln(104, 68, 212, 68) + ln(212, 68, 212, 32) +
    resH(134, 68, "R₂", -12, 26) + indH(184, 68, "X_L1", -12) + dot(104, 32) + dot(212, 32) +
    // XL2 + Ammeter
    ln(212, 32, 304, 32) + indH(242, 32, "X_L2", -12) + meter(278, 32, "A", 11) +
    // Voltmeter across A-B
    ln(28, 32, 28, 102) + ln(28, 102, 294, 102) + ln(294, 102, 294, 32) + meter(162, 102, "V", 12) + dot(28, 32) + dot(294, 32),
    "Mạch đo dòng Ampe kế và điện áp Vôn kế"
  );

  // Q114, Q125, Q133: 3-phase Delta with switch K adding parallel branch on AC
  function svgDeltaSwitch(loadSym, addType, addSym) {
    const loadEl = (x, y, lbl) => loadSym === "X_C" ? capV(x, y, lbl, 13) : resV(x, y, lbl, 12, 22);
    let addEl = "";
    if (addType === "L") addEl = indV(240, 82, addSym, 13);
    else addEl = resV(240, 82, addSym, 12, 22);
    return svg(280, 128,
      ln(24, 22, 240, 22) + ln(24, 64, 132, 64) + ln(24, 110, 240, 110) +
      txt(14, 26, "A") + txt(14, 68, "B") + txt(14, 114, "C") +
      openArr(64, 22, "r", BLUE) + txt(64, 14, "I_A", 10.5, BLUE) +
      openArr(64, 64, "r", BLUE) + txt(64, 56, "I_B", 10.5, BLUE) +
      openArr(64, 110, "r", BLUE) + txt(64, 102, "I_C", 10.5, BLUE) +
      // Left two Delta legs (A-B and B-C)
      ln(132, 22, 132, 110) + loadEl(132, 42, loadSym) + loadEl(132, 86, loadSym) +
      openArr(132, 102, "d", BLUE) + txt(144, 104, "I", 10, BLUE) + dot(132, 22) + dot(132, 64) + dot(132, 110) +
      // Third Delta leg (A-C)
      ln(188, 22, 188, 110) + loadEl(188, 66, loadSym) + dot(188, 22) + dot(188, 110) +
      // Switched parallel branch on A-C
      ln(240, 22, 240, 110) + swV(240, 44, "K", 12) + addEl,
      "Mạch 3 pha tam giác có khóa K đóng nhánh song song pha AC"
    );
  }
  D[114] = svgDeltaSwitch("R", "L", "X_L");
  D[125] = svgDeltaSwitch("X_C", "L", "X_L");
  D[133] = svgDeltaSwitch("R", "R", "R₁");

  // Q115: Series R-XL-XC horizontal with UR, UL, UC
  D[115] = svg(265, 92,
    ln(24, 28, 240, 28) + ln(24, 28, 24, 68) + ln(240, 28, 240, 68) + ln(24, 68, 240, 68) +
    arr(24, 28, 24, 68, RED, 1.5, 5) + txt(14, 52, "U", 11, RED) +
    resH(76, 28, "R", -12, 30) + indH(142, 28, "X_L", -12) + capH(202, 28, "X_C", -13) +
    arr(62, 46, 90, 46, AMBER, 1.3, 4) + txt(76, 58, "U_R", 10, AMBER) +
    arr(128, 46, 156, 46, AMBER, 1.3, 4) + txt(142, 58, "U_L", 10, AMBER) +
    arr(188, 46, 216, 46, AMBER, 1.3, 4) + txt(202, 58, "U_C", 10, AMBER),
    "Mạch nối tiếp R-XL-XC"
  );

  // Q124: Two-node circuit A-B with (E1 up, XL), (E2 down, XC), R
  D[124] = svg(250, 128,
    ln(48, 22, 212, 22) + ln(48, 108, 212, 108) +
    txt(130, 14, "A", 11.5, RED, "middle", 700) + txt(130, 122, "B", 11.5, RED, "middle", 700) +
    dot(130, 22) + dot(130, 108) +
    // Branch 1: E1 (up) + XL
    ln(48, 22, 48, 108) + emf(48, 46, "u", "E₁", -22, 4) + indV(48, 86, "X_L", -16) +
    // Branch 2: E2 (down) + XC
    ln(130, 22, 130, 108) + emf(130, 46, "d", "E₂", -22, 4) + capV(130, 86, "X_C", -16) +
    // Branch 3: R
    ln(212, 22, 212, 108) + resV(212, 65, "R", -14, 30),
    "Mạch 2 nút A-B gồm E1-XL, E2-XC và R"
  );

  // Q126: 3-phase line impedance Zd + Delta load Z1 (line I2, phase I1)
  D[126] = svg(290, 126,
    ln(24, 24, 242, 24) + ln(24, 62, 198, 62) + ln(24, 102, 198, 102) +
    txt(14, 28, "A") + txt(14, 66, "B") + txt(14, 106, "C") +
    resH(104, 24, "Z_d", 19, 30) + resH(104, 62, "", 0, 30) + resH(104, 102, "", 0, 30) +
    openArr(152, 24, "r", BLUE) + txt(152, 16, "I₂", 10.5, BLUE) +
    openArr(216, 24, "r", BLUE) + txt(216, 16, "I₁", 10.5, BLUE) +
    ln(198, 24, 198, 102) + ln(242, 24, 242, 102) + ln(198, 102, 242, 102) +
    resV(198, 44, "", 0, 20) + resV(198, 82, "", 0, 20) + resV(242, 62, "Z₁", 12, 24) +
    arr(176, 24, 176, 62, RED, 1.3, 5) + txt(166, 46, "U_d", 10, RED),
    "Mạch 3 pha có tổng trở đường dây Zd và tải Z1 nối tam giác"
  );

  // Q127: R + (XL || XC)
  D[127] = svg(265, 116,
    ln(24, 26, 224, 26) + ln(24, 98, 224, 98) +
    arr(24, 26, 24, 98, RED, 1.6) + txt(36, 64, "U", 11.5, RED) +
    openArr(54, 26, "r", BLUE) + txt(54, 18, "I", 10.5, BLUE) +
    resH(96, 26, "R", -12, 30) + arr(82, 40, 110, 40, AMBER, 1.3, 4) + txt(96, 52, "U_R", 10, AMBER) +
    ln(158, 26, 158, 98) + indV(158, 66, "X_L", -15) + openArr(158, 40, "d", BLUE) + txt(146, 44, "I₂", 10.5, BLUE) + dot(158, 26) + dot(158, 98) +
    ln(224, 26, 224, 98) + capV(224, 66, "X_C", 13) + openArr(224, 40, "d", BLUE) + txt(237, 44, "I₁", 10.5, BLUE),
    "Mạch R nối tiếp (XL song song XC)"
  );

  // Q128: Force F_dt on current-carrying conductor in N-S field (a, b, c)
  function forceBox(ox, sym, fDir, lbl) {
    const cx = ox + 40;
    let fArr = "";
    if (fDir === "l") fArr = arr(cx, 54, cx - 26, 54, RED, 2.2, 6) + txt(cx - 18, 45, "F_đt", 10, RED);
    else if (fDir === "r") fArr = arr(cx, 54, cx + 26, 54, RED, 2.2, 6) + txt(cx + 18, 45, "F_đt", 10, RED);
    else fArr = arr(cx, 54, cx, 78, RED, 2.2, 6) + txt(cx - 14, 72, "F_đt", 10, RED);
    const wire = sym === "x"
      ? `<circle cx="${cx}" cy="54" r="7" fill="var(--surface, #fff)" stroke="${BLUE}" stroke-width="1.8"/>${ln(cx - 4, 50, cx + 4, 58, 1.6, BLUE)}${ln(cx + 4, 50, cx - 4, 58, 1.6, BLUE)}`
      : `<circle cx="${cx}" cy="54" r="7" fill="var(--surface, #fff)" stroke="${BLUE}" stroke-width="1.8"/>${dot(cx, 54, 2.5, BLUE)}`;
    return `<path d="M ${ox + 16},14 L ${ox + 16},34 Q ${cx},26 ${ox + 64},34 L ${ox + 64},14" fill="var(--surface-2, #f1f5f9)" stroke="${C}" stroke-width="1.8"/>` +
      txt(cx, 24, "N", 11.5, RED, "middle", 700) +
      `<path d="M ${ox + 16},94 L ${ox + 16},74 Q ${cx},82 ${ox + 64},74 L ${ox + 64},94" fill="var(--surface-2, #f1f5f9)" stroke="${C}" stroke-width="1.8"/>` +
      txt(cx, 91, "S", 11.5, BLUE, "middle", 700) +
      fArr + wire + txt(cx, 112, lbl, 11.5, C, "middle", 700);
  }
  D[128] = svg(290, 122,
    forceBox(10, "x", "l", "a)") + forceBox(105, "x", "r", "b)") + forceBox(200, "x", "d", "c)"),
    "Xác định chiều lực điện từ Fđt trên thanh dẫn trong từ trường N-S"
  );

  // Q131: DC machine armature reaction flux diagrams 1), 2), a), b), c)
  function dcFlux(ox, kind, lbl) {
    const cx = ox + 36, cy = 54;
    let base =
      `<path d="M ${ox + 10},12 L ${ox + 10},32 Q ${cx},22 ${ox + 62},32 L ${ox + 62},12" fill="none" stroke="${C}" stroke-width="1.6"/>` +
      `<path d="M ${ox + 10},96 L ${ox + 10},76 Q ${cx},86 ${ox + 62},76 L ${ox + 62},96" fill="none" stroke="${C}" stroke-width="1.6"/>` +
      `<circle cx="${cx}" cy="${cy}" r="22" fill="var(--surface, #fff)" stroke="${C}" stroke-width="1.8"/>` +
      txt(cx, 112, lbl, 11, C, "middle", 700);
    if (kind === "1") {
      // Main straight downward flux
      base += arr(cx - 12, 16, cx - 12, 92, C, 1.3, 5) + arr(cx, 16, cx, 92, C, 1.3, 5) + arr(cx + 12, 16, cx + 12, 92, C, 1.3, 5);
    } else if (kind === "2") {
      // Distorted resultant flux (slanted right at top, left at bottom)
      base += `<path d="M ${cx - 4},14 Q ${cx - 10},54 ${cx - 18},94" fill="none" stroke="${C}" stroke-width="1.3" stroke-dasharray="3 2"/>` +
        `<path d="M ${cx + 6},14 Q ${cx},54 ${cx - 6},94" fill="none" stroke="${C}" stroke-width="1.3" stroke-dasharray="3 2"/>` +
        `<path d="M ${cx + 16},14 Q ${cx + 10},54 ${cx + 4},94" fill="none" stroke="${C}" stroke-width="1.3" stroke-dasharray="3 2"/>`;
    } else if (kind === "a") {
      // Armature flux pointing RIGHT inside rotor (• left, x right -> top goes left, bottom goes right)
      base += arr(cx - 14, cy, cx + 14, cy, BLUE, 1.6, 5) + arr(cx + 10, 22, cx - 10, 22, BLUE, 1.4, 5) +
        dot(cx - 21, cy, 2.2, RED) + txt(cx + 21, cy + 4, "×", 11, RED);
    } else if (kind === "b") {
      // Armature flux pointing LEFT inside rotor, going RIGHT over top pole (reinforces right-top & left-bottom!)
      base += arr(cx + 14, cy, cx - 14, cy, BLUE, 1.6, 5) + arr(cx - 10, 22, cx + 10, 22, BLUE, 1.4, 5) +
        arr(cx + 10, 86, cx - 10, 86, BLUE, 1.4, 5) +
        txt(cx - 21, cy + 4, "×", 11, RED) + dot(cx + 21, cy, 2.2, RED);
    } else {
      // Opposing loops
      base += arr(cx + 14, cy, cx - 14, cy, BLUE, 1.6, 5) + arr(cx + 10, 22, cx - 10, 22, BLUE, 1.4, 5) +
        dot(cx - 21, cy, 2.2, RED) + dot(cx + 21, cy, 2.2, RED);
    }
    return base;
  }
  D[131] = svg(380, 122,
    dcFlux(4, "1", "1) Φ₀") + dcFlux(78, "2", "2) Φ_tổng") +
    dcFlux(154, "a", "a)") + dcFlux(228, "b", "b)") + dcFlux(302, "c", "c)"),
    "Phản ứng phần ứng máy điện một chiều hình 1, 2 và a, b, c"
  );

  // Q132: Delta to Y conversion
  D[132] = svg(325, 112,
    // Left Delta
    ln(20, 22, 114, 22) + ln(20, 66, 74, 66) + ln(20, 92, 146, 92) + ln(146, 92, 146, 66) +
    txt(12, 26, "A") + txt(12, 70, "B") + txt(12, 96, "C") +
    arr(32, 22, 32, 66, RED, 1.4, 5) + txt(44, 48, "U_d", 10, RED) +
    openArr(68, 22, "r", BLUE) + txt(68, 14, "I_dΔ", 10.5, BLUE) +
    ln(114, 22, 74, 66) + ln(114, 22, 146, 66) + ln(74, 66, 146, 66) +
    txt(84, 42, "Z", 10.5) + txt(138, 42, "Z", 10.5) + txt(110, 80, "Z", 10.5) +
    // Arrow ->
    arr(158, 56, 182, 56, C, 2, 6) +
    // Right Y
    ln(196, 22, 306, 22) + ln(196, 56, 306, 56) + ln(196, 90, 306, 90) + ln(306, 22, 306, 90) +
    txt(188, 26, "A") + txt(188, 60, "B") + txt(188, 94, "C") +
    openArr(228, 22, "r", BLUE) + txt(228, 14, "I_dY", 10.5, BLUE) +
    resH(268, 22, "Z", -11, 26) + resH(268, 56, "Z", -11, 26) + resH(268, 90, "Z", -11, 26),
    "Chuyển đấu tải Z từ hình tam giác sang hình sao"
  );

  // Q134: Single-phase induction motor mechanical characteristic curves 1, 2, 3, 4
  D[134] = svg(260, 175,
    arr(118, 166, 118, 12, C, 1.8) + arr(18, 88, 244, 88, C, 1.8) +
    txt(108, 18, "n", 11.5, C, "end", 700) + txt(240, 80, "M", 11.5, C, "end", 700) +
    txt(106, 30, "n₁", 10.5) + txt(130, 158, "-n₁", 10.5) + txt(108, 82, "O", 10.5) +
    // Curve 1 (forward field, non-zero M at n=0)
    `<path d="M 118,26 C 174,28 202,36 202,52 C 202,68 182,80 176,88 C 172,110 170,136 168,154" fill="none" stroke="${RED}" stroke-width="1.8"/>` +
    txt(210, 44, "1", 11, RED, "start", 700) +
    // Curve 4 (backward field)
    `<path d="M 118,150 C 62,148 34,140 34,124 C 34,108 54,96 60,88 C 64,66 66,40 68,22" fill="none" stroke="${AMBER}" stroke-width="1.8"/>` +
    txt(58, 44, "4", 11, AMBER, "end", 700) +
    // Curve 2 (outer through O)
    `<path d="M 118,26 C 156,34 176,46 166,64 C 156,78 134,84 118,88 C 102,92 80,98 70,112 C 60,130 80,142 118,150" fill="none" stroke="${BLUE}" stroke-width="1.8"/>` +
    txt(174, 58, "2", 11, BLUE, "start", 700) +
    // Curve 3 (inner single-phase resultant through O)
    `<path d="M 118,26 C 138,34 148,46 142,60 C 136,74 126,82 118,88 C 110,94 100,102 94,116 C 88,130 98,142 118,150" fill="none" stroke="${GREEN}" stroke-width="2.2"/>` +
    txt(148, 52, "3", 11.5, GREEN, "start", 700),
    "Đặc tính cơ động cơ 1 pha gồm các đường 1, 2, 3, 4"
  );

  // Q137: Single-phase transformer T-equivalent circuit
  D[137] = svg(325, 128,
    ln(20, 26, 296, 26) + ln(20, 112, 296, 112) + ln(296, 26, 296, 112) +
    arr(20, 26, 20, 112, RED, 1.6) + txt(32, 72, "U~", 11, RED) +
    indH(60, 26, "x₁", -12) + openArr(90, 26, "r", BLUE) + txt(90, 17, "I₁", 10.5, BLUE) + resH(120, 26, "r₁", -12, 26) +
    // Magnetizing branch
    ln(156, 26, 156, 112) + indV(156, 52, "x_th", 13) + resV(156, 92, "r_th", 12, 22) +
    openArr(156, 72, "d", BLUE) + txt(170, 74, "I_th", 10, BLUE) + dot(156, 26) + dot(156, 112) +
    // Secondary branch
    openArr(182, 26, "r", BLUE) + txt(182, 17, "I₂'", 10.5, BLUE) + indH(212, 26, "x₂'", -12) + resH(264, 26, "r₂'", -12, 26) +
    resV(296, 68, "R'_pt", -16, 28),
    "Sơ đồ thay thế một pha máy biến áp"
  );

  // Q138: Single-phase induction motor T-equivalent circuit
  D[138] = svg(330, 128,
    ln(20, 26, 296, 26) + ln(20, 112, 296, 112) + ln(296, 26, 296, 112) +
    arr(20, 26, 20, 112, RED, 1.6) + txt(32, 72, "U~", 11, RED) +
    indH(60, 26, "x₁", -12) + openArr(90, 26, "r", BLUE) + txt(90, 17, "I₁", 10.5, BLUE) + resH(120, 26, "r₁", -12, 26) +
    // Magnetizing branch
    ln(156, 26, 156, 112) + indV(156, 52, "x_th", 13) + resV(156, 92, "r_th", 12, 22) +
    openArr(156, 72, "d", BLUE) + txt(170, 74, "I_th", 10, BLUE) + dot(156, 26) + dot(156, 112) +
    // Rotor branch
    openArr(182, 26, "r", BLUE) + txt(182, 17, "I₂'", 10.5, BLUE) + indH(212, 26, "x₂'", -12) + resH(264, 26, "r₂'", -12, 26) +
    resV(296, 68, "r₂'(1-s)/s", -14, 30),
    "Sơ đồ thay thế một pha động cơ không đồng bộ"
  );

  window.KTD_DIAGRAMS = D;
})();
