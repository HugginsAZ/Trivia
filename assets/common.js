// Shared helpers for host and player pages.
window.BB = (function () {
  const PEER_PREFIX = 'bullseye-ceu-trivia-';

  // Bullseye badge shown until a bill.png is added to the repo root.
  const BADGE = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
    '<circle cx="50" cy="50" r="48" fill="#e4572e"/><circle cx="50" cy="50" r="37" fill="#fff"/>' +
    '<circle cx="50" cy="50" r="26" fill="#e4572e"/><circle cx="50" cy="50" r="15" fill="#fff"/>' +
    '<circle cx="50" cy="50" r="6" fill="#e4572e"/></svg>');

  // Still image: bill.png in the repo root, else the bullseye badge.
  function stillHTML() {
    return '<img src="bill.png" alt="Bullseye Bill" onerror="this.onerror=null;this.src=\'' + BADGE + '\'">';
  }
  // Animated Bill: plays assets/bill/<kind>.mp4 (idle, talk, thumbsup, nobody, celebrate).
  // Reactions play once and fall back to the idle loop; any missing clip falls back to the still image.
  function avatarHTML(kind) {
    kind = kind || 'idle';
    const loop = kind === 'idle' || kind === 'talk';
    return '<video class="billvid" src="assets/bill/' + kind + '.mp4" autoplay muted playsinline ' + (loop ? 'loop ' : '') +
      'onerror="BB._still(this)" onended="BB._idle(this)"></video>';
  }
  function _still(v) { const d = document.createElement('div'); d.innerHTML = stillHTML(); v.replaceWith(d.firstChild); }
  function _idle(v) {
    const n = document.createElement('div'); n.innerHTML = avatarHTML('idle'); v.replaceWith(n.firstChild);
  }

  const LINES = {
    lobby: [
      "Howdy, folks! Grab your phones and punch in that code.",
      "Welcome to CEU trivia! Points go to the quickest correct answer.",
      "Phones out, brains on. Let's see who's been paying attention!"
    ],
    question: [
      "Here's one for you...", "Eyes on the target!", "Steady aim on this one.",
      "Think it through, then fire away!", "This one's straight out of the manual.",
      "No peeking at the label... or should you?", "Quick draw time!"
    ],
    reveal: [
      "Bullseye!", "Right on target!", "There it is!", "Did you hit the mark?", "Let's see who nailed it."
    ],
    nobody: [
      "Nobody hit that one. Write it down, it'll be on the exam!",
      "Swing and a miss, everybody. Good one to review.",
      "That one got past all of you!"
    ],
    end: [
      "That's a wrap! Here's how everybody stacked up.",
      "Great game, team! Let's see who hit the most bullseyes."
    ]
  };
  function line(kind) { const a = LINES[kind]; return a[Math.floor(Math.random() * a.length)]; }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function store(key, val) { try { if (val === undefined) return JSON.parse(localStorage.getItem(key) || 'null'); localStorage.setItem(key, JSON.stringify(val)); } catch (e) { return null; } }
  function unstore(key) { try { localStorage.removeItem(key); } catch (e) {} }
  function uid() { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); }

  return { PEER_PREFIX, avatarHTML, stillHTML, _still, _idle, line, esc, shuffle, store, unstore, uid, LETTERS: ['A', 'B', 'C', 'D'] };
})();
