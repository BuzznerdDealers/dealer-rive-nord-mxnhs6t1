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
  var facts = [['Autonomie typique', '217 km'], ['Puissance de pointe', '342 hp'], ['Batterie', 'Phosphate de fer lithié (LFP) de 210 kWh'], ['Freinage régénératif', '3 niveaux']];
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
        about: { '@id': url + '#emv' },
        primaryImageOfPage: images[0],
        image: images,
        breadcrumb: { '@id': url + '#breadcrumb' },
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '[data-bz-node="zem-hero-p"]'] }
      },
      {
        '@type': 'Vehicle',
        '@id': url + '#emv',
        name: 'Série eMV d’International',
        description: 'Camion électrique avec une autonomie typique de 217 km, une puissance de pointe de 342 hp, 3 niveaux de freinage régénératif, une accélération égale ou supérieure à celle du diesel et un entretien réduit par rapport au diesel.',
        brand: { '@type': 'Brand', name: 'International' },
        category: 'Camion commercial électrique',
        fuelType: 'Électricité',
        url: url,
        image: images[0] ? images[0].contentUrl : undefined,
        additionalProperty: facts.map(function (f) { return { '@type': 'PropertyValue', name: f[0], value: f[1] }; })
      },
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: origin + '/fr/' },
          { '@type': 'ListItem', position: 2, name: 'Zéro émission', item: url }
        ]
      }
    ]
  };
  var tag = document.createElement('script');
  tag.type = 'application/ld+json';
  tag.text = JSON.stringify(data);
  document.head.appendChild(tag);
})();
