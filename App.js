<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>오라청년(Ora Youth) 앱 온라인 배포 가이드</title>
<script src="https://cdn.tailwindcss.com"></script>
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;700;900&display=swap" rel="stylesheet">
<style>
body { font-family: 'Noto Sans KR', sans-serif; background-color: #faf9f6; color: #1f2937; }
.chart-container { position: relative; width: 100%; max-width: 600px; margin-left: auto; margin-right: auto; height: 40vh; max-height: 400px; }
@media (min-width: 768px) { .chart-container { height: 350px; } }
.tab-active { border-bottom: 4px solid #f43f5e; color: #e11d48; font-weight: 900; }
.tab-inactive { border-bottom: 4px solid transparent; color: #9ca3af; font-weight: 700; }
.tab-inactive:hover { color: #4b5563; }
.fade-in { animation: fadeIn 0.4s ease-in-out; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
</style>
</head>
<body class="antialiased min-h-screen flex flex-col">
<!-- Chosen Palette: Warm Neutrals (#faf9f6 background, #ffffff cards) with Soft Rose Accents (#f43f5e, #ffe4e6) to match the Ora Youth branding logically and keep it minimalistic. -->
<!-- Application Structure Plan: Designed as an interactive 'Deployment Journey Dashboard'. It features a progress-tracked preparation section, an interactive step-by-step tabbed guide for the deployment process, a quantitative visualization area for time/impact metrics, and a grid-based post-deployment management section. This logical flow transforms a static text guide into an engaging, task-oriented workflow that ensures user understanding and completion. -->
<!-- Visualization & Content Choices: Content: Deployment Guide -> Goal: Guide user through steps & show impact -> Presentation: Interactive Checklist (Preparation), Tabbed Interface (Steps), Doughnut Chart (Time Breakdown), Grid Cards (Sharing/Admin) -> Interaction: Checking boxes updates progress bar, clicking tabs changes content, hovering charts shows tooltips -> Justification: Breaks down technical steps into digestible, interactive chunks to reduce cognitive load. -> Library: Vanilla JS, Chart.js (NO SVG/Mermaid). -->
<!-- CONFIRMATION: NO SVG graphics used. NO Mermaid JS used. -->

<div class="w-full bg-white shadow-sm sticky top-0 z-50">
  <div class="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
    <div class="flex items-center gap-2">
      <span class="text-2xl">🚀</span>
      <h1 class="text-xl font-black text-gray-900 tracking-tight">Ora Youth Deploy</h1>
    </div>
    <div class="text-sm font-bold text-rose-500 bg-rose-50 px-3 py-1 rounded-full">
      소요 시간: 약 5분
    </div>
  </div>
</div>

<main class="flex-grow w-full max-w-5xl mx-auto px-6 py-8 space-y-12">

  <section class="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
    <div class="mb-6">
      <h2 class="text-2xl font-black text-gray-800 mb-2">1. 배포 준비물 확인</h2>
      <p class="text-gray-500">배포를 시작하기 전, 아래 세 가지 항목이 준비되었는지 확인하고 체크해주세요.</p>
    </div>
    
    <div class="mb-6">
      <div class="flex justify-between text-sm font-bold text-gray-600 mb-2">
        <span>준비 진행률</span>
        <span id="progress-text">0%</span>
      </div>
      <div class="w-full bg-gray-100 rounded-full h-3">
        <div id="progress-bar" class="bg-rose-500 h-3 rounded-full transition-all duration-500" style="width: 0%"></div>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <label class="flex items-start gap-4 p-5 rounded-2xl border-2 border-gray-100 cursor-pointer hover:border-rose-200 transition-colors check-card">
        <input type="checkbox" class="prep-check mt-1 w-5 h-5 accent-rose-500">
        <div>
          <h3 class="font-bold text-gray-800 flex items-center gap-1">💻 앱 소스 코드</h3>
          <p class="text-xs text-gray-500 mt-1">완성된 YouthGroupApp.jsx 코드 전체 복사본</p>
        </div>
      </label>
      <label class="flex items-start gap-4 p-5 rounded-2xl border-2 border-gray-100 cursor-pointer hover:border-rose-200 transition-colors check-card">
        <input type="checkbox" class="prep-check mt-1 w-5 h-5 accent-rose-500">
        <div>
          <h3 class="font-bold text-gray-800 flex items-center gap-1">🐙 GitHub 계정</h3>
          <p class="text-xs text-gray-500 mt-1">코드를 안전하게 보관할 원격 저장소 계정</p>
        </div>
      </label>
      <label class="flex items-start gap-4 p-5 rounded-2xl border-2 border-gray-100 cursor-pointer hover:border-rose-200 transition-colors check-card">
        <input type="checkbox" class="prep-check mt-1 w-5 h-5 accent-rose-500">
        <div>
          <h3 class="font-bold text-gray-800 flex items-center gap-1">▲ Vercel 계정</h3>
          <p class="text-xs text-gray-500 mt-1">코드를 웹사이트로 만들어줄 무료 호스팅 서비스</p>
        </div>
      </label>
    </div>
  </section>

  <section class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
    <div class="bg-gray-50 px-8 py-6 border-b border-gray-100">
      <h2 class="text-2xl font-black text-gray-800 mb-2">2. 본격적인 배포 절차</h2>
      <p class="text-gray-500">아래 단계 탭을 클릭하여 순서대로 진행해 주세요.</p>
    </div>
    
    <div class="flex overflow-x-auto border-b border-gray-100 px-4">
      <button class="step-btn tab-active px-6 py-4 flex-shrink-0 whitespace-nowrap" data-target="step1">1단계: GitHub 상세 업로드</button>
      <button class="step-btn tab-inactive px-6 py-4 flex-shrink-0 whitespace-nowrap" data-target="step2">2단계: Vercel 연결</button>
      <button class="step-btn tab-inactive px-6 py-4 flex-shrink-0 whitespace-nowrap" data-target="step3">3단계: 주소 생성 완료</button>
    </div>

    <div class="p-8 min-h-[300px]">
      <div id="step1" class="step-content fade-in space-y-6">
        <div class="flex items-center gap-3">
          <div class="text-4xl">📂</div>
          <h3 class="text-xl font-bold text-gray-800">GitHub에 코드 업로드 (상세 가이드)</h3>
        </div>

        <div class="space-y-6 text-gray-600">
          <div class="border-l-4 border-rose-400 pl-4">
            <h4 class="font-bold text-gray-900 mb-2">1) 새 저장소(Repository) 만들기</h4>
            <p class="text-sm leading-relaxed">
              GitHub 로그인 후 우측 상단의 <span class="bg-gray-100 px-1 rounded font-bold">+</span> 버튼을 눌러 <b>New repository</b>를 클릭합니다.<br>
              - <b>Repository name:</b> <code class="text-rose-500 font-bold italic">ora-youth-app</code> 입력<br>
              - <b>Public</b> 선택 (누구나 볼 수 있음) 후 하단의 <b>Create repository</b> 클릭
            </p>
          </div>

          <div class="border-l-4 border-rose-400 pl-4">
            <h4 class="font-bold text-gray-900 mb-2">2) 파일 생성 및 코드 붙여넣기</h4>
            <p class="text-sm leading-relaxed mb-3">
              생성된 페이지에서 <b>"creating a new file"</b> 링크를 클릭하거나 <b>Add file > Create new file</b>을 누릅니다.
            </p>
            <ul class="list-disc list-inside text-sm space-y-2 ml-2">
              <li>파일 이름에 <code class="bg-gray-100 px-1 rounded">App.js</code> 라고 입력합니다.</li>
              <li>편집창에 <b>작성한 React 전체 코드</b>를 그대로 복사해서 붙여넣습니다.</li>
            </ul>
          </div>

          <div class="border-l-4 border-rose-400 pl-4">
            <h4 class="font-bold text-gray-900 mb-2">3) 변경사항 저장 (Commit)</h4>
            <p class="text-sm leading-relaxed">
              페이지 최하단으로 내려가 <b>Commit changes...</b> 버튼을 누릅니다.<br>
              팝업창이 뜨면 다시 한번 <b>Commit changes</b>를 눌러 완료합니다. 이제 코드가 구름(클라우드)에 저장되었습니다!
            </p>
          </div>
        </div>

        <div class="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100">
          <p class="text-sm text-blue-800 font-bold flex items-center gap-1">💡 전문가의 조언</p>
          <p class="text-sm text-blue-700 mt-1 leading-relaxed">
            코드가 여러 파일일 경우, 브라우저에서 하나씩 올리는 것보다 <b>GitHub Desktop</b> 프로그램을 설치하여 폴더 통째로 드래그 앤 드롭하는 것이 훨씬 빠르고 안전합니다.
          </p>
        </div>
      </div>

      <div id="step2" class="step-content hidden fade-in space-y-4">
        <div class="text-4xl mb-4">⚙️</div>
        <h3 class="text-xl font-bold text-gray-800">Vercel 연결 및 배포</h3>
        <ol class="list-decimal list-inside space-y-3 text-gray-600 leading-relaxed ml-2">
          <li><span class="font-bold text-gray-800">Vercel</span>에 로그인한 후 <b>[Add New] &rarr; [Project]</b>를 클릭합니다.</li>
          <li>방금 만든 GitHub 저장소(<code class="bg-gray-100 text-rose-600 px-2 py-1 rounded font-mono text-sm">ora-youth-app</code>)를 선택하고 <b>[Import]</b>를 누릅니다.</li>
          <li class="bg-rose-50 p-3 rounded-lg border border-rose-100">
            <span class="font-bold text-rose-700">중요: Environment Variables (환경 변수)</span> 설정창을 찾습니다.<br>
            <span class="text-sm text-rose-600">코드에 들어가는 Firebase 설정값(<code class="font-mono">__firebase_config</code>) 등을 이곳에 안전하게 입력해야 합니다.</span>
          </li>
          <li>모든 설정이 끝나면 <b>[Deploy]</b> 버튼을 클릭합니다.</li>
        </ol>
      </div>

      <div id="step3" class="step-content hidden fade-in space-y-4">
        <div class="text-4xl mb-4">🎉</div>
        <h3 class="text-xl font-bold text-gray-800">앱 주소 생성 완료!</h3>
        <p class="text-gray-600 leading-relaxed">
          약 1분 정도의 빌드 시간이 지나면 아래와 같은 형태의 고유 주소가 생성됩니다.
        </p>
        <div class="p-6 bg-gray-900 rounded-2xl flex items-center justify-center my-4">
          <a href="#" class="text-emerald-400 font-mono text-lg font-bold hover:underline break-all text-center">
            https://ora-youth-app.vercel.app
          </a>
        </div>
        <p class="text-gray-600 leading-relaxed">
          이 주소를 브라우저에 입력하면 전 세계 어디서든 오라청년 앱에 접속할 수 있습니다.
        </p>
      </div>
    </div>
  </section>

  <section class="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
    <div class="mb-8">
      <h2 class="text-2xl font-black text-gray-800 mb-2">배포 프로세스 분석</h2>
      <p class="text-gray-500">배포에 소요되는 시간적 비중을 시각적으로 확인합니다.</p>
    </div>
    <div class="w-full flex justify-center">
      <div class="chart-container">
        <canvas id="deploymentChart"></canvas>
      </div>
    </div>
  </section>

  <section class="grid grid-cols-1 md:grid-cols-2 gap-6">
    <div class="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 h-full flex flex-col">
      <h2 class="text-xl font-black text-gray-800 mb-4 flex items-center gap-2">📱 청년부원 공유 (Launch)</h2>
      <p class="text-gray-600 mb-6 flex-grow">배포된 주소를 더 효과적으로 전달하고 앱처럼 사용하게 하는 방법입니다.</p>
      
      <div class="space-y-4">
        <div class="bg-gray-50 p-4 rounded-2xl">
          <h4 class="font-bold text-gray-800 mb-1">📷 QR 코드 생성</h4>
          <p class="text-sm text-gray-500">배포된 URL을 이용해 QR 코드를 만들어 주보나 교회 게시판에 부착하세요.</p>
        </div>
        <div class="bg-gray-50 p-4 rounded-2xl">
          <h4 class="font-bold text-gray-800 mb-2">📌 홈 화면 추가 (앱 설치 효과)</h4>
          <ul class="text-sm text-gray-500 space-y-2">
            <li><b class="text-gray-700">iPhone (Safari):</b> 하단 공유 버튼 &rarr; '홈 화면에 추가'</li>
            <li><b class="text-gray-700">Android (Chrome):</b> 우측 상단 점 3개 &rarr; '홈 화면에 설치'</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 h-full flex flex-col">
      <h2 class="text-xl font-black text-gray-800 mb-4 flex items-center gap-2">🔧 사후 관리</h2>
      <p class="text-gray-600 mb-6 flex-grow">앱 배포 이후 유지보수 및 관리자 확인 절차입니다.</p>
      
      <div class="space-y-4">
        <div class="bg-rose-50 p-4 rounded-2xl border border-rose-100">
          <h4 class="font-bold text-rose-800 mb-1">🔄 자동 업데이트 (CI/CD)</h4>
          <p class="text-sm text-rose-600">GitHub에 코드를 수정해서 올리기만 하면, Vercel이 자동으로 감지하여 웹 주소에 있는 앱을 실시간으로 업데이트해 줍니다.</p>
        </div>
        <div class="bg-blue-50 p-4 rounded-2xl border border-blue-100">
          <h4 class="font-bold text-blue-800 mb-1">🛡️ 관리자 권한 확인</h4>
          <p class="text-sm text-blue-700">배포 후 본인이 먼저 로그인하여 <code>설정</code>에서 관리자 상태가 정상적으로 활성화되었는지 확인하세요.</p>
        </div>
      </div>
    </div>
  </section>

</main>

<script>
document.addEventListener('DOMContentLoaded', () => {

  const checkboxes = document.querySelectorAll('.prep-check');
  const progressBar = document.getElementById('progress-bar');
  const progressText = document.getElementById('progress-text');

  const updateProgress = () => {
    let checkedCount = 0;
    checkboxes.forEach(cb => {
      const card = cb.closest('.check-card');
      if (cb.checked) {
        checkedCount++;
        card.classList.add('border-rose-400', 'bg-rose-50');
        card.classList.remove('border-gray-100');
      } else {
        card.classList.remove('border-rose-400', 'bg-rose-50');
        card.classList.add('border-gray-100');
      }
    });
    const percentage = Math.round((checkedCount / checkboxes.length) * 100);
    progressBar.style.width = percentage + '%';
    progressText.textContent = percentage + '%';
  };

  checkboxes.forEach(cb => cb.addEventListener('change', updateProgress));

  const stepBtns = document.querySelectorAll('.step-btn');
  const stepContents = document.querySelectorAll('.step-content');

  stepBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      stepBtns.forEach(b => {
        b.classList.remove('tab-active');
        b.classList.add('tab-inactive');
      });
      btn.classList.add('tab-active');
      btn.classList.remove('tab-inactive');

      stepContents.forEach(content => {
        content.classList.add('hidden');
        content.classList.remove('fade-in');
      });
      const targetId = btn.getAttribute('data-target');
      const targetContent = document.getElementById(targetId);
      targetContent.classList.remove('hidden');
      void targetContent.offsetWidth; 
      targetContent.classList.add('fade-in');
    });
  });

  const ctx = document.getElementById('deploymentChart').getContext('2d');
  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['GitHub 세팅 (1분)', 'Vercel 환경설정 (3분)', '자동 빌드 대기 (1분)'],
      datasets: [{
        data: [1, 3, 1],
        backgroundColor: [
          '#60a5fa', 
          '#f43f5e', 
          '#10b981'  
        ],
        borderWidth: 0,
        hoverOffset: 10
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '70%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            font: { family: "'Noto Sans KR', sans-serif", size: 13 },
            color: '#4b5563',
            padding: 20
          }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              return ' 예상 소요: ' + context.raw + '분';
            }
          }
        }
      }
    }
  });

});
</script>
</body>
</html>
