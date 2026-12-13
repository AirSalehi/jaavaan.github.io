/* هدر مشترک سایت: منوی همبرگری (چپ) | لوگو (وسط) | جست‌وجو (راست) */
(() => {
  // ---- دسته‌بندی‌ها (برای منو و جست‌وجو) ----
  const CATS = [
    { n: 'تجهیزات روشنایی',            u: 'lighting.html', k: 'لامپ چراغ روشنایی ال ای دی led پروژکتور' },
    { n: 'محافظ برق و چندراهی',        u: 'surge.html',    k: 'چندراهی سه راهی سه‌راهی محافظ برق ارت' },
    { n: 'سیم و کابل',                 u: 'cables.html',   k: 'سیم کابل سیم برق' },
    { n: 'کلید و پریز',                u: 'switches.html', k: 'کلید پریز دوپل' },
    { n: 'تجهیزات حفاظتی و تابلو برق', u: 'breakers.html', k: 'فیوز کلید خودکار تابلو حفاظتی' },
    { n: 'خرده‌ریز و لوازم مصرفی',     u: 'supplies.html', k: 'چسب برق فازمتر سرسیم بست کمربندی خرده ریز مصرفی' }
  ];

  // ---- لوگو: اگر لوگوی مشتری آماده شد، کل این متن را با <img src="logo.png" alt="نام فروشگاه" height="36"> عوض کن ----
  const LOGO = `
    <svg width="22" height="22" viewBox="0 0 24 24" fill="#a9822f" aria-hidden="true"><path d="M13 2 4 14h6l-1 8 9-12h-6z"/></svg>
    <span>نام فروشگاه</span>`;

  const HD = 64;
  const css = `
  body{box-sizing:border-box;padding-top:${HD}px}
  .hd{position:fixed;top:0;left:0;right:0;height:${HD}px;z-index:100;direction:ltr;display:grid;grid-template-columns:1fr auto 1fr;
    align-items:center;padding:0 16px;gap:12px;font-family:"Vazirmatn",Tahoma,sans-serif;color:#262220;
    background:rgba(228,223,215,.78);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-bottom:1px solid rgba(38,34,32,.1)}
  .hd *{box-sizing:border-box}
  .hd button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;padding:0}
  .hd :focus-visible{outline:2px solid #a9822f;outline-offset:2px}

  .hd-burger{justify-self:start;width:44px;height:44px;border-radius:12px;display:grid;place-content:center;gap:5px}
  .hd-burger:hover{background:rgba(38,34,32,.07)}
  .hd-burger i{display:block;width:22px;height:2px;border-radius:2px;background:currentColor;transition:transform .3s,opacity .2s}
  .hd.open .hd-burger i:nth-child(1){transform:translateY(7px) rotate(45deg)}
  .hd.open .hd-burger i:nth-child(2){opacity:0}
  .hd.open .hd-burger i:nth-child(3){transform:translateY(-7px) rotate(-45deg)}

  .hd-logo{display:flex;align-items:center;gap:8px;text-decoration:none;color:inherit;font-weight:800;font-size:1.2rem;white-space:nowrap;direction:rtl}

  .hd-search{justify-self:end;position:relative;direction:rtl;display:flex;align-items:center;
    background:rgba(255,255,255,.55);border:1px solid rgba(38,34,32,.14);border-radius:99px;height:42px}
  .hd-search:focus-within{border-color:#a9822f;background:rgba(255,255,255,.8)}
  .hd-search button{width:42px;height:42px;display:grid;place-content:center;border-radius:50%}
  .hd-search input{width:clamp(140px,20vw,240px);height:40px;border:0;background:none;font:inherit;font-size:.95rem;color:inherit;padding:0 2px 0 14px;outline:none}
  .hd-sug{position:absolute;top:calc(100% + 8px);right:0;min-width:100%;width:max-content;max-width:86vw;margin:0;padding:6px;list-style:none;
    background:#f3eee6;border-radius:14px;box-shadow:0 14px 34px -10px rgba(38,34,32,.4)}
  .hd-sug[hidden]{display:none}
  .hd-sug a,.hd-sug span{display:block;padding:8px 14px;border-radius:9px;color:inherit;text-decoration:none;font-size:.95rem}
  .hd-sug a:hover,.hd-sug a.act{background:rgba(169,130,47,.16)}
  .hd-sug span{color:#6f675e}

  .hd-back{position:fixed;inset:0;z-index:98;background:rgba(38,34,32,.35);opacity:0;pointer-events:none;transition:opacity .3s}
  .hd-drawer{position:fixed;top:${HD}px;bottom:0;left:0;width:min(320px,86vw);z-index:99;direction:rtl;overflow:auto;
    background:#ece7df;padding:16px 0 28px;transform:translateX(-100%);transition:transform .35s cubic-bezier(.2,.8,.2,1);
    font-family:"Vazirmatn",Tahoma,sans-serif;box-shadow:12px 0 40px -18px rgba(38,34,32,.5)}
  .hd-drawer h2{margin:0;padding:8px 24px;font-size:.85rem;font-weight:600;color:#6f675e}
  .hd-drawer a{display:block;padding:13px 24px;color:#262220;text-decoration:none;font-weight:600;border-bottom:1px solid rgba(38,34,32,.08)}
  .hd-drawer a:hover,.hd-drawer a:focus-visible{background:rgba(169,130,47,.14);color:#6e4f0e;outline:none}
  .hd-drawer a[aria-current]{color:#6e4f0e;box-shadow:inset -4px 0 0 #a9822f}
  body.hd-open .hd-back{opacity:1;pointer-events:auto}
  body.hd-open .hd-drawer{transform:none}

  @media (max-width:640px){
    .hd{padding:0 10px}
    .hd-logo{font-size:1.05rem}
    .hd-search input{display:none}
    .hd-search{background:none;border:0}
    .hd.s-open .hd-search{position:fixed;top:${HD}px;left:0;right:0;height:auto;padding:10px 14px;border-radius:0;
      background:rgba(236,231,223,.97);border-bottom:1px solid rgba(38,34,32,.1)}
    .hd.s-open .hd-search input{display:block;flex:1;width:auto;height:42px;background:#fff;border-radius:99px;border:1px solid rgba(38,34,32,.14);padding:0 16px}
    .hd.s-open .hd-sug{right:14px;left:14px;width:auto;max-width:none}
  }
  @media (prefers-reduced-motion:reduce){.hd *,.hd-drawer,.hd-back{transition:none!important}}`;

  const norm = s => s.replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[\u200c\s]+/g, '').toLowerCase();
  const here = location.pathname.split('/').pop() || 'index.html';

  if (!document.querySelector('link[href*="Vazirmatn"]'))
    document.head.insertAdjacentHTML('beforeend', '<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;600;800&display=swap" rel="stylesheet">');
  document.head.insertAdjacentHTML('beforeend', '<style>' + css + '</style>');

  const links = [{ n: 'صفحه اول', u: 'index.html' }, ...CATS]
    .map(c => `<a href="${c.u}"${c.u === here ? ' aria-current="page"' : ''}>${c.n}</a>`).join('');

  document.body.insertAdjacentHTML('afterbegin', `
  <header class="hd">
    <button class="hd-burger" type="button" aria-label="باز کردن منو" aria-expanded="false" aria-controls="hd-drawer"><i></i><i></i><i></i></button>
    <a class="hd-logo" href="index.html" aria-label="صفحه اول">${LOGO}</a>
    <form class="hd-search" role="search" autocomplete="off">
      <button type="submit" aria-label="جست‌وجو"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></button>
      <input type="search" name="q" placeholder="جست‌وجوی محصولات..." aria-label="جست‌وجو">
      <ul class="hd-sug" hidden></ul>
    </form>
  </header>
  <div class="hd-back"></div>
  <nav class="hd-drawer" id="hd-drawer" aria-label="منوی اصلی"><h2>دسته‌بندی محصولات</h2>${links}</nav>`);

  const hd = document.querySelector('.hd'), burger = hd.querySelector('.hd-burger'),
        form = hd.querySelector('.hd-search'), input = form.querySelector('input'),
        btn = form.querySelector('button'), sug = form.querySelector('.hd-sug');

  // ---- منوی همبرگری ----
  const setMenu = open => {
    document.body.classList.toggle('hd-open', open);
    hd.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'بستن منو' : 'باز کردن منو');
    if (open) hd.classList.remove('s-open');
  };
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('hd-open')));
  document.querySelector('.hd-back').addEventListener('click', () => setMenu(false));

  // ---- جست‌وجو ----
  let act = -1, found = [];
  const render = () => {
    const q = norm(input.value);
    if (!q) { sug.hidden = true; found = []; return; }
    found = CATS.filter(c => norm(c.n + ' ' + c.k).includes(q));
    act = found.length ? 0 : -1;
    sug.innerHTML = found.length
      ? found.map((c, i) => `<li><a href="${c.u}"${i === act ? ' class="act"' : ''}>${c.n}</a></li>`).join('')
      : '<li><span>موردی پیدا نشد</span></li>';
    sug.hidden = false;
  };
  const mark = () => sug.querySelectorAll('a').forEach((a, i) => a.classList.toggle('act', i === act));
  input.addEventListener('input', render);
  input.addEventListener('keydown', ev => {
    if (!found.length) return;
    if (ev.key === 'ArrowDown') { act = (act + 1) % found.length; mark(); ev.preventDefault(); }
    if (ev.key === 'ArrowUp')   { act = (act - 1 + found.length) % found.length; mark(); ev.preventDefault(); }
  });
  form.addEventListener('submit', ev => {
    ev.preventDefault();
    if (getComputedStyle(input).display === 'none') {            // موبایل: دکمه فقط نوار جست‌وجو را باز می‌کند
      hd.classList.add('s-open'); setMenu(false); input.focus(); return;
    }
    render();
    if (found[act]) location.href = found[act].u;
  });
  document.addEventListener('click', ev => {
    if (!form.contains(ev.target)) { sug.hidden = true; if (!input.value) hd.classList.remove('s-open'); }
  });
  document.addEventListener('keydown', ev => {
    if (ev.key === 'Escape') { setMenu(false); sug.hidden = true; hd.classList.remove('s-open'); }
  });
})();
