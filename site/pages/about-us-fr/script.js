// Structured data for this page. The renderer writes the dealership's business markup on every page and has
// no per-page slot, so the page's own markup (what it is, where it sits, who publishes it, and the dealership
// it describes) is added here from the live address so it never goes stale. Only facts stated on this site are used.
(function () {
  var origin = window.location.origin;
  var canon = document.querySelector('link[rel="canonical"]');
  var url = canon ? canon.href : origin + window.location.pathname;
  var desc = document.querySelector('meta[name="description"]');
  var h1 = document.querySelector('h1');
  var images = [].map.call(document.querySelectorAll('main img'), function (img) {
    return { '@type': 'ImageObject', contentUrl: new URL(img.getAttribute('src'), origin).href, description: img.alt, width: img.width, height: img.height };
  });
  var org = {
    '@type': ['Organization', 'AutoDealer'],
    '@id': origin + '/#organization',
    name: 'International Rive-Nord',
    legalName: 'International Rive Nord Inc.',
    url: origin + '/',
    telephone: '+14506252415',
    address: { '@type': 'PostalAddress', streetAddress: '2700, rue Étienne-Lenoir', addressLocality: 'Laval', addressRegion: 'QC', postalCode: 'H7R 0A3', addressCountry: 'CA' },
    areaServed: { '@type': 'AdministrativeArea', name: 'Québec' },
    description: 'Concessionnaire de camions commerciaux à Laval, au Québec, offrant des camions International, des pièces, du service, de la location et de la formation grâce à un réseau de points de service partout au Québec.',
    knowsAbout: ['Camions commerciaux', 'Pièces de camions', 'Entretien et réparation de camions', 'Location de camions', 'Formation de techniciens de camions'],
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', telephone: '+14506252415', areaServed: 'CA-QC', availableLanguage: ['English', 'French'] }
  };
  var data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': url + '#webpage',
        url: url,
        name: document.title,
        headline: h1 ? h1.textContent.trim() : document.title,
        description: desc ? desc.content : '',
        inLanguage: 'fr',
        isPartOf: { '@type': 'WebSite', name: 'International Rive-Nord', url: origin + '/' },
        about: { '@id': org['@id'] },
        mainEntity: { '@id': org['@id'] },
        breadcrumb: { '@id': url + '#breadcrumb' },
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '[data-bz-node="ab-hero-p"]'] }
      },
      org,
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: origin + '/fr/' },
          { '@type': 'ListItem', position: 2, name: 'À propos', item: url }
        ]
      }
    ].concat(images.slice(0, 5))
  };
  var tag = document.createElement('script');
  tag.type = 'application/ld+json';
  tag.text = JSON.stringify(data);
  document.head.appendChild(tag);
})();
