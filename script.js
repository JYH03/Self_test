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
    var href = link.getAttribute('href');

    // dday.html, random.html은 Portfolio의 하위 실습 페이지이므로
    // Portfolio 메뉴가 활성화되도록 처리합니다.
    if (href === currentPage ||
        ((currentPage === 'dday.html' || currentPage === 'random.html') && href === 'portfolio.html')) {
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

// D-Day 계산기 페이지 기능
(function () {
  var form = document.getElementById('ddayForm');
  var eventNameInput = document.getElementById('eventName');
  var targetDateInput = document.getElementById('targetDate');
  var resultBox = document.getElementById('ddayResult');
  var copyBtn = document.getElementById('copyDdayBtn');
  var resetBtn = document.getElementById('resetDdayBtn');
  var endOfYearBtn = document.getElementById('endOfYearBtn');
  var quickButtons = document.querySelectorAll('.quick-buttons button[data-days]');

  if (!form || !targetDateInput || !resultBox) { return; }

  var lastResultText = '';

  function pad(number) {
    return String(number).padStart(2, '0');
  }

  function formatDate(date) {
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate());
  }

  function koreanDate(date) {
    return date.getFullYear() + '년 ' + (date.getMonth() + 1) + '월 ' + date.getDate() + '일';
  }

  function getToday() {
    var now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  function setDateAfter(days) {
    var date = getToday();
    date.setDate(date.getDate() + days);
    targetDateInput.value = formatDate(date);
    calculateDday();
  }

  function calculateDday() {
    if (!targetDateInput.value) {
      resultBox.className = 'dday-result';
      resultBox.innerHTML = '<p class="result-label">목표 날짜를 먼저 선택해주세요.</p><strong class="result-number">D-Day</strong><p class="result-detail">날짜 입력 후 계산 버튼을 누르면 결과가 표시됩니다.</p>';
      return;
    }

    var eventName = eventNameInput && eventNameInput.value.trim() ? eventNameInput.value.trim() : '목표일';
    var parts = targetDateInput.value.split('-');
    var targetDate = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    var today = getToday();
    var oneDay = 1000 * 60 * 60 * 24;
    var diff = Math.round((targetDate - today) / oneDay);

    var label = eventName + ' · ' + koreanDate(targetDate);
    var numberText = '';
    var detailText = '';
    var stateClass = 'dday-result';

    if (diff > 0) {
      numberText = 'D - ' + diff;
      detailText = eventName + '까지 ' + diff + '일 남았습니다.';
    } else if (diff === 0) {
      numberText = 'D-Day';
      detailText = '오늘이 바로 ' + eventName + '입니다!';
      stateClass += ' today';
    } else {
      numberText = 'D + ' + Math.abs(diff);
      detailText = eventName + '로부터 ' + Math.abs(diff) + '일 지났습니다.';
      stateClass += ' past';
    }

    lastResultText = label + ' / ' + numberText + ' / ' + detailText;
    resultBox.className = stateClass;
    resultBox.innerHTML =
      '<p class="result-label">' + label + '</p>' +
      '<strong class="result-number">' + numberText + '</strong>' +
      '<p class="result-detail">' + detailText + '</p>';
  }

  // 처음 열었을 때 기본 날짜를 30일 후로 설정합니다.
  setDateAfter(30);

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    calculateDday();
  });

  quickButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      setDateAfter(Number(button.dataset.days));
    });
  });

  if (endOfYearBtn) {
    endOfYearBtn.addEventListener('click', function () {
      var today = getToday();
      var endOfYear = new Date(today.getFullYear(), 11, 31);
      targetDateInput.value = formatDate(endOfYear);
      calculateDday();
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      if (!lastResultText) {
        calculateDday();
      }

      navigator.clipboard.writeText(lastResultText).then(function () {
        copyBtn.textContent = '복사 완료!';
        setTimeout(function () {
          copyBtn.textContent = '결과 복사';
        }, 1200);
      }).catch(function () {
        alert(lastResultText);
      });
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      if (eventNameInput) {
        eventNameInput.value = '프로젝트 마감';
      }
      setDateAfter(30);
    });
  }
})();


// 랜덤 뽑기 페이지 기능
(function () {
  var form = document.getElementById('randomForm');
  var input = document.getElementById('randomInput');
  var resultBox = document.getElementById('randomResult');
  var historyList = document.getElementById('randomHistory');
  var sampleBtn = document.getElementById('sampleRandomBtn');
  var duplicateCheck = document.getElementById('removeDuplicate');
  var clearHistoryBtn = document.getElementById('clearRandomHistoryBtn');

  if (!form || !input || !resultBox) { return; }

  var sampleList = '짜장면 짬뽕 탕수육 수박 딸기 사과 마라탕';
  var history = [];

  function escapeHtml(text) {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // String 객체의 split, trim을 활용해 입력 문자열을 배열로 바꿉니다.
  function makeItemArray(text) {
    var items = text
      .split(/[\s,]+/) // 쉼표, 줄바꿈, 공백을 기준으로 나눕니다.
      .map(function (item) {
        return item.trim(); // 각 항목의 앞뒤 공백을 제거합니다.
      })
      .filter(function (item) {
        return item.length > 0; // 빈 항목은 제외합니다.
      });

    // 체크박스가 선택되어 있으면 Set을 활용해 중복을 제거합니다.
    if (duplicateCheck && duplicateCheck.checked) {
      items = Array.from(new Set(items));
    }

    return items;
  }

  function renderHistory() {
    if (!historyList) { return; }

    if (history.length === 0) {
      historyList.innerHTML = '<li>아직 뽑은 결과가 없습니다.</li>';

      if (clearHistoryBtn) {
        clearHistoryBtn.disabled = true;
      }
      return;
    }

    historyList.innerHTML = history
      .map(function (item, index) {
        return '<li><strong>' + (index + 1) + '.</strong> ' + escapeHtml(item) + '</li>';
      })
      .join('');

    if (clearHistoryBtn) {
      clearHistoryBtn.disabled = false;
    }
  }

  function updateHistory(choice) {
    history.unshift(choice);
    if (history.length > 5) {
      history.pop();
    }

    renderHistory();
  }

  function pickRandom() {
    var items = makeItemArray(input.value);

    if (items.length === 0) {
      resultBox.className = 'random-result error';
      resultBox.innerHTML =
        '<p class="result-label">입력 오류</p>' +
        '<strong class="result-number">!</strong>' +
        '<p class="result-detail">뽑을 항목을 1개 이상 입력해주세요.</p>';
      return;
    }

    // Math.random()으로 0 이상 1 미만의 난수를 만들고,
    // Math.floor()로 배열의 인덱스 번호를 만듭니다.
    var randomIndex = Math.floor(Math.random() * items.length);
    var choice = items[randomIndex];

    resultBox.className = 'random-result success';
    resultBox.innerHTML =
      '<p class="result-label">총 ' + items.length + '개 항목 중 선택</p>' +
      '<strong class="result-number">' + escapeHtml(choice) + '</strong>' +
      '<p class="result-detail">선택된 배열 인덱스: ' + randomIndex + '</p>';

    if (historyList) {
      updateHistory(choice);
    }
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    pickRandom();
  });

  if (sampleBtn) {
    sampleBtn.addEventListener('click', function () {
      input.value = sampleList;
      input.focus();
    });
  }

  if (clearHistoryBtn) {
    clearHistoryBtn.addEventListener('click', function () {
      history = [];
      renderHistory();
    });
  }

  renderHistory();
})();
