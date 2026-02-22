# 專案 RoadMap - NMINFO lite

## 目標
建立一個輕量級、功能專一的核醫科衛教及排程輔助網頁 (義大核醫排檢筆記)，提供直覺的使用者體驗並整合必要的工具與外部資源。

## 當前里程碑 (Current Phase)

### UI / UX 強化
- [ ] 進一步優化深色模式 (Dark Mode) 與淺色模式在特定裝置上的對比度
- [ ] 手機端 (Mobile) 瀏覽體驗最佳化：確保 Sidebar 在小螢幕時的行為符合預期
- [ ] **近期更新**：規劃並實作檢查項目搜尋或關鍵字標籤過濾功能

### 內容與資料
- [ ] 補充並更新「特殊/其他」檢查項目的詳細資料與衛教點
- [ ] 建立或擴充劑量計算器 (DosageCalc) 常量表的準確性審核機制

## 已完成項目 (Completed)

### 核心介面 (Core UI)
- [x] 重構為單頁應用 (SPA) 架構，透過 `app.js` 與 `data.js` 呈現內容
- [x] 實作 `NMBasics` 與基礎導航按鈕 (Navigation Buttons)
- [x] 加入網頁預設為深色模式 (Dark Mode) 並支援明暗切換
- [x] 左側分區選單支援開合功能 (Collapsible Sidebar)
- [x] 外部連結 (如：PET助手、I-131排程) 直接在右側主畫面以 iframe 呈現，不開新分頁
- [x] 移除舊有非核心功能 (如：氣象小工具、不必要的日曆組件)

### 工具與輔助程式
- [x] I-131 治療日期及 WBS 全身掃描時間自動估算工具
- [x] 整合兒科與成人的核醫藥物劑量計算器 (Dosage Calculator)

## 技術棧 (Tech Stack)
- **前端 (Frontend)**: 原生 HTML, CSS (Vanilla), JavaScript (Vanilla)
- **資料儲存 (Data)**: 將檢查資訊結構化存放於 `data.js` 當中 (JSON-like)
- **部署架構 (Deployment)**: 靜態網頁託管 (Firebase Hosting / GCP / GitHub Pages 等靜態伺服器皆可)
- **樣式與圖示 (Styling/Icons)**: Google Material Icons, Google Fonts (Roboto, Noto Sans TC)

## 未來規劃 (Future Roadmap)
- [ ] **多語系支援 (i18n)**: 增加基礎英文/外語衛教資訊切換功能
- [ ] **離線瀏覽 (PWA)**: 支援 Service Worker 實作漸進式網頁應用，即使無網路也能查閱基礎資料
- [ ] **使用者回饋機制**: 建立簡單的表單或回報按鈕，用來收集臨床使用上的建議與錯誤
