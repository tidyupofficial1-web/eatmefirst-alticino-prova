(() => {
  'use strict';
  if (location.origin !== 'https://eatmefirst.alticino.it' ||
      navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true ||
      document.querySelector('script[data-goatcounter]')) return;

  const pages = new Map([
    ['/', 'home'],
    ['/index.html', 'home'],
    ['/scadenze.html', 'scadenze'],
    ['/inventario.html', 'inventario'],
    ['/lista-spesa.html', 'lista-spesa'],
    ['/dispensa-in-famiglia.html', 'dispensa-in-famiglia']
  ]);
  const page = pages.get(location.pathname);
  if (!page) return;

  const script = document.createElement('script');
  script.src = 'https://gc.zgo.at/count.js';
  script.async = true;
  script.referrerPolicy = 'no-referrer';
  script.dataset.goatcounter = 'https://eatmefirst.goatcounter.com/count';
  script.dataset.goatcounterSettings = JSON.stringify({
    path: '/alticino/' + page,
    title: 'Alticino · ' + document.title,
    no_events: true
  });
  document.head.append(script);
})();
