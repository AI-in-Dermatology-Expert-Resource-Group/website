// Resolve media relative to this script in both the hosted and offline editions.
const lessonVideoRoot = new URL('vision-language/', document.currentScript.src);

function createTopicVideo(lesson) {
  const {youtube, file, duration, publisher, title} = lesson;
  const [minutes, seconds] = duration.split(':').map(Number);
  const runtime = [minutes && minutes + (minutes === 1 ? ' minute' : ' minutes'),
    seconds && seconds + (seconds === 1 ? ' second' : ' seconds')].filter(Boolean).join(' ');
  const link = document.createElement('a');
  link.className = 'topic-video';
  if (youtube) {
    link.href = 'https://www.youtube.com/watch?v=' + youtube;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.title = 'Watch on YouTube in a new tab';
    link.setAttribute('aria-label', 'Watch ' + title + ' by ' + publisher + ', ' + runtime + ' on YouTube. Opens in a new tab.');
  } else {
    link.href = new URL(file, lessonVideoRoot).href;
    link.title = 'Watch the video or read the transcript';
    link.setAttribute('aria-label', 'Watch ' + title + ', ' + runtime + '. Includes a transcript.');
    if (typeof HTMLDialogElement !== 'undefined') {
      link.setAttribute('aria-haspopup', 'dialog');
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        openLessonVideo(lesson, link.href);
      });
    }
  }
  link.innerHTML = `
    <svg class="video-play" aria-hidden="true" viewBox="0 0 36 36">
      <circle cx="18" cy="18" r="17" fill="none" stroke="currentColor"/>
      <path d="M15 11.8 25 18l-10 6.2z" fill="currentColor"/>
    </svg>
    <span><span class="video-title"></span><span class="video-credit"></span></span>`;
  if (youtube) link.insertAdjacentHTML('beforeend', `
    <svg class="video-out" aria-hidden="true" viewBox="0 0 18 18">
      <path d="M4 14 14 4M4 4h10v10" fill="none" stroke="currentColor" stroke-width="1.5"/>
    </svg>`);
  link.querySelector('.video-title').textContent = title;
  const time = document.createElement('time');
  time.dateTime = 'PT' + minutes + 'M' + seconds + 'S';
  time.textContent = duration;
  link.querySelector('.video-credit').append(publisher + ' · ',time);
  return link;
}

function openLessonVideo({title, transcript}, url) {
  const dialog = document.createElement('dialog');
  dialog.className = 'lesson-player';
  dialog.setAttribute('aria-labelledby','player-title');
  dialog.innerHTML = `
    <header>
      <h2 id="player-title"></h2>
      <button type="button" autofocus>Close</button>
    </header>
    <video controls playsinline aria-labelledby="player-title"></video>
    <p role="status">Loading lesson…</p>
    <details>
      <summary>Read transcript</summary>
      <div></div>
      <small>Illustrated example with synthetic narration.</small>
    </details>`;
  dialog.querySelector('h2').textContent = title;
  const details = dialog.querySelector('details');
  for (const sentence of transcript) {
    const p = document.createElement('p');
    p.textContent = sentence;
    details.querySelector('div').append(p);
  }
  const video = dialog.querySelector('video');
  const status = dialog.querySelector('[role="status"]');
  const close = () => dialog.close();
  dialog.querySelector('button').onclick = close;
  dialog.addEventListener('click', e => {
    if (e.target !== dialog) return;
    const {top,right,bottom,left} = dialog.getBoundingClientRect();
    if (e.clientX < left || e.clientX > right || e.clientY < top || e.clientY > bottom) close();
  });
  dialog.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
    dialog.remove();
  }, {once:true});
  function unavailable() {
    if (!dialog.open) return;
    video.hidden = true;
    status.textContent = 'Video unavailable. You can still read the full transcript below.';
    status.hidden = false;
    details.open = true;
  }
  video.addEventListener('error', unavailable);
  video.addEventListener('loadeddata', () => { status.hidden = true; }, {once:true});
  document.body.append(dialog);
  dialog.showModal();
  video.src = url;
  // Native playback controls remain available if the browser declines autoplay.
  video.play().catch(() => {});
}
