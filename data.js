const DOSAGE_DB = {
    brain_perfusion: {
        name: '腦血流灌注 (Tc-99m HMPAO/ECD)', drug: 'Tc-99m HMPAO / ECD',
        adultFixed: 20, adultRange: [20, 30], pedPerKg: 0.3, pedMin: 5, pedClass: 'B',
        source: ['SNMMI', 'EANM'], note: '腦死判定不可低於 5 mCi',
        formula: '成人: 固定 20 mCi (範圍 20-30)\\n兒科: 0.3 mCi/kg (EANM Class B), Min 5 mCi'
    },
    trodat: {
        name: '多巴胺受體 (Tc-99m Trodat-1)', drug: 'Tc-99m Trodat-1',
        adultFixed: 22.5, adultRange: [20, 25], pedPerKg: 0.3, pedMin: null, pedClass: 'Off-label',
        source: ['台灣'], note: '台灣特有，劑量高於 DaTscan',
        formula: '成人: 20-25 mCi (固定)\\n兒科: 0.3 mCi/kg (Off-label, 無標準指引)'
    },
    datscan: {
        name: '多巴胺受體 (I-123 FP-CIT/DaTscan)', drug: 'I-123 FP-CIT',
        adultFixed: 4, adultRange: [3, 5], pedPerKg: null, pedMin: null, pedClass: 'C',
        source: ['SNMMI', 'EANM'], note: '需甲狀腺阻斷 (Lugol)',
        formula: '成人: 3-5 mCi\\n兒科: Class C (需求極少)'
    },
    cisternography: {
        name: '腦脊髓液池 (In-111 DTPA)', drug: 'In-111 DTPA',
        adultFixed: 0.5, adultRange: [0.5, 0.5], pedPerKg: null, pedMin: null, pedClass: 'C',
        source: ['SNMMI'], note: '絕對上限 0.5 mCi (鞘內注射)',
        formula: '成人: 0.5 mCi (鞘內注射絕對上限)\\n兒科: Class C (罕用)'
    },
    mpi_rest: {
        name: '心肌灌注 1-Day Rest (Tc-99m MIBI/Tetro)', drug: 'Tc-99m MIBI / Tetrofosmin',
        adultFixed: 10, adultRange: [8, 12], pedPerKg: 0.2, pedMin: 2, pedClass: 'B',
        source: ['SNMMI', 'ASNC'], note: '1-Day 方案低劑量相',
        formula: '成人: 8-12 mCi\\n兒科: 0.2 mCi/kg, Min 2 mCi (EANM Class B)'
    },
    mpi_stress: {
        name: '心肌灌注 1-Day Stress (Tc-99m MIBI/Tetro)', drug: 'Tc-99m MIBI / Tetrofosmin',
        adultFixed: 30, adultRange: [24, 36], pedPerKg: 0.2, pedMin: 2, pedClass: 'B',
        source: ['SNMMI', 'ASNC'], note: '1-Day 方案高劑量相 (Stress >= 3x Rest)',
        formula: '成人: 24-36 mCi\\n兒科: 0.2 mCi/kg, Min 2 mCi (EANM Class B)'
    },
    mpi_2day: {
        name: '心肌灌注 2-Day (Tc-99m MIBI/Tetro)', drug: 'Tc-99m MIBI / Tetrofosmin',
        adultFixed: 25, adultRange: [20, 30], pedPerKg: 0.2, pedMin: 2, pedClass: 'B',
        source: ['ASNC'], note: '2-Day 方案分開兩天注射',
        formula: '成人: 20-30 mCi (每次)\\n兒科: 0.2 mCi/kg, Min 2 mCi'
    },
    cardiac_pyp: {
        name: '類澱粉沉積症 (Tc-99m PYP)', drug: 'Tc-99m PYP',
        adultFixed: 20, adultRange: [15, 25], pedPerKg: null, pedMin: null, pedClass: 'N/A',
        source: ['SNMMI'], note: '1hr & 3hr SPECT/CT 必要',
        formula: '成人: 15-25 mCi\\n兒科: 不適用'
    },
    muga: {
        name: 'MUGA / 心室功能 (Tc-99m RBC)', drug: 'Tc-99m RBC',
        adultFixed: 20, adultRange: [20, 25], pedPerKg: 0.25, pedMin: 3, pedClass: 'B',
        source: ['SNMMI', 'EANM'], note: '標記率需 >95%',
        formula: '成人: 20-25 mCi\\n兒科: 0.25 mCi/kg, Min 3 mCi (EANM Class B)'
    },
    thyroid_tc: {
        name: '甲狀腺掃描 (Tc-99m)', drug: 'Tc-99m Pertechnetate',
        adultFixed: 5, adultRange: [2, 10], pedPerKg: 0.05, pedMin: 0.5, pedClass: 'B',
        source: ['SNMMI', 'EANM'], note: '',
        formula: '成人: 2-10 mCi (建議 5 mCi)\\n兒科: 0.05 mCi/kg, Min 0.5 mCi (EANM Class B)'
    },
    thyroid_i123: {
        name: '甲狀腺掃描 (I-123)', drug: 'I-123 NaI',
        adultFixed: 0.3, adultRange: [0.2, 0.4], pedPerKg: 0.01, pedMin: 0.03, pedClass: 'C',
        source: ['EANM'], note: '最佳影像但昂貴',
        formula: '成人: 0.2-0.4 mCi\\n兒科: 0.01 mCi/kg, Min 0.03 mCi (EANM Class C)'
    },
    parathyroid: {
        name: '副甲狀腺 (Tc-99m MIBI)', drug: 'Tc-99m MIBI',
        adultFixed: 22.5, adultRange: [20, 25], pedPerKg: 0.2, pedMin: 2, pedClass: 'B',
        source: ['SNMMI', 'EANM'], note: '雙相法為主',
        formula: '成人: 20-25 mCi\\n兒科: 0.2 mCi/kg, Min 2 mCi (EANM Class B)'
    },
    mibg_i123: {
        name: 'MIBG 掃描 (I-123)', drug: 'I-123 MIBG',
        adultFixed: 10, adultRange: [10, 10], pedPerKg: 0.14, pedMin: 1, pedClass: 'B',
        source: ['SNMMI', 'EANM'], note: '慢速注射 >5 分鐘',
        formula: '成人: 10 mCi\\n兒科: 0.14 mCi/kg, Min 1 mCi (EANM Class B)'
    },
    gastric: {
        name: '胃排空 - 固體 (Tc-99m SC)', drug: 'Tc-99m Sulfur Colloid',
        adultFixed: 0.75, adultRange: [0.5, 1], pedFixed: 0.25, pedClass: '固定',
        source: ['SNMMI', 'EANM'], note: '標準 Tougas 餐',
        formula: '成人: 0.5-1.0 mCi混入炒蛋\\n兒科: 固定 0.25 mCi'
    },
    salivary: {
        name: '唾液腺掃描 (Tc-99m)', drug: 'Tc-99m Pertechnetate',
        adultFixed: 10, adultRange: [10, 15], pedPerKg: 0.05, pedMin: 0.5, pedClass: 'B',
        source: ['SNMMI'], note: '檸檬汁刺激',
        formula: '成人: 10-15 mCi (建議 10 mCi)\\n兒科: 0.05 mCi/kg, Min 0.5 mCi'
    },
    liver_spleen: {
        name: '肝脾 / Phytate (Tc-99m SC/Phytate)', drug: 'Tc-99m SC / Phytate',
        adultFixed: 5, adultRange: [3, 8], pedPerKg: 0.05, pedMin: 0.5, pedClass: 'B',
        source: ['SNMMI', '台灣'], note: 'Phytate 為台灣常用替代 SC',
        formula: '成人: 3-8 mCi (建議 5 mCi)\\n兒科: 0.05 mCi/kg, Min 0.5 mCi'
    },
    meckel: {
        name: '梅克爾憩室 (Tc-99m)', drug: 'Tc-99m Pertechnetate',
        adultFixed: 10, adultRange: [10, 15], pedPerKg: 0.05, pedMin: 0.5, pedClass: 'B',
        source: ['SNMMI'], note: '預給 H2 Blocker',
        formula: '成人: 10-15 mCi\\n兒科: 0.05 mCi/kg, Min 0.5 mCi'
    },
    liver_hemangioma: {
        name: '肝血管瘤 (Tc-99m RBC)', drug: 'Tc-99m RBC',
        adultFixed: 22.5, adultRange: [20, 25], pedPerKg: 0.25, pedMin: 3, pedClass: 'B',
        source: ['SNMMI'], note: '需做 SPECT',
        formula: '成人: 20-25 mCi\\n兒科: 0.25 mCi/kg, Min 3 mCi (EANM Class B)'
    },
    dmsa: {
        name: '腎皮質 DMSA (Tc-99m)', drug: 'Tc-99m DMSA',
        adultFixed: 5, adultRange: [2, 5], pedPerKg: 0.05, pedMin: 0.5, pedClass: 'A',
        source: ['SNMMI', 'EANM'], note: '輻射劑量較高，Class A',
        formula: '成人: 2-5 mCi\\n兒科: 0.05 mCi/kg, Min 0.5 mCi (EANM Class A)'
    },
    mag3: {
        name: '腎功能 MAG3 (Tc-99m)', drug: 'Tc-99m MAG3',
        adultFixed: 5, adultRange: [5, 8], pedPerKg: 0.15, pedMin: 1, pedClass: 'A',
        source: ['SNMMI', 'EANM'], note: '優於 DTPA',
        formula: '成人: 5-8 mCi\\n兒科: 0.15 mCi/kg, Min 1 mCi (EANM Class A)'
    },
    dtpa_renal: {
        name: '腎功能 DTPA (Tc-99m)', drug: 'Tc-99m DTPA',
        adultFixed: 5, adultRange: [5, 10], pedPerKg: 0.2, pedMin: 1, pedClass: 'B',
        source: ['SNMMI', 'EANM'], note: 'GFR 測量用',
        formula: '成人: 5-10 mCi\\n兒科: 0.2 mCi/kg, Min 1 mCi (EANM Class B)'
    },
    cystography: {
        name: '膀胱逆流-直接法 (Tc-99m SC/TcO4-)', drug: 'Tc-99m SC / Pertechnetate',
        adultFixed: 1, adultRange: [0.5, 1], pedFixed: 1, pedClass: '固定',
        source: ['SNMMI'], note: '與體重無關，導尿管注入',
        formula: '成人: 固定約 1 mCi\\n兒科: 固定約 1 mCi'
    },
    lung_perf: {
        name: '肺灌注 MAA (Tc-99m)', drug: 'Tc-99m MAA',
        adultFixed: 4, adultRange: [1, 4], pedPerKg: 0.05, pedMin: 0.5, pedClass: 'B',
        source: ['SNMMI', 'EANM'], note: '嚴控粒子數 (兒科 1-5 萬)',
        formula: '成人: 1-4 mCi\\n兒科: 0.05 mCi/kg, Min 0.5 mCi'
    },
    wbc_scan: {
        name: '白血球掃描 (Tc-99m HMPAO WBC)', drug: 'Tc-99m HMPAO labeled WBC',
        adultFixed: 20, adultRange: [15, 20], pedPerKg: 0.3, pedMin: 3, pedClass: 'B',
        source: ['SNMMI'], note: '腸道發炎首選',
        formula: '成人: 15-20 mCi\\n兒科: 0.3 mCi/kg, Min 3 mCi'
    },
    ga67: {
        name: 'Ga-67 發炎掃描', drug: 'Ga-67 Citrate',
        adultFixed: 5, adultRange: [3, 5], pedPerKg: 0.04, pedMin: 0.5, pedClass: 'B',
        source: ['SNMMI'], note: '48/72hr 延遲造影',
        formula: '成人: 3-5 mCi\\n兒科: 0.04 mCi/kg, Min 0.5 mCi'
    }
};

// Data Store: 20+ Exams with Strict Clinical Logic
const EXAM_DATA = {
    // --- 藥物劑量 ---
    DosageTable: {
        title: "核醫藥物劑量速查表 (Dosage Quick Reference)",
        miniClass: {
            indications: "科內常見與少見檢查之建議劑量總覽。",
            principle: "整合 <strong>SNMMI (北美核子醫學與分子影像學會)</strong> 與 <strong>EANM (歐洲核子醫學會)</strong> 最新指引 (2024-2025)，並納入台灣特有藥物 (Trodat-1、Phytate)。所有兒科劑量計算後若低於最低劑量 (Min) 應以 Min 給予；若高於成人劑量則以成人劑量為上限。"
        },
        adminRules: [
            {
                title: "<svg width='20' height='20' viewBox='0 0 100 100' style='vertical-align: middle; margin-right: 8px;'><rect x='20' y='20' width='60' height='70' rx='8' fill='var(--primary-color)' stroke='var(--text-main)' stroke-width='6'/><line x1='35' y1='40' x2='65' y2='40' stroke='var(--text-main)' stroke-width='6' stroke-linecap='round'/><line x1='35' y1='60' x2='55' y2='60' stroke='var(--text-main)' stroke-width='6' stroke-linecap='round'/><path d='M 40 20 V 10 H 60 V 20' fill='none' stroke='var(--text-main)' stroke-width='6' stroke-linecap='round'/></svg> 綜合劑量速查表 (Section 8)",
                content: `
                <div class="dosage-table-wrapper">
                    <div class="dosage-source-badges">
                        <span class="source-badge snmmi">SNMMI 2024/2025</span>
                        <span class="source-badge eanm">EANM Dosage Card v5.7</span>
                        <span class="source-badge local">台灣臨床共識</span>
                    </div>
                    <div class="table-scroll-container">
                    <table class="dosage-ref-table">
                        <thead>
                            <tr>
                                <th>檢查類別</th>
                                <th>檢查項目</th>
                                <th>藥物</th>
                                <th>成人建議劑量</th>
                                <th>兒科計算公式</th>
                                <th>最低劑量</th>
                                <th>指引來源</th>
                                <th>備註</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td><span class="cat-tag neuro">神經</span></td>
                                <td>腦血流灌注</td>
                                <td>Tc-99m HMPAO / ECD</td>
                                <td><strong>20 mCi</strong></td>
                                <td>0.3 mCi/kg (Class B)</td>
                                <td>5 mCi</td>
                                <td><span class="guide-tag snmmi">SNMMI</span><span class="guide-tag eanm">EANM</span></td>
                                <td>腦死判定不可低於 5 mCi</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag neuro">神經</span></td>
                                <td>多巴胺受體</td>
                                <td>Tc-99m Trodat-1</td>
                                <td><strong>20–25 mCi</strong></td>
                                <td>0.3 mCi/kg (Off-label)</td>
                                <td>N/A</td>
                                <td><span class="guide-tag local">台灣</span></td>
                                <td>台灣常用，劑量高於 DaTscan</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag neuro">神經</span></td>
                                <td>多巴胺受體</td>
                                <td>I-123 FP-CIT (DaTscan)</td>
                                <td><strong>3–5 mCi</strong></td>
                                <td>Class C (極少)</td>
                                <td>N/A</td>
                                <td><span class="guide-tag snmmi">SNMMI</span><span class="guide-tag eanm">EANM</span></td>
                                <td>需甲狀腺阻斷 (Lugol's)</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag neuro">神經</span></td>
                                <td>腦脊髓液池</td>
                                <td>In-111 DTPA</td>
                                <td><strong>0.5 mCi</strong></td>
                                <td>Class C (罕用)</td>
                                <td>N/A</td>
                                <td><span class="guide-tag snmmi">SNMMI</span></td>
                                <td>絕對上限 0.5 mCi (鞘內)</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag cardiac">心臟</span></td>
                                <td>心肌灌注 (1-Day)</td>
                                <td>Tc-99m MIBI/Tetro</td>
                                <td><strong>R:10 / S:30 mCi</strong></td>
                                <td>0.2 mCi/kg</td>
                                <td>2 mCi</td>
                                <td><span class="guide-tag snmmi">SNMMI</span></td>
                                <td>Stress ≥ 3倍 Rest</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag cardiac">心臟</span></td>
                                <td>心肌灌注 (Tl-201)</td>
                                <td>Tl-201 Chloride</td>
                                <td><strong>2–4 mCi</strong></td>
                                <td>避免兒童</td>
                                <td>N/A</td>
                                <td><span class="guide-tag snmmi">SNMMI</span></td>
                                <td>輻射劑量極高，3 mCi ≈ 30 mCi Tc</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag cardiac">心臟</span></td>
                                <td>類澱粉沉積症</td>
                                <td>Tc-99m PYP</td>
                                <td><strong>20 mCi</strong></td>
                                <td>不適用</td>
                                <td>N/A</td>
                                <td><span class="guide-tag snmmi">SNMMI</span></td>
                                <td>3hr SPECT/CT 必要</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag cardiac">心臟</span></td>
                                <td>MUGA</td>
                                <td>Tc-99m RBC</td>
                                <td><strong>20–25 mCi</strong></td>
                                <td>0.25 mCi/kg (Class B)</td>
                                <td>3 mCi</td>
                                <td><span class="guide-tag snmmi">SNMMI</span><span class="guide-tag eanm">EANM</span></td>
                                <td>標記率需 >95%</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag endo">內分泌</span></td>
                                <td>甲狀腺掃描</td>
                                <td>Tc-99m Pertechnetate</td>
                                <td><strong>5 mCi</strong></td>
                                <td>0.05 mCi/kg (Class B)</td>
                                <td>0.5 mCi</td>
                                <td><span class="guide-tag snmmi">SNMMI</span><span class="guide-tag eanm">EANM</span></td>
                                <td></td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag endo">內分泌</span></td>
                                <td>甲狀腺掃描</td>
                                <td>I-123 NaI</td>
                                <td><strong>0.2–0.4 mCi</strong></td>
                                <td>0.01 mCi/kg (Class C)</td>
                                <td>0.03 mCi</td>
                                <td><span class="guide-tag eanm">EANM</span></td>
                                <td>最佳但昂貴</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag endo">內分泌</span></td>
                                <td>甲狀腺攝取</td>
                                <td>I-131 NaI</td>
                                <td><strong>10 μCi</strong></td>
                                <td>禁忌</td>
                                <td>N/A</td>
                                <td><span class="guide-tag snmmi">SNMMI</span></td>
                                <td>>30 μCi 有 Stunning Effect</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag endo">內分泌</span></td>
                                <td>甲狀腺癌追蹤</td>
                                <td>I-131 NaI (WBS)</td>
                                <td><strong>2–5 mCi</strong></td>
                                <td>依體重調整</td>
                                <td>N/A</td>
                                <td><span class="guide-tag snmmi">SNMMI</span></td>
                                <td>術後全身掃描</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag endo">內分泌</span></td>
                                <td>副甲狀腺</td>
                                <td>Tc-99m MIBI</td>
                                <td><strong>20–25 mCi</strong></td>
                                <td>0.2 mCi/kg (Class B)</td>
                                <td>2 mCi</td>
                                <td><span class="guide-tag snmmi">SNMMI</span><span class="guide-tag eanm">EANM</span></td>
                                <td>雙相法為主流</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag endo">內分泌</span></td>
                                <td>MIBG 掃描</td>
                                <td>I-123 MIBG</td>
                                <td><strong>10 mCi</strong></td>
                                <td>0.14 mCi/kg (Class B)</td>
                                <td>1 mCi</td>
                                <td><span class="guide-tag snmmi">SNMMI</span><span class="guide-tag eanm">EANM</span></td>
                                <td>慢速注射 >5 分鐘</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag gi">胃腸</span></td>
                                <td>胃排空 (固體)</td>
                                <td>Tc-99m Sulfur Colloid</td>
                                <td><strong>0.5–1 mCi</strong></td>
                                <td>0.25 mCi (固定)</td>
                                <td>0.25 mCi</td>
                                <td><span class="guide-tag snmmi">SNMMI</span><span class="guide-tag eanm">EANM</span></td>
                                <td>標準 Tougas 餐</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag gi">胃腸</span></td>
                                <td>唾液腺</td>
                                <td>Tc-99m Pertechnetate</td>
                                <td><strong>10 mCi</strong></td>
                                <td>0.05 mCi/kg</td>
                                <td>0.5 mCi</td>
                                <td><span class="guide-tag snmmi">SNMMI</span></td>
                                <td>檸檬汁刺激</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag gi">胃腸</span></td>
                                <td>肝脾 / Phytate</td>
                                <td>Tc-99m SC / Phytate</td>
                                <td><strong>5 mCi</strong></td>
                                <td>0.05 mCi/kg</td>
                                <td>0.5 mCi</td>
                                <td><span class="guide-tag snmmi">SNMMI</span><span class="guide-tag local">台灣</span></td>
                                <td>Phytate 為台灣常用替代</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag gi">胃腸</span></td>
                                <td>梅克爾憩室</td>
                                <td>Tc-99m Pertechnetate</td>
                                <td><strong>10–15 mCi</strong></td>
                                <td>0.05 mCi/kg</td>
                                <td>0.5 mCi</td>
                                <td><span class="guide-tag snmmi">SNMMI</span></td>
                                <td>預給 H2 Blocker</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag gi">胃腸</span></td>
                                <td>肝血管瘤</td>
                                <td>Tc-99m RBC</td>
                                <td><strong>20–25 mCi</strong></td>
                                <td>0.25 mCi/kg (Class B)</td>
                                <td>3 mCi</td>
                                <td><span class="guide-tag snmmi">SNMMI</span></td>
                                <td>需做 SPECT</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag renal">泌尿</span></td>
                                <td>腎皮質 (靜態)</td>
                                <td>Tc-99m DMSA</td>
                                <td><strong>5 mCi</strong></td>
                                <td>0.05 mCi/kg (Class A)</td>
                                <td>0.5 mCi</td>
                                <td><span class="guide-tag snmmi">SNMMI</span><span class="guide-tag eanm">EANM</span></td>
                                <td>輻射劑量較高</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag renal">泌尿</span></td>
                                <td>腎功能 (動態)</td>
                                <td>Tc-99m MAG3</td>
                                <td><strong>5–8 mCi</strong></td>
                                <td>0.15 mCi/kg (Class A)</td>
                                <td>1 mCi</td>
                                <td><span class="guide-tag snmmi">SNMMI</span><span class="guide-tag eanm">EANM</span></td>
                                <td>優於 DTPA</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag renal">泌尿</span></td>
                                <td>腎功能 (動態)</td>
                                <td>Tc-99m DTPA</td>
                                <td><strong>5–10 mCi</strong></td>
                                <td>0.2 mCi/kg (Class B)</td>
                                <td>1 mCi</td>
                                <td><span class="guide-tag snmmi">SNMMI</span><span class="guide-tag eanm">EANM</span></td>
                                <td>GFR 測量用</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag renal">泌尿</span></td>
                                <td>膀胱逆流 (直接)</td>
                                <td>Tc-99m SC / Pertech</td>
                                <td><strong>1 mCi</strong></td>
                                <td>1 mCi (固定)</td>
                                <td>1 mCi</td>
                                <td><span class="guide-tag snmmi">SNMMI</span></td>
                                <td>與體重無關</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag pulm">呼吸</span></td>
                                <td>肺灌注</td>
                                <td>Tc-99m MAA</td>
                                <td><strong>4 mCi</strong></td>
                                <td>0.05 mCi/kg</td>
                                <td>0.5 mCi</td>
                                <td><span class="guide-tag snmmi">SNMMI</span><span class="guide-tag eanm">EANM</span></td>
                                <td>嚴控粒子數 (兒科 1-5 萬)</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag pulm">呼吸</span></td>
                                <td>肺通氣 (Aerosol)</td>
                                <td>Tc-99m DTPA Aerosol</td>
                                <td><strong>30 mCi (入霧器)</strong></td>
                                <td>吸入 0.5–1 mCi</td>
                                <td>0.5 mCi</td>
                                <td><span class="guide-tag snmmi">SNMMI</span></td>
                                <td>實際吸入約 0.5–1 mCi</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag infect">感染</span></td>
                                <td>白血球掃描</td>
                                <td>Tc-99m HMPAO WBC</td>
                                <td><strong>20 mCi</strong></td>
                                <td>0.3 mCi/kg</td>
                                <td>3 mCi</td>
                                <td><span class="guide-tag snmmi">SNMMI</span></td>
                                <td>腸道發炎首選</td>
                            </tr>
                            <tr>
                                <td><span class="cat-tag infect">感染</span></td>
                                <td>發炎掃描</td>
                                <td>Ga-67 Citrate</td>
                                <td><strong>5 mCi</strong></td>
                                <td>0.04 mCi/kg</td>
                                <td>0.5 mCi</td>
                                <td><span class="guide-tag snmmi">SNMMI</span></td>
                                <td>48/72hr 延遲造影</td>
                            </tr>
                        </tbody>
                    </table>
                    </div>
                    <div class="dosage-table-footer">
                        <p><strong>EANM 兒科劑量分類：</strong></p>
                        <ul>
                            <li><strong>Class A (類線性)：</strong>腎皮質 (DMSA)、MAG3。標的器官小，係數增長較緩。</li>
                            <li><strong>Class B (體表面積相關)：</strong>多數 Tc-99m 藥物 (MDP, HMPAO, RBC 等)。係數 ≈ 體重^0.7。</li>
                            <li><strong>Class C (高背景需求)：</strong>受體造影 (MIBG, I-123)。低體重需相對極高基礎活性。</li>
                        </ul>
                        <p style="margin-top:0.5rem;color:var(--text-muted);font-size:0.85rem;">📚 資料來源：SNMMI Procedure Standards 2024/2025、EANM Paediatric Dosage Card v5.7.2016、台灣核醫學會臨床共識</p>
                    </div>
                </div>`
            }
        ],
        patientEducation: []
    },
    DosageCalc: {
        title: "核醫藥物劑量計算器 (Dosage Calculator)",
        miniClass: {
            indications: "輸入體重，自動計算成人/兒科藥物劑量 (mCi)。",
            principle: "<strong>計算邏輯：</strong>成人多採固定劑量或體重調整上限 (70 kg rule)；兒科採 EANM Class A/B/C 體表面積校正模型或 SNMMI 線性公式 (mCi/kg)，計算結果 clamp 在最低劑量與成人上限之間。"
        },
        adminRules: [],
        patientEducation: []
    },
    // --- Admin & QC ---
    Calendar: {
        title: "核醫行事曆 (Calendar)",
        miniClass: { indications: "年度與國定假日。", principle: "員工專用版 | 行政與開診資訊。" },
        adminRules: [
            {
                title: "<svg width='20' height='20' viewBox='0 0 100 100' style='vertical-align: middle; margin-right: 8px;'><rect x='15' y='25' width='70' height='65' rx='8' fill='var(--primary-light)' stroke='var(--text-main)' stroke-width='6'/><rect x='15' y='25' width='70' height='25' fill='var(--secondary-color)' stroke='var(--text-main)' stroke-width='6'/><rect x='30' y='10' width='10' height='15' rx='5' fill='var(--text-main)' stroke='var(--text-main)'/><rect x='60' y='10' width='10' height='15' rx='5' fill='var(--text-main)' stroke='var(--text-main)'/><circle cx='35' cy='65' r='5' fill='var(--text-main)'/><circle cx='50' cy='65' r='5' fill='var(--text-main)'/><circle cx='65' cy='65' r='5' fill='var(--text-main)'/></svg> 月曆視圖 (Calendar View)",
                content: `
                <div id="calendar-app-container">
                    <!-- Controls -->
                    <div class="cal-controls">
                        <h3 id="cal-title" class="cal-month-title">2026 年 1 月</h3>
                        <div class="cal-nav">
                            <button onclick="changeMonth(-1)" class="cal-nav-btn">◀ 上個月</button>
                            <button onclick="changeMonth(0)" class="cal-nav-btn">今日</button>
                            <button onclick="changeMonth(1)" class="cal-nav-btn">下個月 ▶</button>
                        </div>
                    </div>
                    
                    <!-- Month Grid -->
                    <div id="cal-grid" class="cal-grid"></div>

                    <!-- Legend -->
                     <div class="cal-legend" style="margin-top: 16px; display: flex; gap: 16px; font-size: 0.85rem; color: var(--md-text-secondary); align-items: center;">
                        <div class="legend-item" style="display:flex; align-items:center; gap:4px;"><span class="dot status-closed" style="width:10px; height:10px; border-radius:50%; background:var(--md-error);"></span>停診</div>
                        <div class="legend-item" style="display:flex; align-items:center; gap:4px;"><span class="dot status-half" style="width:10px; height:10px; border-radius:50%; background:var(--md-warning);"></span>半日診</div>
                        <div class="legend-item" style="display:flex; align-items:center; gap:4px;"><span class="status-badge" style="background:var(--md-success-bg); color:var(--md-success); padding:2px 8px; border-radius:var(--radius-pill); font-weight:500;">正常</span> 正常開診</div>
                     </div>
                     
                     <!-- Stats Info -->
                     <div class="cal-info-box" style="margin-top: 16px; padding: 16px; background: var(--md-surface-variant); border-radius: var(--radius-sm);">
                        <ul class="doc-list" style="margin-bottom: 0;">
                           <li><strong>年度總休假：</strong>120 天</li>
                           <li><strong>總開診日：</strong>278.5 天</li>
                        </ul>
                        <p class="note" style="margin-top: 8px; font-size: 0.85rem; color: var(--md-text-hint);">點擊日期可查看詳細資訊 (包含補假/彈性放假說明)。</p>
                     </div>
                </div>

                <!-- Detail Modal (Hidden by default) -->
                <div id="cal-modal" class="cal-modal-overlay hidden" onclick="closeCalModal()">
                    <div class="cal-modal-content" onclick="event.stopPropagation()">
                        <div class="modal-header">
                            <h3 id="modal-date">2025-01-01</h3>
                            <button class="close-btn" onclick="closeCalModal()">✕</button>
                        </div>
                        <div id="modal-body" class="modal-body">
                            <!-- Helper Content Injected Here -->
                        </div>
                    </div>
                </div>
                `
            }
        ],
        patientEducation: []
    },

    // --- 📚 核醫小學堂 ---
    NMBasics: {
        title: "核醫原理：深入解析 (Professional Logic)",
        miniClass: {
            indications: "了解核醫功能性造影的獨特價值。",
            principle: "<strong>Tracer Principle (示蹤劑原理)</strong>：利用微量放射性同位素標記在特定生理路徑的藥物上，如同在人體內派入「間諜」，觀察其分佈與代謝。"
        },
        adminRules: [
            {
                title: "<svg width='20' height='20' viewBox='0 0 100 100' style='vertical-align: middle; margin-right: 8px;'><circle cx='50' cy='60' r='30' fill='var(--secondary-color)' stroke='var(--text-main)' stroke-width='6'/><path d='M 40 30 V 10 M 60 30 V 10 M 30 10 H 70' stroke='var(--text-main)' stroke-width='6' stroke-linecap='round'/></svg> 生理代謝 vs 解剖結構",
                content: `
                <div class="concept-card">
                    <p>核醫影像反映的是<strong>「活體生理功能的變化」</strong>，往往發生在解剖結構改變之前。</p>
                    <ul class="doc-list">
                        <li><strong>CT/MRI (Anatomy):</strong> 看到結構的破壞 (如骨折線、腫瘤的大小)。</li>
                        <li><strong>NM (Physiology):</strong> 看到細胞活性的改變 (如骨轉移早期的成骨作用增加、感染處的白血球聚集)。</li>
                    </ul>
                </div>`
            },
            {
                title: "<svg width='20' height='20' viewBox='0 0 100 100' style='vertical-align: middle; margin-right: 8px;'><rect x='10' y='25' width='80' height='50' rx='8' fill='var(--md-primary-container)' stroke='var(--md-primary)' stroke-width='6'/><circle cx='50' cy='50' r='15' fill='var(--md-surface)' stroke='var(--md-primary)' stroke-width='6'/><circle cx='80' cy='15' r='5' fill='var(--md-success)' stroke='var(--md-primary)' stroke-width='4'/></svg> 核醫設備家族",
                content: `
                <div class="explain-box">
                    <h4 style="color: var(--md-primary-hover); margin-bottom: 1rem;">🔹 Gamma Camera (平面造影)</h4>
                    <p>最基本的核醫相機，拍攝<strong>平面影像</strong>（像拍 X 光）。</p>
                    <ul class="doc-list">
                        <li><strong>Collimator (準直儀):</strong> 像濾光柵欄，只允許垂直進入的射線通過，決定影像解析度。</li>
                        <li><strong>Crystal (閃爍晶體):</strong> 通常為 NaI(Tl)，將 Gamma 射線轉換為可見光。</li>
                        <li><strong>PMT (光電倍增管):</strong> 將微弱光訊號放大成電子訊號，經電腦重組為影像。</li>
                    </ul>
                    
                    <h4 style="color: var(--md-primary-hover); margin: 1.5rem 0 1rem;">🔹 SPECT (單光子斷層掃描)</h4>
                    <p>Gamma Camera 繞著病人轉一圈，拍攝多角度影像後重組成<strong>3D 立體影像</strong>，可以看到深度。</p>
                    <p><em style="color:var(--md-text-secondary);">比喻：平面照片 vs 3D 模型。</em></p>
                    
                    <h4 style="color: var(--md-primary-hover); margin: 1.5rem 0 1rem;">🔹 SPECT/CT (融合影像)</h4>
                    <p>一台機器結合 SPECT + CT，<strong>同時</strong>拍攝功能影像與解剖影像，可以精確定位病灶在哪個器官、哪個位置。</p>
                    <p><em style="color:var(--md-text-secondary);">比喻：Google Maps 的衛星圖 + 街景的疊加。</em></p>
                    
                    <h4 style="color: var(--md-primary-hover); margin: 1.5rem 0 1rem;">🔹 PET/CT (正子斷層掃描)</h4>
                    <p>使用特殊的<strong>正子同位素</strong> (如 F-18)，當正子遇到電子會產生<strong>兩道反向的 511 keV 光子</strong>，同時偵測兩側光子來定位，解析度比 SPECT 更高。</p>
                    <p>主要用於<strong>癌症分期與追蹤</strong>，因為腫瘤細胞代謝旺盛會大量攝取 FDG（類葡萄糖）。</p>
                </div>`
            },
            {
                title: "<svg width='20' height='20' viewBox='0 0 100 100' style='vertical-align: middle; margin-right: 8px;'><circle cx='50' cy='50' r='40' fill='var(--md-warning-bg)' stroke='var(--md-warning)' stroke-width='6'/><path d='M 50 50 L 50 10 A 40 40 0 0 1 84.6 30 Z' fill='var(--md-warning)'/><path d='M 50 50 L 15.4 70 A 40 40 0 0 1 15.4 30 Z' fill='var(--md-warning)'/><path d='M 50 50 L 84.6 70 A 40 40 0 0 1 50 90 Z' fill='var(--md-warning)'/><circle cx='50' cy='50' r='10' fill='var(--md-warning-bg)' stroke='var(--md-warning)' stroke-width='4'/></svg> 輻射劑量對照表 (有效劑量)",
                content: `
                <p style="margin-bottom: 1rem;">資料來源：<strong>ICRP Publication 128</strong> (國際放射防護委員會) 與 <strong>美國放射學會 (ACR)</strong></p>
                <table class='md-table'>
                    <thead>
                        <tr><th>檢查項目</th><th>有效劑量 (mSv)</th><th>相當於背景輻射</th></tr>
                    </thead>
                    <tbody>
                        <tr><td colspan="3" style="background: var(--md-surface-variant); font-weight: 700; text-align: center;">X-ray / CT</td></tr>
                        <tr><td>胸部 X 光</td><td>0.02</td><td>3 天</td></tr>
                        <tr><td>乳房攝影 (Mammography)</td><td>0.4</td><td>2 個月</td></tr>
                        <tr><td>胸部 CT</td><td>7</td><td>2.3 年</td></tr>
                        <tr><td>腹部 CT</td><td>10</td><td>3.3 年</td></tr>
                        <tr><td>全身 CT</td><td>15-20</td><td>5-6 年</td></tr>
                        
                        <tr><td colspan="3" style="background: var(--md-surface-variant); font-weight: 700; text-align: center;">核醫檢查</td></tr>
                        <tr><td>骨骼掃描 (Bone Scan)</td><td>4-6</td><td>1.5-2 年</td></tr>
                        <tr><td>心肌灌注 (MPI)</td><td>9-12</td><td>3-4 年</td></tr>
                        <tr><td>甲狀腺掃描 (Tc-99m)</td><td>1-2</td><td>4-8 個月</td></tr>
                        <tr><td>腎臟掃描 (DMSA/DTPA)</td><td>1-3</td><td>4-12 個月</td></tr>
                        <tr><td>FDG PET/CT (全身)</td><td>14-20</td><td>5-7 年</td></tr>
                        <tr><td>腦部灌流 (Brain SPECT)</td><td>5-7</td><td>2 年</td></tr>
                        
                        <tr><td colspan="3" style="background: var(--md-primary-container); color: var(--md-primary-hover); text-align:center;"><strong>參考值：</strong>台灣天然背景輻射約 <strong>3 mSv/年</strong></td></tr>
                    </tbody>
                </table>
                <p class="note" style="margin-top: 1rem; font-size: 0.95rem; color: var(--md-text-secondary);">
                    💡 <strong>重點：</strong>單次核醫檢查的輻射劑量通常與 1-2 次 CT 相當，遠低於會造成確定性效應的劑量 (>100 mSv)。
                </p>`
            }
        ],
        patientEducation: []
    },

    PatientQA: {
        title: "常見 Q&A 話術 (一目了然)",
        miniClass: {
            indications: "建立專業且溫暖的溝通。",
            principle: "直接閱讀，簡單明瞭。"
        },
        adminRules: [
            {
                title: "<svg width='20' height='20' viewBox='0 0 100 100' style='vertical-align: middle; margin-right: 8px;'><path d='M 10 50 C 10 20, 90 20, 90 50 C 90 80, 50 90, 30 90 L 10 100 L 20 75 C 10 65, 10 55, 10 50 Z' fill='var(--md-primary-container)' stroke='var(--md-primary)' stroke-width='6' stroke-linejoin='round'/><circle cx='35' cy='50' r='5' fill='var(--md-primary)'/><circle cx='50' cy='50' r='5' fill='var(--md-primary)'/><circle cx='65' cy='50' r='5' fill='var(--md-primary)'/></svg> 完整話術參考",
                content: `
                <div class="qa-simple">
                    <div class="qa-row">
                        <div class="qa-num">Q1</div>
                        <div class="qa-content">
                            <div class="qa-question">打這個藥會有輻射嗎？對身體有沒有害？</div>
                            <div class="qa-answer">
                                <p><strong>背景：</strong>診斷用劑量極低 (約等於做幾次 CT)，半衰期短。</p>
                                <p><strong>話術：</strong>「阿姨/大哥放心，我們用的藥量非常微量，停留時間很短。您回家後<strong>多喝水、多上廁所</strong>，殘留的藥物很快就會排掉，對身體沒有傷害的。」</p>
                            </div>
                        </div>
                    </div>

                    <div class="qa-row">
                        <div class="qa-num">Q2</div>
                        <div class="qa-content">
                            <div class="qa-question">打顯影劑會不會過敏？我做 CT 有過敏過！</div>
                            <div class="qa-answer">
                                <p><strong>背景：</strong>核醫用的是「同位素」，不是 CT 的「含碘顯影劑」，兩者完全不同。</p>
                                <p><strong>話術：</strong>「我們用的藥跟電腦斷層的顯影劑<strong>完全不一樣</strong>喔！它幾乎不會引起過敏，非常溫和。不過為了安全，如果您覺得皮膚癢癢的，隨時跟我們說。」</p>
                            </div>
                        </div>
                    </div>

                    <div class="qa-row">
                        <div class="qa-num">Q3</div>
                        <div class="qa-content">
                            <div class="qa-question">為什麼別科照相 10 分鐘，你們要等 3-4 小時？</div>
                            <div class="qa-answer">
                                <p><strong>背景：</strong>藥物需要時間參與生理代謝（如骨頭吸收鈣、心肌吸收血流）。</p>
                                <p><strong>話術：</strong>「這就是我們檢查特別的地方！這個藥需要時間讓您的器官『吃進去』，就像種樹澆水要等土吸收一樣。現在馬上照是看不到東西的，<strong>等待是為了讓影像更清楚</strong>，這段時間您可以輕鬆休息一下。」</p>
                            </div>
                        </div>
                    </div>

                    <div class="qa-row">
                        <div class="qa-num">Q4</div>
                        <div class="qa-content">
                            <div class="qa-question">這是什麼檢查？</div>
                            <div class="qa-answer">
                                <p><strong>背景：</strong>病人常常搞不清楚自己要做什麼檢查，尤其核醫名稱複雜。</p>
                                <p><strong>話術：</strong>「您今天要做的是<strong>[檢查名稱]</strong>。簡單來說，這個檢查是用來看您的<strong>[器官/目的]</strong>運作正不正常。醫師會根據影像來判斷有沒有問題。如果您有拿到檢查單，上面也會寫檢查的名稱。」</p>
                                <p><small>💡 <em>小提示：依據實際檢查項目填入，例如「骨骼掃描，用來看骨頭有沒有發炎或轉移」。</em></small></p>
                            </div>
                        </div>
                    </div>

                    <div class="qa-row">
                        <div class="qa-num">Q5</div>
                        <div class="qa-content">
                            <div class="qa-question">我有糖尿病可以做嗎？</div>
                            <div class="qa-answer">
                                <p><strong>背景：</strong>一般檢查沒差。唯獨 <strong>FDG PET</strong> 會受高血糖競爭影響，需控制血糖 < 150-200 mg/dL。</p>
                                <p><strong>話術：</strong>「大部分檢查都沒有影響。如果您是做 <strong>正子掃描 (PET)</strong>，因為我們的藥水有葡萄糖成分，這就像是請您的細胞吃糖果，如果血糖太高，細胞就吃不下了，影像會看不清楚。所以才需要您配合空腹和控制血糖。」</p>
                            </div>
                        </div>
                    </div>
                </div>`
            }
        ],
        patientEducation: []
    },

    EmergencyCart: {
        title: "急救車管理 (Emergency Cart)",
        miniClass: { indications: "", principle: "" },
        adminRules: [
            { title: "每日任務", content: "<ul class='doc-list checklist'><li>核對號碼鎖 (Lock No.) 相符</li><li>填寫每日檢查紀錄表</li></ul>" },
            { title: "盤點排程", content: "<div class='inventory-grid'><div class='inventory-card' style='background:var(--bg-card); border-color:var(--primary-color); color:var(--text-main);'><div class='inventory-months'>3月 / 9月</div><div class='inventory-type'>單位自行盤點 (Self Check)</div></div><div class='inventory-card' style='background:var(--primary-bg); border-color:var(--primary-color);'><div class='inventory-months'>6月 / 12月</div><div class='inventory-type'>聯同藥劑科盤點 (Joint Check)</div></div></div>" },
            { title: "注意", content: "<span class='alert-text'>檢查效期：即期品需提早更換！</span>" }
        ],
        patientEducation: []
    },


    // --- PET Center ---
    PET: {
        title: "FDG PET/CT",
        miniClass: {
            indications: "癌症分期 (Staging)、療效評估 (Response)、復發偵測 (Restaging)。常見於乳癌、淋巴癌、大腸直腸癌、肺癌、食道癌、頭頸癌。",
            principle: "<strong>Warburg Effect</strong>：腫瘤細胞利用糖解作用 (Glycolysis) 的速率遠高於正常細胞。FDG 為葡萄糖類似物，會被細胞以此機制攝取並「卡」在細胞內 (Metabolic Trapping)，藉此成像。"
        },
        timeArchitecture: {
            steps: [
                { label: "靜脈注射", value: "FDG" },
                { label: "前置等待 (靜躺)", value: "60 分鐘" },
                { label: "上機攝影", value: "20-30 分鐘" }
            ],
            note: "⚠️ 若醫師評估需照「延遲影像 (Delayed Scan)」，需第一次照完後再等待 1~2 小時 才上機。"
        },
        adminRules: [
            { title: "每日截止", content: "<span class='alert-text'>15:30 前完成訂藥 & 電話通知隔日病人。</span>" },
            { title: "進房時間", content: "病人於 <strong>打藥前 15 分鐘</strong> 再進入注射室躺好 (不須太早進去)。" },
            {
                title: "顯影劑",
                content: `
                <ul class='doc-list'>
                    <li><strong>泡製：</strong> 1 劑泡 500cc 水。</li>
                    <li><strong>Cr 過高：</strong> <span class='alert-text'>顯影劑改為「喝水」</span> (並修改給藥紀錄單)</li>
                </ul>`
            },
            { title: "NG管病人", content: "請家屬自備 <strong>灌食空針</strong>。" },
            { title: "⚠️ 淋巴癌 (Lymphoma)", content: "<div class='lymphoma-alert'><strong>如為淋巴癌病人，請務必在排程表上註記！</strong></div>" },
            { title: "排檢必問", content: "<ul class='doc-list checklist'><li>近2週有無做過 <strong>鋇劑</strong> 檢查？</li><li>可否平躺 20-30 分鐘？</li></ul>" },
            { title: "藥物劑量 (FDG Rule)", content: "<ul class='doc-list'><li>標準上限：<strong>15 mCi</strong></li><li>體重 > 80kg：<span class='alert-text'>排程表用紅筆標示</span> (需調整劑量)</li><li>體重 &lt; 40kg：需請示主任 (通常 7 mCi)</li></ul>" }
        ],
        patientEducation: [
            { title: "檢查流程", content: "打藥後需閉眼、靜躺於微光房間，避免走動、說話。" },
            { title: "衣物準備", content: "檢查時必須卸除身上所有金屬物品。" }
        ]
    },

    POSLUMA: {
        title: "攝護腺癌 PSMA PET (POSLUMA)",
        miniClass: {
            indications: "攝護腺癌分期、生化復發 (Biochemical recurrence) 偵測。",
            principle: "<strong>PSMA Targeting</strong>：F-18 Flotufolastat (POSLUMA) 會專一性結合攝護腺癌細胞表面的 PSMA (Prostate-Specific Membrane Antigen)，即使是微小淋巴轉移也能清晰成像。"
        },
        timeArchitecture: {
            steps: [
                { label: "靜脈注射", value: "POSLUMA" },
                { label: "等待", value: "60 分鐘" },
                { label: "上機攝影", value: "約 20 分鐘" }
            ],
            note: "相較於傳統骨骼掃描，PSMA PET 對早期骨轉移與淋巴轉移的偵測率顯著更高。"
        },
        adminRules: [
            { title: "水分補充", content: "<span class='alert-text'>注射前與等待期間需補充 500cc 水分 (若無禁忌)。</span>" },
            { title: "排尿", content: "上機前務必排空膀胱，以減少膀胱內尿液放射性干擾。" }
        ],
        patientEducation: [
            { title: "無須禁食", content: "此檢查不需禁食，可正常用餐。" },
            { title: "喝水", content: "請配合多喝水，有助於影像清晰。" }
        ]
    },

    // --- Endocrine ---
    Thyroid: {
        title: "甲狀腺掃描 (Thyroid)",
        miniClass: { indications: "甲狀腺機能亢進 (Graves' disease)、甲狀腺結節功能評估、異位性甲狀腺。", principle: "<strong>主動運輸 (Active Transport)</strong>：利用甲狀腺濾泡細胞上的鈉碘幫浦 (Na+/I- Symporter, NIS)，將類似碘離子的 Tc-99m Pertechnetate 攝取入細胞內。" },
        timeArchitecture: {
            steps: [
                { label: "靜脈注射", value: "Tc-99m" },
                { label: "等待", value: "15-20 分鐘" },
                { label: "上機攝影", value: "約 15 分鐘" }
            ]
        },
        adminRules: [{ title: "排程", content: "通常隨到隨做。" }],
        patientEducation: [{ title: "無須禁食", content: "避免近期服用含碘食物/藥物。" }]
    },
    Parathyroid: {
        title: "副甲狀腺掃描 (Para)",
        miniClass: { indications: "原發性或次發性副甲狀腺機能亢進 (Hyperparathyroidism)，定位副甲狀腺腺瘤 (Adenoma)。", principle: "<strong>雙相清洗 (Dual Phase Washout)</strong>：Tc-99m MIBI 會同時被甲狀腺與副甲狀腺攝取，但甲狀腺清除速度較快。早期相 (Early) 兩者皆亮，延遲相 (Delayed) 僅保留在功能亢進的副甲狀腺組織中。" },
        timeArchitecture: {
            steps: [
                { label: "Phase 1", value: "10 分" },
                { label: "Phase 2", value: "2 小時" },
                { label: "Phase 3", value: "4 小時" }
            ],
            note: "全程約 4.5 小時。"
        },
        adminRules: [
            { title: "固定時段", content: "<strong>10:00</strong>" },

        ],
        patientEducation: [{ title: "預留時間", content: "需多次造影，請預留一整天。" }]
    },
    NP59: {
        title: "腎上腺皮質掃描 (NP-59)",
        miniClass: { indications: "庫興氏症候群 (Cushing's)、康氏症 (Conn's)、腎上腺偶發瘤 (Incidentaloma) 功能評估。", principle: "<strong>膽固醇合成前驅物</strong>：NP-59 為膽固醇類似物，會被腎上腺皮質攝取作為合成激素的原料。依攝取型態可區分功能性腫瘤或增生。" },
        timeArchitecture: {
            steps: [
                { label: "注射日", value: "Day 0" },
                { label: "掃描", value: "Day 3-5 (至 Day 7)" }
            ]
        },
        adminRules: [

            { title: "前置用藥", content: "服用 Lugol's Solution (SSKI) 保護甲狀腺。<ul class='doc-list'><li>檢查前 2 天開始吃</li><li>共服用 7-10 天</li></ul>" }
        ],
        patientEducation: [{ title: "時程", content: "需多次往返醫院，請依指示時間報到。" }]
    },
    I131: {
        title: "I-131 治療 (Smart Scheduler)",
        miniClass: { indications: "分化型甲狀腺癌 (DTC) 術後殘餘組織消融 (Remnant Ablation) 或轉移病灶治療。", principle: "<strong>Beta 射線破壞</strong>：I-131 同時釋放 Beta 射線 (治療，射程短破壞力強) 與 Gamma 射線 (診斷)。甲狀腺細胞與癌細胞會主動攝取碘，進而被 Beta 射線破壞。" },
        timeArchitecture: null,
        adminRules: [
            { title: "嚴格規範", content: "<div class='hard-rule-box'><div class='hard-rule-header'>⚠️ 排程核心規定 (Hard Rules)</div><ul><li><strong>入院日：</strong>僅限週二、週五</li><li><strong>床位：</strong>每週上限 4 人</li><li><strong>前置：</strong>需 3 週前預約</li></ul></div>" },
            { title: "禁忌", content: "<span class='alert-text'>懷孕絕對不可執行 (需驗孕)！</span>" }
        ],
        patientEducation: [
            { title: "低碘飲食級別", content: "共 4 週準備：<br>• 前 2 週：低碘飲食<br>• <strong>後 2 週：極低碘飲食</strong>" },
            { title: "隔離", content: "需住院隔離至輻射劑量符合出院標準。" }
        ]
    },
    Ra223: {
        title: "Ra-223 攝護腺癌治療 (Xofigo)",
        miniClass: {
            indications: "去勢抗性攝護腺癌 (CRPC) 合併骨轉移 (無內臟轉移者)。",
            principle: "<strong>Alpha 粒子導彈</strong>：Ra-223 化學性質擬態「鈣離子」，會被骨轉移病灶大量攝取。其釋放的 Alpha 粒子能量極高但射程極短 (<10個細胞)，能精準殺死癌細胞且不傷及周圍正常骨髓。"
        },
        timeArchitecture: {
            steps: [
                { label: "靜脈注射", value: "慢推 1 分鐘" },
                { label: "觀察", value: "無須隔離" }
            ],
            note: "療程為每 4 週注射一次，共 6 次。"
        },
        adminRules: [
            { title: "防護特性", content: "Alpha 射線這張紙就能擋住，體外輻射極低，<strong>無須隔離</strong>，做完即可回家。" },
            { title: "排泄物處理", content: "主要經由腸道 (糞便) 排泄。沖馬桶時請蓋上馬桶蓋沖兩次，手部清潔要徹底。" }
        ],
        patientEducation: [
            { title: "副作用", content: "常見輕微腹瀉、噁心，對骨髓抑制較輕微。" },
            { title: "居家防護", content: "如廁衛生需特別注意 (避免糞便沾染)。" }
        ]
    },
    I131WBS: {
        title: "I-131 全身掃描 (WBS)",
        miniClass: { indications: "分化型甲狀腺癌 (DTC) 術後追蹤，偵測是否有遠端轉移或局部復發。", principle: "<strong>全身偵測</strong>：利用 I-131 會被甲狀腺癌細胞攝取的特性，進行全身掃描以發現轉移病灶 (如肺、骨轉移)。" },
        timeArchitecture: {
            steps: [{ label: "服藥日", value: "口服" }, { label: "掃描日", value: "第 7 天" }]
        },
        adminRules: [{ title: "排程", content: "需安排兩次：服藥日 + 掃描日。" }],
        patientEducation: [{ title: "低碘飲食", content: "檢查前需配合低碘飲食 2-4 週。" }]
    },
    MIBG: {
        title: "腎上腺髓質掃描 (MIBG)",
        miniClass: { indications: "嗜鉻細胞瘤 (Pheochromocytoma)、神經母細胞瘤 (Neuroblastoma)。", principle: "<strong>類腎上腺素 (Norepinephrine Analog)</strong>：MIBG 結構類似腎上腺素，會被腎上腺髓質及交感神經末梢的儲存顆粒攝取並儲存。" },
        timeArchitecture: {
            steps: [{ label: "注射後", value: "等待 24-48hr" }, { label: "掃描", value: "30-40 分" }]
        },
        adminRules: [{ title: "前置", content: "確認病人已服用 Lugol's solution。" }],
        patientEducation: [{ title: "甲狀腺保護", content: "<span class='alert-text'>口服 Lugol's solution 共 7 天 (前2天開始吃)。</span>" }]
    },

    // --- Cardiac / Lymph / Circulation ---
    MPI_Tl201: {
        title: "心肌灌流掃描 - Thallium-201",
        miniClass: {
            indications: "冠狀動脈心臟病 (CAD) 診斷、<strong>存活心肌 (Viability) 評估</strong>、術前心臟風險評估。",
            principle: "<strong>Na+/K+-ATPase 主動運輸</strong>：Tl-201 結構類似鉀離子，會被具有正常細胞膜功能的心肌細胞主動攝取。缺血心肌在壓力下攝取減少，但經過數小時「再分佈 (Redistribution)」後可恢復，代表仍有存活心肌；梗塞心肌則持續缺損。<br><strong>參考：</strong>ASNC Guidelines (2018)。"
        },
        timeArchitecture: {
            steps: [
                { label: "💉 壓力相 (Stress)", value: "打 Persantin或跑步" },
                { label: "📷 壓力影像", value: "約15-20分" },
                { label: "⏳ 再分佈 (Redistribution)", value: "等待 3-4 小時" },
                { label: "📷 休息影像", value: "約20-25分" }
            ],
            note: "Tl-201 半衰期長 (73hr)，可利用再分佈現象評估存活心肌。"
        },
        adminRules: [

            { title: "優點", content: "可評估<strong>存活心肌 (Viability)</strong>，適合冠狀動脈繞道手術 (CABG) 前評估。" },
            { title: "缺點", content: "影像品質較 Tc-99m 差 (低能量)、輻射劑量較高。" },
            { title: "每日任務", content: "<span class='alert-text'>15:30 聯絡明日 MPI 病人，提醒準時報到。</span>" },
            { title: "詢問體重", content: "務必詢問病人體重 (計算藥量)。" },
            { title: "運動測試", content: "若開單為 Exercise (跑步機)，務必評估<strong>跌倒風險</strong>。" }
        ],
        patientEducation: [
            { title: "禁食咖啡因", content: "<span class='alert-text'>檢查前 24 小時禁止咖啡、茶、可樂、巧克力。</span>" },
            { title: "時間", content: "全程約需 <strong>4-5 小時</strong>，請預留時間。" },
            { title: "藥物反應", content: "血管擴張劑可能引起短暫胸悶、臉紅、頭暈，數分鐘內消退。" }
        ]
    },
    MPI_Tc99m: {
        title: "心肌灌流掃描 - Tc-99m Sestamibi",
        miniClass: {
            indications: "冠狀動脈心臟病 (CAD) 診斷、心肌梗塞後評估、術前風險評估。本院常規使用。",
            principle: "<strong>粒線體膜電位</strong>：Tc-99m Sestamibi 被正常心肌細胞的粒線體攝取並滯留。<strong>無明顯再分佈</strong>，需分別注射壓力相與休息相藥物來比較。<br><strong>參考：</strong>ASNC Guidelines (2018)。"
        },
        timeArchitecture: {
            steps: [
                { label: "💉 休息相 (Rest)", value: "低劑量 8-10 mCi" },
                { label: "🍳 高脂餐", value: "米漿/茶葉蛋" },
                { label: "📷 休息影像", value: "15-20 分" },
                { label: "💉 壓力相 (Stress)", value: "高劑量 24-30 mCi" },
                { label: "🍳 高脂餐", value: "再吃一次" },
                { label: "📷 壓力影像", value: "15-20 分" }
            ],
            note: "⚠️ 本院採用 <strong>1-Day Protocol (先 Rest 後 Stress)</strong>。全程約 4-5 小時。"
        },
        adminRules: [

            { title: "每日任務", content: "<span class='alert-text'>15:30 聯絡明日 MPI 病人，提醒準時報到。</span>" },
            { title: "詢問體重", content: "務必詢問病人體重 (計算藥量)。" },
            { title: "運動測試", content: "若開單為 Exercise (跑步機)，務必評估<strong>跌倒風險</strong>。" }
        ],
        patientEducation: [
            {
                title: "🍳 病人衛教：高脂餐的目的",
                content: `
                <div class="education-box">
                    <p><strong>為什麼要吃米漿/茶葉蛋？</strong></p>
                    <p>Tc-99m Sestamibi 會<strong>暫時停留在肝臟與膽囊</strong>。進食高脂肪食物可刺激膽囊收縮，將藥物排入腸道，<span class='alert-text'>減少肝臟放射性對心肌影像的干擾</span>，讓影像更清晰。</p>
                    <p><em>如果病人不吃，下壁心肌可能被肝臟遮蔽，造成假陽性。</em></p>
                </div>
                `
            },
            { title: "禁食咖啡因", content: "<span class='alert-text'>檢查前 24 小時禁止咖啡、茶、可樂、巧克力 (含咖啡因食物)。</span> 咖啡因會拮抗 Adenosine/Regadenoson 的血管擴張作用。" },
            { title: "藥物反應", content: "血管擴張劑 (Regadenoson/Adenosine) 可能引起短暫胸悶、臉紅、頭暈、噁心，通常數分鐘內消退。" }
        ]
    },
    MUGA: {
        title: "心室功能檢查 (MUGA)",
        miniClass: { indications: "評估左心室射出分率 (LVEF)，常見於化療藥物 (如 Doxorubicin) 使用前後的心臟毒性監測。", principle: "<strong>血池平衡 (Equilibrium Blood Pool)</strong>：先用 Pyrophosphate (PYP) 活化紅血球，再打 Tc-99m 進行體內標記。利用心電圖閘控 (ECG Gating) 技術，計算心臟收縮與舒張時的放射性計數變化來求得 LVEF。" },
        timeArchitecture: {
            steps: [
                { label: "標記紅血球", value: "PYP + Tc99m" },
                { label: "上機攝影", value: "約 20 分鐘" }
            ]
        },
        adminRules: [{ title: "排程", content: "常規排程。需確認病人導管位置 (Port-A, CVP) 是否暢通，最好打周邊血管。" }],
        patientEducation: [{ title: "無須禁食", content: "可正常飲食。" }]
    },
    Venography: {
        title: "放射性核種靜脈攝影 (Radionuclide Venography)",
        miniClass: { indications: "評估深部靜脈血栓 (DVT)、靜脈瓣膜功能不全。", principle: "<strong>靜脈回流路徑</strong>：將 Tc-99m MAA 打入足背靜脈，模擬靜脈血回流至心臟的過程。若有血栓阻塞，可見側枝循環 (Collateral circulation) 或流動中斷。" },
        timeArchitecture: { steps: [{ label: "注射並攝影", value: "動態流程" }] },
        adminRules: [{ title: "準備", content: "需準備兩條止血帶 (Tourniquet)。" }],
        patientEducation: [{ title: "過程", content: "會在腳上打針，由下往上照。" }]
    },
    Lymphedema: {
        title: "淋巴水腫攝影 (Lymphedema)",
        miniClass: { indications: "肢體淋巴水腫 (Lymphedema)、鑑別淋巴阻塞或靜脈水腫。", principle: "<strong>組織間隙引流</strong>：將極小顆粒的同位素打入皮下組織間隙，觀察其是否能順利進入微淋巴管並回流至淋巴結。阻塞時可見真皮逆流 (Dermal backflow) 現象。" },
        timeArchitecture: { steps: [{ label: "注射", value: "皮下" }, { label: "攝影", value: "動態 + 延遲 (1-2hr)" }] },
        adminRules: [{ title: "時間", content: "需較長造影時間。" }],
        patientEducation: [{ title: "疼痛", content: "指間注射較痛，請忍耐一下。" }]
    },
    SLN: {
        title: "前哨淋巴結造影 (Sentinel Lymph Node Mapping)",
        miniClass: { indications: "乳癌、黑色素瘤手術前，定位第一顆淋巴結 (前哨淋巴結)。", principle: "<strong>淋巴引流第一站</strong>：腫瘤細胞若發生淋巴轉移，會優先到達前哨淋巴結。術前定位並在術中取出化驗，若無轉移則可保留其餘淋巴結，減少術後水腫副作用。" },
        timeArchitecture: { steps: [{ label: "注射", value: "皮下" }, { label: "按摩/攝影", value: "約 30 分" }] },
        adminRules: [

            { title: "時機", content: "通常安排在手術前執行。" }
        ],
        patientEducation: [{ title: "標記", content: "皮膚上會畫記號，請勿洗掉。" }]
    },

    // --- GI System ---
    Gastric: {
        title: "胃排空掃描 (Gastric)",
        miniClass: { indications: "糖尿病胃輕癱 (Gastroparesis)、腸胃道蠕動異常、不明原因噁心嘔吐。", principle: "<strong>雙相排空 (Solid/Liquid Phase)</strong>：利用 Tc-99m SC 標記的固體食物 (如煎蛋土司)，定量測量胃部在一系列時間點將食物排入十二指腸的百分比 (T1/2)。" },
        timeArchitecture: { steps: [{ label: "吃試餐", value: "Tc-99m SC" }, { label: "攝影", value: "每小時照1次 (共4hr)" }] },
        adminRules: [

            { title: "準備", content: "土司 2 片 + 生雞蛋 1 顆 + 柳橙汁。" }
        ],
        patientEducation: [
            { title: "禁食", content: "<span class='alert-text'>禁食 8 小時以上。</span>" },
            { title: "停藥", content: "停用促進/抑制腸胃蠕動藥物。" }
        ]
    },
    GIBleed: {
        title: "腸胃道出血 (GI Bleed)",
        miniClass: { indications: "下消化道出血定位 (Lower GI Bleeding)、梅克爾憩室 (Meckel's Diverticulum)。", principle: "<strong>溢漏偵測</strong>：標記病人的紅血球 (Tc-99m RBC)，當血管有破洞出血時，標記的紅血球會隨血液流出血管外並聚集在腸道內，形成亮點。" },
        timeArchitecture: { steps: [{ label: "PYP", value: "30分" }, { label: "Tc99m", value: "動態攝影" }] },
        adminRules: [
            { title: "兩階段", content: "PYP -> 等30分 -> Tc-99m。" },
            { title: "醫師確認", content: "<ul class='doc-list checklist'><li>向醫師確認：病人是否需禁食？</li></ul>" }
        ],
        patientEducation: [{ title: "配合", content: "可能需長時間造影 (甚至 24hr)。" }]
    },
    Liver: {
        title: "肝脾臟掃描 (Liver/Spleen)",
        miniClass: { indications: "慢性肝炎、肝硬化、脾臟腫大、脾臟外傷、副脾 (Accessory spleen) 定位。", principle: "<strong>網狀內皮系統吞噬 (Phagocytosis)</strong>：Tc-99m Phytate/Sulfur Colloid 會被肝臟的 Kupffer cells 及脾臟的網狀內皮細胞吞噬。肝硬化時肝攝取減少，反而脾臟與骨髓攝取增加 (Colloid shift)。" },
        timeArchitecture: { steps: [{ label: "靜脈注射", value: "Tc-99m" }, { label: "等待", value: "15-20分" }, { label: "攝影", value: "20-30分" }] },
        adminRules: [{ title: "排程", content: "常規。" }],
        patientEducation: [{ title: "無須禁食", content: "可正常飲食。" }]
    },
    Biliary: {
        title: "肝膽道掃描 (Hepatobiliary Scintigraphy / HIDA)",
        miniClass: { indications: "急性膽囊炎 (Acute Cholecystitis)、膽道阻塞、嬰兒膽道閉鎖 (Biliary Atresia)。", principle: "<strong>肝細胞排泄</strong>：類似膽紅素代謝路徑，藥物被肝細胞攝取後排入膽管，最後進入膽囊與十二指腸。若膽囊一直未顯影，暗示膽囊管 (Cystic duct) 阻塞 (急性膽囊炎)。" },
        timeArchitecture: { steps: [{ label: "靜脈注射", value: "Tc-99m DISIDA" }, { label: "動態攝影", value: "60 分鐘" }, { label: "必要時", value: "延遲至 4hr" }] },
        adminRules: [{ title: "小兒", content: "膽道閉鎖嬰兒需服用 Phenobarbital。" }],
        patientEducation: [{ title: "禁食", content: "建議空腹 (至少 4hr) 以利膽囊擴張，由醫師決定。" }]
    },
    Salivary: {
        title: "唾液腺閃爍攝影 (Salivary Gland Scintigraphy)",
        miniClass: { indications: "乾燥症 (Sjogren's syndrome)、口乾症、唾液腺管阻塞。", principle: "<strong>分泌與排泄</strong>：Tc-99m Pertechnetate 會被唾液腺體攝取 (Concentration Phase)。給予酸刺激 (Lemon Juice) 後，正常腺體會快速將唾液排出 (Excretion Phase)，藉此評估功能。" },
        timeArchitecture: {
            steps: [
                { label: "動態攝影", value: "注射 TC-99m" },
                { label: "給予刺激", value: "含酸梅 (Lemon)" },
                { label: "繼續攝影", value: "15 分週" }
            ],
            note: "檢查前不可先吃酸梅！"
        },
        adminRules: [
            { title: "固定時段", content: "<strong>14:20</strong> (當日第1位) / <strong>15:00</strong> (當日第2位)" }
        ],
        patientEducation: [
            { title: "自備物品", content: "<span class='alert-text'>請自備「一包無籽酸梅」與一瓶水。</span>" },
            { title: "流程", content: "剛開始不要含酸梅，聽到指示後再含入。" }
        ]
    },

    // --- Bone / Renal / GU ---
    Bone: {
        title: "全身骨骼掃描 (Bone)",
        miniClass: { indications: "癌症骨轉移、骨髓炎 (Osteomyelitis)、壓力性骨折、人工關節鬆脫。", principle: "<strong>化學吸附 (Chemisorption)</strong>：Tc-99m MDP 會與骨骼的氫氧基磷灰石 (Hydroxyapatite) 晶體結合。成骨作用 (Osteoblastic activity) 越強或血流越豐富的地方，攝取越高 (Hot spot)。" },
        timeArchitecture: { steps: [{ label: "靜脈注射", value: "Tc-99m MDP" }, { label: "等待", value: "2-4 小時" }, { label: "攝影", value: "20-30 分" }] },
        adminRules: [{ title: "等待", content: "可外出用餐。" }],
        patientEducation: [{ title: "多喝水", content: "打藥後大量喝水排尿，減少膀胱輻射劑量並提高影像清晰度。" }]
    },
    DMSA: {
        title: "腎皮質掃描 (DMSA)",
        miniClass: { indications: "急性腎盂腎炎 (Acute Pyelonephritis)、腎結痂 (Scarring)、分腎功能 (Split Renal Function)。", principle: "<strong>腎皮質固定</strong>：Tc-99m DMSA 會結合在腎小管細胞 (Proximal Tubules)，長時間停留。發炎或結痂處因細胞受損無法攝取，呈現缺損 (Cold defect)。" },
        timeArchitecture: { steps: [{ label: "靜脈注射", value: "Tc-99m DMSA" }, { label: "等待", value: "2-3 小時" }, { label: "SPECT", value: "20-30 分" }] },
        adminRules: [{ title: "鎮靜", content: "幼兒可能需要。" }],
        patientEducation: [{ title: "無須禁食", content: "家長請安撫小孩。" }]
    },
    DTPA: {
        title: "腎利尿掃描 (DTPA)",
        miniClass: { indications: "評估腎絲球過濾率 (GFR)、鑑別水腎 (Hydronephrosis) 為阻塞性或功能性。", principle: "<strong>過濾與排泄</strong>：Tc-99m DTPA 經由腎絲球過濾 (Glomerular Filtration) 排出。配合利尿劑 (Lasix)，可區分積水是因為「塞住流不掉」還是單純「水庫太大但有在流」。" },
        timeArchitecture: {
            steps: [
                { label: "動態攝影", value: "注射 DTPA" },
                { label: "中途", value: "打利尿劑 (Lasix)" }
            ]
        },
        adminRules: [
            { title: "固定時段", content: "<strong>下午 14:30</strong>" }
        ],
        patientEducation: [{ title: "喝水", content: "檢查前 30 分鐘喝水 300-500cc。" }]
    },
    MAG3: {
        title: "腎功能掃描 (MAG3)",
        miniClass: {
            indications: "評估腎小管分泌功能、有效腎血漿流量 (ERPF)、腎臟阻塞性病變鑑別。",
            principle: "<strong>腎小管分泌</strong>：Tc-99m MAG3 主要經由近曲小管分泌 (Tubular Secretion) 排出，相較於 DTPA 更能反應腎臟 tubular function，特別適合腎功能較差的病人。"
        },
        timeArchitecture: {
            steps: [
                { label: "靜脈注射", value: "Tc-99m MAG3" },
                { label: "動態攝影", value: "30-40 分鐘" },
                { label: "中途", value: "打利尿劑 (Lasix)" }
            ],
            note: "比 DTPA 對低腎功能病人診斷效果更好。"
        },
        adminRules: [
            { title: "適應症差異", content: "MAG3 適合 <strong>腎功能較差</strong> 或 <strong>小兒</strong> 病人；DTPA 適合腎功能正常者評估 GFR。" }
        ],
        patientEducation: [{ title: "喝水", content: "檢查前 30 分鐘喝水 300-500cc。" }]
    },
    Scrotal: {
        title: "陰囊掃描 (Scrotal)",
        miniClass: { indications: "鑑別急性睪丸扭轉 (Torsion) 與急性附睪炎 (Epididymitis)。", principle: "<strong>血流灌注</strong>：動脈期觀察血流。扭轉時血流阻斷 (Cold)；發炎時血流增加 (Hot)。這是核醫少數需要「急做」的檢查。" },
        timeArchitecture: { steps: [{ label: "急診", value: "隨到隨做" }, { label: "攝影", value: "約 20 分" }] },
        adminRules: [{ title: "緊急", content: "需優先處理 (Torsion 黃金時間)。" }],
        patientEducation: [{ title: "配合", content: "躺平不動。" }]
    },

    // --- Other ---
    Ga67: {
        title: "鎵-67 發炎/腫瘤 (Ga67)",
        miniClass: { indications: "不明熱 (FUO)、慢性骨髓炎、軟組織感染。", principle: "<strong>鐵離子類似物</strong>：Ga-67 類似鐵離子，會與發炎處白血球釋放的乳鐵蛋白 (Lactoferrin) 結合，也會被細菌攝取，定位出身體哪裡在發炎。" },
        timeArchitecture: { steps: [{ label: "注射日", value: "Day 0" }, { label: "等待", value: "48 小時" }, { label: "掃描日", value: "Day 2" }] },
        adminRules: [{ title: "雙日", content: "預約兩次時間。" }],
        patientEducation: [
            { title: "哺乳", content: "需停止哺乳 4 週。" },
            { title: "腸道", content: "可能需服用輕瀉劑 (Laxative) 以減少腸道干擾。" }
        ]
    },
    TRODAT: {
        title: "多巴胺轉運體掃描 (Tc-TRODAT-1)",
        miniClass: { indications: "鑑別診斷巴金森氏症 (Parkinson's Disease) 與 原發性顫抖症 (Essential Tremor)。", principle: "<strong>多巴胺轉運體成像</strong>：Tc-99m TRODAT-1 會結合在腦部基底核 (Basal Ganglia) 的多巴胺轉運體 (DAT)。巴金森氏症患者的神經元退化，導致攝取顯著減少 (尤其在 Putamen)，影像呈現「逗號變句號」；原發性顫抖症則大致正常。" },
        timeArchitecture: {
            steps: [
                { label: "注射後等待", value: "3-4 小時" },
                { label: "上機掃描", value: "40-50 分鐘" },
            ],
            note: "總耗時約 5 小時 (需藥物結合時間)。"
        },
        adminRules: [
            {
                title: "⚠️ 排程生存鐵律",
                content: `
                <div class="hard-rule-box" style="border: 2px solid #e11d48; background: #fff1f2;">
                    <div class="hard-rule-header" style="color: #e11d48;">🛑 嚴格限制 (Strict Rules)</div>
                    <ul style="margin: 0; padding-left: 1.2rem; color: #9f1239; font-weight: 700;">

                        <li>⚠️ 必須湊人數 (Batching)：試劑昂貴，需累積 3-5 人才能開瓶。務必確認「開瓶日」！</li>
                    </ul>
                </div>`
            },
            { title: "防呆確認", content: "<ul class='doc-list checklist'><li><strong>懷孕：</strong>絕對禁忌。</li><li><strong>平躺：</strong>頭部需固定 40 分鐘，嚴重顫抖或無法平躺者不宜。</li></ul>" }
        ],
        patientEducation: [
            { title: "禁忌飲食", content: "<span class='alert-text'>檢查「前一日」起，禁止食用：咖啡、茶、可樂、巧克力 (含咖啡因食物)。</span>" },
            { title: "時間", content: "請預留半天時間 (約 5 小時)。" }
        ]
    },
    Brain: {
        title: "腦部血流灌流掃描 (Cerebral Perfusion Scan)",
        miniClass: { indications: "癲癇病灶定位、失智症 (Alzheimer's vs Vascular)、腦血管疾病。", principle: "<strong>腦血流灌注 (rCBF)</strong>：Tc-99m ECD/HMPAO 為脂溶性，可穿過血腦屏障 (BBB) 進入腦細胞，並在細胞內轉化為水溶性而被滯留。局部腦細胞功能或血流受損時，該區攝取會減少。" },
        timeArchitecture: { steps: [{ label: "注射後等待", value: "30-60 分" }, { label: "SPECT", value: "30-40 分" }] },
        adminRules: [

            { title: "環境", content: "注射時需在安靜、微光房間休息，不可說話。" }
        ],
        patientEducation: [{ title: "禁忌", content: "避免咖啡、茶、菸。" }]
    },
    // --- ☢️ Radiation Safety & Pharmacy ---
    RadiationSafety: {
        title: "輻射防護 (Radiation Safety)",
        miniClass: { indications: "保護自己與病人。", principle: "<strong>ALARA 原則</strong>：As Low As Reasonably Achievable (在合理抑低範圍內盡量降低輻射)。" },
        adminRules: [
            {
                title: "防護三大原則",
                content: `
                <div class="concept-card">
                    <ul class="doc-list">
                        <li><strong>時間 (Time)</strong>：操作時間越短越好。熟練動作，減少暴露。</li>
                        <li><strong>距離 (Distance)</strong>：距離越遠越好 (輻射強度與距離平方成反比)。善用長夾。</li>
                        <li><strong>屏蔽 (Shielding)</strong>：善用鉛屏、鉛圍裙、鉛磚。Tc-99m (140keV) 可用鉛，但 Beta 射線 (如 I-131 治療) 需先用壓克力屏蔽 Bremsstrahlung，再用鉛。</li>
                    </ul>
                </div>`
            },
            { title: "孕婦工作人員", content: "懷孕期間腹部表面劑量不超過 2 mSv (整個妊娠期)。" }
        ],
        patientEducation: [
            { title: "懷孕/哺乳", content: "<span class='alert-text'>懷孕者原則上禁止核醫檢查。</span> 哺乳者視藥物種類需暫停哺乳 (多數 Tc-99m 藥物約 12-24 小時)。" },
            { title: "親子接觸", content: "一般診斷檢查返家後與嬰幼兒保持 1-2 公尺距離一天即可。" }
        ]
    },
    Radiopharmacy: {
        title: "核醫藥物小學堂 (Radiopharmacy)",
        miniClass: { indications: "認識我們用的「子彈」。", principle: "放射性同位素 + 標記藥物 = 核醫藥物 (Radiopharmaceutical)。" },
        timeArchitecture: null,
        adminRules: [
            {
                title: "常用同位素",
                content: `
                <table class='quick-dial-table'>
                    <tr><th>同位素</th><th>半衰期 (T1/2)</th><th>能量 (keV)</th></tr>
                    <tr><td><strong>Tc-99m</strong></td><td>6 小時</td><td>140 (Gamma)</td></tr>
                    <tr><td><strong>I-131</strong></td><td>8 天</td><td>364 (Gamma) / 606 (Beta)</td></tr>
                    <tr><td><strong>F-18</strong></td><td>110 分鐘</td><td>511 (Positron)</td></tr>
                    <tr><td><strong>Ga-67</strong></td><td>78 小時</td><td>93, 185, 300</td></tr>
                    <tr><td><strong>Tl-201</strong></td><td>73 小時</td><td>69-83 (X-ray)</td></tr>
                </table>`
            },
            { title: "Generator (乳牛)", content: "Mo-99 (母牛, T1/2=66hr) 衰變產生 Tc-99m (小牛)。每天早上「擠牛奶 (Elution)」。" }
        ],
        patientEducation: []
    },
    Lung: {
        title: "肺灌注掃描 (Lung Perfusion Scan)",
        miniClass: { indications: "肺栓塞 (Pulmonary Embolism, PE) 診斷、肺切除術前功能評估。", principle: "<strong>微血管阻塞 (Capillary Blockade)</strong>：Tc-99m MAA 是大小約 10-90 微米的顆粒，注入靜脈後會暫時卡在肺部微血管。若肺血管有血栓堵塞，該區域就沒有藥物顆粒進入，形成 Cold defect。" },
        timeArchitecture: { steps: [{ label: "攝影", value: "多角度平面像" }, { label: "時間", value: "約 20 分" }] },
        adminRules: [{ title: "準備", content: "確認病人呼吸狀況。" }],
        patientEducation: [{ title: "配合", content: "吸氣憋氣配合 (若需要)。" }]
    },
    // --- Operation Guide ---
    OperationGuide: {
        title: "AI 辨識 - 操作說明 (Operation Guide)",
        gallery: [
            { src: "assets/guide/01.png", desc: "Step 1" },
            { src: "assets/guide/02.png", desc: "Step 2" },
            { src: "assets/guide/03.png", desc: "Step 3" },
            { src: "assets/guide/04.png", desc: "Step 4" },
            { src: "assets/guide/05.png", desc: "Step 5" },
            { src: "assets/guide/06.png", desc: "Step 6" }
        ]
    }
};

