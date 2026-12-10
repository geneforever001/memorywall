(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 회사 정보 채우기 (site-info.js) */
  const info = window.SITE_INFO || {};
  $$('[data-info]').forEach(el => {
    const v = info[el.dataset.info];
    if (v) el.textContent = v;
  });
  if (info['전화']) $$('[data-tel]').forEach(a => { a.href = 'tel:' + info['전화']; });
  if (info['회사 이름']) $('[data-logo]').alt = info['회사 이름'] + ' 상표';

  /* 카톡·메일로 보내기: 메일은 제목과 적을 항목을 미리 채우고, 카카오톡 ID는 눌러서 복사 */
  if (info['이메일']) $$('[data-mail]').forEach(a => {
    const subject = '[홈페이지 문의] ' + (info['관 이름'] || '') + ' 상담';
    const body = '아이 이름: \r\n나이: \r\n요즘 건강: \r\n연락받을 전화번호: \r\n';
    a.href = 'mailto:' + info['이메일'] + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
  const kakao = $('#kakaoCopy');
  if (kakao) kakao.addEventListener('click', () => {
    const id = info['카카오톡 ID'] || $('b', kakao).textContent;
    const say = ok => {
      $('#sendNote').textContent = ok
        ? 'ID를 복사했습니다. 카카오톡 친구 추가에서 ID로 찾아 주세요.'
        : `카카오톡 친구 추가에서 ID(${id})로 찾아 주세요.`;
    };
    if (navigator.clipboard) navigator.clipboard.writeText(id).then(() => say(true), () => say(false));
    else say(false);
  });

  /* 보존함 펼치고 덮기 */
  const book = $('#book');
  const toggle = $('#bookToggle');
  const setOpen = open => {
    book.classList.toggle('is-closed', !open);
    toggle.textContent = open ? '덮어 보기' : '펼쳐 보기';
  };
  const isOpen = () => !book.classList.contains('is-closed');
  toggle.addEventListener('click', () => setOpen(!isOpen()));
  book.addEventListener('click', () => setOpen(!isOpen()));

  // 화면에 들어올 때 한 번, 덮인 책이 펼쳐진다
  if (!still && 'IntersectionObserver' in window) {
    const r = book.getBoundingClientRect();
    if (r.top > innerHeight * 0.8) {
      book.classList.add('no-anim');
      setOpen(false);
      void book.offsetWidth;
      book.classList.remove('no-anim');
      const io = new IntersectionObserver(es => {
        if (es.some(e => e.isIntersecting)) {
          io.disconnect();
          setTimeout(() => setOpen(true), 450);
        }
      }, { threshold: 0.55 });
      io.observe(book);
    }
  }

  /* 이름 */
  const nameInput = $('#petName');
  const photo = $('#petPhoto');
  const petName = () => nameInput.value.trim() || '우리 아이';
  const line = $('#line');
  const showName = () => {
    const n = petName();
    $$('[data-pet]').forEach(el => { el.textContent = n; });
    book.classList.toggle('long-name', n.length > 4);
    $('#mySpine').classList.toggle('long-name', n.length > 4);
    if ($('#mySpine').getAttribute('aria-pressed') === 'true') $('strong', line).textContent = n;
  };
  nameInput.addEventListener('input', showName);

  /* 처음 만난 날 */
  const met = $('#metDate');
  const today = new Date();
  const pad = n => String(n).padStart(2, '0');
  met.max = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
  const showDays = () => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(met.value);
    const d = m && new Date(+m[1], m[2] - 1, +m[3]);
    const n = d ? Math.round((new Date(today.getFullYear(), today.getMonth(), today.getDate()) - d) / 864e5) + 1 : 0;
    const ok = n > 0 && n < 20000;
    $('#days').hidden = !ok;
    $('#plateDate').textContent = ok ? `${+m[1]}. ${+m[2]}. ${+m[3]}. 처음 만난 날` : '';
    if (ok) $('#dayCount').textContent = n.toLocaleString('ko-KR');
  };
  met.addEventListener('input', showDays);

  /* 가죽 색 */
  const tones = ['teal', 'brown', 'orange'];
  const setTone = t => {
    $$('.skin').forEach(img => { img.src = `assets/${img.dataset.skin}-${t}.webp`; });
    book.dataset.color = t;
    const s = $('#mySpine');
    s.classList.remove(...tones);
    s.classList.add(t);
  };
  $$('input[name="tone"]').forEach(r => r.addEventListener('change', () => setTone(r.value)));
  const preload = () => tones.slice(1).forEach(t => ['inner', 'outer'].forEach(k => { new Image().src = `assets/${k}-${t}.webp`; }));
  $('#maker').addEventListener('pointerenter', preload, { once: true });
  $('#maker').addEventListener('focusin', preload, { once: true });

  /* 사진: 화면 안에서만 줄여서 보여 준다 */
  const note = $('#makerNote');
  const noteText = note.textContent;
  const putPhoto = url => {
    const swap = () => {
      photo.src = url;
      photo.alt = petName() + ' 사진';
    };
    if (still || !isOpen()) { swap(); setOpen(true); return; }
    setOpen(false);
    setTimeout(() => { swap(); setTimeout(() => setOpen(true), 350); }, 1150);
  };
  $('#petFile').addEventListener('change', e => {
    const f = e.target.files[0];
    if (!f) return;
    const fail = () => { note.textContent = '이 사진은 열 수 없습니다. 다른 사진으로 골라 주세요.'; };
    const reader = new FileReader();
    reader.onerror = fail;
    reader.onload = () => {
      const im = new Image();
      im.onerror = fail;
      im.onload = () => {
        const k = Math.min(1, 1100 / Math.max(im.naturalWidth, im.naturalHeight));
        const c = document.createElement('canvas');
        c.width = Math.round(im.naturalWidth * k);
        c.height = Math.round(im.naturalHeight * k);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        note.textContent = noteText;
        $('#fileText').textContent = '다른 사진 고르기';
        putPhoto(c.toDataURL('image/jpeg', 0.88));
        if (innerWidth < 900) book.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' });
      };
      im.src = reader.result;
    };
    reader.readAsDataURL(f);
  });
  $('#maker').addEventListener('submit', e => e.preventDefault());

  /* 서가의 책을 누르면 한 줄 이야기 */
  const spines = $$('.spine');
  const pick = s => {
    spines.forEach(x => x.setAttribute('aria-pressed', String(x === s)));
    $('strong', line).textContent = $('span', s).textContent;
    $('span', line).textContent = s.dataset.line;
  };
  spines.forEach(s => {
    s.addEventListener('click', () => pick(s));
    s.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') pick(s); });
  });

  /* 공간이 만들어지는 영상: 화면에 들어오면 한 번 재생 */
  const film = $('#build');
  const filmBtn = $('#buildToggle');
  ['play', 'pause', 'ended'].forEach(t => film.addEventListener(t, () => {
    filmBtn.textContent = !film.paused ? '멈추기' : film.ended ? '다시 보기' : '이어 보기';
  }));
  const playFilm = () => film.play().catch(() => {});
  filmBtn.addEventListener('click', () => { film.paused ? playFilm() : film.pause(); });
  if (!still && !navigator.connection?.saveData && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => {
      if (es.some(e => e.isIntersecting)) { io.disconnect(); playFilm(); }
    }, { threshold: 0.7 });
    io.observe(film);
  }

  showName();
  showDays();
})();
