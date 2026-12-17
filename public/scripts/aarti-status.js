// Marks each aarti row as live / upcoming / done using India time (IST).
(function () {
  var LIVE_MINUTES = 40;
  function nowIST() {
    var d = new Date();
    return (d.getUTCHours() * 60 + d.getUTCMinutes() + 330) % 1440;
  }
  function label(mins) {
    if (mins < 60) return 'in ' + mins + ' min';
    var h = Math.floor(mins / 60), m = mins % 60;
    return 'in ' + h + ' hr' + (m ? ' ' + m : '');
  }
  function update() {
    var now = nowIST();
    document.querySelectorAll('.aarti-row[data-time]').forEach(function (row) {
      var p = row.dataset.time.split(':');
      var t = +p[0] * 60 + +p[1];
      var diff = now - t;
      var status = row.querySelector('.status');
      var watch = row.querySelector('.watch');
      if (diff >= 0 && diff < LIVE_MINUTES) {
        row.dataset.state = 'live';
        status.innerHTML = '<span class="badge-live">LIVE</span>';
        if (watch) watch.hidden = false;
      } else if (diff < 0) {
        row.dataset.state = 'up';
        status.textContent = label(-diff);
        if (watch) watch.hidden = true;
      } else {
        row.dataset.state = 'done';
        status.textContent = 'done';
        if (watch) watch.hidden = true;
      }
    });
    // Lists that show only what's live or next
    document.querySelectorAll('[data-next]').forEach(function (list) {
      var max = +list.dataset.next, shown = 0;
      list.querySelectorAll('.aarti-row').forEach(function (row) {
        var keep = row.dataset.state !== 'done' && shown < max;
        row.hidden = !keep;
        if (keep) shown++;
      });
      var empty = list.querySelector('.none-left');
      if (empty) empty.hidden = shown > 0;
    });
    applyFilter();
  }
  // Deity filter on the schedule page
  var active = 'All', activeState = 'All states';
  function applyFilter() {
    var groups = document.querySelectorAll('[data-filter-target] .day-part');
    if (!groups.length) return;
    groups.forEach(function (g) {
      var any = false;
      g.querySelectorAll('.aarti-row').forEach(function (row) {
        var show = (active === 'All' || row.dataset.deity === active) && (activeState === 'All states' || row.dataset.region === activeState);
        row.hidden = !show;
        if (show) any = true;
      });
      g.hidden = !any;
    });
    var none = document.getElementById('no-match');
    if (none) none.hidden = [].some.call(groups, function (g) { return !g.hidden; });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-filter], [data-filter-state]');
    if (!b) return;
    var key = b.hasAttribute('data-filter') ? 'data-filter' : 'data-filter-state';
    if (key === 'data-filter') active = b.dataset.filter; else activeState = b.dataset.filterState;
    document.querySelectorAll('[' + key + ']').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    applyFilter();
  });
  var today = document.getElementById('today');
  if (today) today.textContent = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Asia/Kolkata' });
  update();
  setInterval(update, 60000);
})();

// Live players: ask /api/live for the channel's current live video
(function () {
  document.querySelectorAll('.player[data-channel]').forEach(function (p) {
    var frame = p.querySelector('iframe'), off = p.querySelector('.player-off'), msg = p.querySelector('[data-msg]'), badge = p.querySelector('[data-badge]');
    fetch('/api/live?channel=' + encodeURIComponent(p.dataset.channel) + '&t=' + Math.floor(Date.now() / 300000))
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j.videoId) { if (msg) msg.textContent = 'Not live right now. Please check back at the next aarti.'; return; }
        if (j.embed === false) {
          if (msg) msg.textContent = (j.live ? 'Live now' : 'Latest darshan') + ' — the temple allows this video to be watched on YouTube only.';
          var a = document.createElement('a'); a.className = 'btn'; a.href = 'https://www.youtube.com/watch?v=' + j.videoId; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Watch on YouTube ↗';
          if (msg && !off.querySelector('a.btn')) msg.after(a);
          return;
        }
        frame.src = 'https://www.youtube-nocookie.com/embed/' + j.videoId + '?' + p.dataset.params;
        frame.hidden = false; off.hidden = true;
        if (!j.live && badge) badge.textContent = 'RECENT DARSHAN';
      })
      .catch(function () { if (msg) msg.textContent = 'Live darshan could not load. Use the button below.'; });
  });
})();
