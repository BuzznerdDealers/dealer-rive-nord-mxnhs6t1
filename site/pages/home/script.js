// The hero search is a platform block with a fixed placeholder; set the wording
// the design uses. Progressive: without JS the field still works, it just reads
// "Search inventory…". (The editing canvas runs no site JS, so it shows the default.)
(function () {
  var input = document.getElementById('bz-hero-q');
  if (input) input.setAttribute('placeholder', 'Search trucks, trailers and yard trucks…');
})();
