'use strict';
const portrait = document.querySelector('.portrait');
if (portrait) {
  const photo = portrait.querySelector('img');
  const show = () => {
    if (!photo.naturalWidth) return;
    portrait.hidden = false;
    portrait.closest('.hero').classList.add('has-portrait');
  };
  if (photo.complete) show();
  else photo.addEventListener('load', show, {once:true});
}
const dialog = document.querySelector('#video-dialog');
if (dialog && typeof dialog.showModal === 'function') {
  const frameBox = document.querySelector('#video-frame');
  const title = document.querySelector('#video-title');
  const original = document.querySelector('#video-original');
  let opener;
  document.querySelectorAll('.reel-link').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      title.textContent = link.dataset.title;
      original.href = link.href;
      const iframe = document.createElement('iframe');
      iframe.src = link.href + 'embed/';
      iframe.title = link.dataset.title;
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture';
      iframe.allowFullscreen = true;
      frameBox.replaceChildren(iframe);
      dialog.showModal();
    });
  });
  dialog.addEventListener('close', () => {
    frameBox.replaceChildren();
    if (opener) opener.focus();
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    }
  });
}
