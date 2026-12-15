// The root address only chooses a language. A visitor who has picked one before (or whose
// browser asks for French) goes straight to it; without JavaScript the two buttons still work.
(function () {
  var saved = null;
  try { saved = window.localStorage.getItem('bz-lang'); } catch (e) {}
  var wants = saved || ((navigator.language || '').toLowerCase().indexOf('fr') === 0 ? 'fr' : 'en');
  window.location.replace(wants === 'fr' ? '/fr/' : '/en/');
})();
