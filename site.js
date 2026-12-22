/* =====================================================
   株式会社レバレッジ HP 共通の設定
   ここだけ書き換えればOKです。
   ===================================================== */

// 「メールで無料相談する」ボタンの宛先（2人に同時に届きます）
// 宛先を変えたいときは、ここだけ書き換えてください。
const CONTACT_MAILS = 'r.kuboyama@leverage-jp.com,k.nakamura@leverage-jp.com';

/* ---- ここから下はさわらなくてOK ---- */
document.addEventListener('DOMContentLoaded', () => {
  // スマホで日本語が変な所で改行されないように（言葉の切れ目でだけ改行する）
  if (window.lvBudoux) {
    document.querySelectorAll('section, .ft').forEach(el => { try { window.lvBudoux(el); } catch (e) {} });
  }

  // 「メールで無料相談する」ボタンの行き先
  const mail = 'mailto:' + CONTACT_MAILS +
    '?subject=' + encodeURIComponent('【HPより】無料相談のお申し込み') +
    '&body=' + encodeURIComponent('会社名：\nお名前：\nご相談内容（採用／AI業務効率化／その他）：\n');
  document.querySelectorAll('[data-form]').forEach(a => {
    a.href = mail;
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

  // 始まり画面：トップページを開いた最初の1回だけ（押すと飛ばせる）
  const isTop = document.body.dataset.page === 'home';
  let seen = false;
  try { seen = sessionStorage.getItem('lv_intro') === '1'; } catch (e) {}
  if (isTop && !calm && !seen && !location.hash) {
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
      ov.classList.add('lift'); document.body.style.overflow = '';
      setTimeout(() => ov.remove(), 700);
    };
    ov.addEventListener('click', end);
    document.addEventListener('keydown', end, { once: true });
    setTimeout(end, 2100);
  }

  // スクロールでふわっと出る
  if (!calm && 'IntersectionObserver' in window) {
    const items = [];
    document.querySelectorAll('section .wrap').forEach(w => {
      let i = 0;
      Array.from(w.children).forEach(el => {
        if (el.tagName === 'STYLE') return;
        // カードが並ぶ所は1枚ずつ
        const grid = el.matches('.svc2,.svc-grid,.ai-grid,.team,.price-grid,.promise,.steps,.aiflow,.two');
        const targets = grid ? Array.from(el.children) : [el];
        targets.forEach(t => { t.classList.add('rv'); t.style.setProperty('--d', Math.min(i++, 5) * 0.06 + 's'); items.push(t); });
      });
    });
    document.documentElement.classList.add('anim');
    const io = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(t => io.observe(t));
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
