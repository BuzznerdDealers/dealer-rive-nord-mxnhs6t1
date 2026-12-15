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
  var offers = [
    ['Entretien et réparation de camions', 'L’entretien courant et toutes les réparations, effectués par des techniciens spécialisés dans les camions et leur exploitation.'],
    ['Alignement de roues de véhicules lourds', 'Alignement des roues sur place avec l’équipement Hunter HawkEye Elite, conçu pour les camions lourds.'],
    ['Urgence routière 24 heures', 'Assistance routière et remorquage dans la région métropolitaine et le Nord.'],
    ['Vérification SAAQ', 'Vérification périodique obligatoire des camions, à titre de mandataire de la Société de l’assurance automobile du Québec, avec les réparations nécessaires.']
  ].map(function (o) {
    return { '@type': 'Offer', itemOffered: { '@type': 'Service', name: o[0], description: o[1], provider: provider } };
  });
  var data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': url + '#webpage',
        url: url,
        name: document.title,
        headline: h1 ? h1.textContent.trim() : document.title,
        description: desc ? desc.content : '',
        inLanguage: 'fr',
        isPartOf: { '@type': 'WebSite', name: 'Rive-Nord Trucks', url: origin + '/' },
        publisher: provider,
        about: { '@id': url + '#service' },
        primaryImageOfPage: images[0],
        image: images,
        breadcrumb: { '@id': url + '#breadcrumb' },
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '[data-bz-node="svc-intro-p1"]'] }
      },
      {
        '@type': 'Service',
        '@id': url + '#service',
        name: 'Service et réparation de camions',
        serviceType: 'Service de camions commerciaux',
        provider: provider,
        url: url,
        hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Département de service', itemListElement: offers }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: origin + '/fr/' },
          { '@type': 'ListItem', position: 2, name: 'Service', item: url }
        ]
      }
    ]
  };
  var tag = document.createElement('script');
  tag.type = 'application/ld+json';
  tag.text = JSON.stringify(data);
  document.head.appendChild(tag);
})();
