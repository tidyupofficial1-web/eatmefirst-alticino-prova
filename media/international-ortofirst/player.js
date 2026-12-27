(() => {
  const box = document.getElementById('video-international');
  if (!box) return;
  const video = box.querySelector('video');
  const select = box.querySelector('select');
  const base = '/media/international-ortofirst/International-OrtoFirst-';
  select.addEventListener('change', () => {
    const lang = select.value;
    const audio = lang === 'fil' ? 'it' : lang;
    video.pause();
    video.replaceChildren();
    video.removeAttribute('src');
    const source = document.createElement('source');
    source.src = base + audio + '-web.mp4';
    source.type = 'video/mp4';
    const track = document.createElement('track');
    track.kind = 'subtitles';
    track.srclang = lang;
    track.label = select.selectedOptions[0].textContent;
    track.src = base + lang + '.vtt';
    track.default = true;
    video.append(source, track);
    video.load();
  });
})();
