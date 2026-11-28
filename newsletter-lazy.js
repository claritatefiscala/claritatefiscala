/* Formularul de newsletter (Brevo) și reCAPTCHA (Google) se încarcă doar când vizitatorul îl cere. */
(function () {
  var KEY = 'cf_nl', on = false;
  try { on = sessionStorage.getItem(KEY) === '1'; } catch (e) {}
  if (on) {
    document.write('<script defer src="https://sibforms.com/forms/end-form/build/main.js"><\/script>');
    document.write('<script src="https://www.google.com/recaptcha/api.js?hl=ro"><\/script>');
    if (location.hash === '#sib-form-container') window.addEventListener('load', function () {
      document.getElementById('sib-form-container').scrollIntoView();
    });
    return;
  }
  var form = document.getElementById('sib-form');
  if (!form) return;
  form.style.display = 'none';
  var box = document.createElement('div');
  box.style.textAlign = 'center';
  box.innerHTML = '<button type="button" style="padding:.7rem 1.3rem;border:0;border-radius:8px;background:#c9a84c;color:#1a2744;font-weight:600;cursor:pointer">Deschide formularul de abonare</button>' +
    '<p style="font-size:.8rem;margin-top:.5rem">La deschidere se încarcă serviciile Brevo (formular) și Google reCAPTCHA (anti-spam), care pot prelucra date despre dispozitivul tău și folosi cookie-uri. <a href="politica-cookies.html" style="color:inherit;text-decoration:underline">Detalii</a>.</p>';
  form.parentNode.insertBefore(box, form);
  box.querySelector('button').onclick = function () {
    try { sessionStorage.setItem(KEY, '1'); } catch (e) { box.textContent = 'Browserul blochează formularul. Scrie-ne la claritate.fiscala@gmail.com.'; return; }
    history.replaceState(null, '', '#sib-form-container');
    location.reload();
  };
})();
