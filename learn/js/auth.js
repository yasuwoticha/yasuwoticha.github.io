/* Sign up and sign in with a username and password.
   Accounts are kept on the phone or computer itself: this site has no server. The password is never saved,
   only a salted hash of it. It keeps each student's scores apart on a shared phone; it cannot stop someone
   who controls the device. */
ESI.auth = (function () {
  'use strict';
  var ROUNDS = 150000;
  var PERSONAL = ['scores', 'last', 'days', 'xp', 'xpDay', 'mocks', 'exam', 'marks', 'focus', 'grade', 'stream', 'weekly'];

  function read(k) { try { return JSON.parse(localStorage.getItem('esi.' + k)); } catch (e) { return null; } }
  function write(k, v) { localStorage.setItem('esi.' + k, JSON.stringify(v)); }
  function accounts() { return read('accounts') || {}; }
  function current() { var id = read('user'); return id && accounts()[id] ? id : ''; }
  function toText(bytes) { return btoa(String.fromCharCode.apply(null, new Uint8Array(bytes))); }
  function toBytes(text) { return Uint8Array.from(atob(text), function (c) { return c.charCodeAt(0); }); }
  function hash(password, salt) {
    return crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']).then(function (key) {
      return crypto.subtle.deriveBits({ name: 'PBKDF2', salt: salt, iterations: ROUNDS, hash: 'SHA-256' }, key, 256);
    }).then(toText);
  }
  /* Scores saved before there were accounts go to the first student who signs up. */
  function adopt(id) {
    PERSONAL.forEach(function (k) {
      var v = localStorage.getItem('esi.' + k);
      if (v !== null) { localStorage.setItem('esi.u.' + id + '.' + k, v); localStorage.removeItem('esi.' + k); }
    });
  }
  /* Each returns a promise of '' when it worked, or the name of the message to show. */
  function signUp(name, password) {
    name = name.trim().replace(/\s+/g, ' ');
    var id = name.toLowerCase();
    if (!/^[a-z0-9 ._'-]{3,30}$/.test(id)) return Promise.resolve('badName');
    if (password.length < 6) return Promise.resolve('shortPassword');
    if (accounts()[id]) return Promise.resolve('taken');
    var salt = crypto.getRandomValues(new Uint8Array(16));
    return hash(password, salt).then(function (h) {
      var all = accounts(), first = !Object.keys(all).length;
      all[id] = { name: name, salt: toText(salt), hash: h };
      write('accounts', all);
      if (first && !ESI.touring) adopt(id);  // the tour's demonstration account takes nothing
      write('user', id);
      return '';
    });
  }
  function signIn(name, password) {
    var id = name.trim().replace(/\s+/g, ' ').toLowerCase(), account = accounts()[id];
    if (!account) return Promise.resolve('noAccountHere');
    return hash(password, toBytes(account.salt)).then(function (h) {
      if (h !== account.hash) return 'wrongLogin';
      write('user', id);
      return '';
    });
  }
  return {
    current: current,
    name: function () { var id = current(); return id ? accounts()[id].name : ''; },
    any: function () { return Object.keys(accounts()).length > 0; },
    signUp: signUp,
    signIn: signIn,
    signOut: function () { localStorage.removeItem('esi.user'); },
    /* Storage key for a value: progress belongs to the signed-in student, settings to the device. */
    key: function (k) { var id = PERSONAL.indexOf(k) >= 0 && current(); return 'esi.' + (id ? 'u.' + id + '.' : '') + k; }
  };
})();
