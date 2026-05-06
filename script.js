// 푸터 연도 자동 표시
(function () {
  var y = document.getElementById('year');
  if (y) { y.textContent = new Date().getFullYear(); }
})();

// 현재 페이지에 해당하는 메뉴를 보라색으로 표시
(function () {
  var currentPage = location.pathname.split('/').pop() || 'index.html';
  var links = document.querySelectorAll('nav a');

  links.forEach(function (link) {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });
})();

// Home 페이지: 자기소개 문구 변경 기능
var introList = [
  '안녕하세요! 저는 조영훈입니다. 웹 기술과 데이터를 활용해 문제를 해결하는 개발자를 목표로 공부하고 있습니다.',
  '컴퓨터정보공학부에서 HTML, CSS, JavaScript를 배우며 성장하고 있습니다.',
  'HTML, CSS, JavaScript를 활용해 보기 좋고 편리한 웹 페이지를 만드는 데 관심이 있습니다.',
  '사용자가 보기 쉽고 편리하게 사용할 수 있는 웹 페이지를 만드는 것이 목표입니다.'
];
var introIndex = 0;

function changeIntro() {
  var introText = document.getElementById('introText');
  if (!introText) { return; }

  introIndex++;
  if (introIndex >= introList.length) {
    introIndex = 0;
  }
  introText.textContent = introList[introIndex];
}

// 카드 클릭 시 자세한 설명 열기/닫기
(function () {
  var cards = document.querySelectorAll('.toggle-card');

  cards.forEach(function (card) {
    card.addEventListener('click', function () {
      card.classList.toggle('open');
    });

    card.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        card.classList.toggle('open');
      }
    });
  });
})();

// About 페이지: 아코디언 기능
(function () {
  var buttons = document.querySelectorAll('.accordion-btn');

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var panel = button.nextElementSibling;
      button.classList.toggle('active');
      panel.classList.toggle('open');
    });
  });
})();

// Portfolio 페이지: 프로젝트 필터와 카드 선택 기능
(function () {
  var filterButtons = document.querySelectorAll('.filter-buttons button');
  var projects = document.querySelectorAll('.project-card');
  var result = document.getElementById('projectResult');

  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var filter = button.dataset.filter;

      filterButtons.forEach(function (btn) {
        btn.classList.remove('active');
      });
      button.classList.add('active');

      projects.forEach(function (project) {
        if (filter === 'all' || project.dataset.category === filter) {
          project.classList.remove('hide');
        } else {
          project.classList.add('hide');
        }
      });
    });
  });

  projects.forEach(function (project) {
    project.addEventListener('click', function () {
      if (!result) { return; }
      result.textContent = project.dataset.title + ' : ' + project.dataset.desc;
    });
  });

  if (filterButtons.length > 0) {
    filterButtons[0].classList.add('active');
  }
})();

// Contact 페이지: 폼 검증과 글자 수 표시
(function () {
  var form = document.getElementById('contactForm');
  var message = document.getElementById('message');
  var count = document.getElementById('messageCount');
  var result = document.getElementById('formResult');

  if (message && count) {
    message.addEventListener('input', function () {
      count.textContent = message.value.length;
    });
  }

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var name = document.getElementById('name').value.trim();
      var email = document.getElementById('email').value.trim();
      var text = document.getElementById('message').value.trim();

      result.className = '';

      if (name === '' || email === '' || text === '') {
        result.textContent = '모든 항목을 입력해주세요.';
        result.classList.add('error');
        return;
      }

      if (!email.includes('@')) {
        result.textContent = '이메일 형식을 확인해주세요.';
        result.classList.add('error');
        return;
      }

      result.textContent = '문의가 정상적으로 입력되었습니다. 실제 서버 전송 기능은 없는 예시입니다.';
      result.classList.add('success');
      form.reset();
      if (count) { count.textContent = '0'; }
    });
  }
})();

// 스크롤 시 카드가 부드럽게 나타나는 효과
(function () {
  var revealItems = document.querySelectorAll('.reveal');

  function revealOnScroll() {
    revealItems.forEach(function (item) {
      var rect = item.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) {
        item.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();
})();

// 맨 위로 이동 버튼
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

(function () {
  var topButton = document.querySelector('.top-button');
  if (!topButton) { return; }

  window.addEventListener('scroll', function () {
    if (window.scrollY > 250) {
      topButton.classList.add('show');
    } else {
      topButton.classList.remove('show');
    }
  });
})();
