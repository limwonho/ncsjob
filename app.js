// ===================== DATA =====================
const NCS_CATEGORIES = [
  { id: 'biz', icon: '💼', name: '사업관리', units: ['프로젝트관리', '위험관리', '의사소통관리'] },
  { id: 'mgmt', icon: '📊', name: '경영·회계·사무', units: ['재무회계', '경영기획', '인사관리', '총무관리', '비서'] },
  { id: 'fin', icon: '💰', name: '금융·보험', units: ['투자운용', 'FP컨설팅', '보험심사', '손해사정'] },
  { id: 'edu', icon: '🎓', name: '교육·자연·사회과학', units: ['교육과정개발', '훈련교사', '상담'] },
  { id: 'law', icon: '⚖️', name: '법률·경찰·소방', units: ['법무', '법인사무', '경찰행정'] },
  { id: 'health', icon: '🏥', name: '보건·의료', units: ['임상병리', '물리치료', '치위생', '간호'] },
  { id: 'welfare', icon: '🤝', name: '사회복지·종교', units: ['사회복지', '보육', '노인복지'] },
  { id: 'culture', icon: '🎨', name: '문화·예술·디자인', units: ['시각디자인', 'UI/UX디자인', '영상제작', '광고'] },
  { id: 'transport', icon: '🚗', name: '운전·운송', units: ['화물운송', '대중교통', '물류관리'] },
  { id: 'sales', icon: '🛒', name: '영업판매', units: ['영업관리', '판매서비스', 'CS관리'] },
  { id: 'security', icon: '🔒', name: '경비·청소', units: ['시설경비', '청소관리', '건물관리'] },
  { id: 'hotel', icon: '🏨', name: '이용·숙박·여행·스포츠', units: ['여행상품개발', '호텔관리', '스포츠경기운영'] },
  { id: 'food', icon: '🍽️', name: '음식서비스', units: ['한식조리', '양식조리', '제과제빵'] },
  { id: 'const', icon: '🏗️', name: '건설', units: ['토목설계', '건축시공', '인테리어'] },
  { id: 'mech', icon: '⚙️', name: '기계', units: ['기계설계', '용접', 'CNC기계조작'] },
  { id: 'material', icon: '🔩', name: '재료', units: ['금속재료', '세라믹', '열처리'] },
  { id: 'chem', icon: '🧪', name: '화학·바이오', units: ['화학분석', '바이오의약품', '환경분석'] },
  { id: 'textile', icon: '👔', name: '섬유·의복', units: ['패션디자인', '의류생산', '섬유'] },
  { id: 'elec', icon: '⚡', name: '전기·전자', units: ['전기공사', '전자부품', 'PLC제어'] },
  { id: 'it', icon: '💻', name: '정보통신', units: ['소프트웨어개발', '데이터분석', '정보보안', 'UI/UX개발', 'AI/ML'] },
  { id: 'foodproc', icon: '🥫', name: '식품가공', units: ['식품가공', 'HACCP', '품질관리'] },
  { id: 'print', icon: '🖨️', name: '인쇄·목재·가구', units: ['인쇄', '목재가공', '가구제작'] },
  { id: 'env', icon: '🌿', name: '환경·에너지·안전', units: ['환경관리', '신재생에너지', '산업안전'] },
  { id: 'agri', icon: '🌾', name: '농림어업', units: ['작물재배', '축산', '수산양식'] }
];

const BASIC_COMPETENCIES = [
  { id: 0, icon: '💬', name: '의사소통능력', desc: '언어적·비언어적 의사 전달 및 경청' },
  { id: 1, icon: '🔢', name: '수리능력',     desc: '기초 연산·통계·도표 분석 능력' },
  { id: 2, icon: '🧩', name: '문제해결능력', desc: '창의적 사고·문제 분석·해결 방안 도출' },
  { id: 3, icon: '🎯', name: '자기관리능력', desc: '목표설정·자기통제·학습 계획 수립' },
  { id: 4, icon: '🤝', name: '대인관계능력', desc: '팀워크·리더십·갈등관리 능력' },
  { id: 5, icon: '💻', name: '디지털 능력',  desc: '디지털 도구 활용·정보 수집·AI 활용' },
  { id: 6, icon: '⚖️', name: '직업윤리',     desc: '근로윤리·공동체의식·책임감' },
];

const SCALE7_LABELS = ['', '매우부족', '부족', '다소부족', '보통', '다소우수', '우수', '탁월'];
const SCALE7_COLORS = ['', '#ef4444','#f97316','#fb923c','#eab308','#84cc16','#22c55e','#059669'];

const EVAL_CRITERIA_DEFAULT = [
  '직무 전문 지식',
  '실무 기술 능력',
  '의사소통 능력',
  '문제해결 능력',
  '조직 적응력',
  '자기개발 의지'
];

const SAMPLE_APPLICANTS = [
  { id: 1, name: '김민준', avatar: '김', ncs: '정보통신', unit: '소프트웨어개발', status: 'reviewing', date: '2026.05.17', ratings: {}, total: 0, basicRatings: {}, basicTotal: 0 },
  { id: 2, name: '이수연', avatar: '이', ncs: '정보통신', unit: 'UI/UX개발', status: 'pending', date: '2026.05.16', ratings: {}, total: 0, basicRatings: {}, basicTotal: 0 },
  { id: 3, name: '박준혁', avatar: '박', ncs: '경영·회계·사무', unit: '경영기획', status: 'passed', date: '2026.05.15', ratings: { 0: 4, 1: 5, 2: 4, 3: 3, 4: 5, 5: 4 }, total: 4.17, basicRatings: { 0:6, 1:5, 2:6, 3:5, 4:7, 5:5, 6:6 }, basicTotal: 5.71 },
  { id: 4, name: '최지은', avatar: '최', ncs: '정보통신', unit: '데이터분석', status: 'pending', date: '2026.05.15', ratings: {}, total: 0, basicRatings: {}, basicTotal: 0 },
  { id: 5, name: '장서현', avatar: '장', ncs: '정보통신', unit: 'AI/ML', status: 'failed', date: '2026.05.14', ratings: { 0: 2, 1: 3, 2: 3, 3: 2, 4: 3, 5: 2 }, total: 2.5, basicRatings: { 0:3, 1:2, 2:3, 3:3, 4:2, 5:4, 6:3 }, basicTotal: 2.86 },
];

const STATUS_MAP = {
  pending: { label: '검토 대기', cls: 'badge-amber' },
  reviewing: { label: '검토 중', cls: 'badge-blue' },
  passed: { label: '합격', cls: 'badge-green' },
  failed: { label: '불합격', cls: 'badge-red' },
};

let currentEvalApplicant = null;
let currentRatings = {};
let currentBasicRatings = {};
let evalCriteriaList = [...EVAL_CRITERIA_DEFAULT];

// ===================== PAGE NAV =====================
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  const navBtn = document.getElementById('nav-' + page);
  if (navBtn) navBtn.classList.add('active');
  if (page === 'company') { showCompanySection('dashboard'); }
}

// ===================== NCS GRID =====================
function renderNCSGrid(containerId, onSelect, multi = true) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = NCS_CATEGORIES.map(cat => `
    <div class="ncs-chip" data-id="${cat.id}" onclick="selectNCS('${containerId}', '${cat.id}', ${multi})">
      <span class="ncs-chip-icon">${cat.icon}</span>
      ${cat.name}
    </div>
  `).join('');
}

function selectNCS(containerId, id, multi) {
  const container = document.getElementById(containerId);
  if (!multi) {
    container.querySelectorAll('.ncs-chip').forEach(c => c.classList.remove('selected'));
  }
  const chip = container.querySelector(`[data-id="${id}"]`);
  chip.classList.toggle('selected');

  const selectedCat = NCS_CATEGORIES.find(c => c.id === id);

  if (containerId === 'job-ncs-grid') {
    renderNCSDetail(selectedCat);
  }
  if (containerId === 'seeker-ncs-grid') {
    renderSeekerNCSDetail(selectedCat);
  }
}

function renderNCSDetail(cat) {
  const group = document.getElementById('ncs-detail-group');
  const list = document.getElementById('ncs-detail-list');
  if (!cat) { group.style.display = 'none'; return; }
  group.style.display = 'block';
  list.innerHTML = cat.units.map(u => `
    <label style="display:flex; align-items:center; gap:8px; cursor:pointer; padding: 10px 14px; border: 1.5px solid var(--gray-200); border-radius: 8px; font-size: 13px; transition: all 0.2s;"
      onmouseover="this.style.borderColor='var(--primary)'" onmouseout="this.style.borderColor='var(--gray-200)'">
      <input type="checkbox" style="width:16px;height:16px;accent-color:var(--primary);"> ${u}
    </label>
  `).join('');
}

function renderSeekerNCSDetail(cat) {
  const section = document.getElementById('seeker-ncs-detail');
  const list = document.getElementById('seeker-detail-list');
  if (!cat) { section.style.display = 'none'; return; }
  section.style.display = 'block';
  list.innerHTML = cat.units.map(u => `
    <label style="display:flex; align-items:center; gap:8px; cursor:pointer; padding: 10px 14px; border: 1.5px solid var(--gray-200); border-radius: 8px; font-size: 13px; transition: all 0.2s;">
      <input type="checkbox" style="width:16px;height:16px;accent-color:var(--primary);"> ${u}
    </label>
  `).join('');
}

// ===================== COMPANY SECTIONS =====================
function showCompanySection(section) {
  const sections = ['dashboard', 'post-job', 'job-list', 'applicants', 'evaluate', 'results', 'pricing'];
  sections.forEach(s => {
    const el = document.getElementById('company-' + s);
    if (el) el.style.display = 'none';
  });
  const target = document.getElementById('company-' + section);
  if (target) target.style.display = '';

  document.querySelectorAll('.sidebar-menu a').forEach(a => a.classList.remove('active'));
  const menuMap = { dashboard: 0, 'post-job': 1, 'job-list': 2, applicants: 3, evaluate: 4, results: 5, pricing: 6 };
  const idx = menuMap[section];
  const links = document.querySelectorAll('.sidebar-menu a');
  if (links[idx]) links[idx].classList.add('active');

  if (section === 'dashboard') renderDashboard();
  if (section === 'applicants') renderApplicantList();
  if (section === 'job-list') renderJobList();
  if (section === 'results') renderResults();
  if (section === 'pricing') renderPricing();
  if (section === 'post-job') {
    renderNCSGrid('job-ncs-grid', null, false);
    renderEvalCriteria();
  }
}

// DASHBOARD
function renderDashboard() {
  const recents = document.getElementById('recent-applicants');
  recents.innerHTML = SAMPLE_APPLICANTS.slice(0, 3).map(a => `
    <div class="applicant-row" onclick="openApplicantEval(${a.id})">
      <div class="applicant-info">
        <div class="applicant-avatar">${a.avatar}</div>
        <div>
          <div class="applicant-name">${a.name}</div>
          <div class="applicant-ncs">${a.ncs} · ${a.unit}</div>
        </div>
      </div>
      <div>
        <div class="job-meta">
          <span class="badge ${STATUS_MAP[a.status].cls}">${STATUS_MAP[a.status].label}</span>
          <span style="font-size: 13px; color: var(--gray-400);">${a.date}</span>
        </div>
      </div>
      <div>
        ${a.total > 0 ? `<span style="font-size: 20px; font-weight: 800; color: var(--primary);">${a.total.toFixed(1)}</span><span style="font-size: 12px; color: var(--gray-400);">/5</span>` : '<span style="font-size: 13px; color: var(--gray-400);">미평가</span>'}
      </div>
    </div>
  `).join('');

  const chartEl = document.getElementById('ncs-stats-chart');
  const chartData = [
    { name: '정보통신', count: 98, color: '#3b82f6' },
    { name: '경영·회계', count: 56, color: '#10b981' },
    { name: '문화·디자인', count: 34, color: '#f59e0b' },
    { name: '기계', count: 28, color: '#8b5cf6' },
    { name: '금융·보험', count: 21, color: '#ef4444' },
  ];
  const max = Math.max(...chartData.map(d => d.count));
  chartEl.innerHTML = chartData.map(d => `
    <div style="display:grid; grid-template-columns: 100px 1fr 50px; align-items: center; gap: 12px; margin-bottom: 14px;">
      <div style="font-size: 13px; font-weight: 600; color: var(--gray-700);">${d.name}</div>
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${(d.count/max)*100}%; background: ${d.color};"></div>
      </div>
      <div style="font-size: 13px; font-weight: 700; color: var(--gray-700); text-align: right;">${d.count}명</div>
    </div>
  `).join('');
}

// JOB LIST
function renderJobList() {
  const el = document.getElementById('job-list-content');
  const jobs = [
    { title: '소프트웨어 개발자 (백엔드)', ncs: '정보통신', unit: '소프트웨어개발', applicants: 67, deadline: '2026.06.18', status: 'active' },
    { title: '데이터 분석가', ncs: '정보통신', unit: '데이터분석', applicants: 43, deadline: '2026.06.25', status: 'active' },
    { title: '경영기획 담당자', ncs: '경영·회계·사무', unit: '경영기획', applicants: 28, deadline: '2026.05.31', status: 'active' },
  ];
  el.innerHTML = jobs.map(j => `
    <div class="job-card">
      <div class="job-card-header">
        <div>
          <div class="job-title">${j.title}</div>
          <div class="job-meta">
            <span class="badge badge-blue">${j.ncs}</span>
            <span class="badge badge-purple">${j.unit}</span>
            <span class="badge badge-green">마감: ${j.deadline}</span>
          </div>
        </div>
        <div style="display:flex; gap:8px; align-items:center;">
          <span style="font-size: 14px; font-weight: 700; color: var(--primary);">${j.applicants}명</span>
          <span style="font-size: 12px; color: var(--gray-400);">지원</span>
        </div>
      </div>
      <div style="display:flex; gap: 8px; justify-content: flex-end;">
        <button class="btn btn-sm" style="background: var(--gray-100); color: var(--gray-700);" onclick="showCompanySection('applicants')">지원자 보기</button>
        <button class="btn btn-sm btn-blue">공고 수정</button>
      </div>
    </div>
  `).join('');
}

// APPLICANT LIST
function renderApplicantList() {
  const el = document.getElementById('applicant-list-content');
  el.innerHTML = SAMPLE_APPLICANTS.map(a => `
    <div class="applicant-row" onclick="openApplicantEval(${a.id})">
      <div class="applicant-info">
        <div class="applicant-avatar">${a.avatar}</div>
        <div>
          <div class="applicant-name">${a.name}</div>
          <div class="applicant-ncs">${a.ncs} · ${a.unit}</div>
        </div>
      </div>
      <div>
        <div class="job-meta">
          <span class="badge ${STATUS_MAP[a.status].cls}">${STATUS_MAP[a.status].label}</span>
          <span style="font-size: 13px; color: var(--gray-400);">${a.date} 지원</span>
        </div>
      </div>
      <div style="display:flex; align-items:center; gap: 8px;">
        ${a.total > 0 ? `<span style="font-size: 20px; font-weight: 800; color: var(--primary);">${a.total.toFixed(1)}</span><span style="font-size: 12px; color: var(--gray-400);">/5</span>` : '<span style="font-size: 13px; color: var(--gray-400);">미평가</span>'}
        <button class="btn btn-sm btn-blue" style="margin-left:8px;" onclick="event.stopPropagation(); openApplicantEval(${a.id})">평가하기</button>
      </div>
    </div>
  `).join('');
}

// OPEN APPLICANT EVAL MODAL
function openApplicantEval(id) {
  const a = SAMPLE_APPLICANTS.find(x => x.id === id);
  if (!a) return;
  currentEvalApplicant = a;
  currentRatings = { ...a.ratings };
  currentBasicRatings = { ...a.basicRatings };

  const content = document.getElementById('modal-applicant-content');
  content.innerHTML = `
    <!-- Profile -->
    <div class="detail-section">
      <div class="detail-section-title">👤 기본 정보</div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; font-size: 14px;">
        <div><span style="color:var(--gray-500);">이름:</span> <strong>${a.name}</strong></div>
        <div><span style="color:var(--gray-500);">지원일:</span> <strong>${a.date}</strong></div>
        <div><span style="color:var(--gray-500);">NCS 분야:</span> <strong>${a.ncs}</strong></div>
        <div><span style="color:var(--gray-500);">능력단위:</span> <strong>${a.unit}</strong></div>
        <div><span style="color:var(--gray-500);">상태:</span> <span class="badge ${STATUS_MAP[a.status].cls}">${STATUS_MAP[a.status].label}</span></div>
      </div>
    </div>

    <!-- Self Assessment -->
    <div class="detail-section">
      <div class="detail-section-title">📊 구직자 자가 역량 평가</div>
      <div style="font-size: 13px; color: var(--gray-500); margin-bottom: 12px;">구직자가 직접 작성한 NCS 능력단위별 자기평가</div>
      ${evalCriteriaList.map((c, i) => {
        const selfScore = Math.floor(Math.random() * 3) + 3;
        return `
        <div style="display:grid; grid-template-columns: 180px 1fr 60px; align-items:center; gap:12px; margin-bottom: 10px;">
          <div style="font-size: 13px; font-weight: 600;">${c}</div>
          <div style="display:flex; gap:4px;">
            ${[1,2,3,4,5].map(s => `<span style="font-size:16px; color:${s<=selfScore?'#f59e0b':'var(--gray-300)'};">★</span>`).join('')}
          </div>
          <div style="font-size: 14px; font-weight: 700; color: var(--accent);">${selfScore}/5</div>
        </div>`;
      }).join('')}
    </div>

    <!-- Cover Letter -->
    <div class="detail-section">
      <div class="detail-section-title">📝 자기소개서 요약</div>
      <div style="background: var(--gray-50); border-radius: 8px; padding: 16px; font-size: 14px; line-height: 1.7; color: var(--gray-700);">
        <strong>[지원 동기]</strong><br>
        NCS 정보통신 분야 소프트웨어개발 역량을 바탕으로 귀사의 디지털 전환 프로젝트에 기여하고자 지원하였습니다...<br><br>
        <strong>[직무 관련 경험]</strong><br>
        3년간의 백엔드 개발 경험을 통해 RESTful API 설계 및 마이크로서비스 아키텍처 구현 역량을 쌓았습니다...
      </div>
    </div>

    <!-- NCS Rating Section (5-point) -->
    <div class="rating-section">
      <div class="rating-title">⭐ NCS 직무역량 평가 <span style="font-size:12px; font-weight:500; color:var(--gray-500);">(5점 척도)</span></div>
      <div class="rating-grid" id="modal-rating-grid"></div>
      <div class="total-score" id="modal-total-score" style="margin-top:16px;">
        <div class="total-score-label">직무역량 평균 점수</div>
        <div class="total-score-value" id="modal-score-val">-</div>
        <div class="total-score-max">/ 5.00 점</div>
      </div>
    </div>

    <!-- Basic Competency Section (7-point) -->
    <div class="basic-rating-section">
      <div class="basic-rating-title">🧠 직업기초능력 평가 <span style="font-size:12px; font-weight:500; color:#7c3aed;">(7점 척도)</span></div>
      <div class="basic-rating-subtitle">
        <span class="scale-legend"><span style="width:12px;height:12px;border-radius:3px;background:#ef4444;display:inline-block;"></span> 1-2: 부족</span>
        <span class="scale-legend"><span style="width:12px;height:12px;border-radius:3px;background:#eab308;display:inline-block;"></span> 3-4: 보통</span>
        <span class="scale-legend"><span style="width:12px;height:12px;border-radius:3px;background:#22c55e;display:inline-block;"></span> 5-6: 우수</span>
        <span class="scale-legend"><span style="width:12px;height:12px;border-radius:3px;background:#059669;display:inline-block;"></span> 7: 탁월</span>
      </div>
      <div id="modal-basic-rating-grid"></div>
      <div class="basic-total-score">
        <div class="basic-total-box">
          <div class="basic-total-label">직업기초능력 평균</div>
          <div class="basic-total-value" id="modal-basic-score-val">-</div>
          <div class="basic-total-max">/ 7.00 점</div>
        </div>
        <div class="basic-total-box">
          <div class="basic-total-label">종합 환산 점수</div>
          <div class="basic-total-value" id="modal-combined-val">-</div>
          <div class="basic-total-max">/ 100 점</div>
        </div>
      </div>
    </div>

    <!-- Action Buttons -->
    <div style="display:flex; gap:12px; margin-top: 24px; justify-content: space-between;">
      <div style="display:flex; gap:8px;">
        <button class="btn btn-sm" style="background: var(--gray-100); color: var(--gray-700);">↓ PDF 저장</button>
        <button class="btn btn-sm" style="background: var(--gray-100); color: var(--gray-700);">이메일 발송</button>
      </div>
      <div style="display:flex; gap:8px;">
        <button class="btn btn-sm btn-danger" onclick="setStatus(${id},'failed')">불합격 처리</button>
        <button class="btn btn-sm btn-success" onclick="setStatus(${id},'passed')">합격 처리</button>
        <button class="btn btn-sm btn-blue" onclick="saveEval(${id})">평가 저장</button>
      </div>
    </div>
  `;

  renderModalRatingGrid();
  renderModalBasicRatingGrid();
  updateModalScore();
  updateBasicScore7();
  document.getElementById('modal-applicant').classList.add('open');
}

function renderModalRatingGrid() {
  const grid = document.getElementById('modal-rating-grid');
  if (!grid) return;
  grid.innerHTML = evalCriteriaList.map((c, i) => `
    <div class="rating-item">
      <div class="rating-label">${c}</div>
      <div class="star-group" id="stars-${i}">
        ${[1,2,3,4,5].map(s => `
          <div class="star ${(currentRatings[i]||0)>=s?'filled':''}"
            onmouseover="hoverStars(${i},${s})"
            onmouseout="unhoverStars(${i})"
            onclick="setStars(${i},${s})">★</div>
        `).join('')}
      </div>
      <div class="rating-score" id="score-${i}">${currentRatings[i] ? currentRatings[i]+'.0' : '-'}</div>
    </div>
  `).join('');
}

function renderModalBasicRatingGrid() {
  const grid = document.getElementById('modal-basic-rating-grid');
  if (!grid) return;
  grid.innerHTML = BASIC_COMPETENCIES.map(c => `
    <div class="basic-rating-item">
      <div class="basic-competency-icon">${c.icon}</div>
      <div>
        <div class="basic-competency-name">${c.name}</div>
        <div class="basic-competency-desc">${c.desc}</div>
      </div>
      <div class="score7-group" id="score7-${c.id}">
        ${[1,2,3,4,5,6,7].map(s => `
          <div class="score7-btn${(currentBasicRatings[c.id]||0)>=s?' active-'+s:''}"
            onmouseover="hoverScore7(${c.id},${s})"
            onmouseout="unhoverScore7(${c.id})"
            onclick="setScore7(${c.id},${s})"
            title="${SCALE7_LABELS[s]}">${s}</div>
        `).join('')}
      </div>
      <div class="score7-val" id="val7-${c.id}">${currentBasicRatings[c.id] ? '<span style="color:'+SCALE7_COLORS[currentBasicRatings[c.id]]+'">'+currentBasicRatings[c.id]+'</span>' : '-'}</div>
    </div>
  `).join('');
}

function hoverScore7(idx, val) {
  const group = document.getElementById('score7-' + idx);
  if (!group) return;
  group.querySelectorAll('.score7-btn').forEach((btn, i) => {
    btn.className = 'score7-btn' + (i < val ? ' hover-' + (i + 1) : '');
  });
}

function unhoverScore7(idx) {
  const group = document.getElementById('score7-' + idx);
  if (!group) return;
  const cur = currentBasicRatings[idx] || 0;
  group.querySelectorAll('.score7-btn').forEach((btn, i) => {
    btn.className = 'score7-btn' + (cur > i ? ' active-' + (i + 1) : '');
  });
}

function setScore7(idx, val) {
  currentBasicRatings[idx] = val;
  const group = document.getElementById('score7-' + idx);
  if (group) {
    group.querySelectorAll('.score7-btn').forEach((btn, i) => {
      btn.className = 'score7-btn' + (i < val ? ' active-' + (i + 1) : '');
    });
  }
  const valEl = document.getElementById('val7-' + idx);
  if (valEl) valEl.innerHTML = `<span style="color:${SCALE7_COLORS[val]};font-weight:800;">${val}</span>`;
  updateBasicScore7();
}

function updateBasicScore7() {
  const vals = Object.values(currentBasicRatings);
  const scoreEl = document.getElementById('modal-basic-score-val');
  const combinedEl = document.getElementById('modal-combined-val');
  if (!scoreEl) return;
  if (vals.length === 0) { scoreEl.textContent = '-'; if (combinedEl) combinedEl.textContent = '-'; return; }
  const avg7 = vals.reduce((a, b) => a + b, 0) / vals.length;
  scoreEl.textContent = avg7.toFixed(2);

  // Combined: 5-point (60%) + 7-point (40%), normalized to 100
  const ncsVals = Object.values(currentRatings);
  const avg5 = ncsVals.length > 0 ? ncsVals.reduce((a, b) => a + b, 0) / ncsVals.length : 0;
  const combined = ((avg5 / 5) * 60 + (avg7 / 7) * 40).toFixed(1);
  if (combinedEl) combinedEl.textContent = combined;
}

function hoverStars(idx, val) {
  for (let s = 1; s <= 5; s++) {
    const star = document.querySelector(`#stars-${idx} .star:nth-child(${s})`);
    if (star) star.className = 'star' + (s <= val ? ' filled-hover' : '');
  }
}

function unhoverStars(idx) {
  for (let s = 1; s <= 5; s++) {
    const star = document.querySelector(`#stars-${idx} .star:nth-child(${s})`);
    if (star) star.className = 'star' + (s <= (currentRatings[idx]||0) ? ' filled' : '');
  }
}

function setStars(idx, val) {
  currentRatings[idx] = val;
  for (let s = 1; s <= 5; s++) {
    const star = document.querySelector(`#stars-${idx} .star:nth-child(${s})`);
    if (star) star.className = 'star' + (s <= val ? ' filled' : '');
  }
  const scoreEl = document.getElementById('score-' + idx);
  if (scoreEl) scoreEl.textContent = val + '.0';
  updateModalScore();
}

function updateModalScore() {
  const vals = Object.values(currentRatings);
  const el = document.getElementById('modal-score-val');
  if (!el) return;
  if (vals.length === 0) { el.textContent = '-'; return; }
  const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
  el.textContent = avg.toFixed(2);
  updateBasicScore7();
}

function saveEval(id) {
  const a = SAMPLE_APPLICANTS.find(x => x.id === id);
  if (!a) return;
  a.ratings = { ...currentRatings };
  const vals = Object.values(currentRatings);
  a.total = vals.length > 0 ? vals.reduce((s, v) => s + v, 0) / vals.length : 0;
  a.basicRatings = { ...currentBasicRatings };
  const bvals = Object.values(currentBasicRatings);
  a.basicTotal = bvals.length > 0 ? bvals.reduce((s, v) => s + v, 0) / bvals.length : 0;
  showToast('직무역량 + 직업기초능력 평가가 저장되었습니다.', 'success');
}

function setStatus(id, status) {
  const a = SAMPLE_APPLICANTS.find(x => x.id === id);
  if (a) a.status = status;
  closeModal('modal-applicant');
  renderApplicantList();
  showToast(STATUS_MAP[status].label + ' 처리되었습니다.', 'success');
}

// RESULTS
function renderResults() {
  const el = document.getElementById('results-content');
  const evaluated = SAMPLE_APPLICANTS.filter(a => a.total > 0);
  const sorted = [...evaluated].sort((a, b) => b.total - a.total);

  // tabs: 직무역량 / 기초역량 / 종합
  el.innerHTML = `
    <div style="margin-bottom: 20px;">
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:8px;">
        <div style="font-size: 13px; color: var(--gray-500);">평가 완료 ${evaluated.length}명 / 전체 ${SAMPLE_APPLICANTS.length}명</div>
        <div style="display:flex; gap:8px;">
          <span class="badge badge-blue">직무역량: 5점 척도</span>
          <span class="badge badge-purple">직업기초능력: 7점 척도</span>
        </div>
      </div>
      <div class="progress-bar" style="height: 10px;">
        <div class="progress-fill" style="width: ${(evaluated.length/SAMPLE_APPLICANTS.length)*100}%;"></div>
      </div>
    </div>
    <div class="tabs" id="result-tabs">
      <button class="tab active" onclick="switchResultTab('ncs')">⭐ NCS 직무역량 (5점)</button>
      <button class="tab" onclick="switchResultTab('basic')">🧠 직업기초능력 (7점)</button>
      <button class="tab" onclick="switchResultTab('combined')">📊 종합 순위</button>
    </div>

    <!-- NCS 직무역량 결과 -->
    <div id="result-ncs" class="tab-content active">
      <div style="overflow-x:auto;">
      <table class="matrix-table">
        <thead><tr>
          <th>순위</th><th>이름</th><th>NCS 분야</th><th>능력단위</th>
          ${evalCriteriaList.map(c => `<th>${c}</th>`).join('')}
          <th>평균</th><th>상태</th>
        </tr></thead>
        <tbody>
          ${[...sorted].map((a, i) => `
            <tr>
              <td style="font-weight:700;color:var(--primary);">${i+1}</td>
              <td><div style="display:flex;align-items:center;gap:8px;">
                <div class="applicant-avatar" style="width:32px;height:32px;font-size:13px;">${a.avatar}</div>${a.name}
              </div></td>
              <td>${a.ncs}</td>
              <td><span class="badge badge-blue">${a.unit}</span></td>
              ${evalCriteriaList.map((_, j) => `<td style="text-align:center;">${a.ratings[j]?`<span style="color:#f59e0b;font-weight:700;">★${a.ratings[j]}</span>`:'<span style="color:var(--gray-300);">-</span>'}</td>`).join('')}
              <td style="text-align:center;font-size:16px;font-weight:800;color:${a.total>=4?'var(--success)':a.total>=3?'var(--primary)':'var(--danger)'};">${a.total.toFixed(2)}</td>
              <td><span class="badge ${STATUS_MAP[a.status].cls}">${STATUS_MAP[a.status].label}</span></td>
            </tr>`).join('')}
        </tbody>
      </table>
      </div>
    </div>

    <!-- 직업기초능력 결과 -->
    <div id="result-basic" class="tab-content">
      <div style="overflow-x:auto;">
      <table class="matrix-table">
        <thead><tr>
          <th>순위</th><th>이름</th>
          ${BASIC_COMPETENCIES.map(c => `<th>${c.icon} ${c.name}</th>`).join('')}
          <th>평균(/7)</th><th>상태</th>
        </tr></thead>
        <tbody>
          ${[...SAMPLE_APPLICANTS].filter(a=>a.basicTotal>0).sort((a,b)=>b.basicTotal-a.basicTotal).map((a,i) => `
            <tr>
              <td style="font-weight:700;color:#7c3aed;">${i+1}</td>
              <td><div style="display:flex;align-items:center;gap:8px;">
                <div class="applicant-avatar" style="width:32px;height:32px;font-size:13px;background:linear-gradient(135deg,#7c3aed,#a78bfa);">${a.avatar}</div>${a.name}
              </div></td>
              ${BASIC_COMPETENCIES.map(c => `<td style="text-align:center;">${a.basicRatings[c.id]?`<span style="font-weight:700;color:${SCALE7_COLORS[a.basicRatings[c.id]]};">${a.basicRatings[c.id]}</span>`:'<span style="color:var(--gray-300);">-</span>'}</td>`).join('')}
              <td style="text-align:center;font-size:16px;font-weight:800;color:${a.basicTotal>=5?'var(--success)':a.basicTotal>=3.5?'#7c3aed':'var(--danger)'};">${a.basicTotal.toFixed(2)}</td>
              <td><span class="badge ${STATUS_MAP[a.status].cls}">${STATUS_MAP[a.status].label}</span></td>
            </tr>`).join('')}
        </tbody>
      </table>
      </div>
    </div>

    <!-- 종합 순위 -->
    <div id="result-combined" class="tab-content">
      <div style="font-size:12px;color:var(--gray-500);margin-bottom:12px;">종합 환산: NCS직무역량 60% + 직업기초능력 40% = 100점 만점</div>
      <div style="overflow-x:auto;">
      <table class="matrix-table">
        <thead><tr>
          <th>순위</th><th>이름</th><th>NCS 분야</th>
          <th>직무역량 (/5)</th><th>직업기초능력 (/7)</th>
          <th style="background:#1e3a8a;">종합 점수 (/100)</th>
          <th>상태</th>
        </tr></thead>
        <tbody>
          ${SAMPLE_APPLICANTS.filter(a=>a.total>0||a.basicTotal>0)
            .map(a => ({ ...a, combined: ((a.total/5)*60 + (a.basicTotal/7)*40) }))
            .sort((a,b)=>b.combined-a.combined)
            .map((a,i)=>`
            <tr>
              <td style="font-weight:700;color:var(--primary);">${i+1}</td>
              <td><div style="display:flex;align-items:center;gap:8px;">
                <div class="applicant-avatar" style="width:32px;height:32px;font-size:13px;">${a.avatar}</div>${a.name}
              </div></td>
              <td><span class="badge badge-blue">${a.ncs}</span></td>
              <td style="text-align:center;"><span style="color:#f59e0b;font-weight:700;">${a.total>0?'★'+a.total.toFixed(2):'-'}</span></td>
              <td style="text-align:center;"><span style="color:${SCALE7_COLORS[Math.round(a.basicTotal)]||'var(--gray-400)'};font-weight:700;">${a.basicTotal>0?a.basicTotal.toFixed(2):'-'}</span></td>
              <td style="text-align:center;">
                <span style="font-size:20px;font-weight:800;color:${a.combined>=75?'var(--success)':a.combined>=55?'var(--primary)':'var(--danger)'};">${a.combined.toFixed(1)}</span>
                <div style="margin-top:4px;">
                  <div class="progress-bar" style="height:6px;"><div class="progress-fill" style="width:${a.combined}%;"></div></div>
                </div>
              </td>
              <td><span class="badge ${STATUS_MAP[a.status].cls}">${STATUS_MAP[a.status].label}</span></td>
            </tr>`).join('')}
        </tbody>
      </table>
      </div>
    </div>
  `;
}

// EVAL CRITERIA
function renderEvalCriteria() {
  const el = document.getElementById('eval-criteria');
  if (!el) return;
  el.innerHTML = evalCriteriaList.map((c, i) => `
    <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
      <input type="text" value="${c}" style="flex:1;" onchange="evalCriteriaList[${i}]=this.value">
      <button type="button" onclick="removeCriteria(${i})" style="background:none;border:none;cursor:pointer;color:var(--danger);font-size:18px;">✕</button>
    </div>
  `).join('');
}

function addCriteria() {
  evalCriteriaList.push('새 평가 항목');
  renderEvalCriteria();
}

function removeCriteria(i) {
  evalCriteriaList.splice(i, 1);
  renderEvalCriteria();
}

// PRICING
const PRICING_PLANS = [
  {
    id: 'basic', name: '베이직', price: 10000, priceLabel: '1만원',
    color: '#6b7280', colorLight: '#f3f4f6', colorBorder: '#d1d5db',
    badge: '',
    features: [
      '구직자 이력서 열람 (1건)',
      'NCS 직무역량 5점 평가',
      '지원자 상태 관리',
      '결과 리포트 (텍스트)',
    ],
    limits: '매칭 1건 · 공고 1개',
    desc: '소규모 채용 또는 단건 검토에 적합',
  },
  {
    id: 'standard', name: '스탠다드', price: 50000, priceLabel: '5만원',
    color: '#2563eb', colorLight: '#eff6ff', colorBorder: '#bfdbfe',
    badge: '인기',
    features: [
      '구직자 이력서 열람 (최대 10건)',
      'NCS 직무역량 5점 평가',
      '직업기초능력 7점 평가',
      '종합 환산 점수 제공',
      '결과 리포트 (PDF)',
      '이메일 알림',
    ],
    limits: '매칭 10건 · 공고 3개',
    desc: '중소기업 정기 채용에 최적화된 플랜',
  },
  {
    id: 'pro', name: '프로', price: 100000, priceLabel: '10만원',
    color: '#7c3aed', colorLight: '#f5f3ff', colorBorder: '#c4b5fd',
    badge: '추천',
    features: [
      '구직자 이력서 열람 (최대 50건)',
      'NCS 직무역량 5점 평가',
      '직업기초능력 7점 평가',
      '종합 환산 점수 + 순위표',
      '결과 리포트 (PDF + Excel)',
      '이메일 · SMS 알림',
      '지원자 면접 일정 연동',
      '1:1 채용 컨설팅 1회',
    ],
    limits: '매칭 50건 · 공고 10개',
    desc: '중견·대기업 대규모 채용 프로세스',
  },
  {
    id: 'enterprise', name: '엔터프라이즈', price: 1000000, priceLabel: '100만원',
    color: '#b45309', colorLight: '#fffbeb', colorBorder: '#fde68a',
    badge: '무제한',
    features: [
      '이력서 열람 무제한',
      'NCS 직무역량 5점 평가',
      '직업기초능력 7점 평가',
      '종합 환산 점수 + AI 분석',
      '맞춤형 평가 항목 설계',
      '전담 채용 매니저 배정',
      '결과 리포트 전 양식 제공',
      '면접 일정·합격 통보 자동화',
      '연간 채용 데이터 분석 보고서',
    ],
    limits: '무제한 매칭 · 공고 무제한',
    desc: '대기업·공기업 연간 채용 계약 서비스',
  },
];

let selectedPlan = null;

function renderPricing() {
  const el = document.getElementById('company-pricing');
  el.innerHTML = `
    <div class="panel">
      <div class="panel-header">
        <div>
          <div class="panel-title">💳 NCS 매칭 수수료 플랜</div>
          <div style="font-size:13px;color:var(--gray-500);margin-top:4px;">매칭 성사 시 적용되는 플랜을 선택하세요. 부가세(VAT) 별도.</div>
        </div>
      </div>

      <!-- Plan Cards -->
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:20px;margin-bottom:32px;">
        ${PRICING_PLANS.map(p => `
          <div id="plan-card-${p.id}" onclick="selectPlan('${p.id}')"
            style="border:2px solid ${p.colorBorder};border-radius:14px;padding:24px;background:${p.colorLight};cursor:pointer;position:relative;transition:all 0.2s;">
            ${p.badge ? `<div style="position:absolute;top:14px;right:14px;background:${p.color};color:#fff;font-size:11px;font-weight:700;padding:3px 10px;border-radius:20px;">${p.badge}</div>` : ''}
            <div style="font-size:13px;font-weight:700;color:${p.color};margin-bottom:4px;">${p.name}</div>
            <div style="font-size:30px;font-weight:800;color:${p.color};margin-bottom:2px;">${p.priceLabel}</div>
            <div style="font-size:11px;color:var(--gray-500);margin-bottom:16px;">/ 매칭 건당</div>
            <div style="font-size:12px;color:var(--gray-600);margin-bottom:12px;padding:8px 10px;background:rgba(255,255,255,0.7);border-radius:6px;">${p.desc}</div>
            <ul style="list-style:none;display:flex;flex-direction:column;gap:6px;">
              ${p.features.map(f => `<li style="display:flex;align-items:flex-start;gap:6px;font-size:12px;color:var(--gray-700);">
                <span style="color:${p.color};font-weight:700;flex-shrink:0;">✓</span>${f}
              </li>`).join('')}
            </ul>
            <div style="margin-top:14px;padding-top:12px;border-top:1px solid ${p.colorBorder};font-size:11px;font-weight:600;color:${p.color};">${p.limits}</div>
          </div>
        `).join('')}
      </div>

      <!-- Selected Plan Summary -->
      <div id="plan-summary" style="display:none;background:var(--gray-50);border:1.5px solid var(--gray-200);border-radius:12px;padding:24px;margin-bottom:24px;">
        <div style="font-size:15px;font-weight:700;margin-bottom:16px;">선택된 플랜 결제 정보</div>
        <div id="plan-summary-content"></div>
        <div style="display:flex;gap:12px;margin-top:20px;">
          <button class="btn btn-sm" style="background:var(--gray-100);color:var(--gray-700);" onclick="document.getElementById('plan-summary').style.display='none';selectedPlan=null;document.querySelectorAll('[id^=plan-card-]').forEach(c=>c.style.boxShadow='');">선택 취소</button>
          <button class="btn btn-blue" onclick="processPlanPayment()">결제 진행하기</button>
        </div>
      </div>

      <!-- Usage History -->
      <div style="margin-top:8px;">
        <div style="font-size:15px;font-weight:700;margin-bottom:16px;">📋 수수료 이용 내역</div>
        <table class="matrix-table">
          <thead>
            <tr><th>날짜</th><th>플랜</th><th>매칭 기업/직무</th><th>지원자</th><th>금액</th><th>상태</th></tr>
          </thead>
          <tbody>
            <tr>
              <td>2026.05.15</td>
              <td><span class="badge badge-purple">프로</span></td>
              <td>정보통신 &gt; 소프트웨어개발</td>
              <td>박준혁</td>
              <td style="font-weight:700;">100,000원</td>
              <td><span class="badge badge-green">결제 완료</span></td>
            </tr>
            <tr>
              <td>2026.05.10</td>
              <td><span class="badge badge-blue">스탠다드</span></td>
              <td>경영·회계·사무 &gt; 경영기획</td>
              <td>이수연 외 2명</td>
              <td style="font-weight:700;">50,000원</td>
              <td><span class="badge badge-green">결제 완료</span></td>
            </tr>
            <tr>
              <td>2026.04.28</td>
              <td><span class="badge" style="background:#f3f4f6;color:#374151;">베이직</span></td>
              <td>금융·보험 &gt; FP컨설팅</td>
              <td>김민준</td>
              <td style="font-weight:700;">10,000원</td>
              <td><span class="badge badge-green">결제 완료</span></td>
            </tr>
          </tbody>
        </table>
        <div style="display:flex;justify-content:flex-end;align-items:center;gap:16px;margin-top:16px;padding-top:12px;border-top:1px solid var(--gray-200);">
          <span style="font-size:14px;color:var(--gray-500);">총 결제 금액</span>
          <span style="font-size:22px;font-weight:800;color:var(--primary);">160,000원</span>
        </div>
      </div>
    </div>
  `;
}

function selectPlan(id) {
  selectedPlan = PRICING_PLANS.find(p => p.id === id);
  document.querySelectorAll('[id^="plan-card-"]').forEach(c => {
    c.style.boxShadow = '';
    c.style.transform = '';
  });
  const card = document.getElementById('plan-card-' + id);
  card.style.boxShadow = `0 0 0 3px ${selectedPlan.color}`;
  card.style.transform = 'translateY(-2px)';

  const summary = document.getElementById('plan-summary');
  const content = document.getElementById('plan-summary-content');
  summary.style.display = 'block';
  content.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;">
      <div>
        <div style="font-size:12px;color:var(--gray-500);">플랜명</div>
        <div style="font-size:16px;font-weight:700;color:${selectedPlan.color};">${selectedPlan.name}</div>
      </div>
      <div>
        <div style="font-size:12px;color:var(--gray-500);">수수료 (VAT 별도)</div>
        <div style="font-size:16px;font-weight:700;">${selectedPlan.price.toLocaleString()}원</div>
      </div>
      <div>
        <div style="font-size:12px;color:var(--gray-500);">VAT (10%)</div>
        <div style="font-size:16px;font-weight:700;">${(selectedPlan.price * 0.1).toLocaleString()}원</div>
      </div>
    </div>
    <div style="margin-top:16px;padding:14px;background:#fff;border-radius:8px;border:1.5px solid ${selectedPlan.colorBorder};display:flex;justify-content:space-between;align-items:center;">
      <span style="font-weight:700;">최종 결제 금액</span>
      <span style="font-size:22px;font-weight:800;color:${selectedPlan.color};">${(selectedPlan.price * 1.1).toLocaleString()}원</span>
    </div>
    <div style="margin-top:12px;font-size:12px;color:var(--gray-500);">${selectedPlan.limits} &nbsp;·&nbsp; ${selectedPlan.desc}</div>
  `;
}

function processPlanPayment() {
  if (!selectedPlan) return;
  openPaymentModal(selectedPlan);
}

function openPaymentModal(plan) {
  const content = document.getElementById('payment-content');
  const total = (plan.price * 1.1).toLocaleString();
  content.innerHTML = `
    <!-- Plan Summary Bar -->
    <div style="background:${plan.colorLight};border:1.5px solid ${plan.colorBorder};border-radius:10px;padding:14px 18px;margin-bottom:24px;display:flex;justify-content:space-between;align-items:center;">
      <div>
        <div style="font-size:12px;color:var(--gray-500);">결제 플랜</div>
        <div style="font-size:16px;font-weight:700;color:${plan.color};">${plan.name} — ${plan.priceLabel}</div>
      </div>
      <div style="text-align:right;">
        <div style="font-size:12px;color:var(--gray-500);">VAT 포함 합계</div>
        <div style="font-size:22px;font-weight:800;color:${plan.color};">${total}원</div>
      </div>
    </div>

    <!-- Virtual Card Preview -->
    <div id="card-preview" style="background:linear-gradient(135deg,#1e40af,#0ea5e9);border-radius:16px;padding:24px;color:#fff;margin-bottom:24px;position:relative;overflow:hidden;min-height:160px;">
      <div style="position:absolute;top:-30px;right:-30px;width:140px;height:140px;border-radius:50%;background:rgba(255,255,255,0.08);"></div>
      <div style="position:absolute;bottom:-40px;left:-20px;width:180px;height:180px;border-radius:50%;background:rgba(255,255,255,0.05);"></div>
      <div style="font-size:13px;opacity:0.7;margin-bottom:24px;letter-spacing:1px;">NCS RECRUIT PAY</div>
      <div style="font-size:20px;font-weight:700;letter-spacing:4px;margin-bottom:20px;" id="card-num-display">•••• •••• •••• ••••</div>
      <div style="display:flex;justify-content:space-between;align-items:flex-end;">
        <div>
          <div style="font-size:10px;opacity:0.6;margin-bottom:2px;">카드 소유자</div>
          <div style="font-size:13px;font-weight:600;" id="card-name-display">홍 길 동</div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:10px;opacity:0.6;margin-bottom:2px;">유효기간</div>
          <div style="font-size:13px;font-weight:600;" id="card-exp-display">MM / YY</div>
        </div>
      </div>
    </div>

    <!-- Card Form -->
    <div id="payment-form-area">
      <div class="form-group">
        <label>카드 번호</label>
        <input type="text" id="card-number" placeholder="0000 0000 0000 0000" maxlength="19"
          oninput="fmtCardNum(this)" style="font-size:18px;letter-spacing:2px;font-family:monospace;">
      </div>
      <div class="form-row">
        <div class="form-group">
          <label>유효기간</label>
          <input type="text" id="card-exp" placeholder="MM / YY" maxlength="7" oninput="fmtExpiry(this)">
        </div>
        <div class="form-group">
          <label>CVV / CVC</label>
          <input type="text" id="card-cvv" placeholder="•••" maxlength="4" oninput="this.value=this.value.replace(/\D/g,'')">
        </div>
      </div>
      <div class="form-group">
        <label>카드 소유자 이름</label>
        <input type="text" id="card-holder" placeholder="홍 길 동" oninput="document.getElementById('card-name-display').textContent=this.value||'홍 길 동'">
      </div>
      <div class="form-group">
        <label>할부 선택</label>
        <select id="card-installment">
          <option value="0">일시불</option>
          <option value="2">2개월</option>
          <option value="3">3개월</option>
          <option value="6">6개월</option>
          <option value="12">12개월 (무이자)</option>
        </select>
      </div>

      <!-- Payment Partners -->
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px;">
        ${['신한','국민','하나','우리','롯데','현대','삼성','BC'].map(n=>`
          <div style="padding:6px 12px;border:1.5px solid var(--gray-200);border-radius:8px;font-size:12px;font-weight:600;cursor:pointer;transition:all 0.15s;"
            onmouseover="this.style.borderColor='var(--primary)';this.style.color='var(--primary)'"
            onmouseout="this.style.borderColor='var(--gray-200)';this.style.color=''">${n}카드</div>
        `).join('')}
      </div>

      <div style="display:flex;gap:10px;">
        <button class="btn" style="flex:1;background:var(--gray-100);color:var(--gray-700);" onclick="closeModal('modal-payment')">취소</button>
        <button class="btn btn-blue" style="flex:2;" onclick="submitPayment('${plan.id}','${total}')">
          🔒 ${total}원 결제하기
        </button>
      </div>
      <div style="text-align:center;font-size:11px;color:var(--gray-400);margin-top:12px;">
        SSL 암호화 보안 결제 · 개인정보 안전 처리
      </div>
    </div>
  `;
  document.getElementById('modal-payment').classList.add('open');
}

function fmtCardNum(input) {
  let v = input.value.replace(/\D/g, '').slice(0, 16);
  v = v.replace(/(.{4})/g, '$1 ').trim();
  input.value = v;
  const display = document.getElementById('card-num-display');
  const parts = v.replace(/ /g,'').padEnd(16,'•');
  display.textContent = parts.slice(0,4)+' '+parts.slice(4,8)+' '+parts.slice(8,12)+' '+parts.slice(12,16);
}

function fmtExpiry(input) {
  let v = input.value.replace(/\D/g,'').slice(0,4);
  if (v.length > 2) v = v.slice(0,2)+' / '+v.slice(2);
  input.value = v;
  document.getElementById('card-exp-display').textContent = v || 'MM / YY';
}

function submitPayment(planId, total) {
  const num = document.getElementById('card-number').value.replace(/\s/g,'');
  const exp = document.getElementById('card-exp').value;
  const cvv = document.getElementById('card-cvv').value;
  const holder = document.getElementById('card-holder').value;
  if (num.length < 16) { showToast('카드 번호를 올바르게 입력하세요.', 'error'); return; }
  if (!exp || exp.length < 7) { showToast('유효기간을 입력하세요.', 'error'); return; }
  if (cvv.length < 3) { showToast('CVV를 입력하세요.', 'error'); return; }
  if (!holder.trim()) { showToast('카드 소유자 이름을 입력하세요.', 'error'); return; }

  // Processing animation
  const area = document.getElementById('payment-form-area');
  area.innerHTML = `
    <div style="text-align:center;padding:32px 0;">
      <div style="font-size:48px;margin-bottom:16px;animation:spin 1s linear infinite;display:inline-block;">⚙️</div>
      <div style="font-size:16px;font-weight:700;color:var(--primary);">결제 처리 중...</div>
      <div style="font-size:13px;color:var(--gray-500);margin-top:8px;">잠시만 기다려 주세요.</div>
    </div>
  `;
  const plan = PRICING_PLANS.find(p => p.id === planId);

  setTimeout(() => {
    area.innerHTML = `
      <div style="text-align:center;padding:24px 0;">
        <div style="font-size:64px;margin-bottom:16px;">✅</div>
        <div style="font-size:22px;font-weight:800;color:var(--success);margin-bottom:8px;">결제 완료!</div>
        <div style="font-size:14px;color:var(--gray-600);line-height:1.8;">
          <strong>${plan ? plan.name : ''} 플랜</strong> ${total}원이 승인되었습니다.<br>
          카드: ${num.slice(0,4)} •••• •••• ${num.slice(12)}<br>
          승인번호: <strong>NCS-${Date.now().toString().slice(-8)}</strong>
        </div>
        <div style="margin-top:20px;padding:14px;background:var(--gray-50);border-radius:8px;font-size:12px;color:var(--gray-500);">
          영수증이 등록 이메일로 발송됩니다.
        </div>
        <button class="btn btn-blue" style="margin-top:20px;" onclick="closeModal('modal-payment');document.getElementById('plan-summary').style.display='none';">
          확인
        </button>
      </div>
    `;
    showToast('결제가 완료되었습니다!', 'success');
  }, 2000);
}

// RESULT TABS
function switchResultTab(name) {
  document.querySelectorAll('#result-ncs, #result-basic, #result-combined').forEach(el => el.classList.remove('active'));
  document.getElementById('result-' + name).classList.add('active');
  document.querySelectorAll('#result-tabs .tab').forEach(t => t.classList.remove('active'));
  const map = { ncs: 0, basic: 1, combined: 2 };
  document.querySelectorAll('#result-tabs .tab')[map[name]].classList.add('active');
}

// JOB SUBMIT
function submitJob(e) {
  e.preventDefault();
  showToast('채용 공고가 등록되었습니다!', 'success');
  showCompanySection('job-list');
}

// ===================== SEEKER =====================
let currentSeekerStep = 2;

function seekerNextStep(step) {
  document.querySelectorAll('[id^="seeker-step-"]').forEach(el => el.style.display = 'none');
  document.getElementById('seeker-step-' + step).style.display = '';
  currentSeekerStep = step;

  for (let i = 1; i <= 5; i++) {
    const s = document.getElementById('step-' + i);
    if (!s) continue;
    s.className = 'step' + (i < step ? ' done' : i === step ? ' active' : '');
    if (i < step) s.querySelector('.step-num').textContent = '✓';
    else s.querySelector('.step-num').textContent = i;
  }

  if (step === 3) renderSelfAssessment();
  if (step === 4) renderIntroLetter();
  if (step === 5) { showToast('지원이 완료되었습니다!', 'success'); }
}

function renderSelfAssessment() {
  const cat = NCS_CATEGORIES.find(c => c.id === 'it') || NCS_CATEGORIES[0];
  const el = document.getElementById('self-assessment-content');
  el.innerHTML = `
    <div style="background: #eff6ff; border: 1.5px solid #bfdbfe; border-radius: 10px; padding: 14px 18px; font-size: 13px; color: var(--primary); margin-bottom: 20px;">
      💡 <strong>선택 직무:</strong> ${cat.name} &gt; ${cat.units.slice(0,2).join(', ')} — 아래 능력단위별로 본인 수준을 솔직하게 평가해 주세요.
    </div>
    <table class="matrix-table">
      <thead>
        <tr>
          <th>능력단위</th>
          <th>지식 (K)</th>
          <th>기술 (S)</th>
          <th>태도 (A)</th>
          <th>경험 기간</th>
        </tr>
      </thead>
      <tbody>
        ${cat.units.map(u => `
          <tr>
            <td style="font-weight:600;">${u}</td>
            <td><div class="self-rate-stars" data-type="k-${u}">${renderSelfStars('k-'+u)}</div></td>
            <td><div class="self-rate-stars" data-type="s-${u}">${renderSelfStars('s-'+u)}</div></td>
            <td><div class="self-rate-stars" data-type="a-${u}">${renderSelfStars('a-'+u)}</div></td>
            <td>
              <select style="font-size:12px; padding: 4px 8px;">
                <option>없음</option>
                <option>6개월 미만</option>
                <option>6개월~1년</option>
                <option>1~3년</option>
                <option>3년 이상</option>
              </select>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;

  // Attach events
  document.querySelectorAll('.self-star').forEach(star => {
    star.addEventListener('click', function() {
      const group = this.parentElement;
      const val = parseInt(this.dataset.val);
      group.querySelectorAll('.self-star').forEach((s, i) => {
        s.classList.toggle('on', i < val);
      });
    });
  });

  // Append 직업기초능력 7점 자가평가
  const selfEl = document.getElementById('self-assessment-content');
  selfEl.insertAdjacentHTML('beforeend', `
    <div style="margin-top:32px;">
      <div style="background:linear-gradient(135deg,#f5f3ff,#ede9fe);border:1.5px solid #c4b5fd;border-radius:10px;padding:20px;">
        <div style="font-size:15px;font-weight:700;color:#5b21b6;margin-bottom:6px;">🧠 직업기초능력 자가평가 (7점 척도)</div>
        <div style="font-size:12px;color:#7c3aed;margin-bottom:16px;">7가지 직업공통능력을 본인 수준에 맞게 솔직하게 평가해 주세요.</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;" id="self-basic-grid"></div>
        <div style="display:flex;align-items:center;gap:8px;margin-top:16px;font-size:11px;color:#7c3aed;flex-wrap:wrap;">
          ${[1,2,3,4,5,6,7].map(n=>`<span style="display:flex;align-items:center;gap:3px;"><span style="width:18px;height:18px;border-radius:4px;background:${SCALE7_COLORS[n]};display:inline-block;"></span>${n}: ${SCALE7_LABELS[n]}</span>`).join('')}
        </div>
      </div>
    </div>
  `);

  // Render 7-point self-assessment cards
  const selfBasicGrid = document.getElementById('self-basic-grid');
  if (selfBasicGrid) {
    selfBasicGrid.innerHTML = BASIC_COMPETENCIES.map(c => `
      <div style="background:#fff;border:1.5px solid #e9d5ff;border-radius:8px;padding:14px;">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px;">
          <span style="font-size:20px;">${c.icon}</span>
          <div>
            <div style="font-size:13px;font-weight:700;color:#4c1d95;">${c.name}</div>
            <div style="font-size:11px;color:#7c3aed;">${c.desc}</div>
          </div>
        </div>
        <div style="display:flex;gap:4px;" id="self7-${c.id}">
          ${[1,2,3,4,5,6,7].map(s=>`<button class="self7-btn" onclick="setSelf7(${c.id},${s})" title="${SCALE7_LABELS[s]}">${s}</button>`).join('')}
        </div>
        <div style="font-size:11px;color:var(--gray-400);margin-top:6px;" id="self7-label-${c.id}">선택 안 함</div>
      </div>
    `).join('');
  }
}

function renderSelfStars(key) {
  return [1,2,3,4,5].map(i => `<span class="self-star" data-val="${i}">★</span>`).join('');
}

function setSelf7(idx, val) {
  const group = document.getElementById('self7-' + idx);
  if (!group) return;
  group.querySelectorAll('.self7-btn').forEach((btn, i) => {
    btn.className = 'self7-btn' + (i < val ? ' s' + (i + 1) : '');
  });
  const label = document.getElementById('self7-label-' + idx);
  if (label) label.innerHTML = `<span style="color:${SCALE7_COLORS[val]};font-weight:700;">${val}점 — ${SCALE7_LABELS[val]}</span>`;
}

function renderIntroLetter() {
  const el = document.getElementById('intro-letter-content');
  const prompts = [
    { title: '지원 동기', hint: 'NCS 직무 역량과 귀사 직무 연관성, 지원 이유를 작성하세요.', max: 500 },
    { title: '직무 관련 경험 및 역량', hint: 'NCS 능력단위에 해당하는 본인의 경험, 프로젝트, 성과를 구체적으로 작성하세요.', max: 700 },
    { title: '강점 및 차별화 요소', hint: '타 지원자 대비 본인만의 강점과 직무 적합성을 설명하세요.', max: 500 },
    { title: '입사 후 목표', hint: '입사 후 NCS 역량을 바탕으로 이루고자 하는 목표와 성장 계획을 작성하세요.', max: 500 },
  ];

  el.innerHTML = prompts.map((p, i) => `
    <div class="form-group">
      <label>${i+1}. ${p.title} <span style="font-size:11px; color:var(--gray-400); font-weight:400;">(최대 ${p.max}자)</span></label>
      <div style="font-size: 12px; color: var(--primary); background: #eff6ff; padding: 8px 12px; border-radius: 6px; margin-bottom: 8px;">
        💡 ${p.hint}
      </div>
      <textarea placeholder="${p.hint}" style="min-height: 120px;" maxlength="${p.max}"
        oninput="this.nextElementSibling.textContent=this.value.length+'/${p.max}자'"></textarea>
      <div style="text-align:right; font-size: 11px; color: var(--gray-400);">0/${p.max}자</div>
    </div>
  `).join('');
}

// ===================== UTILS =====================
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function showToast(msg, type = '') {
  const t = document.getElementById('toast');
  t.textContent = type === 'success' ? '✓  ' + msg : msg;
  t.className = 'toast show' + (type ? ' ' + type : '');
  setTimeout(() => t.className = 'toast', 2800);
}

// Close modal on overlay click
document.getElementById('modal-applicant').addEventListener('click', function(e) {
  if (e.target === this) closeModal('modal-applicant');
});
document.getElementById('modal-payment').addEventListener('click', function(e) {
  if (e.target === this) closeModal('modal-payment');
});

// ===================== INIT =====================
renderNCSGrid('home-ncs-grid', null, true);

// Home NCS chips navigate to seeker
document.addEventListener('DOMContentLoaded', () => {
  const homeGrid = document.getElementById('home-ncs-grid');
  if (homeGrid) {
    homeGrid.querySelectorAll('.ncs-chip').forEach(chip => {
      chip.addEventListener('click', () => {});
    });
  }
});

// Render seeker NCS on page load
renderNCSGrid('seeker-ncs-grid', null, true);

// Init step 2 visible
document.getElementById('seeker-step-1').style.display = 'none';
document.getElementById('seeker-step-2').style.display = '';
