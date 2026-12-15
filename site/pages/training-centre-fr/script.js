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
  var trainer = { '@type': 'Person', name: 'Michel Poissant', jobTitle: 'Formateur accrédité Navistar', telephone: '+1-438-406-7894', worksFor: provider };
  var topics = ['Moteurs', 'Électricité', 'Tous les logiciels de diagnostic International', 'Traitement des gaz d’échappement', 'Système de climatisation'];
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
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '[data-bz-node="trn-hero-p"]'] }
      },
      {
        '@type': 'Service',
        '@id': url + '#service',
        name: 'Formation des techniciens sur les camions International',
        serviceType: 'Formation de techniciens de camions commerciaux',
        description: 'Formation à notre succursale de service de Dorval avec un formateur accrédité Navistar, adaptée à vos besoins. Des salles de classe peuvent aussi être louées.',
        areaServed: 'Dorval, Québec',
        provider: provider,
        url: url,
        availableChannel: { '@type': 'ServiceChannel', servicePhone: { '@type': 'ContactPoint', telephone: '+1-438-406-7894', contactType: 'customer service', name: 'Michel Poissant', availableLanguage: ['en', 'fr'] } },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Formation sur les produits International',
          itemListElement: topics.map(function (t) { return { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Formation : ' + t, provider: provider } }; })
        }
      },
      {
        '@type': 'Course',
        '@id': url + '#apprentice-course',
        name: 'Cours de formation de trois jours pour apprentis',
        description: 'Recherche d’information technique, réglage des freins, réglage de l’embrayage, réglage de la sellette d’attelage, notions de base en électricité et diagnostic de base du système de démarrage et de charge.',
        provider: provider,
        url: url + '#apprentices',
        hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'onsite', courseWorkload: 'P3D', instructor: trainer, location: 'Succursale de service, Dorval, Québec' }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: origin + '/fr/' },
          { '@type': 'ListItem', position: 2, name: 'Centre de formation', item: url }
        ]
      }
    ]
  };
  var tag = document.createElement('script');
  tag.type = 'application/ld+json';
  tag.text = JSON.stringify(data);
  document.head.appendChild(tag);
})();
