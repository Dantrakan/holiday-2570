/* ==========================================================================
   2027 Holiday & Leave Planner — Plai & Dan (D:\2570)
   Organized UX/UI: Compact Sticky Nav, 3-Stat Strip, Month Quick-Jump, Toast
   ========================================================================== */

const STORAGE_KEY = 'plai_dan_calendar_2027_v1';
const MONTHS_TH = ['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];
const MONTHS_SHORT = ['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
const MONTHS_EN = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
const DOW_HEADERS = ['อา','จ','อ','พ','พฤ','ศ','ส'];
const DOW_SHORT = ['อา.','จ.','อ.','พ.','พฤ.','ศ.','ส.'];
const DOW_FULL = ['อาทิตย์','จันทร์','อังคาร','พุธ','พฤหัสบดี','ศุกร์','เสาร์'];

const PLAI_HOLIDAYS = new Set([
  '2027-01-01','2027-02-22','2027-04-06','2027-04-13','2027-04-14','2027-04-15',
  '2027-05-03','2027-05-04','2027-05-20','2027-06-03','2027-07-19','2027-07-28',
  '2027-08-12','2027-10-13','2027-10-25','2027-12-06','2027-12-10','2027-12-31'
]);

const DAN_WEEKDAY_HOLIDAYS = new Set([
  '2027-01-01','2027-02-22','2027-04-06','2027-04-13','2027-04-14','2027-04-15',
  '2027-05-04','2027-05-20','2027-06-03','2027-07-19','2027-07-28','2027-08-12',
  '2027-10-13','2027-12-06','2027-12-31'
]);
const DAN_SAT_NOSUB = new Set(['2027-05-01','2027-10-23']);

const HOLIDAY_NAMES = {
  '2027-01-01': 'วันขึ้นปีใหม่',
  '2027-02-22': 'ชดเชยวันมาฆบูชา',
  '2027-04-06': 'วันจักรี',
  '2027-04-13': 'วันสงกรานต์',
  '2027-04-14': 'วันสงกรานต์',
  '2027-04-15': 'วันสงกรานต์',
  '2027-05-01': 'วันแรงงานแห่งชาติ (ตรงเสาร์)',
  '2027-05-03': 'ชดเชยวันแรงงานแห่งชาติ',
  '2027-05-04': 'วันฉัตรมงคล',
  '2027-05-20': 'วันวิสาขบูชา',
  '2027-06-03': 'วันเฉลิมพระชนมพรรษา พระราชินี',
  '2027-07-19': 'ชดเชยวันอาสาฬหบูชา',
  '2027-07-28': 'วันเฉลิมพระชนมพรรษา ร.10',
  '2027-08-12': 'วันแม่แห่งชาติ',
  '2027-10-13': 'วันนวมินทรมหาราช',
  '2027-10-23': 'วันปิยมหาราช (ตรงเสาร์)',
  '2027-10-25': 'ชดเชยวันปิยมหาราช',
  '2027-12-06': 'ชดเชยวันพ่อแห่งชาติ',
  '2027-12-10': 'วันรัฐธรรมนูญ',
  '2027-12-31': 'วันสิ้นปี'
};

const PLAI_LONG_BRIDGES = new Set([
  '2027-01-02','2027-01-03','2027-02-20','2027-02-21','2027-05-01','2027-05-02',
  '2027-07-17','2027-07-18','2027-10-23','2027-10-24','2027-12-04','2027-12-05',
  '2027-12-11','2027-12-12'
]);
const DAN_LONG_BRIDGES = new Set([
  '2027-01-02','2027-01-03','2027-02-20','2027-02-21',
  '2027-07-17','2027-07-18','2027-12-04','2027-12-05'
]);

const BRIDGE_DEALS = [
  { id: 'songkran', label: 'สงกรานต์ · ลา 2 ได้ 9 วัน', dates: ['2027-04-12','2027-04-16'], for: ['plai','dan','compare'], who: 'both', desc: 'จ.12 + ศ.16 เม.ย. → หยุด 10–18 เม.ย.' },
  { id: 'chakri', label: 'เม.ย. · ลา 1 ได้ 4 วัน', dates: ['2027-04-05'], for: ['plai','dan','compare'], who: 'both', desc: 'จ.5 เม.ย. → หยุด 3–6 เม.ย.' },
  { id: 'may-dan', label: 'พ.ค. · Dan ลา 1 คู่ Plai (4 วัน)', dates: ['2027-05-03'], for: ['dan','compare'], who: 'dan', desc: 'จ.3 พ.ค. → หยุด 1–4 พ.ค. พร้อม Plai' },
  { id: 'visakha', label: 'พ.ค. · ลา 1 ได้ 4 วัน', dates: ['2027-05-21'], for: ['plai','dan','compare'], who: 'both', desc: 'ศ.21 พ.ค. → หยุด 20–23 พ.ค.' },
  { id: 'jun', label: 'มิ.ย. · ลา 1 ได้ 4 วัน', dates: ['2027-06-04'], for: ['plai','dan','compare'], who: 'both', desc: 'ศ.4 มิ.ย. → หยุด 3–6 มิ.ย.' },
  { id: 'aug', label: 'ส.ค. · ลา 1 ได้ 4 วัน', dates: ['2027-08-13'], for: ['plai','dan','compare'], who: 'both', desc: 'ศ.13 ส.ค. → หยุด 12–15 ส.ค.' },
  { id: 'oct-dan', label: 'ต.ค. · Dan ลา 1 คู่ Plai (3 วัน)', dates: ['2027-10-25'], for: ['dan','compare'], who: 'dan', desc: 'จ.25 ต.ค. → หยุด 23–25 ต.ค. พร้อม Plai' },
  { id: 'dec-dan', label: 'ธ.ค. · Dan ลา 1 คู่ Plai (3 วัน)', dates: ['2027-12-10'], for: ['dan','compare'], who: 'dan', desc: 'ศ.10 ธ.ค. → หยุด 10–12 ธ.ค. พร้อม Plai' }
];

let currentView = 'plai';
let activeModalKey = null;
let toastTimer = null;
let userData = loadData();

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return { days: p.days || {}, quota: p.quota || { plai: 10, dan: 10 }, theme: p.theme || 'light' };
    }
  } catch (e) {}
  return { days: {}, quota: { plai: 10, dan: 10 }, theme: 'light' };
}

function saveData() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(userData)); } catch (e) {}
}

function pad(n) { return String(n).padStart(2, '0'); }

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 1900);
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#0b0f17' : '#f1f3f6');
}

function getBridgeSetForView() {
  const s = new Set();
  BRIDGE_DEALS.forEach(deal => {
    if (deal.for.includes(currentView)) deal.dates.forEach(d => s.add(d));
  });
  return s;
}

function countStats() {
  let plaiUsed = 0, danUsed = 0, noteCount = 0, totalItems = 0;
  for (const k of Object.keys(userData.days)) {
    const r = userData.days[k];
    if (!r) continue;
    if (r.plai) plaiUsed++;
    if (r.dan) danUsed++;
    const hasNote = !!(r.note && r.note.trim());
    if (hasNote) noteCount++;
    if (r.plai || r.dan || hasNote) totalItems++;
  }
  return { plaiUsed, danUsed, noteCount, totalItems };
}

function groupConsecutive(days) {
  const groups = [];
  for (const item of days) {
    const prev = groups[groups.length - 1];
    if (prev && prev.end.d + 1 === item.d && prev.type === item.type) prev.end = item;
    else groups.push({ start: item, end: item, type: item.type });
  }
  return groups;
}

function buildMonthChips(m) {
  const mStr = pad(m + 1);
  const items = [];
  for (let d = 1; d <= 31; d++) {
    const key = `2027-${mStr}-${pad(d)}`;
    const dow = new Date(2027, m, d).getDay();
    const isPlai = PLAI_HOLIDAYS.has(key);
    const isDanW = DAN_WEEKDAY_HOLIDAYS.has(key);
    const isDanSat = DAN_SAT_NOSUB.has(key);
    const rec = userData.days[key];
    const hasLeave = (currentView === 'plai' && rec?.plai) || (currentView === 'dan' && rec?.dan) || (currentView === 'compare' && (rec?.plai || rec?.dan));

    if (hasLeave) items.push({ d, dow, type: 'leave' });
    else if (currentView === 'plai' && isPlai) items.push({ d, dow, type: 'plai' });
    else if (currentView === 'dan') {
      if (isDanW) items.push({ d, dow, type: 'dan' });
      else if (isDanSat) items.push({ d, dow, type: 'sat' });
    } else if (currentView === 'compare') {
      if (isPlai && isDanW) items.push({ d, dow, type: 'both' });
      else if (isPlai) items.push({ d, dow, type: 'plai-only' });
      else if (isDanSat) items.push({ d, dow, type: 'sat' });
    }
  }

  if (items.length === 0) return `<span class="m-chip none">ไม่มีวันหยุดพิเศษ</span>`;

  return groupConsecutive(items).map(g => {
    const label = g.start.d === g.end.d
      ? `${DOW_SHORT[g.start.dow]} ${g.start.d}`
      : `${DOW_SHORT[g.start.dow]}–${DOW_SHORT[g.end.dow]} ${g.start.d}–${g.end.d}`;
    if (g.type === 'leave') return `<span class="m-chip leave">${label} · ลา</span>`;
    if (g.type === 'plai') return `<span class="m-chip plai">${label}</span>`;
    if (g.type === 'dan') return `<span class="m-chip dan">${label}</span>`;
    if (g.type === 'both') return `<span class="m-chip both">${label} · คู่</span>`;
    if (g.type === 'plai-only') return `<span class="m-chip plai">${label} · Plai</span>`;
    return `<span class="m-chip sat">${label} (ไม่ชดเชย)</span>`;
  }).join('');
}

function renderMonthJump() {
  const bar = document.getElementById('monthJumpBar');
  bar.innerHTML = MONTHS_SHORT.map((name, m) => {
    const mStr = pad(m + 1);
    let hasHol = false;
    for (let d = 1; d <= 31; d++) {
      const k = `2027-${mStr}-${pad(d)}`;
      if (currentView === 'plai' && PLAI_HOLIDAYS.has(k)) { hasHol = true; break; }
      if (currentView === 'dan' && (DAN_WEEKDAY_HOLIDAYS.has(k) || DAN_SAT_NOSUB.has(k))) { hasHol = true; break; }
      if (currentView === 'compare' && (PLAI_HOLIDAYS.has(k) || DAN_WEEKDAY_HOLIDAYS.has(k))) { hasHol = true; break; }
    }
    const dotColor = currentView === 'dan' ? 'var(--dan)' : currentView === 'compare' ? 'var(--both)' : 'var(--plai)';
    return `<button type="button" class="mj-btn" data-jump-m="${m}">${name}${hasHol ? `<span class="mj-dot" style="background:${dotColor};"></span>` : ''}</button>`;
  }).join('');

  bar.querySelectorAll('[data-jump-m]').forEach(btn => {
    btn.addEventListener('click', () => {
      const el = document.getElementById(`month-${btn.dataset.jumpM}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function renderBridgeBanner() {
  const grid = document.getElementById('bridgeDealsGrid');
  const deals = BRIDGE_DEALS.filter(d => d.for.includes(currentView));
  grid.innerHTML = deals.map(deal => {
    const isApplied = deal.dates.every(dt => {
      const r = userData.days[dt];
      if (!r) return false;
      if (deal.who === 'dan') return !!r.dan;
      if (currentView === 'plai') return !!r.plai;
      if (currentView === 'dan') return !!r.dan;
      return !!(r.plai && r.dan);
    });
    return `<button type="button" class="deal-btn ${isApplied ? 'applied' : ''}" data-apply-deal="${deal.id}" title="${deal.desc}">${isApplied ? '✓' : '+'} ${deal.label}</button>`;
  }).join('');

  grid.querySelectorAll('[data-apply-deal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const deal = BRIDGE_DEALS.find(d => d.id === btn.dataset.applyDeal);
      const allSet = deal.dates.every(dt => {
        const r = userData.days[dt];
        if (!r) return false;
        if (deal.who === 'dan') return !!r.dan;
        if (currentView === 'plai') return !!r.plai;
        if (currentView === 'dan') return !!r.dan;
        return !!(r.plai && r.dan);
      });
      deal.dates.forEach(dt => {
        if (!userData.days[dt]) userData.days[dt] = { plai: false, dan: false, note: '' };
        if (deal.who === 'dan') userData.days[dt].dan = !allSet;
        else if (currentView === 'plai') userData.days[dt].plai = !allSet;
        else if (currentView === 'dan') userData.days[dt].dan = !allSet;
        else { userData.days[dt].plai = !allSet; userData.days[dt].dan = !allSet; }
      });
      saveData();
      renderCalendar();
      showToast(allSet ? `ยกเลิกวันลา: ${deal.label}` : `เพิ่มวันลาแล้ว: ${deal.label}`);
    });
  });
}

function updateSummaryAndLegend() {
  const { plaiUsed, danUsed, noteCount, totalItems } = countStats();
  const navDot = document.getElementById('navCountDot');
  navDot.textContent = totalItems;
  navDot.hidden = totalItems === 0;

  const hLabel = document.getElementById('kpiHolidayLabel');
  const hVal = document.getElementById('kpiHolidayVal');
  const lVal = document.getElementById('kpiLeaveVal');
  const nVal = document.getElementById('kpiNoteVal');
  const legend = document.getElementById('legendBar');
  const footer = document.getElementById('footerNote');
  const printTitle = document.getElementById('printTitle');
  const printSub = document.getElementById('printSub');

  nVal.textContent = `${noteCount} รายการ`;
  const leaveLeg = `<span class="leg-item" style="color:var(--leave);"><span class="leg-dot" style="background:var(--leave);"></span>แผนลา</span>`;

  if (currentView === 'plai') {
    hLabel.textContent = 'วันหยุด Plai';
    hVal.textContent = '18 วัน';
    hVal.style.color = 'var(--plai)';
    lVal.textContent = `${plaiUsed} / ${userData.quota.plai} วัน`;
    printTitle.textContent = 'ปฏิทินวันหยุด 2570 (2027) — Plai';
    printSub.textContent = 'วันหยุดบริษัท 18 วัน · เสาร์–อาทิตย์หยุดปกติ';
    legend.innerHTML = `
      <span class="leg-item" style="color:var(--ink);"><span class="leg-dot" style="background:var(--plai);"></span>หยุดบริษัท</span>
      <span class="leg-item" style="color:var(--weekend-ink);"><span class="leg-box" style="background:var(--weekend-bg); border:1px solid var(--line);"></span>เสาร์–อาทิตย์</span>
      ${leaveLeg}
    `;
    footer.textContent = 'Plai: วันหยุดบริษัท 18 วัน · เสาร์–อาทิตย์หยุดปกติ';
  } else if (currentView === 'dan') {
    hLabel.textContent = 'วันหยุด Dan';
    hVal.textContent = '15 + 2 เสาร์';
    hVal.style.color = 'var(--dan)';
    lVal.textContent = `${danUsed} / ${userData.quota.dan} วัน`;
    printTitle.textContent = 'ปฏิทินวันหยุด 2570 (2027) — Dan (คาดการณ์)';
    printSub.textContent = '15 วันธรรมดา + 2 วันเสาร์ไม่ชดเชย (1 พ.ค., 23 ต.ค.)';
    legend.innerHTML = `
      <span class="leg-item" style="color:var(--ink);"><span class="leg-dot" style="background:var(--dan);"></span>หยุดบริษัท</span>
      <span class="leg-item" style="color:var(--sat-special);"><span class="leg-box" style="background:var(--weekend-bg); border:1.5px dashed var(--sat-special);"></span>เสาร์ไม่ชดเชย</span>
      <span class="leg-item" style="color:var(--weekend-ink);"><span class="leg-box" style="background:var(--weekend-bg); border:1px solid var(--line);"></span>เสาร์–อาทิตย์</span>
      ${leaveLeg}
    `;
    footer.textContent = 'Dan (คาดการณ์): ส. 1 พ.ค. และ ส. 23 ต.ค. หยุดตรงเสาร์ ไม่ได้ชดเชย';
  } else {
    hLabel.textContent = 'หยุดตรงกัน';
    hVal.textContent = '15 วัน';
    hVal.style.color = 'var(--ink)';
    lVal.textContent = `P:${plaiUsed} · D:${danUsed}`;
    printTitle.textContent = 'ปฏิทินวันหยุด 2570 (2027) — เทียบคู่ Plai & Dan';
    printSub.textContent = 'หยุดพร้อมกัน 15 วัน · หยุดเฉพาะ Plai 3 วัน (จ.3 พ.ค., จ.25 ต.ค., ศ.10 ธ.ค.)';
    legend.innerHTML = `
      <span class="leg-item" style="color:var(--ink);"><span class="leg-dot" style="background:var(--both);"></span>พร้อมกัน (15)</span>
      <span class="leg-item" style="color:var(--plai);"><span class="leg-dot" style="background:var(--plai);"></span>เฉพาะ Plai (3)</span>
      ${leaveLeg}
    `;
    footer.textContent = 'เทียบคู่ Plai & Dan · จุดสีส้มมุมขวาบน = มีโน้ตบันทึกไว้';
  }
}

function renderCalendar() {
  updateSummaryAndLegend();
  renderMonthJump();
  renderBridgeBanner();
  const bridgeSet = getBridgeSetForView();
  const grid = document.getElementById('calendarGrid');
  let html = '';

  for (let m = 0; m < 12; m++) {
    const firstDow = new Date(2027, m, 1).getDay();
    const daysInMonth = new Date(2027, m + 1, 0).getDate();
    const mStr = pad(m + 1);
    let badgeCount = 0;
    let cells = '';

    for (let i = 0; i < firstDow; i++) cells += `<div class="day-empty"></div>`;

    for (let d = 1; d <= daysInMonth; d++) {
      const key = `2027-${mStr}-${pad(d)}`;
      const dow = (firstDow + d - 1) % 7;
      const isWeekend = dow === 0 || dow === 6;
      const isPlai = PLAI_HOLIDAYS.has(key);
      const isDanW = DAN_WEEKDAY_HOLIDAYS.has(key);
      const isDanSat = DAN_SAT_NOSUB.has(key);
      const rec = userData.days[key];
      const hasNote = rec && rec.note && rec.note.trim().length > 0;
      const isPlannedLeave =
        (currentView === 'plai' && rec?.plai) ||
        (currentView === 'dan' && rec?.dan) ||
        (currentView === 'compare' && (rec?.plai || rec?.dan));

      let cls = 'day-cell';
      if (currentView === 'plai') {
        if (isPlai) { cls += ' day-plai'; badgeCount++; }
        else if (isPlannedLeave) { cls += ' day-planned-leave'; badgeCount++; }
        else {
          if (isWeekend) cls += ' day-weekend';
          if (PLAI_LONG_BRIDGES.has(key)) cls += ' day-long-bridge';
          if (bridgeSet.has(key)) cls += ' day-bridge';
        }
      } else if (currentView === 'dan') {
        if (isDanW) { cls += ' day-dan'; badgeCount++; }
        else if (isPlannedLeave) { cls += ' day-planned-leave'; badgeCount++; }
        else if (isDanSat) { cls += ' day-sat-nosub'; badgeCount++; }
        else {
          if (isWeekend) cls += ' day-weekend';
          if (DAN_LONG_BRIDGES.has(key)) cls += ' day-long-bridge';
          if (bridgeSet.has(key)) cls += ' day-bridge';
        }
      } else {
        if (isPlannedLeave) { cls += ' day-planned-leave'; badgeCount++; }
        else if (isPlai && isDanW) { cls += ' day-both'; badgeCount++; }
        else if (isPlai) { cls += ' day-plai'; badgeCount++; }
        else if (isDanSat) { cls += ' day-sat-nosub'; }
        else {
          if (isWeekend) cls += ' day-weekend';
          if (bridgeSet.has(key)) cls += ' day-bridge';
        }
      }

      cells += `<div class="${cls}" data-date="${key}">${d}${hasNote ? '<span class="note-dot"></span>' : ''}</div>`;
    }

    const countColor = currentView === 'dan' ? 'var(--dan)' : currentView === 'compare' ? 'var(--ink)' : 'var(--plai)';
    html += `
      <article id="month-${m}" class="month-card">
        <div>
          <div class="month-head">
            <div class="month-name-wrap">
              <h2 class="month-th">${MONTHS_TH[m]}</h2>
              <span class="month-en">${MONTHS_EN[m]}</span>
            </div>
            ${badgeCount > 0
              ? `<span class="month-count" style="color:${countColor};">${badgeCount} วัน</span>`
              : `<span class="month-count" style="color:var(--muted); opacity:0.45;">—</span>`}
          </div>
          <div class="dow-row">
            ${DOW_HEADERS.map((h, i) => `<div class="${i === 0 || i === 6 ? 'dow-wknd' : ''}">${h}</div>`).join('')}
          </div>
          <div class="days-grid">${cells}</div>
        </div>
        <div class="month-chips">${buildMonthChips(m)}</div>
      </article>
    `;
  }

  grid.innerHTML = html;
  grid.querySelectorAll('[data-date]').forEach(el => {
    el.addEventListener('click', () => openDayModal(el.dataset.date));
  });
}

function openDayModal(key) {
  activeModalKey = key;
  const [y, m, d] = key.split('-').map(Number);
  const dow = new Date(y, m - 1, d).getDay();
  document.getElementById('modalDateTitle').textContent = `วัน${DOW_FULL[dow]}ที่ ${d} ${MONTHS_TH[m - 1]} 2570`;

  const status = [];
  if (PLAI_HOLIDAYS.has(key)) status.push('วันหยุดบริษัท Plai');
  if (DAN_WEEKDAY_HOLIDAYS.has(key)) status.push('วันหยุดบริษัท Dan');
  if (DAN_SAT_NOSUB.has(key)) status.push('Dan หยุดตรงเสาร์ (ไม่ชดเชย)');
  if (dow === 0 || dow === 6) status.push('เสาร์–อาทิตย์');
  const deal = BRIDGE_DEALS.find(b => b.dates.includes(key));
  if (deal) status.push(`น่าลาต่อ: ${deal.desc}`);
  document.getElementById('modalDateSub').textContent = status.join(' · ') || 'วันทำงานปกติ';

  const rec = userData.days[key] || { plai: false, dan: false, note: '' };
  document.getElementById('chkLeavePlai').checked = !!rec.plai;
  document.getElementById('chkLeaveDan').checked = !!rec.dan;
  document.getElementById('inputDayNote').value = rec.note || '';

  document.getElementById('dayModal').hidden = false;
}

function openOverviewModal() {
  const { plaiUsed, danUsed } = countStats();
  document.getElementById('overviewQuotaSub').textContent = `Plai ลา ${plaiUsed}/${userData.quota.plai} วัน · Dan ลา ${danUsed}/${userData.quota.dan} วัน`;
  const icsLabel = currentView === 'plai' ? 'ลงปฏิทิน Plai (.ics)' : currentView === 'dan' ? 'ลงปฏิทิน Dan (.ics)' : 'ลงปฏิทินคู่ (.ics)';
  document.getElementById('btnExportIcs').textContent = icsLabel;
  document.getElementById('inputQuotaPlai').value = userData.quota.plai;
  document.getElementById('inputQuotaDan').value = userData.quota.dan;

  const list = document.getElementById('overviewList');
  const keys = Object.keys(userData.days).filter(k => {
    const r = userData.days[k];
    return r && (r.plai || r.dan || (r.note && r.note.trim()));
  }).sort();

  if (keys.length === 0) {
    list.innerHTML = `<div style="text-align:center; padding:32px 12px; font-size:13px; color:var(--muted);">ยังไม่มีวันลาหรือโน้ตที่บันทึกไว้<br/>แตะวันที่ใดก็ได้บนปฏิทินเพื่อเริ่มวางแผน</div>`;
  } else {
    list.innerHTML = keys.map(k => {
      const [y, m, d] = k.split('-').map(Number);
      const dow = new Date(y, m - 1, d).getDay();
      const r = userData.days[k];
      return `
        <div class="ov-row" data-jump="${k}">
          <div>
            <div class="ov-date tabular">${DOW_SHORT[dow]} ${d} ${MONTHS_TH[m - 1]} 2570</div>
            ${r.note ? `<div class="ov-note">${r.note}</div>` : ''}
          </div>
          <div class="ov-badges">
            ${r.plai ? `<span class="m-chip plai">Plai ลา</span>` : ''}
            ${r.dan ? `<span class="m-chip dan">Dan ลา</span>` : ''}
          </div>
        </div>
      `;
    }).join('');
    list.querySelectorAll('[data-jump]').forEach(el => {
      el.addEventListener('click', () => { closeModals(); openDayModal(el.dataset.jump); });
    });
  }

  document.getElementById('overviewModal').hidden = false;
}

function closeModals() {
  document.getElementById('dayModal').hidden = true;
  document.getElementById('overviewModal').hidden = true;
}

// Prevent iOS Safari double-tap zoom fallback
let lastTouchEnd = 0;
document.addEventListener('touchend', e => {
  const now = Date.now();
  if (now - lastTouchEnd <= 300) {
    if (!e.target.closest('input, textarea')) e.preventDefault();
  }
  lastTouchEnd = now;
}, { passive: false });

// Wire Events
document.querySelectorAll('.person-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    currentView = btn.dataset.view;
    document.querySelectorAll('.person-tab').forEach(b => b.classList.toggle('active', b === btn));
    renderCalendar();
  });
});

document.getElementById('btnBridge').addEventListener('click', e => {
  const on = document.getElementById('calRoot').classList.toggle('show-bridge');
  e.currentTarget.classList.toggle('bridge-on', on);
  document.getElementById('bridgeBanner').hidden = !on;
  renderCalendar();
});

document.getElementById('btnLongWeekend').addEventListener('click', e => {
  const on = document.getElementById('calRoot').classList.toggle('show-long');
  e.currentTarget.classList.toggle('active', on);
});

document.getElementById('btnNotesOverview').addEventListener('click', openOverviewModal);
document.getElementById('kpiLeaveCard').addEventListener('click', openOverviewModal);
document.getElementById('kpiNoteCard').addEventListener('click', openOverviewModal);
document.getElementById('btnPrint').addEventListener('click', () => window.print());
document.getElementById('btnPrintFromSheet').addEventListener('click', () => { closeModals(); setTimeout(() => window.print(), 120); });

document.getElementById('btnTheme').addEventListener('click', () => {
  userData.theme = userData.theme === 'dark' ? 'light' : 'dark';
  applyTheme(userData.theme);
  saveData();
  showToast(userData.theme === 'dark' ? 'โหมดมืด' : 'โหมดสว่าง');
});

document.getElementById('btnLeaveBoth').addEventListener('click', () => {
  const p = document.getElementById('chkLeavePlai');
  const d = document.getElementById('chkLeaveDan');
  const bothOn = p.checked && d.checked;
  p.checked = !bothOn;
  d.checked = !bothOn;
});

document.getElementById('btnSaveDay').addEventListener('click', () => {
  if (!activeModalKey) return;
  const plai = document.getElementById('chkLeavePlai').checked;
  const dan = document.getElementById('chkLeaveDan').checked;
  const note = document.getElementById('inputDayNote').value.trim();
  if (!plai && !dan && !note) delete userData.days[activeModalKey];
  else userData.days[activeModalKey] = { plai, dan, note };
  saveData();
  closeModals();
  renderCalendar();
  showToast('บันทึกเรียบร้อย');
});

document.getElementById('btnClearDay').addEventListener('click', () => {
  if (activeModalKey) delete userData.days[activeModalKey];
  saveData();
  closeModals();
  renderCalendar();
  showToast('ล้างข้อมูลวันนี้แล้ว');
});

document.querySelectorAll('[data-quick-tag]').forEach(btn => {
  btn.addEventListener('click', () => {
    const inp = document.getElementById('inputDayNote');
    inp.value = inp.value.trim() ? `${inp.value.trim()} · ${btn.dataset.quickTag}` : btn.dataset.quickTag;
  });
});

document.getElementById('inputQuotaPlai').addEventListener('change', e => {
  userData.quota.plai = Math.max(1, Math.min(60, Number(e.target.value) || 10));
  saveData();
  renderCalendar();
  const { plaiUsed, danUsed } = countStats();
  document.getElementById('overviewQuotaSub').textContent = `Plai ลา ${plaiUsed}/${userData.quota.plai} วัน · Dan ลา ${danUsed}/${userData.quota.dan} วัน`;
  const icsLabel = currentView === 'plai' ? 'ลงปฏิทิน Plai (.ics)' : currentView === 'dan' ? 'ลงปฏิทิน Dan (.ics)' : 'ลงปฏิทินคู่ (.ics)';
  document.getElementById('btnExportIcs').textContent = icsLabel;
});

document.getElementById('inputQuotaDan').addEventListener('change', e => {
  userData.quota.dan = Math.max(1, Math.min(60, Number(e.target.value) || 10));
  saveData();
  renderCalendar();
  const { plaiUsed, danUsed } = countStats();
  document.getElementById('overviewQuotaSub').textContent = `Plai ลา ${plaiUsed}/${userData.quota.plai} วัน · Dan ลา ${danUsed}/${userData.quota.dan} วัน`;
  const icsLabel = currentView === 'plai' ? 'ลงปฏิทิน Plai (.ics)' : currentView === 'dan' ? 'ลงปฏิทิน Dan (.ics)' : 'ลงปฏิทินคู่ (.ics)';
  document.getElementById('btnExportIcs').textContent = icsLabel;
});

function nextDayIso(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + 1));
  return `${dt.getUTCFullYear()}${pad(dt.getUTCMonth() + 1)}${pad(dt.getUTCDate())}`;
}

function escapeIcs(text) {
  return String(text || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

function exportCalendarIcs() {
  const events = [];
  const calName = currentView === 'plai'
    ? 'วันหยุด 2570 — Plai'
    : currentView === 'dan'
      ? 'วันหยุด 2570 — Dan'
      : 'วันหยุด 2570 — Plai & Dan';

  // 1. Company holidays based on active view
  const allHolidayDates = new Set();
  if (currentView === 'plai') PLAI_HOLIDAYS.forEach(d => allHolidayDates.add(d));
  else if (currentView === 'dan') {
    DAN_WEEKDAY_HOLIDAYS.forEach(d => allHolidayDates.add(d));
    DAN_SAT_NOSUB.forEach(d => allHolidayDates.add(d));
  } else {
    PLAI_HOLIDAYS.forEach(d => allHolidayDates.add(d));
    DAN_WEEKDAY_HOLIDAYS.forEach(d => allHolidayDates.add(d));
  }

  Array.from(allHolidayDates).sort().forEach(dateKey => {
    const baseName = HOLIDAY_NAMES[dateKey] || 'วันหยุดประจำปี';
    let title = baseName;
    if (currentView === 'compare') {
      const both = PLAI_HOLIDAYS.has(dateKey) && DAN_WEEKDAY_HOLIDAYS.has(dateKey);
      title = both ? `[หยุดคู่] ${baseName}` : `[Plai] ${baseName}`;
    } else if (currentView === 'plai') {
      title = `[Plai] ${baseName}`;
    } else {
      title = `[Dan] ${baseName}`;
    }
    events.push({ dateKey, uid: `hol-${currentView}-${dateKey}@holiday2570`, summary: title, desc: 'วันหยุดประจำปี 2570 (2027)' });
  });

  // 2. Planned leaves & notes
  Object.keys(userData.days).sort().forEach(dateKey => {
    const r = userData.days[dateKey];
    if (!r) return;
    const includeLeave =
      (currentView === 'plai' && r.plai) ||
      (currentView === 'dan' && r.dan) ||
      (currentView === 'compare' && (r.plai || r.dan));
    const note = (r.note || '').trim();

    if (includeLeave) {
      const who = currentView === 'compare'
        ? (r.plai && r.dan ? 'Plai & Dan' : r.plai ? 'Plai' : 'Dan')
        : (currentView === 'plai' ? 'Plai' : 'Dan');
      const summary = note ? `ลาพักร้อน (${who}) · ${note}` : `ลาพักร้อน (${who})`;
      events.push({ dateKey, uid: `leave-${currentView}-${dateKey}@holiday2570`, summary, desc: note || 'แผนลาพักร้อนปี 2570' });
    } else if (note) {
      events.push({ dateKey, uid: `note-${dateKey}@holiday2570`, summary: `โน้ต: ${note}`, desc: note });
    }
  });

  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Holiday2570//PlaiDan//TH',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeIcs(calName)}`,
    'X-WR-TIMEZONE:Asia/Bangkok'
  ];

  events.forEach(ev => {
    const dtStart = ev.dateKey.replace(/-/g, '');
    const dtEnd = nextDayIso(ev.dateKey);
    lines.push(
      'BEGIN:VEVENT',
      `UID:${ev.uid}`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${dtStart}`,
      `DTEND;VALUE=DATE:${dtEnd}`,
      `SUMMARY:${escapeIcs(ev.summary)}`,
      `DESCRIPTION:${escapeIcs(ev.desc)}`,
      'TRANSP:TRANSPARENT',
      'END:VEVENT'
    );
  });

  lines.push('END:VCALENDAR');
  const blob = new Blob([lines.join('\r\n') + '\r\n'], { type: 'text/calendar;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `holiday-2570-${currentView}.ics`;
  a.click();
  showToast(`ดาวน์โหลดปฏิทิน ${events.length} รายการ (.ics) แล้ว`);
}

document.getElementById('btnExportIcs').addEventListener('click', exportCalendarIcs);

document.getElementById('btnExportJson').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(userData, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'plai-dan-2570-plan.json';
  a.click();
  showToast('ส่งออกไฟล์แผนวันลาแล้ว');
});

document.getElementById('inputImportJson').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (data && data.days) {
        userData = { days: data.days, quota: data.quota || { plai: 10, dan: 10 }, theme: userData.theme };
        saveData();
        closeModals();
        renderCalendar();
        showToast('นำเข้าข้อมูลเรียบร้อย');
      }
    } catch (err) { showToast('ไฟล์ไม่ถูกต้อง'); }
  };
  reader.readAsText(file);
});

document.getElementById('btnResetAllPlans').addEventListener('click', () => {
  if (confirm('ต้องการล้างวันลาและโน้ตทั้งหมดใช่ไหม?')) {
    userData.days = {};
    saveData();
    closeModals();
    renderCalendar();
    showToast('ล้างแผนทั้งหมดแล้ว');
  }
});

document.querySelectorAll('[data-close-modal]').forEach(b => b.addEventListener('click', closeModals));
['dayModal','overviewModal'].forEach(id => {
  document.getElementById(id).addEventListener('click', e => { if (e.target.id === id) closeModals(); });
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModals(); });

// Boot
applyTheme(userData.theme);
renderCalendar();
