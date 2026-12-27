const engine = new RiskEngine();
const dashboardEl = document.getElementById('dashboard-container');
const reportModal = document.getElementById('report-modal');
const reportContent = document.getElementById('report-content');

function updateDashboard() {
  const { grade, label, color } = engine.getGradeInfo();
  const tagsHTML = engine.tags.size > 0
    ? [...engine.tags].map(t => `<span class="tag-chip"># ${t}</span>`).join('')
    : '<span style="color:#64748b;font-size:0.85rem;">暫時未收集到標籤（試下互動！）</span>';

  const logsHTML = engine.logs.length > 0
    ? engine.logs.map(l => `
        <li class="log-item ${l.level}">
          <span class="log-time">[${l.time}]</span>${l.message}
        </li>
      `).join('')
    : '<li class="log-item"><span class="log-time">[等待中]</span>請喺左邊滑動或點擊貼文...</li>';

  dashboardEl.innerHTML = `
    <div class="dash-card">
      <h3>私隱風險指數</h3>
      <div class="risk-header">
        <span class="risk-score" style="color:${color}">${engine.score}%</span>
        <span class="grade-pill" style="background:${color}; color:#fff;">等級 ${grade}・${label}</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width:${engine.score}%; background:${color};"></div>
      </div>
    </div>

    <div class="dash-card">
      <h3>AI 眼中嘅你（自動推斷標籤）</h3>
      <div class="tag-list">${tagsHTML}</div>
    </div>

    <div class="dash-card">
      <h3>實時數據收集日誌（Live Log）</h3>
      <ul class="log-list">${logsHTML}</ul>
    </div>
  `;
}

function showReport() {
  const { grade, label, color } = engine.getGradeInfo();
  const collected = engine.tags.size > 0
    ? [...engine.tags].map(t => `<span class="tag-chip" style="background:#e0f2fe;color:#0369a1;">${t}</span>`).join(' ')
    : '<span>未收集到任何個人標籤，做得非常好！</span>';

  reportContent.innerHTML = `
    <h2>📊 AI 眼中嘅你：結算報告</h2>
    <p style="margin: 12px 0; font-size: 1.05rem;">
      私隱風險指數：<strong style="color:${color}; font-size:1.3rem;">${engine.score}%（等級 ${grade} - ${label}）</strong>
    </p>
    <p style="margin-bottom: 8px; font-weight: 600;">AI 從你剛才嘅行為推斷出以下資料：</p>
    <div class="tag-list" style="margin-bottom: 14px;">${collected}</div>

    <div class="report-rules">
      <strong>🛡️ 3 個私隱防禦黃金法則：</strong>
      <ul>
        <li><strong>唔好隨便留言透露個人資料</strong>：例如住邊區、學校名或真實姓名。</li>
        <li><strong>小心「免費」App 權限</strong>：如果小遊戲要求存取相簿、麥克風或定位，記得拒絕並問大人。</li>
        <li><strong>留意停留同按讚</strong>：即使你無填表格，AI 都會靠你睇幾耐、讚咩貼文嚟推測你嘅喜好。</li>
      </ul>
    </div>
  `;
  reportModal.classList.remove('hidden');
}

const feed = new FeedUI('feed-container', POST_DATA, engine, updateDashboard);
feed.render();
updateDashboard();

// Modal & Reset controls
document.getElementById('btn-show-report').addEventListener('click', showReport);
document.getElementById('btn-close-modal').addEventListener('click', () => reportModal.classList.add('hidden'));
document.getElementById('btn-reset').addEventListener('click', () => {
  engine.reset();
  feed.render();
  updateDashboard();
  reportModal.classList.add('hidden');
});