/* ═══════════════════════════════════════════════════
   LONG HOA VĨ — B2B Industrial UX Engine (v2)
   Orama fuzzy search, Side-by-Side Compare, Compatibility
   Matcher, RFQ Cart + Vietnamese PDF (jsPDF), PhotoSwipe v5
   ═══════════════════════════════════════════════════ */

(function () {
    'use strict';

    const LS_COMPARE = 'lhv_compare_v2';
    const LS_RFQ = 'lhv_rfq_cart_v2';
    const MAX_COMPARE = 5;

    let compareIds = [];
    let rfqCart = [];
    let oramaDb = null;
    let oramaReady = false;
    let toastTimer = null;

    function foldVi(str) {
        return String(str || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/đ/g, 'd')
            .trim();
    }

    function escapeHtml(s) {
        return String(s || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function showToast(msg) {
        const el = document.getElementById('lhv-toast');
        if (!el) return;
        el.textContent = msg;
        el.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
    }

    function loadState() {
        try { compareIds = JSON.parse(localStorage.getItem(LS_COMPARE) || '[]'); } catch { compareIds = []; }
        try { rfqCart = JSON.parse(localStorage.getItem(LS_RFQ) || '[]'); } catch { rfqCart = []; }
        if (!Array.isArray(compareIds)) compareIds = [];
        if (!Array.isArray(rfqCart)) rfqCart = [];
    }

    function saveCompare() {
        try { localStorage.setItem(LS_COMPARE, JSON.stringify(compareIds)); } catch {}
    }

    function saveRfq() {
        try { localStorage.setItem(LS_RFQ, JSON.stringify(rfqCart)); } catch {}
    }

    // ─── 1. Copy SKU 1-Click ───
    window.copySkuCode = function (code) {
        const text = String(code || '').trim();
        if (!text) return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text)
                .then(() => showToast(`Đã sao chép mã: ${text}`))
                .catch(() => fallbackCopy(text));
        } else {
            fallbackCopy(text);
        }
    };

    function fallbackCopy(text) {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch {}
        document.body.removeChild(ta);
        showToast(`Đã sao chép mã: ${text}`);
    }

    // ─── 2. Orama Search Engine (tolerance: 1 + Vietnamese diacritic folding) ───
    async function initOrama() {
        if (!window.OramaLib || typeof PRODUCTS === 'undefined') return;
        try {
            const db = await window.OramaLib.create({
                schema: {
                    pid: 'string',
                    title: 'string',
                    cat: 'string',
                    brand: 'string',
                    models: 'string',
                    desc: 'string',
                    textFold: 'string',
                },
            });
            const docs = PRODUCTS.map(p => ({
                pid: p.id,
                title: p.title || '',
                cat: p.cat || '',
                brand: p.brand || '',
                models: p.models || '',
                desc: p.desc || '',
                textFold: foldVi(`${p.title || ''} ${p.models || ''} ${p.desc || ''} ${p.cat || ''} ${p.brand || ''} ${(p.specs || []).join(' ')}`),
            }));
            await window.OramaLib.insertMultiple(db, docs);
            oramaDb = db;
            oramaReady = true;
        } catch (err) {
            console.warn('Orama init fallback:', err);
        }
    }

    function runLocalFuzzy(query) {
        const q = foldVi(query);
        if (!q) return [];
        const tokens = q.split(/\s+/).filter(Boolean);
        return PRODUCTS.filter(p => {
            const hay = foldVi(`${p.title} ${p.models} ${p.desc} ${p.cat} ${p.brand} ${(p.specs || []).join(' ')}`);
            return tokens.every(t => hay.includes(t));
        }).map(p => p.id);
    }

    window.lhvMatchIds = function (query) {
        const qFold = foldVi(query);
        if (!qFold) return null;
        // Synchronous substring + model match first for instant applyFilters responsiveness
        const ids = new Set(runLocalFuzzy(qFold));
        if (oramaReady && oramaDb) {
            try {
                const res = window.OramaLib.search(oramaDb, {
                    term: qFold,
                    properties: ['textFold'],
                    tolerance: 1,
                    limit: 150,
                });
                if (res && res.hits && !res.then) {
                    res.hits.forEach(h => ids.add(h.document.pid));
                }
            } catch {}
        }
        return ids;
    };

    window.lhvSearchDropdown = function (query, limit) {
        const ids = window.lhvMatchIds(query) || new Set();
        const list = [];
        for (const id of ids) {
            const p = PRODUCTS.find(x => x.id === id);
            if (!p) continue;
            list.push({ type: 'product', id: p.id, title: p.title, cat: p.cat });
            if (list.length >= (limit || 10)) break;
        }
        return list;
    };

    // ─── 3. Side-by-Side Technical Comparison ───
    window.toggleCompare = function (id) {
        const idx = compareIds.indexOf(id);
        if (idx >= 0) {
            compareIds.splice(idx, 1);
            showToast('Đã bỏ khỏi danh sách so sánh.');
        } else {
            if (compareIds.length >= MAX_COMPARE) {
                showToast(`Chỉ so sánh tối đa ${MAX_COMPARE} sản phẩm cùng lúc.`);
                return;
            }
            compareIds.push(id);
            showToast(`Đã thêm vào so sánh (${compareIds.length}/${MAX_COMPARE}).`);
        }
        saveCompare();
        window.syncCompareUi();
    };

    window.clearCompare = function () {
        compareIds = [];
        saveCompare();
        window.syncCompareUi();
        closeCompareModal();
    };

    window.syncCompareUi = function () {
        document.querySelectorAll('.card-compare-chip').forEach(btn => {
            const active = compareIds.includes(btn.dataset.compareId);
            btn.classList.toggle('active', active);
            btn.textContent = active ? '✓ Đang so sánh' : 'So sánh';
        });

        const tray = document.getElementById('compare-tray');
        if (!tray) return;
        if (compareIds.length === 0) {
            tray.classList.remove('visible');
            tray.innerHTML = '';
            return;
        }
        const pills = compareIds.map(id => {
            const p = PRODUCTS.find(x => x.id === id);
            if (!p) return '';
            const thumb = `thumbs/${p.img}`;
            return `<span class="compare-tray-pill"><img src="${thumb}" onerror="this.onerror=null;this.src='${p.img}'" alt=""><span>${escapeHtml(p.title.slice(0, 20))}</span><button type="button" onclick="window.toggleCompare('${p.id}')" aria-label="Bỏ">×</button></span>`;
        }).join('');
        tray.innerHTML = `
            <div class="compare-tray-items">${pills}</div>
            <div class="compare-tray-actions">
                <button type="button" class="btn btn-secondary" style="padding:7px 12px;font-size:12px" onclick="window.clearCompare()">Xóa</button>
                <button type="button" class="btn btn-primary" style="padding:7px 14px;font-size:12.5px" onclick="window.openCompareModal()">So sánh (${compareIds.length}/${MAX_COMPARE})</button>
            </div>
        `;
        tray.classList.add('visible');
    };

    window.openCompareModal = function (onlyDiff) {
        const modal = document.getElementById('compare-modal');
        const body = document.getElementById('compare-modal-body');
        if (!modal || !body) return;
        const prods = compareIds.map(id => PRODUCTS.find(x => x.id === id)).filter(Boolean);
        if (prods.length === 0) {
            showToast('Hãy chọn ít nhất 1 sản phẩm để so sánh.');
            return;
        }

        const specLabels = [];
        prods.forEach(p => (p.specDetail || []).forEach(s => {
            if (s.l && !specLabels.includes(s.l)) specLabels.push(s.l);
        }));

        const pLabel = { low: 'Áp thấp', medium: 'Áp trung', high: 'Áp cao' };
        const rows = [
            { label: 'Thương hiệu', vals: prods.map(p => p.brand || '—') },
            { label: 'Nhóm sản phẩm', vals: prods.map(p => p.cat || '—') },
            { label: 'Áp suất', vals: prods.map(p => (p.pressure || []).map(x => pLabel[x] || x).join(', ') || '—') },
            { label: 'Models tiêu biểu', vals: prods.map(p => p.models || '—') },
            { label: 'Thông số nổi bật', vals: prods.map(p => (p.specs || []).join(' | ') || '—') },
        ];
        specLabels.forEach(lbl => {
            rows.push({
                label: lbl,
                vals: prods.map(p => {
                    const hit = (p.specDetail || []).find(s => s.l === lbl);
                    return hit ? hit.v : '—';
                }),
            });
        });

        const diffMode = Boolean(onlyDiff);
        const bodyRows = rows.map(r => {
            const norm = r.vals.map(v => String(v).trim().toLowerCase());
            const isDiff = new Set(norm).size > 1;
            if (diffMode && !isDiff) return '';
            return `<tr class="${isDiff ? 'diff-row' : ''}"><td><strong>${escapeHtml(r.label)}</strong></td>${r.vals.map(v => `<td>${escapeHtml(v)}</td>`).join('')}</tr>`;
        }).join('');

        const headCols = prods.map(p => `
            <th class="compare-prod-head">
                <img src="thumbs/${p.img}" onerror="this.onerror=null;this.src='${p.img}'" alt="">
                <div>${escapeHtml(p.title)}</div>
                <div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap;">
                    <button type="button" class="quote-cart-mini" onclick="window.addToRfq('${p.id}')">+ Giỏ</button>
                    <button type="button" class="quote-cart-mini" style="border-color:rgba(239,68,68,.4);color:#f87171" onclick="window.toggleCompare('${p.id}');window.openCompareModal(${diffMode})">Bỏ</button>
                </div>
            </th>`).join('');

        body.innerHTML = `
            <h2 style="margin-bottom:4px">So Sánh Thông Số Kỹ Thuật (${prods.length} mã)</h2>
            <div class="compare-toolbar">
                <label class="diff-toggle"><input type="checkbox" id="compare-diff-only" ${diffMode ? 'checked' : ''} onchange="window.openCompareModal(this.checked)"> Chỉ hiện thông số khác biệt (tô sáng vàng)</label>
                <button type="button" class="btn btn-secondary" style="padding:6px 12px;font-size:12px" onclick="window.clearCompare()">Xóa tất cả</button>
            </div>
            <div class="compare-table-wrap">
                <table class="compare-table">
                    <thead><tr><th>Tiêu chí</th>${headCols}</tr></thead>
                    <tbody>${bodyRows || '<tr><td colspan="' + (prods.length + 1) + '">Các mã đang chọn có thông số tương đồng hoàn toàn.</td></tr>'}</tbody>
                </table>
            </div>
        `;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    window.closeCompareModal = function () {
        const modal = document.getElementById('compare-modal');
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    };

    // ─── 4. Compatibility Matcher (Bộ ghép đồng bộ Búa - Mũi - Cần) ───
    const COMPAT_KITS = [
        {
            key: 'CIR90',
            label: 'CIR90 (Áp thấp)',
            pressure: '7–14 bar (khoan giếng dân dụng, đá mềm–trung bình)',
            items: [
                { role: 'Búa DTH', title: 'Búa Khoan DTH CIR90', meta: 'ĐK ngoài 73mm | Lỗ khoan 80–115mm | Ren CIR | 8.5 kg', id: 'dth-hammer' },
                { role: 'Mũi khoan tương thích', title: 'Mũi Khoan DTH CIR90 (90–130mm)', meta: 'Mặt phẳng/lồi | Nút cacbua φ14 | 6 rãnh xả phoi', id: 'dth-bit' },
                { role: 'Cần khoan & đầu nối', title: 'Cần Khoan 2⅜" API REG + Adapter CIR', meta: 'ĐK ngoài 57mm | Dài 1–6m | Kèm đầu nối chuyển ren', id: 'drill-pipe' },
            ],
        },
        {
            key: 'CIR110',
            label: 'CIR110 (Áp thấp)',
            pressure: '7–17 bar (khoan giếng công nghiệp, đá vôi–granite)',
            items: [
                { role: 'Búa DTH', title: 'Búa Khoan DTH CIR110', meta: 'ĐK ngoài 85mm | Lỗ khoan 95–130mm | Ren CIR | 12 kg', id: 'dth-hammer' },
                { role: 'Mũi khoan tương thích', title: 'Mũi Khoan DTH CIR110 (110mm)', meta: 'Cấu hình 12/13/14 nút hợp kim | Loại 1 chính hãng', id: 'bit-strategic-001' },
                { role: 'Cần khoan & đầu nối', title: 'Cần Khoan 2⅜" API REG + Adapter B-P', meta: 'ĐK ngoài 57mm | Chiều dài 1.5–6m | Thép tôi nhiệt', id: 'drill-pipe' },
            ],
        },
        {
            key: 'DHD340',
            label: 'DHD340 (4")',
            pressure: '17–24 bar (khai thác mỏ, nổ mìn, đá cứng)',
            items: [
                { role: 'Búa DTH', title: 'Búa Khoan DTH DHD340 / DHD340A', meta: 'ĐK ngoài 86–95mm | Lỗ khoan 100–152mm | Ren 2⅜" API', id: 'dth-hammer' },
                { role: 'Mũi khoan tương thích', title: 'Mũi Khoan DTH DHD340 (105–130mm)', meta: 'Áp cao 17–25 bar | Chuôi DHD340 | Nút WC bền mòn', id: 'dth-bit' },
                { role: 'Cần khoan & đầu nối', title: 'Cần Khoan 2⅜" / 3½" API REG', meta: 'Kết nối trực tiếp 2⅜" API hoặc qua Adapter 2⅜"–3½"', id: 'drill-pipe' },
            ],
        },
        {
            key: 'DHD350',
            label: 'DHD350 (5")',
            pressure: '17–25 bar (mỏ đá, thủy điện, khoan sâu)',
            items: [
                { role: 'Búa DTH', title: 'Búa Khoan DTH DHD350 / QL50 / SD5', meta: 'ĐK ngoài 118–127mm | Lỗ khoan 127–178mm | Ren 3½" API', id: 'dth-hammer' },
                { role: 'Mũi khoan tương thích', title: 'Mũi Khoan DTH 5" (130–178mm)', meta: 'Mặt lồi/phẳng | Rãnh xả lớn | Tối đa độ bền nút hợp kim', id: 'dth-bit' },
                { role: 'Cần khoan & đầu nối', title: 'Cần Khoan 3½" API REG (89mm)', meta: 'Dài 1000–6000mm | KL 10.5 kg/m | Đồng bộ Adapter 3½"', id: 'drill-pipe' },
            ],
        },
        {
            key: 'DHD360',
            label: 'DHD360 / QL60 / SD6 (6")',
            pressure: '18–25 bar (mỏ quặng quy mô lớn, lỗ sâu)',
            items: [
                { role: 'Búa DTH', title: 'Búa Khoan DTH 6" (DHD360 / QL60 / SD6)', meta: 'ĐK ngoài 140–149mm | Lỗ khoan 152–203mm | Ren 3½" API', id: 'dth-hammer' },
                { role: 'Mũi khoan tương thích', title: 'Mũi Khoan DTH 6" (152–203mm)', meta: '8–12 nút hợp kim lớn φ16–18 | Chịu va đập áp cao', id: 'dth-bit' },
                { role: 'Cần khoan & đầu nối', title: 'Cần Khoan 3½" API REG / IF (89mm)', meta: 'Đồng bộ đầu nối Box–Pin 3½" REG mặt khóa 95mm', id: 'drill-pipe' },
            ],
        },
        {
            key: 'DHD380',
            label: 'DHD380 / QL80 / SD8 (8")',
            pressure: '20–25 bar (mỏ lớn, giếng khoan sâu, cọc)',
            items: [
                { role: 'Búa DTH', title: 'Búa Khoan DTH 8" (DHD380 / QL80 / SD8)', meta: 'ĐK ngoài 172–187mm | Lỗ khoan 190–305mm | Ren 4½" API', id: 'dth-hammer' },
                { role: 'Mũi khoan tương thích', title: 'Mũi Khoan DTH 8" (200–305mm)', meta: 'Mặt lồi chịu tải nặng | 10–16 rãnh xả phoi', id: 'dth-bit' },
                { role: 'Cần khoan & đầu nối', title: 'Cần Khoan 4½" API REG (114mm)', meta: 'KL 15.2 kg/m | Kèm Adapter 3½"–4½" khi cần chuyển cỡ', id: 'drill-pipe' },
            ],
        },
    ];

    let activeKitKey = 'DHD340';

    function renderCompatMatcher() {
        const el = document.getElementById('compat-matcher');
        if (!el) return;
        const kit = COMPAT_KITS.find(k => k.key === activeKitKey) || COMPAT_KITS[0];
        el.innerHTML = `
            <div class="compat-header">
                <div>
                    <h3>Tra Cứu Ghép Bộ Đồng Bộ (Búa DTH - Mũi Khoan - Cần Khoan)</h3>
                    <p>Chọn dòng búa đang dùng để xem đúng bộ mũi khoan và cần khoan tương thích, tránh mua nhầm chuẩn chuôi.</p>
                </div>
            </div>
            <div class="compat-chips">
                ${COMPAT_KITS.map(k => `<button type="button" class="compat-chip ${k.key === kit.key ? 'active' : ''}" onclick="window.selectCompatKit('${k.key}')">${escapeHtml(k.label)}</button>`).join('')}
            </div>
            <div class="compat-kit-grid">
                ${kit.items.map(it => `
                    <div class="compat-kit-card">
                        <div class="compat-kit-role">${escapeHtml(it.role)}</div>
                        <div class="compat-kit-title">${escapeHtml(it.title)}</div>
                        <div class="compat-kit-meta">${escapeHtml(it.meta)}</div>
                    </div>
                `).join('')}
            </div>
            <div class="compat-kit-footer">
                <div class="compat-pressure">Áp suất máy nén khuyến nghị: <strong>${escapeHtml(kit.pressure)}</strong></div>
                <button type="button" class="btn btn-primary" style="padding:9px 16px;font-size:13px" onclick="window.addCompatKitToRfq('${kit.key}')">Thêm cả bộ ${escapeHtml(kit.key)} vào Giỏ báo giá</button>
            </div>
        `;
    }

    window.selectCompatKit = function (key) {
        activeKitKey = key;
        renderCompatMatcher();
    };

    window.addCompatKitToRfq = function (key) {
        const kit = COMPAT_KITS.find(k => k.key === key);
        if (!kit) return;
        kit.items.forEach(it => {
            window.addCustomToRfq(`kit-${kit.key}-${it.role.toLowerCase().replace(/\s+/g, '-')}`, it.title, `Bộ đồng bộ ${kit.key}`, it.meta, true);
        });
        showToast(`Đã thêm trọn bộ 3 thiết bị ${kit.key} vào Giỏ báo giá.`);
        window.openRfqDrawer();
    };

    // ─── 5. RFQ Quote Cart + Vietnamese PDF Export (jsPDF) + Zalo ───
    window.addToRfq = function (id) {
        const p = PRODUCTS.find(x => x.id === id);
        if (!p) return;
        window.addCustomToRfq(p.id, p.title, p.cat, (p.models || '').split(',')[0].trim(), false);
    };

    window.addCustomToRfq = function (id, title, cat, model, silent) {
        const existing = rfqCart.find(x => x.id === id);
        if (existing) {
            existing.qty += 1;
        } else {
            rfqCart.push({ id, title, cat: cat || 'Thiết bị', model: model || '', qty: 1 });
        }
        saveRfq();
        renderRfqUi();
        if (!silent) showToast(`Đã thêm "${title}" vào Giỏ báo giá.`);
    };

    window.updateRfqQty = function (idx, delta) {
        if (!rfqCart[idx]) return;
        rfqCart[idx].qty = Math.max(1, rfqCart[idx].qty + delta);
        saveRfq();
        renderRfqUi();
    };

    window.removeRfqItem = function (idx) {
        rfqCart.splice(idx, 1);
        saveRfq();
        renderRfqUi();
    };

    function renderRfqUi() {
        const totalQty = rfqCart.reduce((acc, it) => acc + (it.qty || 1), 0);
        const badge = document.getElementById('nav-rfq-count');
        const sub = document.getElementById('rfq-subtitle');
        const body = document.getElementById('rfq-body');
        if (badge) badge.textContent = totalQty;
        if (sub) sub.textContent = `${rfqCart.length} mã vật tư (${totalQty} cái/bộ)`;
        if (!body) return;
        if (rfqCart.length === 0) {
            body.innerHTML = `<div class="rfq-empty">Chưa có thiết bị nào trong giỏ.<br>Bấm <strong>+ Giỏ</strong> trên từng sản phẩm, bảng thông số hoặc chọn <strong>Bộ ghép đồng bộ</strong> để lập phiếu báo giá nhanh.</div>`;
            return;
        }
        body.innerHTML = rfqCart.map((it, idx) => `
            <div class="rfq-item">
                <div class="rfq-item-info">
                    <strong>${escapeHtml(it.title)}</strong>
                    <span>${escapeHtml(it.cat)}${it.model ? ` | ${escapeHtml(it.model)}` : ''}</span>
                </div>
                <div class="rfq-qty-ctrl">
                    <button type="button" onclick="window.updateRfqQty(${idx}, -1)" aria-label="Giảm">-</button>
                    <span>${it.qty}</span>
                    <button type="button" onclick="window.updateRfqQty(${idx}, 1)" aria-label="Tăng">+</button>
                    <button type="button" class="rfq-remove" onclick="window.removeRfqItem(${idx})" aria-label="Xóa">×</button>
                </div>
            </div>
        `).join('');
    }

    window.openRfqDrawer = function () {
        document.getElementById('rfq-drawer')?.classList.add('open');
        document.getElementById('rfq-backdrop')?.classList.add('open');
        document.body.classList.add('rfq-open');
        document.body.style.overflow = 'hidden';
        renderRfqUi();
    };

    window.closeRfqDrawer = function () {
        document.getElementById('rfq-drawer')?.classList.remove('open');
        document.getElementById('rfq-backdrop')?.classList.remove('open');
        document.body.classList.remove('rfq-open');
        document.body.style.overflow = '';
    };

    function buildRfqPlainText() {
        const custName = document.getElementById('rfq-cust-name')?.value.trim() || '';
        const custCompany = document.getElementById('rfq-cust-company')?.value.trim() || '';
        const custPhone = document.getElementById('rfq-cust-phone')?.value.trim() || '';
        const custNote = document.getElementById('rfq-cust-note')?.value.trim() || '';
        const lines = [
            'YÊU CẦU BÁO GIÁ — CÔNG TY TNHH MTV LONG HOA VĨ',
            `Ngày lập: ${new Date().toLocaleDateString('vi-VN')}`,
        ];
        if (custName) lines.push(`Người liên hệ: ${custName}`);
        if (custCompany) lines.push(`Công ty/Mỏ: ${custCompany}`);
        if (custPhone) lines.push(`Điện thoại: ${custPhone}`);
        lines.push('Danh sách thiết bị:');
        rfqCart.forEach((it, i) => {
            lines.push(`${i + 1}. ${it.title}${it.model ? ` (${it.model})` : ''} — SL: ${it.qty}`);
        });
        if (custNote) lines.push(`Ghi chú: ${custNote}`);
        return lines.join('\n');
    }

    window.sendRfqToZalo = function () {
        if (rfqCart.length === 0) {
            showToast('Giỏ báo giá đang trống.');
            return;
        }
        const msg = buildRfqPlainText();
        window.copySkuCode(msg);
        showToast('Đã sao chép danh sách RFQ! Đang mở Zalo 0385 195 501...');
        window.open('https://zalo.me/0385195501', '_blank', 'noopener');
    };

    window.fillRfqIntoForm = function () {
        if (rfqCart.length === 0) {
            showToast('Giỏ báo giá đang trống.');
            return;
        }
        const cfProd = document.getElementById('cf-product');
        const cfMsg = document.getElementById('cf-message');
        if (cfProd) cfProd.value = rfqCart.map(i => `${i.title} (SL: ${i.qty})`).join('; ');
        if (cfMsg) cfMsg.value = buildRfqPlainText();
        const cfName = document.getElementById('cf-name');
        const cfPhone = document.getElementById('cf-phone');
        const cfComp = document.getElementById('cf-company');
        if (cfName && document.getElementById('rfq-cust-name')?.value) cfName.value = document.getElementById('rfq-cust-name').value;
        if (cfPhone && document.getElementById('rfq-cust-phone')?.value) cfPhone.value = document.getElementById('rfq-cust-phone').value;
        if (cfComp && document.getElementById('rfq-cust-company')?.value) cfComp.value = document.getElementById('rfq-cust-company').value;
        window.closeRfqDrawer();
        scrollToSection('#contact');
    };

    window.exportRfqPdf = function () {
        if (rfqCart.length === 0) {
            showToast('Hãy thêm ít nhất 1 thiết bị trước khi xuất PDF.');
            return;
        }
        if (!window.jspdf || !window.jspdf.jsPDF) {
            showToast('Không tải được trình tạo PDF.');
            return;
        }
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

        // Register embedded Vietnamese Unicode font (Be Vietnam Pro OFL-1.1)
        let fontName = 'helvetica';
        if (window.LHV_VN_FONT_REGULAR) {
            doc.addFileToVFS('BeVietnamPro-Regular.ttf', window.LHV_VN_FONT_REGULAR);
            doc.addFont('BeVietnamPro-Regular.ttf', 'BeVietnamPro', 'normal');
            fontName = 'BeVietnamPro';
        }
        if (window.LHV_VN_FONT_BOLD) {
            doc.addFileToVFS('BeVietnamPro-Bold.ttf', window.LHV_VN_FONT_BOLD);
            doc.addFont('BeVietnamPro-Bold.ttf', 'BeVietnamPro', 'bold');
        }

        // Header banner
        doc.setFillColor(10, 14, 23);
        doc.rect(0, 0, 210, 34, 'F');
        doc.setFillColor(245, 158, 11);
        doc.rect(0, 34, 210, 2, 'F');

        doc.setTextColor(245, 158, 11);
        doc.setFont(fontName, 'bold');
        doc.setFontSize(17);
        doc.text('CÔNG TY TNHH MTV LONG HOA VĨ', 15, 14);
        doc.setTextColor(241, 245, 249);
        doc.setFont(fontName, 'normal');
        doc.setFontSize(9.5);
        doc.text('Thiết bị khoan đá chuyên dụng | MST: 3602508043 | Biên Hòa, Đồng Nai', 15, 21);
        doc.text('Hotline / Zalo: 0385 195 501 (Cô Hoa)', 15, 27);

        // Title
        doc.setTextColor(15, 23, 42);
        doc.setFont(fontName, 'bold');
        doc.setFontSize(15);
        doc.text('PHIẾU YÊU CẦU BÁO GIÁ (RFQ)', 105, 48, { align: 'center' });

        doc.setFont(fontName, 'normal');
        doc.setFontSize(10);
        const dateStr = new Date().toLocaleDateString('vi-VN');
        doc.text(`Ngày lập: ${dateStr}`, 195, 55, { align: 'right' });

        const custName = document.getElementById('rfq-cust-name')?.value.trim() || 'Chưa nhập';
        const custCompany = document.getElementById('rfq-cust-company')?.value.trim() || 'Chưa nhập';
        const custPhone = document.getElementById('rfq-cust-phone')?.value.trim() || 'Chưa nhập';
        const custNote = document.getElementById('rfq-cust-note')?.value.trim() || '';

        let y = 62;
        doc.setFillColor(248, 250, 252);
        doc.setDrawColor(203, 213, 225);
        doc.rect(15, y - 5, 180, custNote ? 26 : 20, 'FD');
        doc.setFont(fontName, 'bold');
        doc.text('Thông tin khách hàng:', 19, y);
        doc.setFont(fontName, 'normal');
        doc.text(`Họ tên: ${custName}    |    SĐT: ${custPhone}`, 19, y + 6);
        doc.text(`Công ty / Công trình: ${custCompany}`, 19, y + 12);
        if (custNote) doc.text(`Ghi chú: ${custNote}`, 19, y + 18);

        y += custNote ? 30 : 24;

        // Table header
        doc.setFillColor(15, 23, 42);
        doc.rect(15, y, 180, 9, 'F');
        doc.setTextColor(255, 255, 255);
        doc.setFont(fontName, 'bold');
        doc.setFontSize(9.5);
        doc.text('STT', 19, y + 6);
        doc.text('Tên thiết bị / Mã sản phẩm', 31, y + 6);
        doc.text('Nhóm thiết bị', 132, y + 6);
        doc.text('SL', 184, y + 6, { align: 'right' });

        y += 9;
        doc.setTextColor(15, 23, 42);
        doc.setFont(fontName, 'normal');
        doc.setFontSize(9.2);

        rfqCart.forEach((it, idx) => {
            const titleLines = doc.splitTextToSize(`${it.title}${it.model ? ` [${it.model}]` : ''}`, 96);
            const rowH = Math.max(9, titleLines.length * 5 + 4);
            if (y + rowH > 270) {
                doc.addPage();
                y = 20;
            }
            if (idx % 2 === 1) {
                doc.setFillColor(248, 250, 252);
                doc.rect(15, y, 180, rowH, 'F');
            }
            doc.setDrawColor(226, 232, 240);
            doc.rect(15, y, 180, rowH, 'S');
            doc.text(String(idx + 1), 22, y + 6, { align: 'center' });
            doc.text(titleLines, 31, y + 5.5);
            doc.text(doc.splitTextToSize(it.cat || 'Thiết bị', 40), 132, y + 5.5);
            doc.setFont(fontName, 'bold');
            doc.text(String(it.qty), 184, y + 6, { align: 'right' });
            doc.setFont(fontName, 'normal');
            y += rowH;
        });

        y += 10;
        doc.setFontSize(9);
        doc.setTextColor(71, 85, 105);
        const noteText = 'Vui lòng gửi phiếu này qua Zalo/Hotline 0385 195 501 (Cô Hoa) để nhận báo giá chi tiết, tiến độ giao hàng và tư vấn ghép nối kỹ thuật đồng bộ.';
        doc.text(doc.splitTextToSize(noteText, 180), 15, y);

        doc.setFontSize(8);
        doc.setTextColor(148, 163, 184);
        doc.text('Phiếu được tạo từ cổng tra cứu thiết bị Công ty TNHH MTV Long Hoa Vĩ (MST: 3602508043)', 105, 286, { align: 'center' });

        const fileName = `Phieu_RFQ_Long_Hoa_Vi_${new Date().toISOString().slice(0, 10)}.pdf`;
        doc.save(fileName);
        showToast(`Đã xuất file ${fileName}`);
    };

    // ─── 6. PhotoSwipe v5 Lightbox ───
    window.lhvOpenLightbox = function (images, startIndex, title) {
        if (!window.PhotoSwipeLib || !window.PhotoSwipeLib.PhotoSwipe) return;
        const list = (images || []).filter(Boolean);
        if (list.length === 0) return;

        // Preload dimensions safely so PhotoSwipe computes aspect ratio crisply
        Promise.all(list.map(src => new Promise(resolve => {
            const im = new Image();
            im.onload = () => resolve({ src, width: im.naturalWidth || 1200, height: im.naturalHeight || 900, alt: title || '' });
            im.onerror = () => resolve({ src, width: 1200, height: 900, alt: title || '' });
            im.src = src;
        }))).then(dataSource => {
            const pswp = new window.PhotoSwipeLib.PhotoSwipe({
                dataSource,
                index: Math.max(0, Math.min(dataSource.length - 1, startIndex || 0)),
                bgOpacity: 0.92,
                zoom: true,
                pinchToClose: true,
            });
            pswp.init();
        });
    };

    function enhanceSpecTables() {
        document.querySelectorAll('#catalog .spec-table tbody tr').forEach((row, idx) => {
            const btn = row.querySelector('.quote-btn');
            if (!btn || row.querySelector('.quote-cart-mini')) return;
            const modelText = (row.cells[0]?.textContent || '').trim();
            const td = btn.parentElement;
            const wrap = document.createElement('span');
            wrap.className = 'spec-actions-cell';
            const addBtn = document.createElement('button');
            addBtn.type = 'button';
            addBtn.className = 'quote-cart-mini';
            addBtn.textContent = '+ Giỏ';
            addBtn.onclick = () => window.addCustomToRfq(`spec-${modelText}-${idx}`, modelText, 'Bảng thông số', modelText, false);
            td.insertBefore(wrap, btn);
            wrap.appendChild(addBtn);
            wrap.appendChild(btn);
        });
    }

    function bindCatalogLightbox() {
        const img = document.getElementById('catalog-image');
        if (!img) return;
        img.classList.add('zoomable-img');
        img.title = 'Bấm để phóng to trang catalog';
        img.addEventListener('click', () => {
            window.lhvOpenLightbox([img.getAttribute('src')], 0, img.alt || 'Catalog kỹ thuật');
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        loadState();
        initOrama();
        renderCompatMatcher();
        enhanceSpecTables();
        bindCatalogLightbox();
        window.syncCompareUi();
        renderRfqUi();

        document.getElementById('compare-modal')?.addEventListener('click', e => {
            if (e.target === e.currentTarget) window.closeCompareModal();
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') {
                window.closeCompareModal();
                window.closeRfqDrawer();
            }
        });
    });
})();
