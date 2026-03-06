// 等待 DOM 載入完成
document.addEventListener('DOMContentLoaded', () => {
    // 取得 DOM 元素
    const tossBtn = document.getElementById('toss-btn');
    const bwa1 = document.getElementById('bwa1');
    const bwa2 = document.getElementById('bwa2');
    const resultDisplay = document.getElementById('result-display');
    const resultTitle = document.getElementById('result-title');
    const resultDesc = document.getElementById('result-desc');
    const historyList = document.getElementById('history-list');
    const sakuraContainer = document.getElementById('sakura-container');

    // 產生櫻花花瓣特效
    createSakuraPetals();

    // 常數定義
    const TOSS_DURATION = 1500; // 動畫總時長 (毫秒)

    // 可能的擲茭結果 (配合日系顏色微調)
    const results = {
        SHENG: { title: '聖筊', desc: '一陽一陰。神明同意您的祈求，表示吉利、贊同。', color: '#ab3f34' }, // 鳥居紅
        CHIO: { title: '笑筊', desc: '兩陽。神明笑而不答，可能是問題不清楚、機緣未到，或是神明覺得不需要問。', color: '#2e3b52' }, // 深藍
        UHM: { title: '陰筊', desc: '兩陰。神明不認同、不同意，或是請您重新思考問題。', color: '#888888' } // 灰色
    };

    const historyData = [];

    /**
     * 等待指定時間的非同步輔助函數
     * @param {number} ms - 要等待的毫秒數
     * @returns {Promise}
     */
    const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    /**
     * 擲茭主邏輯
     */
    async function tossBwa() {
        try {
            // 1. 禁用按鈕與重置UI
            tossBtn.disabled = true;
            tossBtn.textContent = '神明指示中...';
            resultDisplay.classList.remove('show');

            // 清除之前的狀態
            bwa1.classList.remove('is-flat', 'is-curved');
            bwa2.classList.remove('is-flat', 'is-curved');

            // 2. 加入擲茭翻滾動畫類別
            bwa1.classList.add('is-tossing-1');
            bwa2.classList.add('is-tossing-2');

            // 使用 async/await 等待動畫時間
            await wait(TOSS_DURATION);

            // 3. 隨機決定結果 (50%機率為陽面, 50%機率為陰面)
            // Math.random() < 0.5 會有 50% 機率
            const bwa1Result = Math.random() < 0.5 ? 'flat' : 'curved';
            const bwa2Result = Math.random() < 0.5 ? 'flat' : 'curved';

            // 移除動畫類別，因為動畫已經結束
            bwa1.classList.remove('is-tossing-1');
            bwa2.classList.remove('is-tossing-2');

            // 4. 設定最終狀態，呈現結果
            bwa1.classList.add(`is-${bwa1Result}`);
            bwa2.classList.add(`is-${bwa2Result}`);

            // 5. 判斷是什麼筊
            let finalResult;
            if (bwa1Result !== bwa2Result) {
                // 一陽一陰
                finalResult = results.SHENG;
            } else if (bwa1Result === 'flat' && bwa2Result === 'flat') {
                // 兩陽
                finalResult = results.CHIO;
            } else {
                // 兩陰
                finalResult = results.UHM;
            }

            // 6. 顯示結果 UI
            resultTitle.textContent = finalResult.title;
            resultTitle.style.color = finalResult.color;
            resultDesc.textContent = finalResult.desc;
            resultDisplay.classList.add('show');

            // 7. 新增到歷史紀錄
            addHistoryRecord(finalResult.title);

        } catch (error) {
            console.error('擲茭過程中發生錯誤:', error);
            alert('系統發生錯誤，請重新整理頁面再試一次。');
        } finally {
            // 8. 恢復按鈕狀態，允許重新擲茭
            tossBtn.disabled = false;
            tossBtn.textContent = '再次擲祈';
        }
    }

    /**
     * 處理並顯示最新一筆歷史紀錄
     * @param {string} resultTitle - 擲茭的結果名稱 (如: 聖筊)
     */
    function addHistoryRecord(resultTitle) {
        // 取得當前時間並格式化為 HH:MM:SS
        const now = new Date();
        const timeString = now.toLocaleTimeString('zh-TW', { hour12: false });

        // 建立紀錄物件
        const record = {
            time: timeString,
            result: resultTitle
        };

        // 將紀錄加到陣列開頭 (最新的在前面)
        historyData.unshift(record);

        // 建立新的 <li> 元素
        const li = document.createElement('li');
        li.className = 'history-item';
        li.innerHTML = `
            <span class="history-item-time">${record.time}</span>
            <span class="history-item-result">${record.result}</span>
        `;

        // 插入到 HTML 列表的最頂部
        historyList.prepend(li);
    }

    /**
     * 動態產生櫻花花瓣並加入畫面中
     */
    function createSakuraPetals() {
        if (!sakuraContainer) return;

        const petalCount = 30; // 花瓣數量

        for (let i = 0; i < petalCount; i++) {
            const petal = document.createElement('div');
            petal.className = 'petal';

            // 隨機設定花瓣的屬性
            const size = Math.random() * 8 + 6; // 大小 6~14px
            const leftPos = Math.random() * 100; // 水平起始位置 0~100vw
            const fallDuration = Math.random() * 5 + 5; // 掉落時間 5~10s
            const swayDuration = Math.random() * 3 + 2; // 搖曳時間 2~5s
            const delay = Math.random() * 5; // 動畫延遲 0~5s

            // 套用自訂隨機樣式
            petal.style.width = `${size}px`;
            petal.style.height = `${size * 1.5}px`;
            petal.style.left = `${leftPos}vw`;
            petal.style.animationDuration = `${fallDuration}s, ${swayDuration}s`;
            petal.style.animationDelay = `${delay}s, ${delay}s`;

            // 花瓣顏色微調（淺粉紅到深粉紅）
            const pinkShade = Math.floor(Math.random() * 30);
            petal.style.backgroundColor = `rgb(255, ${190 + pinkShade}, ${200 + pinkShade})`;

            sakuraContainer.appendChild(petal);
        }
    }

    // 綁定按鈕點擊事件
    tossBtn.addEventListener('click', tossBwa);
});
