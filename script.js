//各章の問題数
const chapterRanges = {
    "第１章　数と式":[1,43],
    "第２章　集合と命題":[44,62],
    "第３章　二次関数":[63,132],
    "第４章　図形と計量":[133,173],
    "第５章　データの分析":[174,194],
    "第１章　場合の数":[1,35],
    "第２章　確率":[36,71],
    "第３章　図形の性質":[72,111],
    "第４章　数学と人間の活動":[112,158],
    "第１章　式と証明":[1,33],
    "第２章　複素数と方程式":[34,70],
    "第３章　図形と方程式":[71,131],
    "第４章　三角関数":[132,169],
    "第５章　指数関数と対数関数":[170,195],
    "第６章　微分法":[196,235],
    "第７章　積分法":[236,262],
    "第１章　数列":[1,61],
    "第２章　統計的な推測":[34,70],
    "第１章　式と証明":[1,33],
    "第２章　複素数と方程式":[34,70],
    "第１章　平面上のベクトル":[1,43],
    "第２章　空間のベクトル":[44,89],
};

let currentChapter = "";
let currentNumber = 1;

let records = JSON.parse(localStorage.getItem("blueChartRecords") || "{}");

function showProblems(chapterName){
    currentChapter = chapterName;
    document.getElementById("chapter-title").textContent = chapterName;
    document.getElementById("home").hidden = true;
    document.getElementById("problems").hidden = false;

    const grid = document.getElementById("problem-grid");
    grid.innerHTML = "";

    const range = chapterRanges[chapterName];
    const start = range[0];
    const end = range[1];

    for(let i = start;i <= end;i++){
        const btn = document.createElement("button");
        const key = chapterName + "-" + i;
        const level = records[key] || 1;

        btn.className = "problem-box level-" + level;
        btn.textContent = i;
        btn.onclick = () => showDetail(i);
        grid.appendChild(btn);
    }
}

function showHome(){
    document.getElementById("home").hidden = false;
    document.getElementById("problems").hidden = true;
}

// 問題ページを開く動き
function showDetail(number) {
    currentNumber = number;
    document.getElementById("problem-title").textContent = currentChapter + " 例題" + number;

    const key = currentChapter + "-" + number;
    const level = records[key] || 1;
    updateStatusBadge(level);
    document.getElementById("problems").hidden = true;
    document.getElementById("detail").hidden = false;

    document.getElementById("hint").hidden = true;
    document.getElementById("saved-message").textContent = "";

    const range = chapterRanges[currentChapter];
    document.getElementById("prev-btn").disabled = number<= range[0];
    document.getElementById("next-btn").disabled = number>= range[1];
}

// 問題一覧に戻る動き
function backToProblems() {
    document.getElementById("detail").hidden = true;
    showProblems(currentChapter);
}

// ヒントを表示する動き
function showHint() {
    document.getElementById("hint").hidden = false;
}

function saveLevel(level){
    const key = currentChapter + "-" + currentNumber;
    records[key] = level;

    localStorage.setItem("blueChartRecords",JSON.stringify(records));
    updateStatusBadge(level);
    document.getElementById("saved-message").textContent = "✓ 「" + level + "」で保存しました！";
}

function goPrev(){
    const range = chapterRanges[currentChapter];
    if(currentNumber > range[0]){
       showDetail(currentNumber - 1);
    }
}

function goNext(){
    const range = chapterRanges[currentChapter];
    if(currentNumber < range[1]){
       showDetail(currentNumber + 1);
    }
}

const levelLabels = {
    1: "１：まだやってない",
    2: "２：わからないけどやった",
    3: "３：少し理解した",
    4: "４：完全に理解した",
    5: "５：完全にできる",
}

function updateStatusBadge(level){
    const badge = document.getElementById("current-status");
    badge.className = "status-badge level-" + level;
    badge.textContent = "現在の状態：" + levelLabels[level]; 
}