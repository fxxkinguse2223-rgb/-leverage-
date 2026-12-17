/* =====================================================
   株式会社レバレッジ HP 共通の設定
   ここだけ書き換えればOKです。
   ===================================================== */

// 「メールで無料相談する」ボタンの宛先（2人に同時に届きます）
// 宛先を変えたいときは、ここだけ書き換えてください。
const CONTACT_MAILS = 'r.kuboyama@leverage-jp.com,k.nakamura@leverage-jp.com';

/* ---- ここから下はさわらなくてOK ---- */
document.addEventListener('DOMContentLoaded', () => {
  // 「メールで無料相談する」ボタンの行き先
  const mail = 'mailto:' + CONTACT_MAILS +
    '?subject=' + encodeURIComponent('【HPより】30分の無料相談のお申し込み') +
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
