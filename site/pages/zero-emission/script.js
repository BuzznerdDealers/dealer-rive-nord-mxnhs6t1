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
  var facts = [['Typical range', '217 km'], ['Peak power', '342 hp'], ['Battery', '210 kWh Lithium Iron Phosphate (LFP)'], ['Regenerative braking', '3 levels']];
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
        inLanguage: 'en',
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
        name: 'International eMV Series',
        description: 'Electric medium-duty truck with a typical range of 217 km, 342 hp peak power, 3 levels of regenerative braking, acceleration equal to or better than diesel and lower maintenance than diesel.',
        brand: { '@type': 'Brand', name: 'International' },
        category: 'Electric commercial truck',
        fuelType: 'Electric',
        url: url,
        image: images[0] ? images[0].contentUrl : undefined,
        additionalProperty: facts.map(function (f) { return { '@type': 'PropertyValue', name: f[0], value: f[1] }; })
      },
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: origin + '/en/' },
          { '@type': 'ListItem', position: 2, name: 'Zero Emission', item: url }
        ]
      }
    ]
  };
  var tag = document.createElement('script');
  tag.type = 'application/ld+json';
  tag.text = JSON.stringify(data);
  document.head.appendChild(tag);
})();
