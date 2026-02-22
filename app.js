// State & Constants
const currentState = {
    view: 'NMBasics',
    searchQuery: '',
    theme: localStorage.getItem('nm_theme') || 'dark'
};

// Initialize Theme
if (currentState.theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
}

// Map items to Search keywords
const SEARCH_KEYWORDS = {
    PET: ['cancer', 'tumor', '腫瘤', '癌', 'fdg', 'glucose', '葡萄糖', 'staging', '分期', 'oncology', '腫瘤科'],
    POSLUMA: ['prostate', '攝護腺', 'psma', 'psa', '前列腺'],
    MPI: ['heart', '心臟', 'cardiac', 'coronary', '冠狀動脈', 'cad', 'stress', '運動', 'thallium', 'sestamibi'],
    MUGA: ['ejection fraction', 'lvef', '心室', '化療', 'chemotherapy', 'doxorubicin', 'rbc'],
    Thyroid: ['hyperthyroidism', '甲亢', 'nodule', '結節', 'tc-99m', 'i-131', 'i-123'],
    Parathyroid: ['mibi', 'adenoma', '腺瘤', 'hyperparathyroidism', '副甲亢', 'calcium', '鈣'],
    Bone: ['metastasis', '轉移', 'fracture', '骨折', 'mdp', 'osteomyelitis', '骨髓炎'],
    Gastric: ['emptying', '排空', 'dyspepsia', '消化不良', 'sc', 'solid', '固體'],
    GIBleed: ['bleeding', '出血', 'rbc', 'melena', '黑便', 'hematochezia', '血便'],
    Liver: ['cirrhosis', '肝硬化', 'hemangioma', '血管瘤', 'phytate', 'sc', 'spleen', '脾'],
    Biliary: ['cholecystitis', '膽囊炎', 'hida', 'disida', 'atresia', '膽道閉鎖', 'gb'],
    DMSA: ['scar', '結疤', 'pyelonephritis', '腎盂腎炎', 'cortex', '皮質', 'uti'],
    DTPA: ['gfr', '濾過率', 'obstruction', '阻塞', 'lasix', '利尿劑', 'renogram'],
    MAG3: ['erp', '血流', 'obstruction', '阻塞', 'lasix', '利尿劑', 'renogram', 'tubular', '分泌'],
    Salivary: ['sjogren', '乾燥症', 'washout', '排泄', 'tc-99m'],
    Venography: ['dvt', '深部靜脈栓塞', 'maa', 'tourniquet', '止血帶'],
    Lymphedema: ['edema', '水腫', 'phytate', 'sentinel', '前哨'],
    SLN: ['sentinel', '前哨', 'breast', '乳癌', 'melanoma', '黑色素瘤', 'phytate'],
    Scrotal: ['torsion', '扭轉', 'epididymitis', '副睪炎', 'tc-99m'],
    Ga67: ['infection', '感染', 'tumor', 'fuo', '不明熱', 'citrate'],
    TRODAT: ['parkinson', '巴金森', 'dopamine', '多巴胺', 'tremor', '震顫'],
    Brain: ['dementia', '失智', 'ecd', 'hmpao', 'perfusion', '血流', 'epilepsy', '癲癇'],
    I131: ['treatment', '治療', 'thyroid cancer', '甲狀腺癌', 'ablation', '廓清'],
    I131WBS: ['wbs', '全身掃描', 'thyroglobulin', 'tg', 'recurrence', '復發'],
    Ra223: ['xofigo', '鐳', 'prostate', '攝護腺', 'bone pain', '骨痛', 'alpha'],
    MIBG: ['pheochromocytoma', '嗜鉻細胞瘤', 'neuroblastoma', '神經母細胞瘤', 'adrenal', '腎上腺髓質'],
    NP59: ['cushing', '庫欣', 'conn', '康氏', 'aldosteronism', '醛固酮', 'adrenal', '腎上腺皮質'],
    Lung: ['pe', '肺栓塞', 'maa', 'perfusion', '灌流', 'vq']
};

// Data Helpers
let SPECIAL_DAYS = [];
let SHIFT_CYCLES = {};

// ===========================================
// MAIN RENDERING LOGIC
// ===========================================
function renderView(viewName) {
    const container = document.getElementById('content-display');
    const data = EXAM_DATA[viewName];

    // Ensure we are not in iframe mode when rendering local views
    container.classList.remove('iframe-mode');

    // Basic Fade Out
    container.style.opacity = '0';

    setTimeout(() => {
        try {
            if (!data) {
                container.innerHTML = `<div class="md-alert-error">找不到相關檢查資料 (${viewName})</div>`;
            } else {
                // Update Title
                document.getElementById('top-title').textContent = data.title || viewName;

                // Build Content
                let html = `<div class="md-card">`;

                // Render specific components safely
                html += `<h2 class="md-card-title">${data.title}</h2>`;

                // 1. Mini Class
                if (data.miniClass && (data.miniClass.indications || data.miniClass.principle)) {
                    html += `
                    <div class="md-alert-success" style="border-left-color: var(--md-primary); background-color: var(--md-primary-container);">
                        <strong>適應症：</strong> ${data.miniClass.indications || '無'}<br>
                        <strong>原理：</strong> ${data.miniClass.principle || '無'}
                    </div>`;
                }

                // 2. Time Architecture (Stepper)
                if (data.timeArchitecture) {
                    html += `<h3 class="md-section-title">時間架構</h3><div class="md-stepper" style="flex-wrap: wrap;">`;

                    if (typeof data.timeArchitecture === 'string') {
                        const blocks = data.timeArchitecture.match(/<div class="time-block">.*?<\/div>/gs) || [];
                        if (blocks.length > 0) {
                            blocks.forEach((block, idx) => {
                                const stepStr = block.match(/<strong>(.*?)<\/strong>/)?.[1] || '';
                                const timeStr = block.match(/<span>(.*?)<\/span>/)?.[1] || '';
                                html += `
                                <div class="md-step">
                                    <div class="md-step-label">${stepStr}</div>
                                    <div class="md-step-value">${timeStr}</div>
                                </div>
                            `;
                                if (idx < blocks.length - 1) {
                                    html += `<span class="material-icons md-step-arrow">chevron_right</span>`;
                                }
                            });
                        } else if (data.timeArchitecture.includes('dual-protocol')) {
                            html += `<p>此檢查包含多重時程方案，請參考現場指示。</p>`;
                        } else {
                            html += `<p>${data.timeArchitecture}</p>`;
                        }
                    } else if (data.timeArchitecture.steps) {
                        // Object case with steps array, e.g., PET
                        data.timeArchitecture.steps.forEach((step, idx) => {
                            html += `
                            <div class="md-step">
                                <div class="md-step-label">${step.label}</div>
                                <div class="md-step-value">${step.value}</div>
                            </div>
                        `;
                            if (idx < data.timeArchitecture.steps.length - 1) {
                                html += `<span class="material-icons md-step-arrow">chevron_right</span>`;
                            }
                        });
                        if (data.timeArchitecture.note) {
                            html += `<div style="width: 100%; margin-top: 12px; font-size: 0.875rem; color: var(--md-text-secondary);">${data.timeArchitecture.note}</div>`;
                        }
                    } else {
                        // Fallback Object case
                        for (const [key, val] of Object.entries(data.timeArchitecture)) {
                            html += `<div style="width: 100%; margin-bottom: 8px;"><strong>${key}:</strong> ${val}</div>`;
                        }
                    }
                    html += `</div>`;
                }

                // 3. Special Features
                if (viewName === 'PET') {
                    html += `
                    <h3 class="md-section-title">PET 特定內容</h3>
                    <p>因應個資與資安規範，不在此提供排程名單。</p>
                `;
                } else if (viewName === 'I131') {
                    html += `
                    <h3 class="md-section-title">I-131 治療日期估算</h3>
                    <div style="margin-top:16px;">
                        請選擇入院日期（限週二或週五）：
                        <input type="date" id="i131-date" class="md-input" style="width: auto;">
                    </div>
                    <div id="i131-result" style="margin-top:16px;"></div>
                    <div id="i131-wbs" class="hidden" style="margin-top:16px; font-weight:bold; color:var(--md-primary);"></div>
                `;

                } else if (viewName === 'DosageCalc') {
                    html += `
                    <h3 class="md-section-title">核醫藥物劑量計算器</h3>
                    <div class="dosage-calc-container">
                        <select id="dosage-exam-select" class="md-input">
                            <option value="">-- 請選擇檢查項目 --</option>
                            ${Object.keys(DOSAGE_DB).map(k => `<option value="${k}">${DOSAGE_DB[k].name}</option>`).join('')}
                        </select>
                        <input type="number" id="dosage-weight" class="md-input" inputmode="decimal" placeholder="病人體重 (kg)">
                        <button id="dosage-calc-btn" class="md-button">計算劑量</button>
                    </div>
                    <div id="dosage-calc-result" style="margin-top:16px;"></div>
                    <div id="dosage-formula-display" style="margin-top:16px; background:var(--md-surface-variant); padding:12px; border-radius:4px; font-size:0.875rem;" class="hidden"></div>
                `;
                } else if (data.content) {
                    // Try and parse content blocks if available (QA, Tables, etc.)
                    let parsedContent = data.content;

                    // Table Transformation
                    if (parsedContent.includes('<table')) {
                        parsedContent = parsedContent.replace(/<table.*?>/g, '<table class="md-table">');
                    }
                    html += `<div>${parsedContent}</div>`;
                }

                if (data.adminRules && data.adminRules.length > 0) {
                    if (viewName === 'DosageCalc' || viewName === 'DosageTable') {
                        html += data.adminRules[0].content;
                    } else if (viewName === 'NMBasics' || viewName === 'PatientQA' || viewName === 'Radiopharmacy' || viewName === 'RadiationSafety') {
                        // Educational views, just render the content without the admin header
                        html += `<div class="doc-list">`;
                        data.adminRules.forEach(r => {
                            let parsedContent = r.content;

                            // QA Transformation using DOM parsing for reliability
                            if (parsedContent.includes('qa-row')) {
                                const parser = new DOMParser();
                                const doc = parser.parseFromString(parsedContent, 'text/html');
                                doc.querySelectorAll('.qa-row').forEach(row => {
                                    row.classList.remove('qa-row');
                                    row.classList.add('md-expansion-panel');
                                    const numEl = row.querySelector('.qa-num');
                                    const qEl = row.querySelector('.qa-question');
                                    const ansEl = row.querySelector('.qa-answer');
                                    if (numEl && qEl && ansEl) {
                                        const summary = doc.createElement('div');
                                        summary.className = 'md-expansion-summary';
                                        summary.setAttribute('onclick', 'this.parentElement.classList.toggle("open")');
                                        summary.innerHTML = `<span>${numEl.textContent}. ${qEl.textContent}</span><span class="material-icons">expand_more</span>`;
                                        const content = doc.createElement('div');
                                        content.className = 'md-expansion-content';
                                        content.innerHTML = ansEl.innerHTML;
                                        row.innerHTML = '';
                                        row.appendChild(summary);
                                        row.appendChild(content);
                                    }
                                });
                                parsedContent = doc.body.innerHTML;
                            }

                            html += `
                            <div style="margin-bottom: 24px;">
                                ${r.title ? `<h3 class="md-section-title" style="margin-top:0;">${r.title}</h3>` : ''}
                                <div>${parsedContent}</div>
                            </div>
                        `;
                        });
                        html += `</div>`;
                    } else {
                        html += `
                        <h3 class="md-section-title">行政排隊與準備</h3>
                        <div class="doc-list">
                            ${data.adminRules.map(r => `
                                <div style="margin-bottom: 12px;">
                                    <strong>${r.title}</strong>
                                    <div>${r.content}</div>
                                </div>
                            `).join('')}
                        </div>
                    `;
                    }
                }

                // Patient Rules
                if (data.patientEducation && data.patientEducation.length > 0) {
                    html += `
                    <h3 class="md-section-title">衛教重點</h3>
                    <div class="doc-list">
                        ${data.patientEducation.map(r => `
                            <div style="margin-bottom: 12px;">
                                <strong>${r.title}</strong>
                                <div>${r.content}</div>
                            </div>
                        `).join('')}
                    </div>
                `;
                }

                html += `</div>`; // Close md-card
                container.innerHTML = html;

                // Attach listeners securely
                if (viewName === 'I131') attachI131Listeners();
                if (viewName === 'DosageCalc') attachDosageCalcListeners();
            }

            container.style.opacity = '1';
            container.style.transition = 'opacity 0.2s ease';
        } catch (e) {
            console.error('Render error:', e);
            container.innerHTML = `<div class="md-alert-error">渲染內容時發生錯誤: ${e.message}</div>`;
            container.style.opacity = '1';
        }
    }, 150);
}

// Expose for inline handlers if any
window.renderView = renderView;

// ===========================================
// NAVIGATION & SEARCH
// ===========================================
const navBtns = document.querySelectorAll('.md-nav-btn');
const externalLinks = document.querySelectorAll('.md-external-link');

// Mobile Menu Elements
const menuBtn = document.getElementById('menu-toggle-btn');
const sidebar = document.getElementById('main-sidebar');
const mobileScrim = document.getElementById('mobile-scrim');

// Helper to close mobile menu
function closeMobileMenu() {
    if (sidebar && sidebar.classList.contains('open')) {
        sidebar.classList.remove('open');
        mobileScrim.classList.remove('visible');
    }
}

if (menuBtn && sidebar && mobileScrim) {
    menuBtn.addEventListener('click', () => {
        sidebar.classList.add('open');
        mobileScrim.classList.add('visible');
    });

    mobileScrim.addEventListener('click', closeMobileMenu);
}

navBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        navBtns.forEach(b => b.classList.remove('active'));
        externalLinks.forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');

        const cat = e.currentTarget.getAttribute('data-category');
        if (cat) renderView(cat);

        // Auto-close on mobile
        closeMobileMenu();
    });
});

externalLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        navBtns.forEach(b => b.classList.remove('active'));
        externalLinks.forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');

        const url = e.currentTarget.getAttribute('href');
        const title = e.currentTarget.textContent.trim();

        document.getElementById('top-title').textContent = title;
        const container = document.getElementById('content-display');
        container.classList.add('iframe-mode');
        container.innerHTML = `<iframe src="${url}" class="external-iframe"></iframe>`;

        // Auto-close on mobile
        closeMobileMenu();
    });
});

// ===========================================
// THEME TOGGLE
// ===========================================
const themeBtn = document.getElementById('theme-toggle-btn');
if (themeBtn) {
    // Initial Icon state
    if (currentState.theme === 'dark') {
        themeBtn.querySelector('.material-icons').textContent = 'light_mode';
    }

    themeBtn.addEventListener('click', () => {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        if (isDark) {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('nm_theme', 'light');
            themeBtn.querySelector('.material-icons').textContent = 'dark_mode';
            currentState.theme = 'light';
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('nm_theme', 'dark');
            themeBtn.querySelector('.material-icons').textContent = 'light_mode';
            currentState.theme = 'dark';
        }
    });
}

// ===========================================
// CLOCK
// ===========================================
function updateClock() {
    const clockEl = document.getElementById('clock-display');
    if (!clockEl) return;
    const now = new Date();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const days = ['日', '一', '二', '三', '四', '五', '六'];
    const dy = days[now.getDay()];
    const hh = String(now.getHours()).padStart(2, '0');
    const min = String(now.getMinutes()).padStart(2, '0');
    clockEl.textContent = `${mm}/${dd}(週${dy}) ${hh}:${min}`;
}
setInterval(updateClock, 60000);
updateClock();

// ===========================================
// MODULES (Calendar & Dosage & I131)
// ===========================================
function attachI131Listeners() {
    const picker = document.getElementById('i131-date');
    const resultBox = document.getElementById('i131-result');
    const wbsBox = document.getElementById('i131-wbs');
    if (!picker) return;

    picker.addEventListener('change', (e) => {
        const inputDate = e.target.value;
        if (!inputDate) return;

        const dateObj = new Date(inputDate);
        const day = dateObj.getDay();

        let output = '';
        let isValid = false;
        let outDateObj = new Date(dateObj);

        if (day === 2) {
            outDateObj.setDate(dateObj.getDate() + 3);
            output = `<div class="md-alert-success"><span class="material-icons" style="vertical-align:middle;margin-right:4px;">check_circle</span> <strong>週二入院</strong>，預計 <strong>週五出院</strong> (住院 4 天)</div>`;
            isValid = true;
        } else if (day === 5) {
            outDateObj.setDate(dateObj.getDate() + 4);
            output = `<div class="md-alert-success"><span class="material-icons" style="vertical-align:middle;margin-right:4px;">check_circle</span> <strong>週五入院</strong>，預計 <strong>下週二出院</strong> (住院 5 天)</div>`;
            isValid = true;
        } else {
            output = `<div class="md-alert-error"><span class="material-icons" style="vertical-align:middle;margin-right:4px;">error</span> <strong>錯誤：</strong>僅能排週二或週五入院！</div>`;
        }

        resultBox.innerHTML = output;

        if (isValid) {
            const wbsDate = new Date(outDateObj);
            wbsDate.setDate(outDateObj.getDate() + 7);
            const wbsStr = `${wbsDate.getMonth() + 1}/${wbsDate.getDate()}`;
            wbsBox.classList.remove('hidden');
            wbsBox.innerHTML = `<span class="material-icons" style="vertical-align:middle;margin-right:4px;">notifications_active</span> 請務必預約 <strong>${wbsStr} (出院後 1 週)</strong> 回來做 WBS 掃描`;
        } else {
            wbsBox.classList.add('hidden');
        }
    });
}

function attachDosageCalcListeners() {
    const select = document.getElementById('dosage-exam-select');
    const weightInput = document.getElementById('dosage-weight');
    const calcBtn = document.getElementById('dosage-calc-btn');
    const resultBox = document.getElementById('dosage-calc-result');
    const formulaBox = document.getElementById('dosage-formula-display');

    if (!select || !calcBtn) return;

    function calculate() {
        const examKey = select.value;
        const weight = parseFloat(weightInput.value);

        if (!examKey) {
            resultBox.innerHTML = '<div class="md-alert-warning"><span class="material-icons" style="vertical-align:middle;margin-right:4px;">warning</span> 請先選擇檢查項目</div>';
            formulaBox.classList.add('hidden');
            return;
        }

        const exam = DOSAGE_DB[examKey];
        if (!exam) return;

        const adultStr = exam.adultRange[0] === exam.adultRange[1]
            ? `<strong>${exam.adultRange[0]} mCi</strong>`
            : `<strong>${exam.adultRange[0]}–${exam.adultRange[1]} mCi</strong> (建議 ${exam.adultFixed} mCi)`;

        let pedStr = '';
        if (!weight || weight <= 0) {
            pedStr = '<span style="color:var(--md-text-hint);">請輸入體重以計算兒科劑量</span>';
        } else if (exam.pedFixed != null) {
            pedStr = `<strong>${exam.pedFixed} mCi</strong> (固定劑量)`;
        } else if (exam.pedPerKg != null) {
            let finalDose = exam.pedPerKg * weight;
            if (exam.pedMin != null && finalDose < exam.pedMin) finalDose = exam.pedMin;
            if (finalDose > exam.adultRange[1]) finalDose = exam.adultRange[1];
            pedStr = `建議劑量: <strong>${finalDose.toFixed(2)} mCi</strong>`;
        } else {
            pedStr = '<span style="color:var(--md-text-hint);">此檢查不適用兒科</span>';
        }

        resultBox.innerHTML = `
            <div class="md-alert-success" style="border-left-color: var(--md-primary); background-color: var(--md-primary-container);">
                <h4 style="margin-top:0; margin-bottom:12px; color:var(--md-on-primary-container); display:flex; align-items:center; gap:8px;"><span class="material-icons">person</span> 成人劑量</h4>
                <p style="font-size:1.125rem; margin-bottom:16px; color:var(--md-on-primary-container);">${adultStr}</p>
                <hr style="margin:16px 0; border:none; border-top:1px dashed var(--md-primary); opacity: 0.3;">
                <h4 style="margin-bottom:12px; color:var(--md-on-primary-container); display:flex; align-items:center; gap:8px;"><span class="material-icons">child_care</span> 兒科劑量 ${weight ? `(${weight} kg)` : ''}</h4>
                <p style="font-size:1.125rem; margin:0; color:var(--md-on-primary-container);">${pedStr}</p>
            </div>
        `;

        formulaBox.classList.remove('hidden');
        formulaBox.innerHTML = `<strong style="display:flex; align-items:center; gap:8px; color:var(--md-text-secondary);"><span class="material-icons">straighten</span> 計算公式與依據</strong><br><pre style="white-space:pre-wrap; margin-top:12px; font-family:var(--font-family); color:var(--md-text-primary);">${exam.formula}</pre>`;
    }

    calcBtn.addEventListener('click', calculate);
}


// Start Up
setTimeout(() => {
    if (document.getElementById('content-display')) {
        renderView('NMBasics');
        const startTab = document.querySelector('[data-category="NMBasics"]');
        if (startTab) startTab.classList.add('active');
    }
}, 0);
