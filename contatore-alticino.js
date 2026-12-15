(() => {
  'use strict';
  if (location.origin !== 'https://eatmefirst.alticino.it' ||
      navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true ||
      document.querySelector('script[data-goatcounter]')) return;

  const pages = new Map([
    ['/markets.html', 'markets'],
    ['/frozen-rice.html', 'frozen-rice'],
    ['/market-basket.html', 'market-basket'],
    ['/balcony-basil.html', 'balcony-basil'],
    ['/ski-gloves.html', 'ski-gloves'],
    ['/oil-change.html', 'oil-change'],

    ['/teatro.html', 'teatro'],
    ['/scena-prima.html', 'scena-prima'],
    ['/ortofirst.html', 'ortofirst'],
    ['/eatmefirst.html', 'eatmefirst'],
    ['/', 'home'],
    ['/index.html', 'home'],
    ['/scadenze.html', 'scadenze'],
    ['/inventario.html', 'inventario'],
    ['/lista-spesa.html', 'lista-spesa'],
    ['/dispensa-in-famiglia.html', 'dispensa-in-famiglia'],
    ['/senza-codice.html', 'senza-codice'],
    ['/codice-a-barre.html', 'codice-a-barre'],
    ['/ubicazioni.html', 'ubicazioni'],
    ['/congelatore.html', 'congelatore'],
    ['/confezioni-aperte.html', 'confezioni-aperte'],
    ['/date-diverse.html', 'date-diverse'],
    ['/promemoria.html', 'promemoria'],
    ['/evitare-doppioni.html', 'evitare-doppioni'],
    ['/formati.html', 'formati'],
    ['/menu-settimanale.html', 'menu-settimanale'],
    ['/ingredienti.html', 'ingredienti'],
    ['/spesa-online.html', 'spesa-online'],
    ['/rientro-vacanze.html', 'rientro-vacanze'],
    ['/consumi.html', 'consumi'],
    ['/controllo-inventario.html', 'controllo-inventario']
  ]);
  const match = location.pathname.match(/^\/(en|fr|de|es|pt|ja|ar|ko)\//);
  const localPath = match ? location.pathname.slice(match[0].length - 1) : location.pathname;
  const video = localPath.match(/^\/video\/(?:v-([a-zA-Z0-9_-]{11})\.html|((?:eva|tutorial|shorts|more|facebook|instagram|linkedin|tiktok)(?:\/[1-9]\d*)?)\/)?$/);
  const key = video ? 'video/' + (video[1] || video[2] || 'index') : pages.get(localPath);
  const page = key && (match ? match[1] + '/' : '') + key;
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
