const questions = [
    {
        q: "當遇到困難時，你傾向於？",
        options: {
            R: "努力克服，展現決心",
            Y: "尋找有趣的方法解決，保持樂觀",
            B: "分析問題，尋求最佳方案",
            G: "保持冷靜，尋求他人協助"
        }
    },
    {
        q: "在學校團隊合作中，你最可能是？",
        options: {
            R: "領導者，推動大家前進",
            Y: "點子王，提供創意想法",
            B: "規劃者，確保細節無誤",
            G: "協調者，維持團隊和諧"
        }
    },
    {
        q: "週末假期你最想做什麼？",
        options: {
            R: "參加競賽或挑戰活動",
            Y: "跟朋友開派對或玩樂",
            B: "看書或學習新知識",
            G: "在家休息或做輕鬆的事"
        }
    },
    {
        q: "你覺得哪種特質最重要？",
        options: {
            R: "果斷與自信",
            Y: "快樂與創意",
            B: "精準與細心",
            G: "和平與友善"
        }
    },
    {
        q: "面對新環境，你的反應是？",
        options: {
            R: "積極探索，快速適應",
            Y: "興奮交朋友",
            B: "觀察環境，謹慎行動",
            G: "慢慢融入，保持低調"
        }
    },
    {
        q: "你喜歡別人如何稱讚你？",
        options: {
            R: "你很有能力/效率",
            Y: "你很有趣/好玩",
            B: "你很聰明/有深度",
            G: "你很善良/好相處"
        }
    },
    {
        q: "做決策時，你最看重？",
        options: {
            R: "目標達成與否",
            Y: "過程是否開心",
            B: "邏輯與正確性",
            G: "是否會影響人際關係"
        }
    },
    {
        q: "生氣時，你通常會？",
        options: {
            R: "直接表達不滿",
            Y: "情緒波動大，但很快忘記",
            B: "分析原因，可能悶在心裡",
            G: "避免衝突，盡量忍耐"
        }
    },
    {
        q: "你對規則的態度是？",
        options: {
            R: "只要能達成目標，規則可變通",
            Y: "不喜歡太多規則束縛",
            B: "規則很重要，必須遵守",
            G: "只要大家同意，規則就好"
        }
    },
    {
        q: "你覺得自己最大的優點是？",
        options: {
            R: "勇敢堅強",
            Y: "充滿活力",
            B: "認真負責",
            G: "溫和有耐心"
        }
    }
];

const traits = {
    R: {
        name: "紅色性格 (力量型)",
        color: "red",
        description: "你充滿衝勁和進取心，是天生的領導者。",
        pros: ["積極樂觀", "熱情開朗", "目標導向", "果斷堅定", "表達力強"],
        cons: ["缺乏理性", "情緒波動", "目標多變", "自控力弱", "忽略人際"]
    },
    Y: {
        name: "黃色性格 (樂趣型)",
        color: "yellow",
        description: "你追求快樂，是團隊中的點子王和靈魂人物。",
        pros: ["活力十足", "創意無限", "享受生活", "樂於交友", "適應力強"],
        cons: ["容易分心", "缺乏耐心", "過度追求刺激", "計劃性差", "有時言過其實"]
    },
    B: {
        name: "藍色性格 (完美型)",
        color: "blue",
        description: "你心思細膩、追求完美，重視原則和深度思考。",
        pros: ["善於分析", "原則性強", "追求完美", "深思熟慮", "穩重可靠"],
        cons: ["行動緩慢", "過於挑剔", "敏感抑鬱", "冷漠嚴肅", "彈性較差"]
    },
    G: {
        name: "綠色性格 (和平型)",
        color: "green",
        description: "你溫和友善、知足常樂，是良好的傾聽者和協調者。",
        pros: ["寬容平和", "人際導向", "知足常樂", "順其自然", "穩定低調"],
        cons: ["沒有主見", "害怕拒絕", "不思進取", "逃避問題", "決絕改變"]
    }
};

// 動態生成題目到網頁
function generateQuiz() {
    const form = document.getElementById('quizForm');
    questions.forEach((q, index) => {
        const qDiv = document.createElement('div');
        qDiv.classList.add('question');
        qDiv.innerHTML = `<p>題目 ${index + 1}: ${q.q}</p><div class="options" id="q${index + 1}"></div>`;
        form.appendChild(qDiv);

        const optionsDiv = qDiv.querySelector('.options');
        for (const [colorCode, optionText] of Object.entries(q.options)) {
            const label = document.createElement('label');
            label.innerHTML = `
                <input type="number" name="q${index + 1}-${colorCode}" min="1" max="4" required>
                ${optionText}
            `;
            optionsDiv.appendChild(label);
        }
    });
}

// 計算結果並顯示
function calculateResult() {
    const form = document.getElementById('quizForm');
    const formData = new FormData(form);
    const scores = { R: 0, Y: 0, B: 0, G: 0 };
    let hasError = false;
    const errorMessages = document.querySelectorAll('.error-message');
    errorMessages.forEach(msg => msg.remove()); // 清除之前的錯誤訊息

    // 驗證並計算分數
    for (let i = 1; i <= 10; i++) {
        const qScores = [];
        const inputs = form.querySelectorAll(`#q${i} input`);
        inputs.forEach(input => {
            const value = parseInt(input.value);
            if (value >= 1 && value <= 4) {
                qScores.push(value);
            } else {
                hasError = true;
            }
        });

        // 檢查分數重複
        const uniqueScores = new Set(qScores);
        if (qScores.length !== 4 || uniqueScores.size !== 4) {
            hasError = true;
            const errorDiv = document.createElement('div');
            errorDiv.classList.add('error-message');
            errorDiv.textContent = `[評分錯誤] 題目 ${i} 的分數必須是 1-4 且不能重複。`;
            form.querySelector(`#q${i}`).closest('.question').appendChild(errorDiv);
        }

        if (!hasError) {
            // 計算總分
            inputs.forEach(input => {
                const colorCode = input.name.split('-')[1];
                scores[colorCode] += parseInt(input.value);
            });
        }
    }

    if (hasError) {
        document.getElementById('resultArea').style.display = 'none';
        return;
    }

    // 找到最高分顏色
    let maxScore = -1;
    let mainColor = '';
    for (const [color, score] of Object.entries(scores)) {
        if (score > maxScore) {
            maxScore = score;
            mainColor = color;
        }
    }

    // 顯示結果
    const resultArea = document.getElementById('resultArea');
    document.getElementById('scoreSummary').textContent = 
        `各顏色得分：紅色 ${scores.R}, 黃色 ${scores.Y}, 藍色 ${scores.B}, 綠色 ${scores.G}`;
    
    const personality = traits[mainColor];
    document.getElementById('personalityType').innerHTML = 
        `你的主要性格顏色是：<span class="${personality.color}">${personality.name}</span>。${personality.description}`;

    const traitList = document.getElementById('traitList');
    traitList.innerHTML = `<h3>優點：</h3><ul>${personality.pros.map(p => `<li>${p}</li>`).join('')}</ul>` +
                          `<h3>缺點：</h3><ul>${personality.cons.map(c => `<li>${c}</li>`).join('')}</ul>`;

    resultArea.style.display = 'block';
    // 捲動到結果區域
    resultArea.scrollIntoView({ behavior: 'smooth' });
}

// 頁面加載時生成題目
generateQuiz();
