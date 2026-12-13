const film=document.querySelector('video'),link=document.querySelector('.hit');
function finale(){link.hidden=film.currentTime<29.4 && !film.ended}
for(const event of ['timeupdate','seeked','ended','play'])film.addEventListener(event,finale);
finale();
