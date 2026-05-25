# NCS 채용 매칭 플랫폼

국가직무능력표준(NCS)에 기반한 체계적인 채용 매칭 플랫폼입니다. 기업의 직무 요건과 구직자의 역량을 NCS 기준에 따라 정밀하게 연결합니다.

## 📋 프로젝트 구조

```
ncs-recruit-platform/
├── index.html          # 메인 HTML 파일
├── app.js              # 모든 JavaScript 로직
├── package.json        # 프로젝트 설정
└── README.md           # 문서
```

## 🚀 시작하기

### 1. 로컬 개발 서버 실행 (Python)
```bash
# Python 3.x 사용
python -m http.server 8000

# 또는 Python 2.x
python -m SimpleHTTPServer 8000
```

브라우저에서 http://localhost:8000 접속

### 2. VS Code Live Server 사용
1. Live Server 확장 설치
2. index.html 우클릭 → "Open with Live Server"

## 🎯 주요 기능

### 홈페이지
- NCS 24개 직업분류 소개
- 플랫폼 특징 (직무 적합도, 이중 척도, 체계적 자기소개서)
- 통계 대시보드

### 기업 포털
- **대시보드**: 진행중 공고, 지원자 현황, NCS 직무별 현황
- **채용 공고 등록**: NCS 기반 공고 작성
- **공고 목록 관리**: 등록된 공고 관리
- **지원자 목록**: 모든 지원자 조회 및 필터링
- **역량 평가**: 
  - NCS 직무역량 5점 척도 평가
  - 직업기초능력 7점 척도 평가
  - 종합 환산 점수 계산
- **평가 결과**: 
  - NCS 직무역량 순위표
  - 직업기초능력 순위표
  - 종합 순위 (60% + 40% 가중치)
- **매칭 수수료**: 플랜 선택 및 결제

### 구직자 포털
- **5단계 이력서 작성**:
  1. 기본 인적 사항
  2. NCS 직무 분야 선택
  3. NCS 역량 자가평가
  4. NCS 기반 자기소개서
  5. 지원 완료

## 🏗️ 기술 스택

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Design**: CSS Grid, Flexbox, 반응형 디자인
- **상태 관리**: 전역 변수 (간단한 상태만 관리)

## 📊 데이터 구조

### NCS 카테고리 (24개)
각 카테고리는 여러 능력단위(unit)를 포함합니다.

```javascript
{
  id: 'it',
  icon: '💻',
  name: '정보통신',
  units: ['소프트웨어개발', '데이터분석', '정보보안', 'UI/UX개발', 'AI/ML']
}
```

### 직업기초능력 (7개)
- 의사소통능력
- 수리능력
- 문제해결능력
- 자기관리능력
- 대인관계능력
- 디지털 능력
- 직업윤리

### 평가 척도
- **NCS 직무역량**: 5점 척도 (1~5점)
- **직업기초능력**: 7점 척도 (1~7점)
- **종합 점수**: NCS 60% + 기초능력 40% = 100점

## 🎨 디자인 시스템

### 색상 팔레트
- Primary: #2563eb (파란색)
- Secondary: #0ea5e9 (하늘색)
- Success: #10b981 (초록색)
- Warning: #f59e0b (주황색)
- Danger: #ef4444 (빨간색)

### 컴포넌트
- 버튼: primary, blue, white-outline, success, danger, sm
- 배지: blue, green, amber, red, purple
- 카드: 기본, 호버 효과
- 모달: 평가, 결제
- 토스트: success, error

## 🔧 개발 가이드

### 새로운 기능 추가

1. **HTML 구조 추가** (index.html)
   ```html
   <div id="feature-name">
     <!-- 콘텐츠 -->
   </div>
   ```

2. **스타일 작성** (index.html 내 `<style>`)
   ```css
   #feature-name { /* 스타일 */ }
   ```

3. **JavaScript 작성** (app.js)
   ```javascript
   function renderFeature() {
     // 로직
   }
   ```

### 상태 관리
모든 상태는 전역 변수로 관리됩니다:
- `SAMPLE_APPLICANTS`: 지원자 데이터
- `currentRatings`: 현재 평가 점수 (5점)
- `currentBasicRatings`: 현재 기초능력 평가 (7점)
- `evalCriteriaList`: 평가 항목

## 📱 반응형 디자인

```css
/* 태블릿/모바일 (768px 이하) */
@media (max-width: 768px) {
  .company-layout { grid-template-columns: 1fr; }
  .form-row { grid-template-columns: 1fr; }
}
```

## 🎓 NCS란?

**국가직무능력표준(National Competency Standards)**
- 산업별, 직무별 필요 역량 정의
- 채용, 교육, 자격에 활용
- 객관적 인재 평가 기준 제공

## 🔐 보안 고려사항

현재는 모두 클라이언트 사이드에서 처리됩니다. 실제 배포 시:
- 백엔드 API 연동 필수
- 사용자 인증/인가 구현
- 데이터 암호화 (HTTPS)
- 개인정보 보호 준수
## 🚀 GitHub 및 Netlify 배포 안내

### 1. GitHub 리포지터리 연결

1. GitHub에서 새 리포지터리를 생성합니다.
   - 이름: `ncs-recruit-platform`
   - 공개 또는 비공개 선택
2. 로컬 리포지터리에 원격 저장소를 추가합니다:
   ```bash
git remote add origin https://github.com/임원호/ncs-recruit-platform.git
git push -u origin master
```

### 2. Netlify 배포

1. Netlify에 로그인합니다.
2. "New site from Git" 선택 후 GitHub 리포지터리를 연결합니다.
3. 브랜치를 `master`로 설정하고 배포합니다.
4. 빌드 명령은 필요하지 않습니다. 게시 디렉터리는 `.`로 설정합니다.

### 3. `ncsjob.net` 커스텀 도메인 설정

1. Netlify 사이트 설정 > Domain management > Custom domains로 이동
2. `ncsjob.net`을 추가합니다.
3. DNS 레코드를 Netlify에서 제공하는 값으로 설정합니다.
   - 일반적으로 `CNAME` 또는 `A` 레코드
4. SSL이 발급되면 도메인 연결이 완료됩니다.
## 📞 지원

이 프로젝트에 대한 문의가 있으시면 이슈를 등록해주세요.

---

**마지막 업데이트**: 2026-05-25
