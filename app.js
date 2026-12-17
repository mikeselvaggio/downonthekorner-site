(function () {
  var members = window.MEMBERS || [];
  var chipsEl = document.getElementById('chips');
  var gridEl = document.getElementById('grid');
  var cats = ['All'];
  members.forEach(function (m) { if (cats.indexOf(m.category) === -1) cats.push(m.category); });

  // Remember the filter in the URL so a category link can be shared, e.g. index.html#members?cat=Real%20Estate
  var params = new URLSearchParams(location.search);
  var current = cats.indexOf(params.get('cat')) > -1 ? params.get('cat') : 'All';

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function render() {
    chipsEl.textContent = '';
    cats.forEach(function (c) {
      var b = el('button', 'chip', c);
      b.type = 'button';
      b.setAttribute('aria-pressed', String(c === current));
      b.addEventListener('click', function () {
        current = c;
        var u = new URL(location.href);
        if (c === 'All') u.searchParams.delete('cat'); else u.searchParams.set('cat', c);
        history.replaceState(null, '', u);
        render();
      });
      chipsEl.appendChild(b);
    });

    gridEl.textContent = '';
    members.filter(function (m) { return current === 'All' || m.category === current; })
      .forEach(function (m) {
        var card = el('article', 'mcard');
        var top = el('div', 'mtop');
        if (m.photo) {
          var img = document.createElement('img');
          img.src = m.photo; img.alt = m.name; img.loading = 'lazy';
          top.appendChild(img);
        } else {
          var letter = el('span', 'letter', m.name.charAt(0));
          letter.setAttribute('aria-hidden', 'true');
          top.appendChild(letter);
        }
        var body = el('div', 'mbody');
        body.appendChild(el('span', 'tag-pill', m.category));
        body.appendChild(el('h3', '', m.name));
        var link = el('a', 'mlink', 'View member');
        link.href = m.url || '#join';
        body.appendChild(link);
        card.appendChild(top);
        card.appendChild(body);
        gridEl.appendChild(card);
      });

    var cta = el('article', 'mcard cta');
    cta.appendChild(el('h3', '', 'Your business here'));
    cta.appendChild(el('p', '', 'Join the network and get referrals from neighbors who already trust you.'));
    var a = el('a', 'btn btn-gold', 'Join the network');
    a.href = '#join';
    cta.appendChild(a);
    gridEl.appendChild(cta);
  }

  render();
})();
