/* 그래프의 막대를 누르거나 가리키면 그 해까지 쌓인 매출을 위에 보여 준다. 차례는 읽고 있는 곳을 표시한다. */
(() => {
  const chart = document.querySelector('[data-chart]');
  if (chart) {
    const bars = [...chart.querySelectorAll('button')];
    const sum = chart.querySelector('[data-sum]');
    const split = chart.querySelector('[data-split]');
    const show = (bar) => {
      const year = bars.indexOf(bar) + 1;
      bars.forEach((b) => b.classList.toggle('on', b === bar));
      sum.textContent = `${year}년째까지 ${bar.dataset.t}`;
      split.textContent = bar.dataset.b ? `처음 이용료 ${bar.dataset.a} + 관리비 ${bar.dataset.b}` : `처음 이용료 ${bar.dataset.a}`;
    };
    bars.forEach((bar, i) => {
      const part = bar.dataset.b ? `, 관리비 ${bar.dataset.b}` : '';
      bar.setAttribute('aria-label', `${i + 1}년째까지 ${bar.dataset.t}, 처음 이용료 ${bar.dataset.a}${part}`);
      ['pointerenter', 'focus', 'click'].forEach((type) => bar.addEventListener(type, () => show(bar)));
    });
  }

  // 영상은 가운데 단추 하나로 시작하고, 시작한 뒤에 조작 막대를 보여 준다.
  const film = document.querySelector('[data-film]');
  if (film) {
    const video = film.querySelector('video');
    const play = document.createElement('button');
    play.type = 'button';
    play.textContent = '영상 보기';
    video.controls = false;
    film.append(play);
    play.addEventListener('click', () => {
      play.remove();
      video.controls = true;
      const started = video.play();
      if (started) started.catch(() => {});
    });
  }

  const links = [...document.querySelectorAll('.toc a')];
  if (links.length && 'IntersectionObserver' in window) {
    const seen = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e) => {
        links.forEach((a) => a.classList.toggle('on', a.hash === `#${e.target.id}`));
      });
    }, { rootMargin: '-25% 0px -65% 0px' });
    links.forEach((a) => { const s = document.querySelector(a.hash); if (s) seen.observe(s); });
  }
})();
