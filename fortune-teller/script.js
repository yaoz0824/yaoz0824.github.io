// ★ 占卜結果資料區（你可以隨時在這裡修改運勢內容！）
const fortuneData = [
    {
      name: "大吉 - 星辰庇佑",
      work: "事業如日中天，有升職加薪的機會，請把握表現良機。",
      study: "思緒清晰，考運極佳，難題都能迎刃而解。",
      love: "桃花旺盛，單身者有望遇見命中注定，有伴侶者感情升溫。",
      money: "財運滾滾來，投資眼光精準，獲得意外之財的機率高。",
      closing: "「星光為你指路，好運無所不在！」 ✨"
    },
    {
      name: "中吉 - 穩步前行",
      work: "工作順利，雖然沒有大驚喜，但踏實的表現會被長官看見。",
      study: "按部就班便能獲得相對應的成果，不要急躁。",
      love: "感情穩定發展，多一點貼心的小舉動能讓關係更好。",
      money: "收支平衡，適合進行穩健的理財規劃。",
      closing: "「每一步踏實的腳印，都是通往成功的階梯。」 🌟"
    },
    {
      name: "小吉 - 驚喜萌芽",
      work: "將迎來新挑戰，雖然初期辛苦，但能帶來極大成長。",
      study: "對新知識的吸收力變好，適合探索未知的領域。",
      love: "留意身邊聊得來的朋友，或許有進一步發展的可能。",
      money: "有小偏財運，發票或抽獎可能會帶來驚喜。",
      closing: "「保持好奇心，美好的事物正在萌芽。」 🌱"
    },
    {
      name: "吉 - 順其自然",
      work: "保持平常心，遇到困難時會有貴人相助。",
      study: "讀書效率尚可，適當的休息能讓思緒更敏捷。",
      love: "不用過度強求，順其自然就能展現你最真實的魅力。",
      money: "不宜進行高風險投資，守住現有財富為上。",
      closing: "「如微風般自然，一切都會是最好的安排。」 🍃"
    },
    {
      name: "平 - 沉潛蓄銳",
      work: "目前局勢不明，建議多觀察、少衝動，充實自我能力。",
      study: "遇到瓶頸是正常的，換個讀書環境或方法會有幫助。",
      love: "雙方可能需要更多個人空間，多溝通能避免誤會。",
      money: "財運平緩，避免不必要的衝動性消費。",
      closing: "「等待是為了積蓄能量，下一次躍起會更高！」 🌊"
    },
    {
      name: "凶 - 逆水行舟",
      work: "容易遇到阻礙或與同事意見不合，請保持冷靜與耐心。",
      study: "專注力稍弱，容易粗心出錯，考試前需多檢查幾次。",
      love: "可能出現一些爭執，退一步海闊天空，不要硬碰硬。",
      money: "有漏財危機，出門在外注意個人財物安全。",
      closing: "「風雨過後總會看見彩虹，保持堅強。」 ⛈️"
    },
    {
      name: "大凶 - 破繭重生",
      work: "可能會面臨變故或挫折，但這也是成長與轉型的契機。",
      study: "學習狀況不理想，需要徹底檢討並調整學習策略。",
      love: "面臨感情考驗，誠實面對自己的內心才是解答。",
      money: "切忌貪婪，遠離任何投機行為，以免損失慘重。",
      closing: "「最黑暗的時刻，往往是黎明即將到來的前夕。」 🌘"
    },
    {
      name: "神諭 - 靈感時刻",
      work: "直覺敏銳，提出的大膽創意將會獲得意想不到的好評。",
      study: "藝術、哲學或創意類科目的表現將特別突出。",
      love: "一見鍾情的發生機率提升，相信你的第一直覺。",
      money: "將靈感化為實際行動，有機會將創意變現。",
      closing: "「傾聽內心的聲音，你擁有改變的魔法力量。」 🔮"
    },
    {
      name: "因果 - 善的迴向",
      work: "過去默默的付出即將得到回報，獲得應有的肯定。",
      study: "過去累積的基礎將在此刻發揮重大作用，厚積薄發。",
      love: "過往的善意會以某種形式回到你身邊，帶來溫暖。",
      money: "曾幫助過的人可能會為你帶來新的財富機會。",
      closing: "「宇宙不會忘記你的善良，美好正向你奔來。」 🌌"
    },
    {
      name: "奇蹟 - 命運翻轉",
      work: "原本看似無望的專案將出現戲劇性的轉機！",
      study: "考前猜題精準，或者遇到完全發揮你優勢的題型。",
      love: "有機會與斷聯許久的重要對象重新取得聯繫。",
      money: "獲得極其稀有的獲利機會，但請謹慎評估。",
      closing: "「相信奇蹟，因為你就是創造奇蹟的人！」 🌠"
    }
];
  
// DOM 元素取得
const welcomeScreen = document.getElementById('welcome-screen');
const loadingScreen = document.getElementById('loading-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const retryBtn = document.getElementById('retry-btn');
const starsContainer = document.getElementById('stars-container');

// 結果文本元素
const resultTitle = document.getElementById('result-title');
const resultWork = document.getElementById('result-work');
const resultStudy = document.getElementById('result-study');
const resultLove = document.getElementById('result-love');
const resultMoney = document.getElementById('result-money');
const resultClosing = document.getElementById('result-closing');

// 產生背景星星動畫
function createStars() {
    const starCount = 60; // 星星數量
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // 隨機產生星星位置、大小與動畫時間
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const size = Math.random() * 3 + 1;
        const duration = Math.random() * 3 + 1.5;
        const delay = Math.random() * 3;
        
        star.style.left = `${posX}vw`;
        star.style.top = `${posY}vh`;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.animationDuration = `${duration}s`;
        star.style.animationDelay = `${delay}s`;
        
        starsContainer.appendChild(star);
    }
}

// 開始占卜按鈕邏輯
function startFortuneTelling() {
    // 隱藏首頁，顯示載入動畫
    welcomeScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    loadingScreen.classList.remove('hidden');
    
    // 模擬從星辰中讀取結果的等待時間 (2秒)
    setTimeout(() => {
        showResult();
    }, 2000);
}

// 顯示成果
function showResult() {
    // 隱藏載入中，顯示結果頁面
    loadingScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    // 從資料陣列中隨機抽取一個結果
    const randomIndex = Math.floor(Math.random() * fortuneData.length);
    const fortune = fortuneData[randomIndex];
    
    // 填充 HTML 資料
    resultTitle.textContent = fortune.name;
    resultWork.textContent = fortune.work;
    resultStudy.textContent = fortune.study;
    resultLove.textContent = fortune.love;
    resultMoney.textContent = fortune.money;
    resultClosing.textContent = fortune.closing;
}

// 再占卜一次按鈕邏輯
function resetFortune() {
    resultScreen.classList.add('hidden');
    welcomeScreen.classList.remove('hidden');
}

// 綁定事件監聽器
startBtn.addEventListener('click', startFortuneTelling);
retryBtn.addEventListener('click', resetFortune);

// 網頁載入時初始化背景星星
window.onload = () => {
    createStars();
};
