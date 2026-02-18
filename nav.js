// 사이드바 네비게이션 생성 스크립트
(function () {
  // 현재 경로를 기반으로 basePath(기본 경로 접두사)를 계산
  // core/ 하위 디렉토리에서는 '../', 루트에서는 './'
  const path = window.location.pathname;
  const inCore = path.indexOf('/core/') !== -1;
  const basePath = inCore ? '../' : './';

  // 네비게이션 항목 정의 (루트 기준 상대 경로)
  const nav = [
    { section: '시작하기' },
    { title: '홈', href: 'index.html' },
    { title: '설치', href: 'installation.html' },
    { title: '첫 번째 워크스페이스', href: 'first-workspace.html' },
    { section: '핵심 기능' },
    { title: '체크포인트', href: 'core/checkpoints.html' },
    { title: '디프 뷰어', href: 'core/diff-viewer.html' },
    { title: 'MCP 연동', href: 'core/mcp.html' },
    { title: '스크립트', href: 'core/scripts.html' },
    { title: '슬래시 명령어', href: 'core/slash-commands.html' },
    { title: '테스팅', href: 'core/testing.html' },
    { title: '할 일 (Todos)', href: 'core/todos.html' },
    { section: '기타' },
    { title: '자주 묻는 질문', href: 'faq.html' },
  ];

  function buildSidebar() {
    let html = `
      <div class="sidebar-logo">
        <h1>Conductor</h1>
        <span>한글 문서</span>
      </div>`;

    nav.forEach(item => {
      if (item.section) {
        html += `<div class="sidebar-section"><div class="sidebar-section-title">${item.section}</div>`;
      } else {
        // 현재 페이지가 이 항목인지 확인 (경로 끝부분 비교)
        const isActive = path.endsWith(item.href) || (path.endsWith('/') && item.href === 'index.html');
        // basePath를 접두사로 붙여 올바른 상대 경로 생성
        const fullHref = basePath + item.href;
        html += `<a class="sidebar-link${isActive ? ' active' : ''}" href="${fullHref}">${item.title}</a>`;
      }
    });

    return html;
  }

  // 사이드바 삽입
  const sidebar = document.querySelector('.sidebar');
  if (sidebar) {
    sidebar.innerHTML = buildSidebar();
  }

  // 모바일 메뉴 토글
  const menuBtn = document.querySelector('.menu-btn');
  const overlay = document.querySelector('.sidebar-overlay');

  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      overlay.style.display = sidebar.classList.contains('open') ? 'block' : 'none';
    });
  }

  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.style.display = 'none';
    });
  }
})();
