// Structured data for this page. The renderer writes the dealership's business markup on every page
// and has no per-page slot, so the page's own markup (what it is, and where it sits) is added here.
(function () {
  var origin = window.location.origin;
  var canon = document.querySelector('link[rel="canonical"]');
  var url = canon ? canon.href : origin + window.location.pathname;
  var desc = document.querySelector('meta[name="description"]');
  var data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': url + '#webpage',
        url: url,
        name: document.title,
        description: desc ? desc.content : '',
        inLanguage: 'en',
        isPartOf: { '@type': 'WebSite', url: origin + '/' },
        primaryImageOfPage: { '@type': 'ImageObject', url: origin + '/parts/collage.webp' }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: origin + '/en/' },
          { '@type': 'ListItem', position: 2, name: 'Parts', item: url }
        ]
      }
    ]
  };
  var tag = document.createElement('script');
  tag.type = 'application/ld+json';
  tag.text = JSON.stringify(data);
  document.head.appendChild(tag);
})();
