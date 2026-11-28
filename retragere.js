/* Funcția de retragere din contract (OUG 34/2014, art. 11^1). */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var form = $('retragere-form'), btn = $('r-buton'), mesaj = $('r-mesaj');
  var API = (window.CF_CONFIG && window.CF_CONFIG.API) || 'https://plata.claritatefiscala.ro';
  var REZERVA = ' Trimite declarația și pe email la claritate.fiscala@gmail.com.';

  function eroare(t) { mesaj.textContent = t; mesaj.classList.remove('ascuns'); btn.disabled = false; btn.textContent = 'Confirmați retragerea'; }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = { nume: $('r-nume').value.trim(), contract: $('r-contract').value.trim(), email: $('r-email').value.trim(), site: $('r-site').value };
    if (!d.nume || !d.contract || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) return eroare('Completează numele, datele comenzii și un email valid.');
    mesaj.classList.add('ascuns'); btn.disabled = true; btn.textContent = 'Se trimite…';
    fetch(API.replace(/\/$/, '') + '/retragere', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (x) {
        if (!x.ok || !x.j.primit) return eroare((x.j.eroare || 'Declarația nu a putut fi transmisă.') + REZERVA);
        form.classList.add('ascuns');
        $('r-confirmare').textContent = x.j.confirmare_email
          ? 'Ți-am trimis confirmarea de primire pe email. Dacă nu o vezi, verifică folderul Spam.'
          : 'Am primit declarația, dar emailul de confirmare nu a putut fi trimis. Salvează textul de mai jos și scrie-ne la claritate.fiscala@gmail.com.';
        $('r-copie').textContent = x.j.copie;
        $('r-succes').classList.remove('ascuns'); $('r-succes').focus();
      })
      .catch(function () { eroare('Nu am putut confirma transmiterea.' + REZERVA); });
  });
})();
