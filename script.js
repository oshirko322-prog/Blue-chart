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
    "第２章　統計的な推測":[62,95],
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

function showHome() {
  document.getElementById("home").hidden = false;
  document.getElementById("problems").hidden = true;
  document.getElementById("detail").hidden = true;
  document.getElementById("stats").hidden = true; // ← この1行を追加
}


// 1. 科目ごとの章リスト（全角スペースも chapterRanges と一致）
const subjectChapters = {
  "数I": [
    "第１章　数と式",
    "第２章　集合と命題",
    "第３章　二次関数",
    "第４章　図形と計量",
    "第５章　データの分析"
  ],
  "数A": [
    "第１章　場合の数",
    "第２章　確率",
    "第３章　図形の性質",
    "第４章　数学と人間の活動"
  ],
  "数II": [
    "第１章　式と証明",
    "第２章　複素数と方程式",
    "第３章　図形と方程式",
    "第４章　三角関数",
    "第５章　指数関数と対数関数",
    "第６章　微分法",
    "第７章　積分法"
  ],
  "数B": [
    "第１章　数列",
    "第２章　統計的な推測"
  ],
  "数C": [
    "第１章　平面上のベクトル",
    "第２章　空間のベクトル"
  ]
};

let currentStatsTab = "合計";

// 2. 統計ページを開く
function showStats() {
  document.getElementById("home").hidden = true;
  document.getElementById("problems").hidden = true;
  document.getElementById("detail").hidden = true;
  document.getElementById("stats").hidden = false;

  updateStatsPage(currentStatsTab);
}

// 3. タブ（合計 / 数I など）を押したときに切り替える
function selectStatsTab(subject, btnEl) {
  currentStatsTab = subject;

  document.querySelectorAll(".stats-tab").forEach(btn => {
    btn.classList.remove("active");
  });
  if (btnEl) btnEl.classList.add("active");

  updateStatsPage(subject);
}

// 4. 円グラフ（SVG）を1つ描く関数
function drawRingChart(svgEl, counts, total, r, strokeWidth, gap) {
  svgEl.innerHTML = "";
  const cx = svgEl.viewBox.baseVal.width / 2;
  const cy = svgEl.viewBox.baseVal.height / 2;

  if (total === 0) {
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", cx);
    circle.setAttribute("cy", cy);
    circle.setAttribute("r", r);
    circle.setAttribute("fill", "none");
    circle.setAttribute("stroke", "#dce6f5");
    circle.setAttribute("stroke-width", strokeWidth);
    svgEl.appendChild(circle);
    return;
  }

  const circumference = 2 * Math.PI * r;
  const segments = [
    { count: counts[5], color: "#1d6fd6" },
    { count: counts[4], color: "#4a90e2" },
    { count: counts[3], color: "#f5c211" },
    { count: counts[2], color: "#c93429" },
    { count: counts[1], color: "#9aa5b1" }
  ];

  const activeCount = segments.filter(s => s.count > 0).length;
  const actualGap = activeCount > 1 ? gap : 0;

  let offset = 0;
  for (const seg of segments) {
    if (seg.count === 0) continue;
    const segLength = (seg.count / total) * circumference;
    const drawLength = Math.max(0.1, segLength - actualGap);

    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", cx);
    circle.setAttribute("cy", cy);
    circle.setAttribute("r", r);
    circle.setAttribute("fill", "none");
    circle.setAttribute("stroke", seg.color);
    circle.setAttribute("stroke-width", strokeWidth);
    circle.setAttribute("stroke-linecap", "round");
    circle.setAttribute("stroke-dasharray", `${drawLength} ${circumference}`);
    circle.setAttribute("stroke-dashoffset", -(offset + actualGap / 2));
    svgEl.appendChild(circle);

    offset += segLength;
  }
}

// 5. 記録（records）を数えて画面全体を更新する
function updateStatsPage(subject = "合計") {
  const targetChapters =
    subject === "合計"
      ? Object.keys(chapterRanges)
      : (subjectChapters[subject] || []).filter(name => chapterRanges[name]);

  const totalCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let grandTotal = 0;

  document.getElementById("stats-sub-title").textContent = `分野別の進捗（${subject}）`;
  const grid = document.getElementById("chapter-stats-grid");
  grid.innerHTML = "";

  if (targetChapters.length === 0) {
    grid.innerHTML = `<p class="chapter-stat-meta">まだこの科目の問題データがありません</p>`;
  }

  for (const chapterName of targetChapters) {
    const [start, end] = chapterRanges[chapterName];
    const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    let total = 0;

    for (let i = start; i <= end; i++) {
      const key = chapterName + "-" + i;
      const level = records[key] || 1;
      counts[level]++;
      total++;
      totalCounts[level]++;
      grandTotal++;
    }

    const doneCount = total - counts[1];
    const donePercent = total ? Math.round((doneCount / total) * 100) : 0;
    const masterPercent = total ? Math.round((counts[5] / total) * 100) : 0;

    const card = document.createElement("div");
    card.className = "chapter-stat-card";
    card.innerHTML = `
      <p class="chapter-stat-title">${chapterName}</p>
      <div class="mini-ring-wrap">
        <svg class="ring-svg" viewBox="0 0 120 120"></svg>
        <div class="donut-center">
          <span class="mini-done-percent">${donePercent}%</span>
          <span class="mini-master-percent">(${masterPercent}%)</span>
        </div>
      </div>
      <p class="chapter-stat-meta">学習済み ${doneCount} / ${total}問</p>
    `;
    grid.appendChild(card);

    drawRingChart(card.querySelector("svg"), counts, total, 48, 8, 12);
  }

  drawRingChart(document.getElementById("total-ring-svg"), totalCounts, grandTotal, 74, 10, 16);

  const totalDonePercent = grandTotal ? Math.round(((grandTotal - totalCounts[1]) / grandTotal) * 100) : 0;
  const totalMasterPercent = grandTotal ? Math.round((totalCounts[5] / grandTotal) * 100) : 0;
  document.getElementById("total-done-percent").textContent = totalDonePercent + "%";
  document.getElementById("total-master-percent").textContent = `(${totalMasterPercent}%)`;

  const legendItems = [
    { color: "#1d6fd6", text: `5：完全にできる（${totalCounts[5]}問）` },
    { color: "#4a90e2", text: `4：完全に理解した（${totalCounts[4]}問）` },
    { color: "#f5c211", text: `3：少し理解した（${totalCounts[3]}問）` },
    { color: "#c93429", text: `2：わからないけどやった（${totalCounts[2]}問）` },
    { color: "#9aa5b1", text: `1：まだやってない（${totalCounts[1]}問）` }
  ];

  const legend = document.getElementById("total-chart-legend");
  legend.innerHTML = "";
  for (const item of legendItems) {
    const li = document.createElement("li");
    li.innerHTML = `<span class="legend-dot" style="background-color:${item.color};"></span>${item.text}`;
    legend.appendChild(li);
  }
}