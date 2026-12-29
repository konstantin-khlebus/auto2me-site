function selectCountry(name) {
  var radios = document.querySelectorAll('input[name="country"]');
  for (var i = 0; i < radios.length; i++) {
    if (radios[i].value === name) {
      radios[i].checked = true;
    }
  }
}

function buildMessage() {
  var checked = document.querySelector('input[name="country"]:checked');
  var country = checked ? checked.value : 'Китай';
  var model = document.getElementById('carModel').value.trim() || 'пока не определился (нужна консультация)';
  var budget = document.getElementById('carBudget').value.trim() || 'не указан';
  var city = document.getElementById('carCity').value.trim() || 'Новосибирск';

  return (
    'Здравствуйте, Константин! Нужен расчёт стоимости авто с сайта AUTO2ME:\n' +
    '• Направление: ' + country + '\n' +
    '• Авто: ' + model + '\n' +
    '• Бюджет под ключ: ' + budget + '\n' +
    '• Город доставки: ' + city
  );
}

function sendToTelegram() {
  if (typeof ym === 'function') {
    ym(115184429, 'reachGoal', 'click_tg');
  }
  var text = encodeURIComponent(buildMessage());
    window.location.href = 'tg://resolve?domain=mr_khlebus&text=' + text;
}

function copyRequestSilent() {
  if (typeof ym === 'function') {
    ym(115184429, 'reachGoal', 'click_vk');
  }
  if (navigator.clipboard) {
    navigator.clipboard.writeText(buildMessage()).catch(function() {});
  }
  var status = document.getElementById('copyStatus');
  if (status) {
    status.textContent = 'Текст заявки скопирован — просто вставьте его в диалог ВК.';
  }
}

function copyRequest() {
  var status = document.getElementById('copyStatus');
  if (navigator.clipboard) {
    navigator.clipboard.writeText(buildMessage()).then(function() {
      if (status) status.textContent = '✓ Заявка скопирована в буфер обмена!';
    }).catch(function() {
      if (status) status.textContent = 'Выделите и скопируйте текст вручную.';
    });
  }
}
{
  const audio = document.getElementById('anthemAudio');
  const btn = document.getElementById('anthemBtn');
  const seek = document.getElementById('anthemSeek');
  const timeEl = document.getElementById('anthemTime');

  if (audio && btn) {
    btn.addEventListener('click', () => {
      if (audio.paused) {
        audio.play();
        btn.textContent = '❚❚';
      } else {
        audio.pause();
        btn.textContent = '▶';
      }
    });

    audio.addEventListener('timeupdate', () => {
      if (audio.duration) {
        seek.value = (audio.currentTime / audio.duration) * 100;
        const m = Math.floor(audio.currentTime / 60);
        const s = Math.floor(audio.currentTime % 60).toString().padStart(2, '0');
        timeEl.textContent = `${m}:${s}`;
      }
    });

    seek.addEventListener('input', () => {
      if (audio.duration) {
        audio.currentTime = (seek.value / 100) * audio.duration;
      }
    });

    audio.addEventListener('ended', () => {
      btn.textContent = '▶';
      seek.value = 0;
    });
  }
}
{
  const banner = document.getElementById('cookieBanner');
  const acceptBtn = document.getElementById('cookieAccept');
  const rejectBtn = document.getElementById('cookieReject');

  if (banner && !localStorage.getItem('auto2me_cookie_choice')) {
    banner.style.display = 'flex';
  }

  if (acceptBtn) {
    acceptBtn.addEventListener('click', () => {
      localStorage.setItem('auto2me_cookie_choice', 'accepted');
      banner.style.display = 'none';
    });
  }

  if (rejectBtn) {
    rejectBtn.addEventListener('click', () => {
      localStorage.setItem('auto2me_cookie_choice', 'rejected');
      banner.style.display = 'none';
    });
  }
}

