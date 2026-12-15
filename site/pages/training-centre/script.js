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
  var trainer = { '@type': 'Person', name: 'Michel Poissant', jobTitle: 'Navistar Accredited Trainer', telephone: '+1-438-406-7894', worksFor: provider };
  var topics = ['Engines', 'Electrical', 'All International diagnostic software', 'Aftertreatment', 'Air conditioning system'];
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
        about: { '@id': url + '#service' },
        primaryImageOfPage: images[0],
        image: images,
        breadcrumb: { '@id': url + '#breadcrumb' },
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '[data-bz-node="trn-hero-p"]'] }
      },
      {
        '@type': 'Service',
        '@id': url + '#service',
        name: 'Technician training on International trucks',
        serviceType: 'Commercial truck technician training',
        description: 'Training at our Service Location in Dorval with a Navistar Accredited Trainer, tailored to your needs. Classrooms can also be rented.',
        areaServed: 'Dorval, Quebec',
        provider: provider,
        url: url,
        availableChannel: { '@type': 'ServiceChannel', servicePhone: { '@type': 'ContactPoint', telephone: '+1-438-406-7894', contactType: 'customer service', name: 'Michel Poissant', availableLanguage: ['en', 'fr'] } },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Training on International products',
          itemListElement: topics.map(function (t) { return { '@type': 'Offer', itemOffered: { '@type': 'Service', name: t + ' training', provider: provider } }; })
        }
      },
      {
        '@type': 'Course',
        '@id': url + '#apprentice-course',
        name: 'Three-day training course for apprentices',
        description: 'Technical information search, brake adjustment, clutch adjustment, fifth wheel adjustment, basic electrical, and basic diagnosis for the cranking and charging system.',
        provider: provider,
        url: url + '#apprentices',
        hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'onsite', courseWorkload: 'P3D', instructor: trainer, location: 'Service Location, Dorval, Quebec' }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: origin + '/en/' },
          { '@type': 'ListItem', position: 2, name: 'Training Centre', item: url }
        ]
      }
    ]
  };
  var tag = document.createElement('script');
  tag.type = 'application/ld+json';
  tag.text = JSON.stringify(data);
  document.head.appendChild(tag);
})();
