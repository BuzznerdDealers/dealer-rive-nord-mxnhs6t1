// Structured data for this page. The renderer writes the dealership's business markup on every page
// and has no per-page slot, so the page's own markup (what it is, where it sits, who publishes it,
// which services it describes and what is on it) is added here, from the live address so it never
// goes stale. The questions are marked up by the FAQ block itself.
(function () {
  var origin = window.location.origin;
  var canon = document.querySelector('link[rel="canonical"]');
  var url = canon ? canon.href : origin + window.location.pathname;
  var desc = document.querySelector('meta[name="description"]');
  var h1 = document.querySelector('h1');
  var images = [].map.call(document.querySelectorAll('main img'), function (img) {
    return { '@type': 'ImageObject', contentUrl: new URL(img.getAttribute('src'), origin).href, description: img.alt, width: img.width, height: img.height };
  });
  var provider = { '@type': 'AutoDealer', name: 'Rive-Nord Trucks', url: origin };
  // Each service point is read from the card the visitor sees, so the markup can never disagree with the page.
  var places = [].map.call(document.querySelectorAll('[data-bz-node^="sp-card"]'), function (card, i) {
    var text = function (sel) { var el = card.querySelector(sel); return el ? el.textContent.trim() : ''; };
    var m = text('[data-bz-node^="sp-addr"]').match(/^(.*),\s*([^,]+?)\s*\(([^)]+)\)\s*(.+)$/);
    var phones = [].map.call(card.querySelectorAll('a[href^="tel:"]'), function (a) { return a.getAttribute('href').replace('tel:', ''); });
    var days = { Monday: 'Mo', Tuesday: 'Tu', Wednesday: 'We', Thursday: 'Th', Friday: 'Fr' };
    var to24 = function (t) {
      var p = t.match(/(\d{1,2}):(\d{2})\s*([ap])\.m\./);
      if (!p) return null;
      var h = (parseInt(p[1], 10) % 12) + (p[3] === 'p' ? 12 : 0);
      return (h < 10 ? '0' : '') + h + ':' + p[2];
    };
    var hours = [].map.call(card.querySelectorAll('[data-bz-node^="sp-hour"]'), function (el) {
      var parts = el.textContent.split(':');
      var day = days[parts[0].trim()];
      var range = parts.slice(1).join(':').split(' to ');
      var open = to24(range[0] || ''), close = to24(range[1] || '');
      return day && open && close ? { '@type': 'OpeningHoursSpecification', dayOfWeek: day, opens: open, closes: close } : null;
    }).filter(Boolean);
    var place = { '@type': 'AutoDealer', '@id': url + '#service-point-' + (i + 1), name: text('h3'), url: url, parentOrganization: provider };
    if (m) place.address = { '@type': 'PostalAddress', streetAddress: m[1].trim(), addressLocality: m[2].trim(), addressRegion: m[3] === 'Québec' ? 'QC' : m[3], postalCode: m[4].trim(), addressCountry: 'CA' };
    if (phones.length) place.telephone = phones[0];
    if (hours.length) place.openingHoursSpecification = hours;
    return place;
  });
  var data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        '@id': url + '#webpage',
        url: url,
        name: document.title,
        headline: h1 ? h1.textContent.trim() : document.title,
        description: desc ? desc.content : '',
        inLanguage: 'en',
        isPartOf: { '@type': 'WebSite', name: 'Rive-Nord Trucks', url: origin + '/' },
        publisher: provider,
        mainEntity: places.map(function (p) { return { '@id': p['@id'] }; }),
        breadcrumb: { '@id': url + '#breadcrumb' },
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '[data-bz-node="ct-hero-p"]'] }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: origin + '/en/' },
          { '@type': 'ListItem', position: 2, name: 'Contact Us', item: url }
        ]
      }
    ].concat(places)
  };
  var tag = document.createElement('script');
  tag.type = 'application/ld+json';
  tag.text = JSON.stringify(data);
  document.head.appendChild(tag);
})();
