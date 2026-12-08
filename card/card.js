/* 연락처 저장과 복사 */
(() => {
  // 카카오톡 안의 화면은 연락처 파일을 저장하지 못할 때가 있어 휴대전화의 인터넷 앱으로 연다. 열리지 않으면 그대로 연다.
  const save = document.querySelector('[data-save]');
  if (save && /KAKAOTALK/i.test(navigator.userAgent)) {
    save.addEventListener('click', (event) => {
      event.preventDefault();
      const began = Date.now();
      setTimeout(() => { if (!document.hidden && Date.now() - began < 2500) location.href = save.href; }, 1500);
      location.href = `kakaotalk://web/openExternal?url=${encodeURIComponent(save.href)}`;
    });
  }

  // 자동 복사가 막힌 화면에서는 글을 골라 놓아 직접 복사하게 한다.
  const button = document.querySelector('[data-copy]');
  const list = document.querySelector('[data-contact]');
  const status = document.querySelector('[data-copy-status]');
  const box = document.querySelector('[data-copy-text]');
  if (!button || !list) return;

  const text = [list.dataset.contact]
    .concat([...list.querySelectorAll('div')].map((row) => [...row.children].map((c) => c.textContent.trim().replace(/ /g, ' ')).join(' ')))
    .join('\n');
  const done = () => {
    box.hidden = true;
    status.textContent = '연락처를 복사했습니다.';
  };

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text);
      done();
    } catch {
      box.value = text;
      box.hidden = false;
      box.focus();
      box.setSelectionRange(0, text.length);
      if (document.execCommand('copy')) done();
      else status.textContent = '아래 글을 길게 눌러 복사해 주세요.';
    }
  });
})();
