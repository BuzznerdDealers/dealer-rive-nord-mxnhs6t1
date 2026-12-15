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
  var provider = { '@type': 'AutoDealer', name: 'Rive-Nord Trucks', url: origin, telephone: '+1-450-625-2415' };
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
        about: { '@id': url + '#event' },
        primaryImageOfPage: images[0],
        image: images,
        breadcrumb: { '@id': url + '#breadcrumb' },
        speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '[data-bz-node="bbq-hero-p"]'] }
      },
      {
        '@type': 'Event',
        '@id': url + '#event',
        name: 'Expérience client du groupe motopropulseur intégré S13 (BBQ 2024)',
        description: 'Visite du groupe motopropulseur intégré S13 d’International chez International Rive-Nord, avec la remorque promotionnelle et le centre d’information S13 et T14, des camions en exposition à essayer, des promotions sur les pièces et un lunch BBQ.',
        startDate: '2024-07-30T11:30:00-04:00',
        endDate: '2024-07-30T15:00:00-04:00',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        eventStatus: 'https://schema.org/EventScheduled',
        location: {
          '@type': 'Place',
          name: 'International Rive-Nord',
          address: { '@type': 'PostalAddress', streetAddress: '2700 Étienne-Lenoir', addressLocality: 'Laval', addressRegion: 'QC', postalCode: 'H7R 0A3', addressCountry: 'CA' },
          telephone: '+1-450-625-2415'
        },
        organizer: provider,
        image: images[0] ? images[0].contentUrl : undefined,
        isAccessibleForFree: true,
        url: url
      },
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: origin + '/fr/' },
          { '@type': 'ListItem', position: 2, name: 'Invitation BBQ 2024', item: url }
        ]
      }
    ]
  };
  var tag = document.createElement('script');
  tag.type = 'application/ld+json';
  tag.text = JSON.stringify(data);
  document.head.appendChild(tag);
})();
