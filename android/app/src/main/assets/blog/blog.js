// KitapMatik Blog – mağaza linkleri ve (yalnızca web'de) AdSense otomatik reklamları
(function () {
  'use strict';
  var inApp = !!window.AndroidBridge;

  function q(s) { return encodeURIComponent(s.trim()); }
  function storeLinks(title, author) {
    var full = author ? title + ' ' + author : title;
    return [
      { name: 'Kitapyurdu', color: '#f7941d', url: 'https://www.kitapyurdu.com/index.php?route=product/search&filter_name=' + q(title) + (author ? '&filter_author=' + q(author) : '') },
      { name: 'D&R', color: '#e30613', url: 'https://www.dr.com.tr/search?q=' + q(full) },
      { name: 'BKM Kitap', color: '#1565c0', url: 'https://www.bkmkitap.com/arama?q=' + q(full) },
      { name: 'Trendyol', color: '#f27a1a', url: inApp ? 'trendyol://sr?q=' + q(full + ' kitap') : 'https://www.trendyol.com/sr?q=' + q(full + ' kitap') },
      { name: 'Hepsiburada', color: '#ff6000', url: inApp ? 'hbapp://search?searchTerm=' + q(full + ' kitap') : 'https://www.hepsiburada.com/ara?q=' + q(full + ' kitap') },
      { name: 'Amazon', color: '#232f3e', url: 'https://www.amazon.com.tr/s?k=' + q(full + ' kitap') }
    ];
  }
  function open(url) {
    if (/^(trendyol|hbapp):\/\//.test(url)) { window.location.href = url; }
    else { window.open(url, '_blank', 'noopener'); }
  }
  function render(container, title, author) {
    container.innerHTML = '';
    storeLinks(title, author).forEach(function (s) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'store-link';
      b.style.setProperty('--c', s.color);
      b.textContent = s.name;
      b.addEventListener('click', function () { open(s.url); });
      container.appendChild(b);
    });
  }

  document.querySelectorAll('.store-box').forEach(function (box) {
    render(box.querySelector('.store-links'), box.dataset.title, box.dataset.author);
  });
  document.querySelectorAll('.store-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = btn.nextElementSibling;
      if (next && next.classList.contains('store-links')) { next.remove(); return; }
      var wrap = document.createElement('div');
      wrap.className = 'store-links';
      render(wrap, btn.dataset.title, btn.dataset.author);
      btn.insertAdjacentElement('afterend', wrap);
    });
  });

  // AdSense: uygulama içinde yüklenmez (orada AdMob kullanılıyor)
  if (!inApp && location.protocol !== 'file:') {
    var s = document.createElement('script');
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3650439797347512';
    document.head.appendChild(s);
  }
})();
