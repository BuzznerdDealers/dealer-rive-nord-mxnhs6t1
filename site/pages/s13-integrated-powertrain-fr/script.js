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
  var facts = [['Transmission', 'T14, 14 vitesses, train d’engrenages à arbre intermédiaire unique'], ['Rapport global', '26,7'], ['Pression du système de carburant', '1000 bar'], ['Ventilateur', '6 pales'], ['Carter d’huile', 'Aluminium'], ['Post-traitement', 'À deux étages']];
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
        about: { '@id': url + '#powertrain' },
        primaryImageOfPage: images[0],
        image: images,
        breadcrumb: { '@id': url + '#breadcrumb' },
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '[data-bz-node="s13-hero-p"]'] }
      },
      {
        '@type': 'Product',
        '@id': url + '#powertrain',
        name: 'Groupe motopropulseur intégré S13 d’International',
        description: 'Le moteur S13, la transmission T14 et le système de post-traitement à deux étages, conçus pour fonctionner comme un tout, simples, faciles à entretenir et offrant un rendement remarquable avec une économie d’exploitation supérieure.',
        brand: { '@type': 'Brand', name: 'International' },
        category: 'Groupe motopropulseur de camion lourd',
        url: url,
        image: images[0] ? images[0].contentUrl : undefined,
        additionalProperty: facts.map(function (f) { return { '@type': 'PropertyValue', name: f[0], value: f[1] }; })
      },
      {
        '@type': 'ContactPoint',
        '@id': url + '#sales-contact',
        contactType: 'sales',
        telephone: '+1-450-625-2415',
        email: 'ventes@inter-rivenord.com',
        availableLanguage: ['en', 'fr'],
        areaServed: 'CA-QC'
      },
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: origin + '/fr/' },
          { '@type': 'ListItem', position: 2, name: 'Groupe motopropulseur intégré S13', item: url }
        ]
      }
    ]
  };
  var tag = document.createElement('script');
  tag.type = 'application/ld+json';
  tag.text = JSON.stringify(data);
  document.head.appendChild(tag);
})();
