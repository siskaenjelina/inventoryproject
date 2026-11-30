// ================================================================
// SISKA MAJU MOTOR - FIGMA WIREFRAME & DESIGN GENERATOR PLUGIN
// ================================================================
// Plugin ini membuat wireframe untuk 7 halaman aplikasi:
// 1. Login, 2. Dashboard, 3. Data Sparepart, 4. Transaksi,
// 5. Laporan Keuangan, 6. Prediksi Restok, 7. Kelola Kategori
// ================================================================

try {
  if (figma.editorType === 'dev') {
    figma.notify("⚠️ Anda sedang di Dev Mode! Tekan Shift + D untuk beralih ke Design Mode.", { timeout: 10000, error: true });
  } else {
    figma.notify("✨ Siska Maju Motor Wireframe Generator aktif!");
  }
  figma.showUI(__html__, { width: 340, height: 500, title: "Siska Maju Motor - Wireframe Generator", themeColors: true });
} catch (err) {
  figma.notify("Error: " + err.message, { error: true });
}

// ---- COLOR PALETTE ----
const COLORS = {
  sidebarBg: { r: 0.29, g: 0.27, b: 0.25 },       // #4a4540
  sidebarDark: { r: 0.23, g: 0.21, b: 0.19 },      // #3a3530
  primary: { r: 0.545, g: 0.451, b: 0.333 },        // #8b7355
  primaryDark: { r: 0.427, g: 0.353, b: 0.263 },    // #6d5a43
  white: { r: 1, g: 1, b: 1 },
  bgLight: { r: 0.96, g: 0.95, b: 0.94 },           // #f5f3ef
  bgCream: { r: 0.94, g: 0.93, b: 0.90 },           // #f0ece6
  cardBg: { r: 1, g: 1, b: 1 },
  textDark: { r: 0.17, g: 0.17, b: 0.17 },          // #2b2b2b
  textMedium: { r: 0.42, g: 0.42, b: 0.42 },        // #6b6b6b
  textLight: { r: 0.60, g: 0.60, b: 0.60 },         // #999999
  textSidebar: { r: 0.85, g: 0.85, b: 0.85 },
  textSidebarDim: { r: 0.55, g: 0.55, b: 0.55 },
  border: { r: 0.88, g: 0.88, b: 0.88 },            // #e0e0e0
  borderLight: { r: 0.93, g: 0.93, b: 0.93 },       // #eeeeee
  accentRed: { r: 0.80, g: 0.25, b: 0.20 },         // #cc4033
  accentRedBg: { r: 1, g: 0.92, b: 0.91 },          // #ffebe8
  accentGreen: { r: 0.20, g: 0.55, b: 0.30 },       // #338c4d
  accentGreenBg: { r: 0.90, g: 0.97, b: 0.92 },     // #e6f8eb
  accentOrange: { r: 0.80, g: 0.55, b: 0.10 },      // #cc8c1a
  accentOrangeBg: { r: 1, g: 0.96, b: 0.88 },       // #fff5e0
  accentBrown: { r: 0.545, g: 0.451, b: 0.333 },    // #8b7355
  accentBrownBg: { r: 0.96, g: 0.94, b: 0.91 },     // #f5f0e8
  black: { r: 0, g: 0, b: 0 },
  transparent: { r: 0, g: 0, b: 0 },
  navActive: { r: 1, g: 1, b: 1 },                  // white text for active
  tableHeaderBg: { r: 0.97, g: 0.97, b: 0.96 },     // #f8f8f5
};

// ---- DIMENSION CONSTANTS ----
const FRAME_W = 1440;
const FRAME_H = 900;
const SIDEBAR_W = 280;
const HEADER_H = 60;
const CONTENT_PAD = 24;
const CARD_RADIUS = 12;
const BTN_RADIUS = 8;
const INPUT_RADIUS = 8;
const SPACING = 40; // spacing between frames

// ---- HELPER FUNCTIONS ----

function solidFill(color) {
  return [{ type: 'SOLID', color: color }];
}

function solidFillOpacity(color, opacity) {
  return [{ type: 'SOLID', color: color, opacity: opacity }];
}

// Font cache to avoid reloading
const loadedFonts = new Set();

async function preloadFonts() {
  const fontsToLoad = [
    { family: 'Inter', style: 'Regular' },
    { family: 'Inter', style: 'Semi Bold' },
    { family: 'Inter', style: 'Bold' },
  ];
  for (const font of fontsToLoad) {
    try {
      await figma.loadFontAsync(font);
      loadedFonts.add(font.family + '-' + font.style);
    } catch (e) {
      // Fallback to Roboto if Inter not available
      try {
        await figma.loadFontAsync({ family: 'Roboto', style: font.style });
        loadedFonts.add('Roboto-' + font.style);
      } catch (e2) {
        // Last resort: use default font
        console.warn('Could not load font:', font.family, font.style);
      }
    }
  }
}

function getFontFamily() {
  if (loadedFonts.has('Inter-Regular')) return 'Inter';
  if (loadedFonts.has('Roboto-Regular')) return 'Roboto';
  return 'Inter'; // default
}

async function createText(text, fontSize, color, fontStyle, x, y, w) {
  const node = figma.createText();
  const style = fontStyle || 'Regular';
  const family = getFontFamily();
  const fontKey = family + '-' + style;

  if (!loadedFonts.has(fontKey)) {
    try {
      await figma.loadFontAsync({ family: family, style: style });
      loadedFonts.add(fontKey);
    } catch (e) {
      // fallback to Regular if specific style not available
      await figma.loadFontAsync({ family: family, style: 'Regular' });
    }
  }

  node.fontName = { family: family, style: style };
  node.characters = text;
  node.fontSize = fontSize;
  node.fills = solidFill(color);
  node.x = x || 0;
  node.y = y || 0;
  if (w) {
    node.resize(w, node.height);
    node.textAutoResize = 'HEIGHT';
  }
  return node;

}

function createRect(w, h, color, radius, x, y) {
  const rect = figma.createRectangle();
  rect.resize(w, h);
  rect.fills = solidFill(color);
  rect.cornerRadius = radius || 0;
  rect.x = x || 0;
  rect.y = y || 0;
  return rect;
}

function createRectWithStroke(w, h, fillColor, strokeColor, strokeWeight, radius, x, y) {
  const rect = createRect(w, h, fillColor, radius, x, y);
  rect.strokes = solidFill(strokeColor);
  rect.strokeWeight = strokeWeight || 1;
  return rect;
}

function createFrame(name, w, h, bgColor, x, y) {
  const frame = figma.createFrame();
  frame.name = name;
  frame.resize(w, h);
  frame.fills = solidFill(bgColor);
  frame.x = x || 0;
  frame.y = y || 0;
  frame.clipsContent = true;
  return frame;
}

function createLine(w, color, x, y) {
  const line = figma.createLine();
  line.resize(w, 0);
  line.strokes = solidFill(color);
  line.strokeWeight = 1;
  line.x = x || 0;
  line.y = y || 0;
  return line;
}

// ---- REUSABLE COMPONENT BUILDERS ----

async function buildSidebar(parent, activePage) {
  const sidebar = createFrame('Sidebar', SIDEBAR_W, FRAME_H, COLORS.sidebarBg, 0, 0);

  // Brand area
  const brandBg = createRect(SIDEBAR_W, 80, COLORS.sidebarDark, 0, 0, 0);
  sidebar.appendChild(brandBg);

  // Logo circle
  const logo = createRect(40, 40, COLORS.primary, 20, 20, 20);
  sidebar.appendChild(logo);
  const logoText = await createText('SM', 14, COLORS.white, 'Bold', 27, 30);
  sidebar.appendChild(logoText);

  // Brand name
  const brandName = await createText('Siska Maju Motor', 14, COLORS.white, 'Semi Bold', 72, 22, 180);
  sidebar.appendChild(brandName);
  const brandSub = await createText('Persediaan Sparepart', 11, COLORS.textSidebarDim, 'Regular', 72, 44, 180);
  sidebar.appendChild(brandSub);

  // Menu Utama section
  const menuLabel = await createText('MENU UTAMA', 10, COLORS.textSidebarDim, 'Semi Bold', 20, 100, 240);
  sidebar.appendChild(menuLabel);

  const menuItems = [
    { name: 'Dashboard', icon: '🏠', id: 'dashboard' },
    { name: 'Prediksi Restok', icon: '📊', id: 'statistics' },
    { name: 'Laporan Keuangan', icon: '📋', id: 'reports' },
  ];

  let yPos = 124;
  for (const item of menuItems) {
    const isActive = item.id === activePage;
    if (isActive) {
      const activeBg = createRect(SIDEBAR_W - 20, 38, COLORS.white, 8, 10, yPos);
      activeBg.fills = solidFillOpacity(COLORS.white, 0.15);
      sidebar.appendChild(activeBg);
    }
    const icon = await createText(item.icon, 14, isActive ? COLORS.white : COLORS.textSidebar, 'Regular', 24, yPos + 9);
    sidebar.appendChild(icon);
    const label = await createText(item.name, 13, isActive ? COLORS.white : COLORS.textSidebar, isActive ? 'Semi Bold' : 'Regular', 50, yPos + 10, 200);
    sidebar.appendChild(label);
    yPos += 42;
  }

  // Manajemen Data section
  yPos += 10;
  const dataLabel = await createText('MANAJEMEN DATA', 10, COLORS.textSidebarDim, 'Semi Bold', 20, yPos, 240);
  sidebar.appendChild(dataLabel);
  yPos += 28;

  const dataItems = [
    { name: 'Kelola Kategori', icon: '📁', id: 'categories' },
    { name: 'Data Sparepart', icon: '⚙️', id: 'spareparts' },
    { name: 'Transaksi Penjualan', icon: '🛒', id: 'transactions' },
  ];

  for (const item of dataItems) {
    const isActive = item.id === activePage;
    if (isActive) {
      const activeBg = createRect(SIDEBAR_W - 20, 38, COLORS.white, 8, 10, yPos);
      activeBg.fills = solidFillOpacity(COLORS.white, 0.15);
      sidebar.appendChild(activeBg);
    }
    const icon = await createText(item.icon, 14, isActive ? COLORS.white : COLORS.textSidebar, 'Regular', 24, yPos + 9);
    sidebar.appendChild(icon);
    const label = await createText(item.name, 13, isActive ? COLORS.white : COLORS.textSidebar, isActive ? 'Semi Bold' : 'Regular', 50, yPos + 10, 200);
    sidebar.appendChild(label);
    yPos += 42;
  }

  // Bottom: Admin info
  const bottomBg = createRect(SIDEBAR_W, 100, COLORS.sidebarDark, 0, 0, FRAME_H - 100);
  sidebar.appendChild(bottomBg);

  const adminAvatar = createRect(36, 36, COLORS.primary, 18, 20, FRAME_H - 82);
  sidebar.appendChild(adminAvatar);
  const adminInitial = await createText('A', 14, COLORS.white, 'Bold', 32, FRAME_H - 72);
  sidebar.appendChild(adminInitial);
  const adminName = await createText('admin', 13, COLORS.white, 'Semi Bold', 66, FRAME_H - 84, 180);
  sidebar.appendChild(adminName);
  const adminRole = await createText('Admin', 11, COLORS.textSidebarDim, 'Regular', 66, FRAME_H - 66, 180);
  sidebar.appendChild(adminRole);

  // Logout button
  const logoutBtn = createRectWithStroke(SIDEBAR_W - 40, 34, COLORS.sidebarDark, COLORS.primary, 1.5, 6, 20, FRAME_H - 46);
  sidebar.appendChild(logoutBtn);
  const logoutText = await createText('↪ Keluar', 12, COLORS.primary, 'Semi Bold', 100, FRAME_H - 37);
  sidebar.appendChild(logoutText);

  parent.appendChild(sidebar);
  return sidebar;
}

async function buildHeader(parent, title, subtitle) {
  const header = createFrame('Header', FRAME_W - SIDEBAR_W, HEADER_H, COLORS.white, SIDEBAR_W, 0);
  const borderLine = createRect(FRAME_W - SIDEBAR_W, 1, COLORS.border, 0, 0, HEADER_H - 1);
  header.appendChild(borderLine);

  const titleNode = await createText(title, 18, COLORS.textDark, 'Bold', 24, 14, 400);
  header.appendChild(titleNode);

  if (subtitle) {
    const subNode = await createText(subtitle, 12, COLORS.textLight, 'Regular', 24, 38, 400);
    header.appendChild(subNode);
  }

  // Right side: dark mode toggle + avatar
  const moonIcon = await createText('🌙', 16, COLORS.textMedium, 'Regular', FRAME_W - SIDEBAR_W - 100, 20);
  header.appendChild(moonIcon);

  const avatar = createRect(32, 32, COLORS.primary, 16, FRAME_W - SIDEBAR_W - 60, 14);
  header.appendChild(avatar);
  const avatarLetter = await createText('A', 13, COLORS.white, 'Bold', FRAME_W - SIDEBAR_W - 50, 22);
  header.appendChild(avatarLetter);

  parent.appendChild(header);
  return header;
}

async function buildStatCard(parent, title, value, accentColor, iconEmoji, x, y, w, h) {
  const card = createFrame('Card-' + title, w, h, COLORS.white, x, y);
  card.cornerRadius = CARD_RADIUS;

  // Top accent border
  const accent = createRect(w, 4, accentColor, 0, 0, 0);
  accent.cornerRadius = CARD_RADIUS;
  card.appendChild(accent);
  // Cover bottom corners of accent
  const accentCover = createRect(w, 2, accentColor, 0, 0, 4);
  card.appendChild(accentCover);

  // Shadow
  card.effects = [{
    type: 'DROP_SHADOW',
    color: { r: 0, g: 0, b: 0, a: 0.06 },
    offset: { x: 0, y: 2 },
    radius: 8,
    spread: 0,
    visible: true,
    blendMode: 'NORMAL'
  }];

  const titleNode = await createText(title.toUpperCase(), 10, COLORS.textLight, 'Semi Bold', 16, 20, w - 60);
  card.appendChild(titleNode);

  const valueNode = await createText(value, 28, COLORS.textDark, 'Bold', 16, 42);
  card.appendChild(valueNode);

  const iconNode = await createText(iconEmoji, 24, COLORS.textLight, 'Regular', w - 48, 30);
  card.appendChild(iconNode);

  parent.appendChild(card);
  return card;
}

async function buildTableHeader(parent, columns, x, y, totalW) {
  const colW = totalW / columns.length;
  const headerBg = createRect(totalW, 36, COLORS.tableHeaderBg, 0, x, y);
  parent.appendChild(headerBg);

  let cx = x;
  for (const col of columns) {
    const w = col.width || colW;
    const th = await createText(col.label.toUpperCase(), 10, COLORS.textLight, 'Semi Bold', cx + 12, y + 12, w - 24);
    parent.appendChild(th);
    cx += w;
  }
  return y + 36;
}

async function buildTableRow(parent, cells, columns, x, y, totalW) {
  const colW = totalW / columns.length;
  const rowLine = createRect(totalW, 1, COLORS.borderLight, 0, x, y + 42);
  parent.appendChild(rowLine);

  let cx = x;
  for (let i = 0; i < cells.length; i++) {
    const w = columns[i].width || colW;
    const cell = cells[i];

    if (cell.badge) {
      const badgeBg = createRect(cell.text.length * 7 + 16, 22, cell.badgeColor || COLORS.accentRedBg, 4, cx + 12, y + 10);
      parent.appendChild(badgeBg);
      const badgeText = await createText(cell.text, 10, cell.badgeTextColor || COLORS.accentRed, 'Semi Bold', cx + 20, y + 14);
      parent.appendChild(badgeText);
    } else {
      const style = cell.bold ? 'Semi Bold' : 'Regular';
      const color = cell.color || COLORS.textDark;
      const td = await createText(cell.text, 12, color, style, cx + 12, y + 14, w - 24);
      parent.appendChild(td);
    }
    cx += w;
  }
  return y + 43;
}

async function buildButton(parent, text, bgColor, textColor, x, y, w, h, radius) {
  const btn = createRect(w, h, bgColor, radius || BTN_RADIUS, x, y);
  parent.appendChild(btn);
  const btnText = await createText(text, 12, textColor, 'Semi Bold', x + (w / 2) - (text.length * 3.5), y + (h / 2) - 7);
  parent.appendChild(btnText);
  return btn;
}

async function buildOutlineButton(parent, text, borderColor, textColor, x, y, w, h, radius) {
  const btn = createRectWithStroke(w, h, COLORS.white, borderColor, 1.5, radius || BTN_RADIUS, x, y);
  parent.appendChild(btn);
  const btnText = await createText(text, 12, textColor, 'Semi Bold', x + (w / 2) - (text.length * 3.5), y + (h / 2) - 7);
  parent.appendChild(btnText);
  return btn;
}

async function buildInput(parent, placeholder, x, y, w, h) {
  const input = createRectWithStroke(w, h, COLORS.white, COLORS.border, 1, INPUT_RADIUS, x, y);
  parent.appendChild(input);
  const inputText = await createText(placeholder, 12, COLORS.textLight, 'Regular', x + 12, y + (h / 2) - 7, w - 24);
  parent.appendChild(inputText);
  return input;
}

// ================================================================
// PAGE BUILDERS
// ================================================================

async function buildLoginPage(xOffset) {
  const frame = createFrame('1. Halaman Login', FRAME_W, FRAME_H, COLORS.bgCream, xOffset, 0);

  // Left panel
  const leftPanel = createRect(FRAME_W / 2, FRAME_H, COLORS.sidebarBg, 0, 0, 0);
  frame.appendChild(leftPanel);

  // Radial gradient overlay effect
  const gradientCircle = createRect(400, 400, COLORS.textMedium, 200, (FRAME_W / 4) - 200, (FRAME_H / 2) - 200);
  gradientCircle.fills = solidFillOpacity(COLORS.white, 0.05);
  frame.appendChild(gradientCircle);

  // Logo placeholder
  const logoBg = createRect(120, 120, COLORS.primary, 60, (FRAME_W / 4) - 60, 240);
  logoBg.fills = solidFillOpacity(COLORS.primary, 0.8);
  frame.appendChild(logoBg);
  const logoInner = createRect(100, 100, COLORS.sidebarBg, 50, (FRAME_W / 4) - 50, 250);
  logoInner.fills = solidFillOpacity(COLORS.sidebarBg, 0.6);
  frame.appendChild(logoInner);
  const logoIcon = await createText('🏍️', 40, COLORS.white, 'Regular', (FRAME_W / 4) - 22, 268);
  frame.appendChild(logoIcon);

  // Brand text
  const brandTitle = await createText('SISKA MAJU MOTOR', 28, COLORS.white, 'Bold', (FRAME_W / 4) - 160, 390, 320);
  brandTitle.textAlignHorizontal = 'CENTER';
  frame.appendChild(brandTitle);
  const brandTagline = await createText('Smart Inventory, Better Control.', 14, COLORS.textSidebar, 'Regular', (FRAME_W / 4) - 130, 430, 260);
  brandTagline.textAlignHorizontal = 'CENTER';
  frame.appendChild(brandTagline);

  // Right panel - Login form card
  const cardW = 400;
  const cardH = 420;
  const cardX = FRAME_W / 2 + (FRAME_W / 4) - cardW / 2;
  const cardY = (FRAME_H - cardH) / 2;

  const loginCard = createRect(cardW, cardH, COLORS.white, 16, cardX, cardY);
  loginCard.effects = [{
    type: 'DROP_SHADOW',
    color: { r: 0, g: 0, b: 0, a: 0.08 },
    offset: { x: 0, y: 4 },
    radius: 20,
    spread: 0,
    visible: true,
    blendMode: 'NORMAL'
  }];
  frame.appendChild(loginCard);

  // Welcome text
  const welcomeTitle = await createText('Welcome back!', 24, COLORS.textDark, 'Bold', cardX + 32, cardY + 40, cardW - 64);
  frame.appendChild(welcomeTitle);
  const welcomeSub = await createText('Silakan masuk ke akun admin Anda.', 13, COLORS.textLight, 'Regular', cardX + 32, cardY + 74, cardW - 64);
  frame.appendChild(welcomeSub);

  // Username field
  const usernameLabel = await createText('Username', 12, COLORS.textMedium, 'Semi Bold', cardX + 32, cardY + 116);
  frame.appendChild(usernameLabel);
  await buildInput(frame, '👤  admin', cardX + 32, cardY + 140, cardW - 64, 44);

  // Password field
  const passwordLabel = await createText('Password', 12, COLORS.textMedium, 'Semi Bold', cardX + 32, cardY + 200);
  frame.appendChild(passwordLabel);
  await buildInput(frame, '🔒  ••••••••', cardX + 32, cardY + 224, cardW - 64, 44);

  // Login button
  await buildButton(frame, 'Login Sekarang', COLORS.primary, COLORS.white, cardX + 32, cardY + 292, cardW - 64, 44, 10);

  // Footer
  const footer = await createText('Aplikasi Persediaan © 2026 Siska Maju Motor', 11, COLORS.textLight, 'Regular', cardX + 60, cardY + 360, cardW - 120);
  footer.textAlignHorizontal = 'CENTER';
  frame.appendChild(footer);

  // Dark mode toggle
  const moonToggle = await createText('🌙', 18, COLORS.textMedium, 'Regular', FRAME_W - 50, 20);
  frame.appendChild(moonToggle);

  figma.currentPage.appendChild(frame);
  return frame;
}

async function buildDashboardPage(xOffset) {
  const frame = createFrame('2. Dashboard', FRAME_W, FRAME_H, COLORS.bgLight, xOffset, 0);

  await buildSidebar(frame, 'dashboard');
  await buildHeader(frame, 'Dashboard', 'Selamat datang, admin!');

  const cx = SIDEBAR_W + CONTENT_PAD;
  const cy = HEADER_H + CONTENT_PAD;
  const cw = FRAME_W - SIDEBAR_W - CONTENT_PAD * 2;

  // 4 Stat Cards
  const cardW = (cw - 18 * 3) / 4;
  const cardH = 100;
  await buildStatCard(frame, 'Total Sparepart', '114', COLORS.primary, '📦', cx, cy, cardW, cardH);
  await buildStatCard(frame, 'Stok Kritis', '14', COLORS.accentRed, '⚠️', cx + cardW + 18, cy, cardW, cardH);
  await buildStatCard(frame, 'Kategori', '13', COLORS.accentGreen, '📁', cx + (cardW + 18) * 2, cy, cardW, cardH);
  await buildStatCard(frame, 'Pendapatan Bulan Ini', 'Rp 15.000', COLORS.accentOrange, '💰', cx + (cardW + 18) * 3, cy, cardW, cardH);

  // Bottom panels
  const panelY = cy + cardH + 24;
  const panelW = (cw - 18) / 2;
  const panelH = FRAME_H - panelY - CONTENT_PAD;

  // Left panel: Stok Kritis
  const leftPanel = createFrame('Peringatan Stok Kritis', panelW, panelH, COLORS.white, cx, panelY);
  leftPanel.cornerRadius = CARD_RADIUS;
  leftPanel.effects = [{
    type: 'DROP_SHADOW',
    color: { r: 0, g: 0, b: 0, a: 0.04 },
    offset: { x: 0, y: 2 },
    radius: 8,
    spread: 0,
    visible: true,
    blendMode: 'NORMAL'
  }];

  const leftTitle = await createText('⚠️ Peringatan Stok Kritis', 14, COLORS.textDark, 'Semi Bold', 16, 16, panelW - 150);
  leftPanel.appendChild(leftTitle);
  await buildOutlineButton(leftPanel, 'Kelola →', COLORS.border, COLORS.textMedium, panelW - 100, 12, 84, 32, 6);

  const leftCols = [
    { label: 'Sparepart', width: panelW * 0.45 },
    { label: 'Stok', width: panelW * 0.15 },
    { label: 'Min', width: panelW * 0.15 },
    { label: 'Status', width: panelW * 0.25 },
  ];
  let ry = await buildTableHeader(leftPanel, leftCols, 0, 56, panelW);

  const stockData = [
    [{ text: 'King, Jupiter MX\nPiringan disc 2PV', bold: true }, { text: '2' }, { text: '3' }, { text: 'Kritis', badge: true, badgeColor: COLORS.accentRedBg, badgeTextColor: COLORS.accentRed }],
    [{ text: 'Jupiter Z, Jupiter MX\nPiringan disc 5TP', bold: true }, { text: '2' }, { text: '3' }, { text: 'Kritis', badge: true, badgeColor: COLORS.accentRedBg, badgeTextColor: COLORS.accentRed }],
    [{ text: 'MATIC & BEBEK\nAKI GTZ-5 S', bold: true }, { text: '3' }, { text: '3' }, { text: 'Kritis', badge: true, badgeColor: COLORS.accentRedBg, badgeTextColor: COLORS.accentRed }],
    [{ text: 'Mio sporty\nAs kick Selah 5TL', bold: true }, { text: '5' }, { text: '5' }, { text: 'Kritis', badge: true, badgeColor: COLORS.accentRedBg, badgeTextColor: COLORS.accentRed }],
  ];
  for (const row of stockData) {
    ry = await buildTableRow(leftPanel, row, leftCols, 0, ry, panelW);
  }

  frame.appendChild(leftPanel);

  // Right panel: Transaksi Terbaru
  const rightPanel = createFrame('Transaksi Terbaru', panelW, panelH, COLORS.white, cx + panelW + 18, panelY);
  rightPanel.cornerRadius = CARD_RADIUS;
  rightPanel.effects = [{
    type: 'DROP_SHADOW',
    color: { r: 0, g: 0, b: 0, a: 0.04 },
    offset: { x: 0, y: 2 },
    radius: 8,
    spread: 0,
    visible: true,
    blendMode: 'NORMAL'
  }];

  const rightTitle = await createText('🛒 Transaksi Terbaru', 14, COLORS.textDark, 'Semi Bold', 16, 16, panelW - 150);
  rightPanel.appendChild(rightTitle);
  await buildOutlineButton(rightPanel, 'Lihat Semua →', COLORS.border, COLORS.textMedium, panelW - 120, 12, 104, 32, 6);

  const rightCols = [
    { label: 'ID', width: panelW * 0.12 },
    { label: 'Sparepart', width: panelW * 0.48 },
    { label: 'Qty', width: panelW * 0.15 },
    { label: 'Total', width: panelW * 0.25 },
  ];
  let ry2 = await buildTableHeader(rightPanel, rightCols, 0, 56, panelW);

  const trxData = [
    [{ text: '1' }, { text: 'Per Kampas Rem', bold: true }, { text: '1' }, { text: 'Rp 15.000' }],
  ];
  for (const row of trxData) {
    ry2 = await buildTableRow(rightPanel, row, rightCols, 0, ry2, panelW);
  }

  frame.appendChild(rightPanel);

  figma.currentPage.appendChild(frame);
  return frame;
}

async function buildSparepartPage(xOffset) {
  const frame = createFrame('3. Data Sparepart', FRAME_W, FRAME_H, COLORS.bgLight, xOffset, 0);

  await buildSidebar(frame, 'spareparts');
  await buildHeader(frame, 'Data Sparepart', 'Manajemen / Sparepart');

  const cx = SIDEBAR_W + CONTENT_PAD;
  const cy = HEADER_H + CONTENT_PAD;
  const cw = FRAME_W - SIDEBAR_W - CONTENT_PAD * 2;

  // 3 Stat Cards
  const cardW = (cw - 18 * 2) / 3;
  await buildStatCard(frame, 'Total Item', '114', COLORS.primary, '📦', cx, cy, cardW, 100);
  await buildStatCard(frame, 'Stok Kritis', '14', COLORS.accentRed, '⚠️', cx + cardW + 18, cy, cardW, 100);
  await buildStatCard(frame, 'Kategori', '13', COLORS.accentGreen, '📁', cx + (cardW + 18) * 2, cy, cardW, 100);

  // Tabs + Table area
  const tableY = cy + 124;
  const tablePanel = createFrame('Table Panel', cw, FRAME_H - tableY - CONTENT_PAD, COLORS.white, cx, tableY);
  tablePanel.cornerRadius = CARD_RADIUS;
  tablePanel.effects = [{
    type: 'DROP_SHADOW',
    color: { r: 0, g: 0, b: 0, a: 0.04 },
    offset: { x: 0, y: 2 },
    radius: 8,
    spread: 0,
    visible: true,
    blendMode: 'NORMAL'
  }];

  // Tabs
  const tab1 = await createText('📺  Lihat Stok', 13, COLORS.primary, 'Semi Bold', 20, 16);
  tablePanel.appendChild(tab1);
  const tabLine = createRect(100, 2, COLORS.primary, 0, 16, 38);
  tablePanel.appendChild(tabLine);
  const tab2 = await createText('✏️  Kelola Data', 13, COLORS.textLight, 'Regular', 140, 16);
  tablePanel.appendChild(tab2);
  const tabBorder = createRect(cw, 1, COLORS.borderLight, 0, 0, 40);
  tablePanel.appendChild(tabBorder);

  // Filter row
  await buildInput(tablePanel, 'Semua Kategori ▼', 20, 56, 200, 38);
  await buildInput(tablePanel, 'Cari nama / spesifikasi...', 234, 56, 250, 38);
  await buildButton(tablePanel, 'Cari', COLORS.primary, COLORS.white, cw - 80, 56, 60, 38, 6);

  // Table
  const cols = [
    { label: 'ID', width: cw * 0.05 },
    { label: 'Merek-Tipe Motor', width: cw * 0.22 },
    { label: 'Spesifikasi', width: cw * 0.18 },
    { label: 'Kategori', width: cw * 0.12 },
    { label: 'Harga Jual', width: cw * 0.13 },
    { label: 'Stok / Min Stok', width: cw * 0.15 },
    { label: 'Status', width: cw * 0.15 },
  ];
  let ry = await buildTableHeader(tablePanel, cols, 0, 108, cw);

  const spData = [
    [{ text: '1' }, { text: 'MATIC & BEBEK', bold: true }, { text: 'AKI GTZ-5 S' }, { text: 'Kelistrikan', badge: true, badgeColor: COLORS.accentBrownBg, badgeTextColor: COLORS.primary }, { text: 'Rp 170.000' }, { text: '3 / 3', color: COLORS.accentRed }, { text: 'Kritis', badge: true, badgeColor: COLORS.accentRedBg, badgeTextColor: COLORS.accentRed }],
    [{ text: '2' }, { text: 'Vario 125, SCOOPY FI', bold: true }, { text: 'AKI GTZ-6 V' }, { text: 'Kelistrikan', badge: true, badgeColor: COLORS.accentBrownBg, badgeTextColor: COLORS.primary }, { text: 'Rp 180.000' }, { text: '23 / 5', color: COLORS.accentGreen }, { text: 'Aman', badge: true, badgeColor: COLORS.accentGreenBg, badgeTextColor: COLORS.accentGreen }],
    [{ text: '3' }, { text: 'VARIO 125/150, BEAT', bold: true }, { text: 'AKI GTZ-7 S' }, { text: 'Kelistrikan', badge: true, badgeColor: COLORS.accentBrownBg, badgeTextColor: COLORS.primary }, { text: 'Rp 210.000' }, { text: '3 / 3', color: COLORS.accentRed }, { text: 'Kritis', badge: true, badgeColor: COLORS.accentRedBg, badgeTextColor: COLORS.accentRed }],
    [{ text: '4' }, { text: 'Mio sporty', bold: true }, { text: 'As kick Selah 5TL' }, { text: 'Aksesoris', badge: true, badgeColor: COLORS.accentBrownBg, badgeTextColor: COLORS.primary }, { text: 'Rp 25.000' }, { text: '5 / 5', color: COLORS.accentRed }, { text: 'Kritis', badge: true, badgeColor: COLORS.accentRedBg, badgeTextColor: COLORS.accentRed }],
    [{ text: '5' }, { text: 'Universal', bold: true }, { text: 'AUTOSOL 15gr' }, { text: 'Aksesoris', badge: true, badgeColor: COLORS.accentBrownBg, badgeTextColor: COLORS.primary }, { text: 'Rp 20.000' }, { text: '30 / 5', color: COLORS.accentGreen }, { text: 'Aman', badge: true, badgeColor: COLORS.accentGreenBg, badgeTextColor: COLORS.accentGreen }],
  ];
  for (const row of spData) {
    ry = await buildTableRow(tablePanel, row, cols, 0, ry, cw);
  }

  frame.appendChild(tablePanel);

  figma.currentPage.appendChild(frame);
  return frame;
}

async function buildTransactionPage(xOffset) {
  const frame = createFrame('4. Transaksi Penjualan', FRAME_W, FRAME_H, COLORS.bgLight, xOffset, 0);

  await buildSidebar(frame, 'transactions');
  await buildHeader(frame, 'Transaksi Penjualan', 'Manajemen / Transaksi');

  const cx = SIDEBAR_W + CONTENT_PAD;
  const cy = HEADER_H + CONTENT_PAD;
  const cw = FRAME_W - SIDEBAR_W - CONTENT_PAD * 2;

  // 4 Stat Cards
  const cardW = (cw - 18 * 3) / 4;
  await buildStatCard(frame, 'Transaksi Hari Ini', '0', COLORS.primary, '🛒', cx, cy, cardW, 100);
  await buildStatCard(frame, 'Pendapatan Hari Ini', 'Rp 0', COLORS.accentGreen, '💵', cx + cardW + 18, cy, cardW, 100);
  await buildStatCard(frame, 'Pendapatan Bulan Ini', 'Rp 15.000', COLORS.accentOrange, '💰', cx + (cardW + 18) * 2, cy, cardW, 100);
  await buildStatCard(frame, 'Total Transaksi', '1', COLORS.primary, '📋', cx + (cardW + 18) * 3, cy, cardW, 100);

  // Table area
  const tableY = cy + 124;
  const tablePanel = createFrame('Riwayat Transaksi', cw, FRAME_H - tableY - CONTENT_PAD, COLORS.white, cx, tableY);
  tablePanel.cornerRadius = CARD_RADIUS;
  tablePanel.effects = [{
    type: 'DROP_SHADOW',
    color: { r: 0, g: 0, b: 0, a: 0.04 },
    offset: { x: 0, y: 2 },
    radius: 8,
    spread: 0,
    visible: true,
    blendMode: 'NORMAL'
  }];

  // Title row
  const title = await createText('🛒  Riwayat Transaksi', 14, COLORS.textDark, 'Semi Bold', 20, 16, 300);
  tablePanel.appendChild(title);

  // Filter & buttons
  const filterLabel = await createText('Filter Tanggal:', 12, COLORS.textMedium, 'Regular', 20, 56);
  tablePanel.appendChild(filterLabel);
  await buildInput(tablePanel, 'dd/mm/yyyy  📅', 120, 48, 200, 38);

  await buildOutlineButton(tablePanel, '📄 Lihat Laporan', COLORS.border, COLORS.textMedium, cw - 290, 48, 130, 38, 6);
  await buildButton(tablePanel, '+ Catat Transaksi', COLORS.primary, COLORS.white, cw - 150, 48, 130, 38, 6);

  // Table
  const cols = [
    { label: 'ID', width: cw * 0.06 },
    { label: 'Tanggal', width: cw * 0.12 },
    { label: 'Sparepart', width: cw * 0.35 },
    { label: 'Mekanik', width: cw * 0.12 },
    { label: 'Qty', width: cw * 0.08 },
    { label: 'Harga Satuan', width: cw * 0.13 },
    { label: 'Total', width: cw * 0.14 },
  ];
  let ry = await buildTableHeader(tablePanel, cols, 0, 100, cw);

  const trxRows = [
    [{ text: '1' }, { text: '10 Oct 2026' }, { text: 'BEAT, VARIO, SCOOPY...\nPer Kampas Rem', bold: true }, { text: '-' }, { text: '1' }, { text: 'Rp 15.000' }, { text: 'Rp 15.000', bold: true }],
  ];
  for (const row of trxRows) {
    ry = await buildTableRow(tablePanel, row, cols, 0, ry, cw);
  }

  frame.appendChild(tablePanel);

  figma.currentPage.appendChild(frame);
  return frame;
}

async function buildReportsPage(xOffset) {
  const frame = createFrame('5. Laporan Keuangan', FRAME_W, FRAME_H, COLORS.bgLight, xOffset, 0);

  await buildSidebar(frame, 'reports');
  await buildHeader(frame, 'Laporan Keuangan', 'Menu Utama / Laporan');

  const cx = SIDEBAR_W + CONTENT_PAD;
  const cy = HEADER_H + CONTENT_PAD;
  const cw = FRAME_W - SIDEBAR_W - CONTENT_PAD * 2;

  // Filter panel
  const filterPanel = createFrame('Filter', cw, 80, COLORS.white, cx, cy);
  filterPanel.cornerRadius = CARD_RADIUS;
  filterPanel.effects = [{
    type: 'DROP_SHADOW',
    color: { r: 0, g: 0, b: 0, a: 0.04 },
    offset: { x: 0, y: 2 },
    radius: 8,
    spread: 0,
    visible: true,
    blendMode: 'NORMAL'
  }];

  const filterTitle = await createText('# Filter Periode Laporan', 14, COLORS.textDark, 'Semi Bold', 20, 12, 300);
  filterPanel.appendChild(filterTitle);
  const fromLabel = await createText('Dari Tanggal', 11, COLORS.textLight, 'Regular', 20, 40);
  filterPanel.appendChild(fromLabel);
  await buildInput(filterPanel, '01/10/2026  📅', 110, 34, 180, 34);
  const toLabel = await createText('Sampai Tanggal', 11, COLORS.textLight, 'Regular', 310, 40);
  filterPanel.appendChild(toLabel);
  await buildInput(filterPanel, '22/10/2026  📅', 420, 34, 180, 34);
  await buildButton(filterPanel, '🔍 Tampilkan', COLORS.primary, COLORS.white, cw - 260, 34, 120, 34, 6);
  await buildButton(filterPanel, '🖨️ Cetak Laporan', COLORS.accentGreen, COLORS.white, cw - 130, 34, 120, 34, 6);

  frame.appendChild(filterPanel);

  // 4 summary cards
  const scY = cy + 104;
  const scW = (cw - 18 * 3) / 4;
  await buildStatCard(frame, 'Total Transaksi', '1', COLORS.primary, '📄', cx, scY, scW, 90);
  await buildStatCard(frame, 'Total Pendapatan', 'Rp 15.000', COLORS.accentGreen, '💵', cx + scW + 18, scY, scW, 90);
  await buildStatCard(frame, 'Total Modal', 'Rp 2.000', COLORS.accentOrange, '💳', cx + (scW + 18) * 2, scY, scW, 90);
  await buildStatCard(frame, 'Total Keuntungan', 'Rp 13.000', COLORS.accentGreen, '📈', cx + (scW + 18) * 3, scY, scW, 90);

  // Item Terlaris section
  const topY = scY + 114;
  const topPanel = createFrame('Item Terlaris', cw, 120, COLORS.white, cx, topY);
  topPanel.cornerRadius = CARD_RADIUS;
  topPanel.effects = [{
    type: 'DROP_SHADOW',
    color: { r: 0, g: 0, b: 0, a: 0.04 },
    offset: { x: 0, y: 2 },
    radius: 8,
    spread: 0,
    visible: true,
    blendMode: 'NORMAL'
  }];

  const topTitle = await createText('📈 Item Terlaris Periode Ini', 14, COLORS.textDark, 'Semi Bold', 20, 14, 300);
  topPanel.appendChild(topTitle);

  const topCols = [
    { label: 'Rank', width: cw * 0.08 },
    { label: 'Sparepart', width: cw * 0.52 },
    { label: 'Total Qty Terjual', width: cw * 0.2 },
    { label: 'Total Pendapatan', width: cw * 0.2 },
  ];
  let ry = await buildTableHeader(topPanel, topCols, 0, 44, cw);
  const topRow = [{ text: '#1', bold: true }, { text: 'BEAT, VARIO, SCOOPY, MEGAPRO... - Per Kampas Rem', bold: true }, { text: '1 unit' }, { text: 'Rp 15.000' }];
  await buildTableRow(topPanel, topRow, topCols, 0, ry, cw);

  frame.appendChild(topPanel);

  // Detail Transaksi
  const detY = topY + 140;
  const detPanel = createFrame('Detail Transaksi', cw, FRAME_H - detY - CONTENT_PAD, COLORS.white, cx, detY);
  detPanel.cornerRadius = CARD_RADIUS;
  detPanel.effects = [{
    type: 'DROP_SHADOW',
    color: { r: 0, g: 0, b: 0, a: 0.04 },
    offset: { x: 0, y: 2 },
    radius: 8,
    spread: 0,
    visible: true,
    blendMode: 'NORMAL'
  }];

  const detTitle = await createText('📋 Detail Transaksi Penjualan', 14, COLORS.textDark, 'Semi Bold', 20, 14, 300);
  detPanel.appendChild(detTitle);
  const periodBadge = createRect(220, 24, COLORS.accentBrownBg, 6, cw - 240, 12);
  detPanel.appendChild(periodBadge);
  const periodText = await createText('Periode: 01 Oct 2026 – 22 Oct 2026', 10, COLORS.primary, 'Semi Bold', cw - 230, 18);
  detPanel.appendChild(periodText);

  const detCols = [
    { label: '#', width: cw * 0.04 },
    { label: 'Tanggal', width: cw * 0.1 },
    { label: 'Sparepart', width: cw * 0.28 },
    { label: 'Mekanik', width: cw * 0.1 },
    { label: 'Qty', width: cw * 0.06 },
    { label: 'Harga Jual', width: cw * 0.12 },
    { label: 'Modal', width: cw * 0.1 },
    { label: 'Pendapatan', width: cw * 0.1 },
    { label: 'Profit', width: cw * 0.1 },
  ];
  let ry2 = await buildTableHeader(detPanel, detCols, 0, 44, cw);
  const detRow = [{ text: '1' }, { text: '10 Oct' }, { text: 'Per Kampas Rem', bold: true }, { text: '-' }, { text: '1' }, { text: 'Rp 15.000' }, { text: 'Rp 2.000' }, { text: 'Rp 15.000' }, { text: 'Rp 13.000', color: COLORS.accentGreen, bold: true }];
  await buildTableRow(detPanel, detRow, detCols, 0, ry2, cw);

  frame.appendChild(detPanel);

  figma.currentPage.appendChild(frame);
  return frame;
}

async function buildStatisticsPage(xOffset) {
  const frame = createFrame('6. Prediksi Restok', FRAME_W, FRAME_H, COLORS.bgLight, xOffset, 0);

  await buildSidebar(frame, 'statistics');
  await buildHeader(frame, 'Prediksi Restok', 'Menu Utama / Prediksi Restok');

  const cx = SIDEBAR_W + CONTENT_PAD;
  const cy = HEADER_H + CONTENT_PAD;
  const cw = FRAME_W - SIDEBAR_W - CONTENT_PAD * 2;

  // 4 Stat Cards
  const cardW = (cw - 18 * 3) / 4;
  await buildStatCard(frame, 'Total Sparepart', '114', COLORS.primary, '📦', cx, cy, cardW, 100);
  await buildStatCard(frame, 'Stok Aman', '100', COLORS.accentGreen, '✅', cx + cardW + 18, cy, cardW, 100);
  await buildStatCard(frame, 'Stok Kritis', '14', COLORS.accentOrange, '⚠️', cx + (cardW + 18) * 2, cy, cardW, 100);
  await buildStatCard(frame, 'Stok Habis', '0', COLORS.accentRed, '❌', cx + (cardW + 18) * 3, cy, cardW, 100);

  // Table
  const tableY = cy + 124;
  const tablePanel = createFrame('Prediksi Restok Table', cw, FRAME_H - tableY - CONTENT_PAD, COLORS.white, cx, tableY);
  tablePanel.cornerRadius = CARD_RADIUS;
  tablePanel.effects = [{
    type: 'DROP_SHADOW',
    color: { r: 0, g: 0, b: 0, a: 0.04 },
    offset: { x: 0, y: 2 },
    radius: 8,
    spread: 0,
    visible: true,
    blendMode: 'NORMAL'
  }];

  const title = await createText('⏰ Prediksi Kebutuhan Restok', 14, COLORS.textDark, 'Semi Bold', 20, 16, 300);
  tablePanel.appendChild(title);
  const subtitle = await createText('Berdasarkan rata-rata penjualan 30 hari terakhir', 11, COLORS.textLight, 'Regular', cw - 320, 20, 300);
  tablePanel.appendChild(subtitle);

  const cols = [
    { label: 'Sparepart', width: cw * 0.28 },
    { label: 'Stok Saat Ini', width: cw * 0.12 },
    { label: 'Minimum Stok', width: cw * 0.12 },
    { label: 'Avg/Minggu', width: cw * 0.12 },
    { label: 'Sisa Hari', width: cw * 0.1 },
    { label: 'Status Stok', width: cw * 0.13 },
    { label: 'Rekomendasi', width: cw * 0.13 },
  ];
  let ry = await buildTableHeader(tablePanel, cols, 0, 48, cw);

  const predData = [
    [{ text: 'MATIC & BEBEK – AKI GTZ-5 S', bold: true }, { text: '3' }, { text: '3' }, { text: '-' }, { text: '-' }, { text: 'Kritis', badge: true, badgeColor: COLORS.accentRedBg, badgeTextColor: COLORS.accentRed }, { text: '🔴 Restok segera' }],
    [{ text: 'Vario 125, SCOOPY FI – AKI GTZ-6 V', bold: true }, { text: '23' }, { text: '5' }, { text: '-' }, { text: '-' }, { text: 'Aman', badge: true, badgeColor: COLORS.accentGreenBg, badgeTextColor: COLORS.accentGreen }, { text: '✅ Stok cukup' }],
    [{ text: 'VARIO 125/150, BEAT – AKI GTZ-7 S', bold: true }, { text: '3' }, { text: '3' }, { text: '-' }, { text: '-' }, { text: 'Kritis', badge: true, badgeColor: COLORS.accentRedBg, badgeTextColor: COLORS.accentRed }, { text: '🔴 Restok segera' }],
    [{ text: 'Mio sporty – As kick Selah 5TL', bold: true }, { text: '5' }, { text: '5' }, { text: '-' }, { text: '-' }, { text: 'Kritis', badge: true, badgeColor: COLORS.accentRedBg, badgeTextColor: COLORS.accentRed }, { text: '🔴 Restok segera' }],
    [{ text: 'Universal – AUTOSOL 15gr', bold: true }, { text: '30' }, { text: '5' }, { text: '-' }, { text: '-' }, { text: 'Aman', badge: true, badgeColor: COLORS.accentGreenBg, badgeTextColor: COLORS.accentGreen }, { text: '✅ Stok cukup' }],
  ];
  for (const row of predData) {
    ry = await buildTableRow(tablePanel, row, cols, 0, ry, cw);
  }

  frame.appendChild(tablePanel);

  figma.currentPage.appendChild(frame);
  return frame;
}

async function buildCategoriesPage(xOffset) {
  const frame = createFrame('7. Kelola Kategori', FRAME_W, FRAME_H, COLORS.bgLight, xOffset, 0);

  await buildSidebar(frame, 'categories');
  await buildHeader(frame, 'Kelola Kategori', 'Manajemen / Kategori');

  const cx = SIDEBAR_W + CONTENT_PAD;
  const cy = HEADER_H + CONTENT_PAD;
  const cw = FRAME_W - SIDEBAR_W - CONTENT_PAD * 2;

  // 1 Stat Card
  await buildStatCard(frame, 'Total Kategori', '13', COLORS.primary, '📁', cx, cy, cw, 100);

  // Table area
  const tableY = cy + 124;
  const tablePanel = createFrame('Daftar Kategori', cw, FRAME_H - tableY - CONTENT_PAD, COLORS.white, cx, tableY);
  tablePanel.cornerRadius = CARD_RADIUS;
  tablePanel.effects = [{
    type: 'DROP_SHADOW',
    color: { r: 0, g: 0, b: 0, a: 0.04 },
    offset: { x: 0, y: 2 },
    radius: 8,
    spread: 0,
    visible: true,
    blendMode: 'NORMAL'
  }];

  const title = await createText('📁 Daftar Kategori', 14, COLORS.textDark, 'Semi Bold', 20, 16, 300);
  tablePanel.appendChild(title);

  // Search + Add button
  await buildInput(tablePanel, '🔍  Cari kategori...', cw - 340, 12, 180, 36);
  await buildButton(tablePanel, '+ Tambah Kategori', COLORS.primary, COLORS.white, cw - 150, 12, 134, 36, 6);

  // Table
  const cols = [
    { label: 'ID', width: cw * 0.06 },
    { label: 'Nama Kategori', width: cw * 0.2 },
    { label: 'Deskripsi', width: cw * 0.3 },
    { label: 'Dibuat', width: cw * 0.14 },
    { label: 'Aksi', width: cw * 0.3 },
  ];
  let ry = await buildTableHeader(tablePanel, cols, 0, 60, cw);

  const catData = ['Aksesoris', 'Ban', 'Bearing', 'Busi', 'Gasket', 'Kampas Rem', 'Kelistrikan'];

  const dates = ['01 May 2026', '23 Apr 2026', '24 Apr 2026', '23 Apr 2026', '01 May 2026', '23 Apr 2026', '01 May 2026'];

  for (let i = 0; i < catData.length; i++) {
    const catName = catData[i];
    const row = [
      { text: String(i + 1) },
      { text: catName, badge: true, badgeColor: COLORS.accentBrownBg, badgeTextColor: COLORS.primary },
      { text: '-', color: COLORS.textLight },
      { text: dates[i] },
      { text: '✏️ Edit    🗑️ Hapus' },
    ];
    ry = await buildTableRow(tablePanel, row, cols, 0, ry, cw);
  }

  frame.appendChild(tablePanel);

  figma.currentPage.appendChild(frame);
  return frame;
}

// ================================================================
// MAIN HANDLER
// ================================================================

figma.ui.onmessage = async (msg) => {
  if (msg.type === 'generate') {
    const pages = msg.pages;
    let count = 0;
    let xOffset = 0;

    try {
      // Preload all fonts first
      figma.ui.postMessage({ type: 'progress', text: 'Memuat font...' });
      await preloadFonts();
      for (const pageNum of pages) {
        figma.ui.postMessage({ type: 'progress', text: `Membuat halaman ${pageNum}/7...` });

        switch (pageNum) {
          case 1:
            await buildLoginPage(xOffset);
            break;
          case 2:
            await buildDashboardPage(xOffset);
            break;
          case 3:
            await buildSparepartPage(xOffset);
            break;
          case 4:
            await buildTransactionPage(xOffset);
            break;
          case 5:
            await buildReportsPage(xOffset);
            break;
          case 6:
            await buildStatisticsPage(xOffset);
            break;
          case 7:
            await buildCategoriesPage(xOffset);
            break;
        }
        xOffset += FRAME_W + SPACING;
        count++;
      }

      // Zoom to fit all frames
      const allFrames = figma.currentPage.children.filter(n => n.type === 'FRAME');
      if (allFrames.length > 0) {
        figma.viewport.scrollAndZoomIntoView(allFrames);
      }

      figma.ui.postMessage({ type: 'done', count: count });

    } catch (error) {
      figma.ui.postMessage({ type: 'error', text: '❌ Error: ' + error.message });
    }
  }
};
