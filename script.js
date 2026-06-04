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
        (['dday.html', 'random.html', 'dom_list.html', 'dom_style.html', 'event_order.html', 'event_car.html'].includes(currentPage) && href === 'portfolio.html')) {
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


// DOM 댓글 목록 페이지 기능
(function () {
  var form = document.getElementById('commentForm');
  var input = document.getElementById('commentInput');
  var count = document.getElementById('commentInputCount');
  var list = document.getElementById('commentList');
  var total = document.getElementById('commentTotal');
  var sampleBtn = document.getElementById('sampleCommentBtn');
  var clearBtn = document.getElementById('clearCommentsBtn');

  if (!form || !input || !list) { return; }

  function formatTime(date) {
    var year = date.getFullYear();
    var month = String(date.getMonth() + 1).padStart(2, '0');
    var day = String(date.getDate()).padStart(2, '0');
    var hour = String(date.getHours()).padStart(2, '0');
    var minute = String(date.getMinutes()).padStart(2, '0');
    var second = String(date.getSeconds()).padStart(2, '0');
    return year + '.' + month + '.' + day + ' ' + hour + ':' + minute + ':' + second;
  }

  function getCommentItems() {
    return list.querySelectorAll('li.comment-item');
  }

  function updateCommentState() {
    var length = getCommentItems().length;

    if (total) {
      total.textContent = length + '개';
    }

    if (clearBtn) {
      clearBtn.disabled = length === 0;
    }

    var empty = list.querySelector('.empty-comment');

    if (length === 0 && !empty) {
      var emptyLi = document.createElement('li');
      emptyLi.className = 'empty-comment';
      emptyLi.textContent = '아직 작성된 댓글이 없습니다.';
      list.appendChild(emptyLi);
    }

    if (length > 0 && empty) {
      empty.remove();
    }
  }

  function addComment(text) {
    var li = document.createElement('li');
    li.className = 'comment-item';

    var body = document.createElement('div');
    body.className = 'comment-body';

    var content = document.createElement('p');
    content.className = 'comment-text';
    content.textContent = text;

    var meta = document.createElement('span');
    meta.className = 'comment-time';
    meta.textContent = '작성 시간: ' + formatTime(new Date());

    body.appendChild(content);
    body.appendChild(meta);

    var deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'comment-delete-btn';
    deleteBtn.textContent = '삭제';
    deleteBtn.addEventListener('click', function () {
      li.remove();
      updateCommentState();
    });

    li.appendChild(body);
    li.appendChild(deleteBtn);
    list.prepend(li);
    updateCommentState();
  }

  input.addEventListener('input', function () {
    if (count) {
      count.textContent = input.value.length;
    }
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var text = input.value.trim();

    if (text === '') {
      input.focus();
      input.placeholder = '댓글을 먼저 입력해주세요.';
      return;
    }

    addComment(text);
    input.value = '';

    if (count) {
      count.textContent = '0';
    }

    input.focus();
  });

  if (sampleBtn) {
    sampleBtn.addEventListener('click', function () {
      input.value = 'DOM을 사용하면 JavaScript로 HTML 요소를 직접 추가하고 삭제할 수 있습니다.';
      if (count) {
        count.textContent = input.value.length;
      }
      input.focus();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      getCommentItems().forEach(function (item) {
        item.remove();
      });
      updateCommentState();
    });
  }

  updateCommentState();
})();


// DOM 스타일 변환기 페이지 기능
(function () {
  var target = document.getElementById('domStyleTarget');
  var status = document.getElementById('styleStatus');
  var fontMinBtn = document.getElementById('fontMinBtn');
  var fontMaxBtn = document.getElementById('fontMaxBtn');
  var fontUpBtn = document.getElementById('fontUpBtn');
  var fontDownBtn = document.getElementById('fontDownBtn');
  var toggleBoldBtn = document.getElementById('toggleBoldBtn');
  var toggleSoftBtn = document.getElementById('toggleSoftBtn');
  var toggleVisibleBtn = document.getElementById('toggleVisibleBtn');
  var resetBtn = document.getElementById('resetStyleBtn');
  var colorButtons = document.querySelectorAll('[data-text-color]');
  var bgButtons = document.querySelectorAll('[data-bg-color]');
  var fontButtons = document.querySelectorAll('[data-font-family]');

  if (!target) { return; }

  var minFontSize = 14;
  var maxFontSize = 42;
  var fontSize = 22;
  var isBold = true;
  var isSoft = false;
  var isHidden = false;
  var currentFontName = '기본 폰트';

  function updateStatus() {
    if (!status) { return; }

    var options = ['현재 글자 크기: ' + fontSize + 'px', currentFontName];

    if (isBold) {
      options.push('굵게');
    }

    if (isSoft) {
      options.push('연하게/흐릿하게');
    }

    if (isHidden) {
      options.push('완전히 숨김');
    }

    status.textContent = options.join(' · ');
  }

  function applySize() {
    target.style.fontSize = fontSize + 'px';
    updateStatus();
  }

  if (fontMinBtn) {
    fontMinBtn.addEventListener('click', function () {
      fontSize = minFontSize;
      applySize();
    });
  }

  if (fontMaxBtn) {
    fontMaxBtn.addEventListener('click', function () {
      fontSize = maxFontSize;
      applySize();
    });
  }

  if (fontUpBtn) {
    fontUpBtn.addEventListener('click', function () {
      if (fontSize < maxFontSize) {
        fontSize += 2;
      }
      applySize();
    });
  }

  if (fontDownBtn) {
    fontDownBtn.addEventListener('click', function () {
      if (fontSize > minFontSize) {
        fontSize -= 2;
      }
      applySize();
    });
  }

  colorButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      target.style.color = button.dataset.textColor;
    });
  });

  bgButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      target.style.backgroundColor = button.dataset.bgColor;
    });
  });

  fontButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var font = button.dataset.fontFamily;

      if (font === 'serif') {
        target.style.fontFamily = 'Georgia, "Times New Roman", "Noto Serif KR", serif';
        currentFontName = '명조 폰트';
      } else if (font === 'mono') {
        target.style.fontFamily = '"Courier New", Consolas, monospace';
        currentFontName = '고정폭 폰트';
      } else if (font === 'round') {
        target.style.fontFamily = '"Trebuchet MS", "Noto Sans KR", "Malgun Gothic", sans-serif';
        currentFontName = '둥근 폰트';
      } else {
        target.style.fontFamily = 'system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans KR", Arial, sans-serif';
        currentFontName = '기본 폰트';
      }

      updateStatus();
    });
  });

  if (toggleBoldBtn) {
    toggleBoldBtn.addEventListener('click', function () {
      isBold = !isBold;
      target.style.fontWeight = isBold ? '900' : '500';
      toggleBoldBtn.textContent = isBold ? '굵게 해제' : '굵게';
      updateStatus();
    });
  }

  if (toggleSoftBtn) {
    toggleSoftBtn.addEventListener('click', function () {
      isSoft = !isSoft;
      target.classList.toggle('faded-preview', isSoft);
      toggleSoftBtn.textContent = isSoft ? '선명하게' : '연하게';
      updateStatus();
    });
  }

  if (toggleVisibleBtn) {
    toggleVisibleBtn.addEventListener('click', function () {
      isHidden = !isHidden;
      target.classList.toggle('full-hidden', isHidden);
      toggleVisibleBtn.textContent = isHidden ? '다시 보이기' : '숨기기';
      updateStatus();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      fontSize = 22;
      isBold = true;
      isSoft = false;
      isHidden = false;
      currentFontName = '기본 폰트';

      target.removeAttribute('style');
      target.classList.remove('faded-preview', 'full-hidden');
      target.style.fontSize = fontSize + 'px';
      target.style.fontWeight = '900';

      if (toggleBoldBtn) {
        toggleBoldBtn.textContent = '굵게 해제';
      }

      if (toggleSoftBtn) {
        toggleSoftBtn.textContent = '연하게';
      }

      if (toggleVisibleBtn) {
        toggleVisibleBtn.textContent = '숨기기';
      }

      updateStatus();
    });
  }

  if (toggleBoldBtn) {
    toggleBoldBtn.textContent = '굵게 해제';
  }

  applySize();
})();

// 스마트 피자 주문서 페이지 기능
(function () {
  var form = document.getElementById('pizzaOrderForm');
  var checks = document.querySelectorAll('.menu-check');
  var qtys = document.querySelectorAll('.menu-qty');
  var totalInput = document.getElementById('total');
  var subtotalText = document.getElementById('subtotalText');
  var discountText = document.getElementById('discountText');
  var finalTotalText = document.getElementById('finalTotalText');
  var summaryList = document.getElementById('orderSummaryList');
  var addr = document.getElementById('addr');
  var addressMessage = document.getElementById('addressMessage');
  var phone = document.getElementById('phone');
  var phoneMessage = document.getElementById('phoneMessage');
  var memo = document.getElementById('orderMemo');
  var memoCount = document.getElementById('orderMemoCount');
  var coupon = document.getElementById('couponCode');
  var couponBtn = document.getElementById('applyCouponBtn');
  var result = document.getElementById('orderResult');

  if (!form || !totalInput) { return; }

  var discountRate = 0;
  var MIN_ORDER_AMOUNT = 15000;

  function formatWon(number) {
    return number.toLocaleString('ko-KR') + '원';
  }

  function escapeHtml(text) {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function getQuantity(qty) {
    var value = parseInt(qty.value, 10);
    if (isNaN(value) || value < 1) {
      value = 1;
    }
    if (value > 20) {
      value = 20;
    }
    qty.value = value;
    return value;
  }

  // 가격 계산 함수: onchange와 input 이벤트가 발생할 때마다 실행됩니다.
  function recalc() {
    var subtotal = 0;
    var summary = [];

    checks.forEach(function (check, index) {
      var qty = qtys[index];
      qty.disabled = !check.checked;

      if (check.checked) {
        var price = parseInt(check.value, 10);
        var quantity = getQuantity(qty);
        var lineTotal = price * quantity;
        subtotal += lineTotal;
        summary.push({
          name: check.dataset.name,
          quantity: quantity,
          lineTotal: lineTotal
        });
      }
    });

    var discount = Math.floor(subtotal * discountRate);
    var finalTotal = subtotal - discount;

    totalInput.value = finalTotal;
    if (subtotalText) { subtotalText.textContent = formatWon(subtotal); }
    if (discountText) { discountText.textContent = discount > 0 ? '-' + formatWon(discount) : '0원'; }
    if (finalTotalText) { finalTotalText.textContent = formatWon(finalTotal); }

    if (summaryList) {
      if (summary.length === 0) {
        summaryList.innerHTML = '<li>선택된 메뉴가 없습니다.</li>';
      } else {
        summaryList.innerHTML = summary.map(function (item) {
          return '<li>' + escapeHtml(item.name) + ' × ' + item.quantity + '개 <br><strong>' + formatWon(item.lineTotal) + '</strong></li>';
        }).join('');
      }
    }

    return finalTotal;
  }

  function hasSelectedPizza() {
    var selectedPizza = false;

    checks.forEach(function (check) {
      if (check.checked && check.dataset.category === 'pizza') {
        selectedPizza = true;
      }
    });

    return selectedPizza;
  }

  function checkAddress(showAlert) {
    if (!addr || !addressMessage) { return true; }

    if (addr.value.trim() === '') {
      addressMessage.textContent = '배달 주소가 비어 있습니다. 주문하기를 누르면 주소 입력 안내가 표시됩니다.';
      addressMessage.className = 'field-message error';

      // 주소가 비어 있어도 입력칸에 강제로 포커스를 되돌리지 않습니다.
      if (showAlert) {
        alert('배달 주소를 입력해주세요.');
      }
      return false;
    }

    addressMessage.textContent = '주소가 입력되었습니다.';
    addressMessage.className = 'field-message success';
    return true;
  }

  function getPhoneSuffixDigits() {
    if (!phone) { return ''; }

    var digits = phone.value.replace(/\D/g, '');

    // 기본 앞자리는 항상 010으로 고정합니다.
    // 사용자가 전체 선택 후 8자리만 입력해도 010 뒤 번호로 처리합니다.
    if (digits.indexOf('010') === 0) {
      digits = digits.slice(3);
    }

    return digits.slice(0, 8);
  }

  function getPhoneDigits() {
    return '010' + getPhoneSuffixDigits();
  }

  function formatPhoneInput() {
    if (!phone) { return; }

    var suffix = getPhoneSuffixDigits();
    var formatted = '010-';

    if (suffix.length > 4) {
      formatted += suffix.slice(0, 4) + '-' + suffix.slice(4);
    } else {
      formatted += suffix;
    }

    phone.value = formatted;

    if (phoneMessage) {
      if (suffix.length === 8) {
        phoneMessage.textContent = '연락처 형식이 올바릅니다.';
        phoneMessage.className = 'field-message success';
      } else {
        phoneMessage.textContent = '숫자만 입력하세요. 현재 ' + suffix.length + '자리 입력됨 / 8자리 필요';
        phoneMessage.className = 'field-message';
      }
    }
  }

  function checkPhone() {
    if (!phone) { return true; }

    var suffix = getPhoneSuffixDigits();
    formatPhoneInput();

    if (suffix.length !== 8) {
      if (phoneMessage) {
        phoneMessage.textContent = '010 뒤에 숫자 8자리를 입력해주세요.';
        phoneMessage.className = 'field-message error';
      }
      return false;
    }

    if (phoneMessage) {
      phoneMessage.textContent = '연락처 형식이 올바릅니다.';
      phoneMessage.className = 'field-message success';
    }
    return true;
  }

  checks.forEach(function (check) {
    check.addEventListener('change', recalc); // onchange 역할
  });

  qtys.forEach(function (qty) {
    qty.addEventListener('change', recalc); // 수량 변경 감지
    qty.addEventListener('keyup', recalc);
    qty.addEventListener('input', recalc);
  });

  if (addr) {
    addr.addEventListener('blur', function () { // onblur 역할
      // 입력칸을 벗어날 때는 안내 문구만 바꾸고 alert/focus는 실행하지 않습니다.
      // 실제 경고창은 주문하기 버튼을 눌렀을 때만 표시합니다.
      checkAddress(false);
    });
  }

  if (phone) {
    phone.addEventListener('input', formatPhoneInput);
    phone.addEventListener('blur', checkPhone);
  }

  if (memo && memoCount) {
    memo.addEventListener('input', function () {
      memoCount.textContent = memo.value.length;
    });
  }

  if (couponBtn && coupon) {
    couponBtn.addEventListener('click', function () {
      if (coupon.value.trim().toUpperCase() === 'STUDENT10') {
        discountRate = 0.1;
        couponBtn.textContent = '10% 적용됨';
        couponBtn.disabled = true;
        if (result) {
          result.textContent = '학생 할인 코드가 적용되었습니다.';
          result.className = 'order-result success';
        }
      } else {
        discountRate = 0;
        if (result) {
          result.textContent = '사용 가능한 할인 코드는 STUDENT10입니다.';
          result.className = 'order-result error';
        }
      }
      recalc();
    });
  }

  form.addEventListener('submit', function (event) { // onsubmit 역할
    event.preventDefault(); // 페이지 이동 방지

    var total = recalc();

    if (total === 0) {
      if (result) {
        result.textContent = '메뉴를 하나 이상 선택해주세요.';
        result.className = 'order-result error';
      }
      alert('메뉴를 선택해주세요.');
      return false;
    }

    if (!hasSelectedPizza()) {
      if (result) {
        result.textContent = '피자 메뉴를 1개 이상 선택해야 주문할 수 있습니다.';
        result.className = 'order-result error';
      }
      alert('피자 메뉴를 선택해주세요.');
      return false;
    }

    if (total < MIN_ORDER_AMOUNT) {
      if (result) {
        result.textContent = '최소 주문 금액은 15,000원입니다. 현재 금액: ' + formatWon(total);
        result.className = 'order-result error';
      }
      alert('최소 주문 금액은 15,000원입니다.');
      return false;
    }

    if (!checkAddress(true)) {
      if (result) {
        result.textContent = '배달 주소를 입력해야 주문할 수 있습니다.';
        result.className = 'order-result error';
      }
      return false;
    }

    if (!checkPhone()) {
      if (result) {
        result.textContent = '연락처는 010 뒤에 숫자 8자리를 입력해주세요. 예: 010-1234-5678';
        result.className = 'order-result error';
      }
      if (phone) { phone.focus(); }
      return false;
    }

    var message = '주문 완료! 총액: ' + formatWon(total);
    if (result) {
      result.textContent = message + ' 페이지 이동 없이 주문 확인만 표시됩니다.';
      result.className = 'order-result success';
    }
    alert(message);
    return false;
  });

  form.addEventListener('reset', function () {
    setTimeout(function () {
      discountRate = 0;
      checks.forEach(function (check) { check.checked = false; });
      qtys.forEach(function (qty) {
        qty.value = 1;
        qty.disabled = true;
      });
      if (couponBtn) {
        couponBtn.textContent = '쿠폰 적용';
        couponBtn.disabled = false;
      }
      if (memoCount) { memoCount.textContent = '0'; }
      if (addressMessage) {
        addressMessage.textContent = '주문하기를 누를 때 배달 주소 입력 여부를 확인합니다.';
        addressMessage.className = 'field-message';
      }
      if (phone) {
        phone.value = '010-';
      }
      if (phoneMessage) {
        phoneMessage.textContent = '숫자만 입력하세요.';
        phoneMessage.className = 'field-message';
      }
      if (result) {
        result.textContent = '메뉴를 선택하면 계산 결과가 표시됩니다.';
        result.className = 'order-result';
      }
      recalc();
    }, 0);
  });

  if (phone) {
    formatPhoneInput();
  }
  recalc();
})();


// 키보드 자동차 페이지 기능
(function () {
  var stage = document.getElementById('carStage');
  var car = document.getElementById('car');
  var stepRange = document.getElementById('carStepRange');
  var stepValue = document.getElementById('carStepValue');
  var resetBtn = document.getElementById('resetCarBtn');
  var centerBtn = document.getElementById('centerCarBtn');
  var trailBtn = document.getElementById('toggleTrailBtn');
  var positionText = document.getElementById('carPositionText');
  var keyText = document.getElementById('carKeyText');
  var countText = document.getElementById('carMoveCount');
  var message = document.getElementById('carMessage');
  var padButtons = document.querySelectorAll('[data-car-move]');

  if (!stage || !car) { return; }

  var x = 100;
  var y = 100;
  var step = 10;
  var moveCount = 0;
  var trailOn = false;

  // 여러 방향키를 동시에 눌렀을 때를 처리하기 위한 상태 저장 객체입니다.
  var pressedKeys = {
    left: false,
    up: false,
    right: false,
    down: false
  };

  var moveTimer = null;
  var moveInterval = 70; // 키를 꾹 누르고 있을 때 이동되는 간격(ms)

  function getMaxX() {
    return stage.clientWidth - car.offsetWidth;
  }

  function getMaxY() {
    return stage.clientHeight - car.offsetHeight;
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function updateInfo(keyName, bumped) {
    if (positionText) { positionText.textContent = 'x: ' + x + ', y: ' + y; }
    if (keyText && keyName) { keyText.textContent = keyName; }
    if (countText) { countText.textContent = moveCount + '회'; }

    if (message) {
      if (bumped) {
        message.textContent = '경계에 도착했습니다. 자동차는 경기장 밖으로 나갈 수 없습니다.';
        message.classList.add('warn');
      } else {
        message.textContent = '정상 이동했습니다. 방향키 또는 버튼으로 계속 조작할 수 있습니다.';
        message.classList.remove('warn');
      }
    }
  }

  function drawTrailAt(posX, posY) {
    if (!trailOn) { return; }

    var dot = document.createElement('span');
    dot.className = 'trail-dot';

    // 이동 후 좌표가 아니라 이동 전 좌표에 경로를 남깁니다.
    // 자동차에는 left/top transition이 있어서 새 좌표에 점을 찍으면
    // 방향키를 꾹 누를 때 점이 자동차보다 앞서 보일 수 있습니다.
    dot.style.left = (posX + car.offsetWidth / 2 - 4) + 'px';
    dot.style.top = (posY + car.offsetHeight / 2 - 4) + 'px';
    stage.appendChild(dot);

    var dots = stage.querySelectorAll('.trail-dot');
    if (dots.length > 35) {
      dots[0].remove();
    }
  }

  function applyPosition(keyName, bumped) {
    car.style.left = x + 'px';
    car.style.top = y + 'px';
    car.classList.toggle('bump', Boolean(bumped));
    setTimeout(function () { car.classList.remove('bump'); }, 180);
    updateInfo(keyName, bumped);
  }

  function getDirectionName(direction) {
    var names = {
      left: 'Left ←',
      up: 'Up ↑',
      right: 'Right →',
      down: 'Down ↓'
    };
    return names[direction] || '';
  }

  function getPressedKeyName() {
    var order = ['up', 'left', 'down', 'right'];
    var names = [];

    order.forEach(function (direction) {
      if (pressedKeys[direction]) {
        names.push(getDirectionName(direction));
      }
    });

    if (names.length >= 2) {
      return '대각 이동: ' + names.join(' + ');
    }

    return names[0] || '';
  }

  function updatePadActive() {
    padButtons.forEach(function (button) {
      var direction = button.dataset.carMove;
      button.classList.toggle('is-pressed', Boolean(pressedKeys[direction]));
    });
  }

  function hasPressedKey() {
    return pressedKeys.left || pressedKeys.up || pressedKeys.right || pressedKeys.down;
  }

  function moveByVector(dx, dy, keyName) {
    if (dx === 0 && dy === 0) { return; }

    var beforeX = x;
    var beforeY = y;
    var nextX = x + dx * step;
    var nextY = y + dy * step;

    x = clamp(nextX, 0, getMaxX());
    y = clamp(nextY, 0, getMaxY());

    var bumped = (x !== nextX || y !== nextY);
    if (x !== beforeX || y !== beforeY) {
      moveCount++;
      drawTrailAt(beforeX, beforeY);
    }
    applyPosition(keyName, bumped);
  }

  function move(direction) {
    var dx = 0;
    var dy = 0;

    if (direction === 'left') { dx = -1; }
    if (direction === 'right') { dx = 1; }
    if (direction === 'up') { dy = -1; }
    if (direction === 'down') { dy = 1; }

    moveByVector(dx, dy, getDirectionName(direction));
  }

  function moveFromPressedKeys() {
    var dx = 0;
    var dy = 0;

    if (pressedKeys.left) { dx -= 1; }
    if (pressedKeys.right) { dx += 1; }
    if (pressedKeys.up) { dy -= 1; }
    if (pressedKeys.down) { dy += 1; }

    moveByVector(dx, dy, getPressedKeyName());
  }

  function startMoveLoop() {
    if (moveTimer) { return; }

    moveFromPressedKeys();
    moveTimer = setInterval(function () {
      if (!hasPressedKey()) {
        stopMoveLoop();
        return;
      }
      moveFromPressedKeys();
    }, moveInterval);
  }

  function stopMoveLoop() {
    if (moveTimer) {
      clearInterval(moveTimer);
      moveTimer = null;
    }
  }

  function clearPressedKeys() {
    pressedKeys.left = false;
    pressedKeys.up = false;
    pressedKeys.right = false;
    pressedKeys.down = false;
    updatePadActive();
    stopMoveLoop();
  }

  function resetPosition(center) {
    if (center) {
      x = Math.round(getMaxX() / 2);
      y = Math.round(getMaxY() / 2);
    } else {
      x = 100;
      y = 100;
    }
    x = clamp(x, 0, getMaxX());
    y = clamp(y, 0, getMaxY());
    moveCount = 0;
    clearPressedKeys();
    stage.querySelectorAll('.trail-dot').forEach(function (dot) { dot.remove(); });
    applyPosition(center ? '가운데 이동' : '시작 위치', false);
    stage.focus();
  }

  document.addEventListener('keydown', function (event) { // onkeydown 역할
    var keyMap = {
      37: 'left',
      38: 'up',
      39: 'right',
      40: 'down'
    };
    var direction = keyMap[event.keyCode];

    if (direction) {
      event.preventDefault(); // 방향키로 페이지가 스크롤되는 기본 동작 방지
      pressedKeys[direction] = true;
      updatePadActive();
      startMoveLoop();
    }

    if (event.code === 'Space') {
      event.preventDefault();
      resetPosition(false);
    }
  });

  document.addEventListener('keyup', function (event) {
    var keyMap = {
      37: 'left',
      38: 'up',
      39: 'right',
      40: 'down'
    };
    var direction = keyMap[event.keyCode];

    if (direction) {
      event.preventDefault();
      pressedKeys[direction] = false;
      updatePadActive();

      if (!hasPressedKey()) {
        stopMoveLoop();
      }
    }
  });

  if (stepRange) {
    stepRange.addEventListener('input', function () {
      step = parseInt(stepRange.value, 10);
      if (stepValue) { stepValue.textContent = step; }
      stage.focus();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      resetPosition(false);
    });
  }

  if (centerBtn) {
    centerBtn.addEventListener('click', function () {
      resetPosition(true);
    });
  }

  if (trailBtn) {
    trailBtn.addEventListener('click', function () {
      trailOn = !trailOn;
      trailBtn.textContent = trailOn ? '이동 경로 끄기' : '이동 경로 켜기';
      if (!trailOn) {
        stage.querySelectorAll('.trail-dot').forEach(function (dot) { dot.remove(); });
      }
      stage.focus();
    });
  }

  padButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var direction = button.dataset.carMove;
      move(direction);
      button.classList.add('is-pressed');
      setTimeout(function () {
        if (!pressedKeys[direction]) {
          button.classList.remove('is-pressed');
        }
      }, 140);
      stage.focus();
    });
  });

  window.addEventListener('blur', clearPressedKeys);

  window.addEventListener('resize', function () {
    x = clamp(x, 0, getMaxX());
    y = clamp(y, 0, getMaxY());
    applyPosition('화면 크기 변경', false);
  });

  applyPosition('초기 위치', false);
  stage.focus();
})();
