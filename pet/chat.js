// 헤리티지관 도우미(챗봇): 홈페이지에 적힌 문장으로만 답합니다. 손님이 적은 글은 어디에도 보내거나 저장하지 않습니다.
// 답을 고칠 때는 이 파일 위쪽(CHAT_TOPICS)만 고칩니다.
// faq 로 적은 질문은 홈페이지 '궁금한 점'의 질문과 답을 화면에서 그대로 읽어 오므로, 궁금한 점을 고치면 챗봇도 같이 바뀝니다.
// page 로 적은 답도 홈페이지 화면에서 읽어 옵니다. {중괄호} 안의 말은 site-info.js 값으로 바뀝니다.
// keys 는 손님이 쓸 만한 말입니다(띄어쓰기 없이). 긴 말이 맞을수록 그 답을 고릅니다.

window.CHAT_TOPICS = [
  { faq: '아이가 아프거나', keys: ['아프', '아파', '힘들', '통증', '채혈', '피뽑', '피를', '마취', '무섭', '무서', '스트레스', '발톱'] },
  { faq: '고양이나 다른 동물', keys: ['고양이', '냥이', '다른동물', '토끼', '햄스터', '앵무', '새도', '파충류', '고슴도치', '페럿', '기니피그'] },
  { faq: '이미 떠난 아이', keys: ['떠난', '떠나', '죽', '사망', '무지개', '장례', '화장', '유골', '털', '세상을'], talk: true },
  { faq: 'DNA는 어떻게', keys: ['dna', '디엔에이', '유전자보존', '보존방법', '어떻게보존', '특수카드', '필름', '혈액'] },
  { faq: '언제든 보러', keys: ['보러', '방문', '예약', '운영시간', '찾아가', '면회', '볼수있', '언제든'] },
  { faq: '나중에 유전자 검사나 복제', keys: ['복제', '클론', '검사', '치료', '진단', '혈통'] },
  { faq: '중간에 그만둘', keys: ['그만', '해지', '환불', '취소', '돌려받', '해약', '중도'] },
  { id: 'price', q: '비용은 얼마인가요?', keys: ['비용', '가격', '얼마', '금액', '관리비', '요금', '비싸', '부가세', '할인', '개관기념'], a: [
    '처음 내는 금액은 {처음 내는 금액}(부가세 포함)입니다. DNA 보존, 케라틴 조각, 책 모양 보존함, 명패, 추억 상자 정리, 첫 등록이 들어 있습니다.',
    '연 관리비는 {해마다 내는 금액}(부가세 포함)입니다. 개관 기념 {개관 기념 인원}은 4년째부터, 다른 분은 2년째부터 냅니다.',
    '기준 금액이며, 실제 금액은 매장을 운영하는 회사가 정합니다. 동물병원 채취비는 병원이 정한 금액을 병원에 직접 냅니다.',
    '관리비는 물가 등에 따라 조정될 수 있고, 금액과 조건은 매장에 따라 다를 수 있으니 상담할 때 확인해 주세요.'
  ] },
  { id: 'inside', q: '보존함에는 무엇을 담나요?', keys: ['담나', '담기', '담아', '담는', '들어가', '뭐가', '구성', '보존함', '케라틴', '발톱', '만들', '명패', '추억상자', '영상', '목소리', '사진'], page: 'inside' },
  { id: 'steps', q: '어떻게 진행되나요?', keys: ['순서', '절차', '진행', '과정', '신청', '시작', '방법'], a: [
    '① 상담: 전화로 문의하고 동물병원에 갈 날을 잡습니다.',
    '② 채취: 제휴 동물병원에서 수의사가 몸 상태를 살핀 뒤 혈액과 발톱을 받습니다.',
    '③ 봉인: 봉인번호를 붙이고, 옮기고 받은 기록을 하나하나 남깁니다.',
    '④ 제작: DNA와 케라틴, 가장 그 아이다운 사진을 한 권에 담습니다.',
    '⑤ 서가: 등록번호를 받고, 원하시면 매장이 운영되는 동안 보존함을 서가에 전시합니다.'
  ] },
  { id: 'when', q: '언제 하는 게 좋나요?', keys: ['언제하', '언제시작', '시기', '건강할', '나이', '노견', '노묘', '늙', '아플때', '어릴'], page: 'when' },
  { id: 'where', q: '매장은 어디에 있나요?', keys: ['어디', '위치', '주소', '장소', '매장', '오시는길', '찾아오'], a: ['매장 위치와 운영시간은 상담할 때 안내해 드립니다.'], talk: true },
  { id: 'period', q: '보관 기간은 얼마나 되나요?', keys: ['기간', '얼마나보관', '얼마동안', '몇년', '10년', '십년', '영구', '평생', '언제까지', '보관', '이사', '옮기'], a: [
    '보관 기간은 등록을 마친 날부터 10년입니다. 보존 장소가 바뀌면 알려 드리고, 남은 기간은 줄지 않습니다.',
    '10년이 되면 1년씩 이어 갈지, 돌려받을지, 안전하게 폐기할지 고릅니다.'
  ] },
  { id: 'data', q: '혈액과 DNA를 다른 데 쓰나요?', keys: ['연구', '판매', '팔아', '팔지', '제3자', '개인정보', '유출', '다른데', '쓰이'], a: [
    '보존하는 일에만 씁니다. 따로 동의하지 않으시면 혈액과 발톱, DNA 자료를 연구, 판매, 제3자 제공에 쓰지 않습니다.'
  ] },
  { id: 'pay', hide: true, keys: ['결제', '카드', '할부', '계좌', '입금', '현금', '자동이체'], a: ['결제 방법은 상담할 때 안내해 드립니다.'], talk: true },
  { id: 'partner', q:'병원이나 추모시설에서 함께하고 싶어요', keys: ['제휴', '원장', '추모시설', '장례식장', '납품', '공급', '협력', '사업', '창업', '가맹', '대리점'], page: 'partner', talk: true },
  { id: 'talk', q: '직접 상담하고 싶어요', keys: ['상담', '전화', '연락', '통화', '카톡', '카카오', '메일', '사람', '직원', '문의', '번호'], a: ['전화로 상담해 드립니다. 카톡이나 메일로 문의하셔도 됩니다.'], talk: true },
  { id: 'hello', hide: true, keys: ['안녕', '반가', 'hello'], a: ['안녕하세요. 궁금한 것을 누르거나 적어 주세요.'] },
  { id: 'thanks', hide: true, keys: ['고마', '감사', '땡큐', 'thank'], a: ['도움이 되었다면 다행입니다. 더 궁금한 점이 있으면 언제든 물어보세요.'] }
];

// 처음 열었을 때 보여 줄 질문(id 또는 궁금한 점 질문의 앞부분)
window.CHAT_START = ['price', 'inside', 'steps', 'DNA는 어떻게', '이미 떠난 아이', 'talk'];

(() => {
  const panel = document.getElementById('chat');
  if (!panel) return;
  const info = window.SITE_INFO || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clean = s => (s || '').replace(/\s+/g, ' ').trim();
  const norm = s => (s || '').toLowerCase().replace(/[\s?!.,~·…'"“”‘’()\-]/g, '');
  const fill = s => s.replace(/\{([^}]+)\}/g, (m, k) => info[k] || m);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = matchMedia('(max-width: 760px)');

  /* 홈페이지 화면에서 읽어 오는 답 */
  const fromPage = {
    inside: () => [
      ...$$('.inside > div').map(d => clean($('dt', d)?.textContent) + ': ' + clean($('dd', d)?.textContent)),
      $('.memory .lead') ? '추억 상자: ' + clean($('.memory .lead').textContent) : ''
    ].filter(Boolean),
    when: () => $$('.cases > div').map(d => clean($('dt', d)?.textContent) + ': ' + clean($('dd', d)?.textContent)),
    partner: () => [clean($('.partner-in p')?.textContent)].filter(Boolean)
  };
  const faqs = $$('#faq details')
    .map(d => ({ q: clean($('summary', d)?.textContent), a: [clean($('p', d)?.textContent)] }))
    .filter(f => f.q && f.a[0]);

  const topics = [];
  const used = new Set();
  (window.CHAT_TOPICS || []).forEach(t => {
    const o = { ...t, keys: (t.keys || []).map(norm).filter(Boolean) };
    if (t.faq) {
      const f = faqs.find(x => x.q.startsWith(t.faq));
      if (!f) return;
      used.add(f);
      Object.assign(o, { id: 'faq:' + t.faq, q: f.q, get: () => f.a });
    } else if (t.page) o.get = () => (fromPage[t.page] ? fromPage[t.page]() : []);
    else o.get = () => (t.a || []).map(fill);
    topics.push(o);
  });
  // 궁금한 점에 새로 넣은 질문도 '질문 모두 보기'에 나온다
  faqs.filter(f => !used.has(f)).forEach((f, i) => topics.push({ id: 'faq+' + i, q: f.q, keys: [norm(f.q)], get: () => f.a }));

  const byId = s => topics.find(t => t.id === s || t.id === 'faq:' + s);
  const best = text => {
    const n = norm(text);
    let top = null;
    let score = 0;
    topics.forEach(t => {
      const s = t.keys.reduce((sum, k) => sum + (n.includes(k) ? k.length : 0), 0);
      if (s > score) { score = s; top = t; }
    });
    return top;
  };

  /* 대화 화면 */
  const log = $('#chatLog');
  const form = $('#chatForm');
  const input = $('#chatInput');
  const openBtn = $('#chatOpen');
  const closeBtn = $('#chatClose');
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const toEnd = () => log.scrollTo({ top: log.scrollHeight, behavior: still ? 'auto' : 'smooth' });
  const line = s => {
    const p = el('p');
    const m = /^([^:]{1,14}):\s+(.+)$/.exec(s);
    if (m) p.append(el('b', '', m[1]), ' ' + m[2]);
    else p.textContent = s;
    return p;
  };

  const asked = [];
  const mailHref = () => {
    const body = [];
    if (asked.length) body.push('챗봇에서 물어본 것:', ...asked.slice(-10).map(q => '- ' + q), '');
    body.push('아이 이름: ', '나이: ', '요즘 건강: ', '연락받을 전화번호: ', '');
    return 'mailto:' + info['이메일'] + '?subject=' + encodeURIComponent('[홈페이지 문의] ' + (info['관 이름'] || '') + ' 상담') + '&body=' + encodeURIComponent(body.join('\r\n'));
  };
  const actions = () => {
    const box = el('div', 'chat-acts');
    if (info['전화']) {
      const a = el('a', 'chat-act', '전화 ' + info['전화']);
      a.href = 'tel:' + info['전화'];
      box.append(a);
    }
    if (info['카카오톡 ID']) {
      const id = info['카카오톡 ID'];
      const b = el('button', 'chat-act', '카카오톡 ID ' + id);
      b.type = 'button';
      b.addEventListener('click', () => {
        const note = $('.chat-note', box) || box.appendChild(el('p', 'chat-note'));
        const done = ok => {
          note.textContent = ok ? 'ID를 복사했습니다. 카카오톡 친구 추가에서 ID로 찾아 주세요.' : `카카오톡 친구 추가에서 ID(${id})로 찾아 주세요.`;
          toEnd();
        };
        if (navigator.clipboard) navigator.clipboard.writeText(id).then(() => done(true), () => done(false));
        else done(false);
      });
      box.append(b);
    }
    if (info['이메일']) {
      const a = el('a', 'chat-act', '메일 ' + info['이메일']);
      a.href = mailHref();
      a.addEventListener('click', () => { a.href = mailHref(); });
      box.append(a);
    }
    return box;
  };

  const bot = (lines, talk) => {
    const b = el('div', 'chat-msg chat-bot');
    lines.forEach(s => b.append(line(s)));
    if (talk) b.append(actions());
    log.append(b);
    toEnd();
  };
  const me = text => {
    log.append(el('div', 'chat-msg chat-me', text));
    toEnd();
  };
  const chips = list => {
    $$('.chat-chips', log).forEach(c => c.remove());
    const box = el('div', 'chat-chips');
    list.forEach(([label, fn]) => {
      const b = el('button', '', label);
      b.type = 'button';
      b.addEventListener('click', fn);
      box.append(b);
    });
    log.append(box);
    toEnd();
  };

  const shown = new Set();
  const talk = () => byId('talk');
  const suggest = current => {
    const pool = [...window.CHAT_START.map(byId), ...topics]
      .filter((t, i, a) => t && !t.hide && t !== current && t !== talk() && !shown.has(t) && a.indexOf(t) === i)
      .slice(0, 3);
    const list = pool.map(t => [t.q, () => pick(t)]);
    list.push(['질문 모두 보기', all]);
    if (talk() && current !== talk()) list.push([talk().q, () => pick(talk())]);
    chips(list);
  };
  const reply = t => {
    $$('.chat-chips', log).forEach(c => c.remove());
    const typing = el('div', 'chat-msg chat-bot chat-typing');
    typing.setAttribute('aria-hidden', 'true');
    typing.append(el('i'), el('i'), el('i'));
    log.append(typing);
    toEnd();
    setTimeout(() => {
      typing.remove();
      if (!t) {
        bot(['그 질문은 상담으로 정확히 안내해 드리겠습니다. 전화로 문의하시거나, 카톡이나 메일로 문의하셔도 됩니다.'], true);
      } else {
        shown.add(t);
        const lines = t.get();
        bot(lines.length ? lines : ['그 내용은 상담할 때 안내해 드리겠습니다.'], t.talk);
      }
      suggest(t);
    }, still ? 0 : 450);
  };
  const pick = t => {
    if (!t) return;
    me(t.q);
    asked.push(t.q);
    reply(t);
  };
  const ask = text => {
    me(text);
    asked.push(text);
    reply(best(text));
  };
  const all = () => {
    me('질문 모두 보기');
    bot(['이런 것을 물어볼 수 있습니다.']);
    chips(topics.filter(t => !t.hide).map(t => [t.q, () => pick(t)]));
  };
  const greet = () => {
    bot([fill('안녕하세요, {관 이름} 도우미입니다. 궁금한 것을 누르거나 적어 주시면 바로 답해 드립니다.')]);
    chips([...window.CHAT_START.map(byId).filter(Boolean).map(t => [t.q, () => pick(t)]), ['질문 모두 보기', all]]);
  };

  /* 열고 닫기. 휴대폰에서는 화면 전체를 쓰고, 자판이 올라오면 그만큼 줄인다 */
  const vv = window.visualViewport;
  const fit = () => {
    if (!vv || panel.hidden || !small.matches) { panel.style.top = ''; panel.style.height = ''; return; }
    panel.style.top = vv.offsetTop + 'px';
    panel.style.height = vv.height + 'px';
  };
  if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }
  let started = false;
  const open = () => {
    panel.hidden = false;
    openBtn.setAttribute('aria-expanded', 'true');
    document.documentElement.classList.add('chat-on');
    fit();
    if (!started) { started = true; greet(); }
    (matchMedia('(pointer: fine)').matches ? input : closeBtn).focus({ preventScroll: true });
  };
  const close = () => {
    panel.hidden = true;
    openBtn.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('chat-on');
    openBtn.focus({ preventScroll: true });
  };
  openBtn.addEventListener('click', () => (panel.hidden ? open() : close()));
  closeBtn.addEventListener('click', close);
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const v = input.value.trim().slice(0, 200);
    if (!v) return;
    input.value = '';
    ask(v);
  });
  $$('a[href="#chat"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); open(); }));
  if (location.hash === '#chat') open();
})();
