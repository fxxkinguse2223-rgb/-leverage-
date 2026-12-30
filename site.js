/* =====================================================
   株式会社レバレッジ HP 共通の設定
   ここだけ書き換えればOKです。
   ===================================================== */

// 「無料相談を申し込む」ボタンの行き先（グーグルフォーム）
// 届いた問い合わせは、フォームの「回答」で2人とも見られます。
// フォームを作り直したときは、ここのURLだけ書き換えてください。
const CONTACT_FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSfj-XarbcZftr5DAu3Sb7_vjUaz28kaIdMKYQW3I76OaHhSPw/viewform';

// Googleアナリティクスの測定ID（使うのをやめるときは '' にする）
const GA_ID = 'G-DYK8P95LRD';

/* ---- ここから下はさわらなくてOK ---- */
// アクセス解析：本番のサイトだけで数える（確認用のURLやプレビューでは動かない）
window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }
const gaOn = GA_ID && ['leverage-jp.com', 'www.leverage-jp.com', 'fxxkinguse2223-rgb.github.io'].includes(location.hostname);
if (gaOn) {
  const g = document.createElement('script');
  g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(g);
  gtag('js', new Date());
  gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
}
document.addEventListener('DOMContentLoaded', () => {
  // スマホで日本語が変な所で改行されないように（言葉の切れ目でだけ改行する）
  if (window.lvBudoux) {
    document.querySelectorAll('section, .ft').forEach(el => { try { window.lvBudoux(el); } catch (e) {} });
  }

  // 「無料相談を申し込む」ボタンは、フォームを新しいタブで開く
  document.querySelectorAll('[data-form]').forEach(a => {
    a.href = CONTACT_FORM;
    a.target = '_blank';
    a.rel = 'noopener';
  });
  // 「個人情報の取り扱い」に同意のチェックがないと、フォームへ進めないようにする
  document.querySelectorAll('[data-agree]').forEach(a => {
    const box = document.getElementById('agree'), err = document.getElementById('agree-e');
    if (!box) return;
    const wrap = box.closest('.agree');
    a.addEventListener('click', e => {
      if (box.checked) {
        if (gaOn) gtag('event', 'contact_form_open', { page_name: document.body.dataset.page });
        return;
      }
      e.preventDefault();
      err.textContent = '「個人情報の取り扱い」をご確認のうえ、チェックを入れてください。';
      box.setAttribute('aria-invalid', 'true');
      wrap.classList.remove('ng'); void wrap.offsetWidth; wrap.classList.add('ng');
      box.focus();
    });
    box.addEventListener('change', () => {
      if (box.checked) { err.textContent = ''; box.removeAttribute('aria-invalid'); wrap.classList.remove('ng'); }
    });
  });

  // メニュー（スマホは開閉式、「業務内容」は押すと開く）
  const hdr = document.getElementById('hdr');
  const mbtn = hdr && hdr.querySelector('.menu-btn');
  const closeMenu = () => {
    if (!hdr) return;
    hdr.classList.remove('open'); document.body.classList.remove('menu-open');
    if (mbtn) mbtn.setAttribute('aria-expanded', 'false');
  };
  if (mbtn) mbtn.addEventListener('click', () => {
    const open = hdr.classList.toggle('open');
    document.body.classList.toggle('menu-open', open);
    mbtn.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('.dd').forEach(dd => {
    const b = dd.querySelector('.dd-btn');
    b.addEventListener('click', e => {
      e.stopPropagation();
      const open = dd.classList.toggle('open');
      b.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('click', e => {
    document.querySelectorAll('.dd.open').forEach(dd => { if (!dd.contains(e.target)) dd.classList.remove('open'); });
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { document.querySelectorAll('.dd.open').forEach(dd => dd.classList.remove('open')); closeMenu(); }
  });
  document.querySelectorAll('.gnav a').forEach(a => a.addEventListener('click', closeMenu));

  // ---- 動き（「動きを減らす」設定の人には出さない） ----
  const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // トップの大きな文字が、テコで持ち上がる動き
  // ページの切り替わり：ページ名が動いて出てから、次のページを見せる
  const root = document.documentElement;
  const NAMES = { 'index.html': 'レバレッジ', 'recruit.html': '採用支援', 'ai.html': 'AI業務効率化', 'about.html': '私たちについて', 'faq.html': 'よくある質問', 'company.html': '会社概要', 'contact.html': '無料相談', 'privacy.html': '個人情報の取り扱い' };
  const cover = (name, cls) => {
    const el = document.createElement('div');
    el.className = 'pt ' + cls;
    el.setAttribute('aria-hidden', 'true');
    const p = document.createElement('p');
    if (name.length > 5) p.className = 'long';
    Array.from(name).forEach((ch, i) => {
      const s = document.createElement('span');
      s.textContent = ch; s.style.setProperty('--i', i); p.appendChild(s);
    });
    el.appendChild(p); document.body.appendChild(el);
    return el;
  };
  let leaving = false;
  const go = (href, file) => {
    if (leaving) return; leaving = true;
    cover(NAMES[file], 'wipe');
    window.name = 'lvpt|1';                       // 次のページに「続きから」と伝える
    setTimeout(() => { location.href = href; }, 850);
  };
  if (!calm) document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target === '_blank' || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const u = new URL(a.href, location.href), file = u.pathname.split('/').pop() || 'index.html';
    const here = location.pathname.split('/').pop() || 'index.html';
    if (u.origin !== location.origin || !NAMES[file] || file === here) return;
    e.preventDefault(); go(a.href, file);
  });
  // 「戻る」で帰ってきたときに、オレンジの画面が残らないようにする
  window.addEventListener('pageshow', e => {
    if (e.persisted) { leaving = false; window.name = ''; document.querySelectorAll('.pt').forEach(x => x.remove()); }
  });
  // 到着した側：ページ名を見せてから、幕を横に流す
  const arrived = root.classList.contains('pt-in');
  const waiting = [];
  const shown = fn => { if (arrived) waiting.push(fn); else fn(); };
  if (arrived) {
    const warm = window.name === 'lvpt|1';
    window.name = '';
    const here = location.pathname.split('/').pop() || 'index.html';
    const el = cover(NAMES[here] || 'レバレッジ', warm ? 'still' : '');
    root.classList.remove('pt-in');
    setTimeout(() => {
      el.classList.add('out'); root.classList.remove('pt-on');
      waiting.forEach(fn => fn());
      setTimeout(() => el.remove(), 600);
    }, warm ? 260 : 950);
  }

  // カーソルを左右に動かすと、テコがついてくる
  const heroTop = document.querySelector('.fv-top .wrap');
  if (heroTop && !calm && window.matchMedia('(hover: hover)').matches) {
    heroTop.addEventListener('pointermove', e => {
      const r = heroTop.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
      heroTop.style.setProperty('--tip', (x * 5 - 2.5).toFixed(2) + 'deg');
    });
    heroTop.addEventListener('pointerleave', () => heroTop.style.setProperty('--tip', '0deg'));
  }

  const lever = document.querySelector('.lever');
  const tilt = () => { if (lever && !calm) lever.classList.add('go'); };

  // 始まり画面：トップページを開いた最初の1回だけ（押すと飛ばせる）
  const isTop = document.body.dataset.page === 'home';
  let seen = false;
  try { seen = sessionStorage.getItem('lv_intro') === '1'; } catch (e) {}
  if (isTop && !calm && !seen && !arrived && !location.hash) {
    try { sessionStorage.setItem('lv_intro', '1'); } catch (e) {}
    const ov = document.createElement('div');
    ov.className = 'intro';
    ov.setAttribute('aria-hidden', 'true');
    ov.innerHTML =
      '<svg viewBox="-30 -40 100 80"><polygon points="22,21 15,35 29,35" fill="#F26B1D"/>' +
      '<g class="beam"><line x1="3" y1="30" x2="37" y2="14" stroke="#1C1917" stroke-width="3.4" stroke-linecap="round"/></g>' +
      '<rect class="drop" x="0.5" y="5.5" width="5" height="5" fill="#1C1917"/>' +
      '<rect class="box" x="29" y="4" width="8" height="8" fill="#F26B1D"/></svg>' +
      '<p class="catch"><span>小さな力で、</span><span>大きく動かす。</span></p>' +
      '<p class="skip">タップで閉じる</p>';
    document.body.appendChild(ov);
    document.body.style.overflow = 'hidden';
    let done = false;
    const end = () => {
      if (done) return; done = true;
      tilt();
      ov.classList.add('lift'); document.body.style.overflow = '';
      setTimeout(() => ov.remove(), 700);
    };
    ov.addEventListener('click', end);
    document.addEventListener('keydown', end, { once: true });
    setTimeout(end, 2100);
  } else {
    shown(tilt);
  }

  // スクロールでふわっと出る
  if (!calm && 'IntersectionObserver' in window) {
    const items = [];
    document.querySelectorAll('section .wrap').forEach(w => {
      let i = 0;
      Array.from(w.children).forEach(el => {
        if (el.tagName === 'STYLE') return;
        // カードが並ぶ所は1枚ずつ
        const grid = el.matches('.svc2,.svc-grid,.ai-grid,.team,.price-grid,.promise,.steps,.aiflow,.two,.flow,.plans,.worry-grid,.svc-list');
        const targets = grid ? Array.from(el.children) : [el];
        targets.forEach(t => { t.classList.add('rv'); t.style.setProperty('--d', Math.min(i++, 5) * 0.06 + 's'); items.push(t); });
      });
    });
    document.documentElement.classList.add('anim');
    const io = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    shown(() => items.forEach(t => io.observe(t)));
  }


  // 動画（AIページ）：YouTubeは押してから読み込む（ページを重くしないため）
  document.querySelectorAll('.vid').forEach(v => {
    const yt = (v.dataset.youtube || '').trim(), mp4 = (v.dataset.mp4 || '').trim();
    if (yt) {
      v.innerHTML = '<img src="https://i.ytimg.com/vi/' + encodeURIComponent(yt) + '/hqdefault.jpg" alt="" loading="lazy"><button class="play" type="button" aria-label="' + (v.dataset.title || '') + 'の動画を再生"></button>';
      v.querySelector('.play').addEventListener('click', () => {
        v.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(yt) + '?autoplay=1&rel=0" title="' + (v.dataset.title || '動画') + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
      });
    } else if (mp4) {
      const poster = (v.dataset.poster || '').trim();
      // 押すまで動画は読み込まない（ページを重くしないため）。最初は表紙の絵と再生ボタンだけ
      v.innerHTML = (poster ? '<img src="' + poster + '" alt="" loading="lazy">' : '') +
        '<button class="play" type="button" aria-label="' + (v.dataset.title || '') + 'の動画を再生"></button>';
      v.querySelector('.play').addEventListener('click', () => {
        v.innerHTML = '<video src="' + mp4 + '" controls autoplay playsinline' + (poster ? ' poster="' + poster + '"' : '') + '></video>';
      });
    } else {
      v.remove(); // 動画がまだないカードは、枠を出さない
    }
  });

  // コピーライトの年（毎年自動で変わる）
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // ページ内リンクのなめらかスクロール（ヘッダーの高さ分ずらす）
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      const y = t.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: y, behavior: 'smooth' });
      history.replaceState(null, '', id);
    });
  });
});
