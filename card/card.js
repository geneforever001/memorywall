/* 주소록 저장, 명함 공유, 연락처 복사 */
(() => {
  const find = (name) => document.querySelector(`[data-${name}]`);

  // 카카오톡 안의 화면은 연락처 파일을 저장하지 못할 때가 있어 휴대전화의 인터넷 앱으로 연다. 열리지 않으면 그대로 연다.
  const save = find('save');
  if (/KAKAOTALK/i.test(navigator.userAgent)) {
    save.addEventListener('click', (event) => {
      event.preventDefault();
      const began = Date.now();
      setTimeout(() => { if (!document.hidden && Date.now() - began < 2500) location.href = save.href; }, 1500);
      location.href = `kakaotalk://web/openExternal?url=${encodeURIComponent(save.href)}`;
    });
  }

  // 자동 복사가 막힌 화면에서는 글을 골라 놓아 직접 복사하게 한다.
  const copy = async (text, status, done) => {
    if (status.nextElementSibling?.matches('.copy-text')) status.nextElementSibling.remove();
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = done;
      return;
    } catch { /* 아래 방법으로 이어 간다 */ }
    const box = document.createElement('textarea');
    box.className = 'copy-text';
    box.readOnly = true;
    box.rows = text.split('\n').length + 1;
    box.value = text;
    box.setAttribute('aria-label', '복사할 글');
    status.after(box);
    box.focus();
    box.setSelectionRange(0, text.length);
    if (document.execCommand('copy')) {
      box.remove();
      status.textContent = done;
    } else {
      status.textContent = '아래 글을 길게 눌러 복사해 주세요.';
    }
  };

  // 휴대전화에서는 보낼 앱을 고르는 창을 연다. 그 창이 없으면 명함 주소를 복사한다.
  const share = find('share');
  share.addEventListener('click', async () => {
    const url = share.dataset.share;
    if (navigator.share && matchMedia('(pointer: coarse)').matches) {
      try {
        await navigator.share({ title: '진포에버(주) 대표이사 이진흥', url });
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    copy(url, find('share-status'), '명함 주소를 복사했습니다. 카톡이나 문자에 붙여 넣으세요.');
  });

  const list = find('contact');
  find('copy').addEventListener('click', () => {
    const rows = [...list.children].map((row) => [...row.children].map((cell) => cell.textContent.trim()).join(' '));
    copy([list.dataset.contact, ...rows].join('\n'), find('copy-status'), '연락처를 복사했습니다.');
  });
})();
