/* 영상 보기 단추 */
document.querySelectorAll('.film').forEach((film) => {
  const video = film.querySelector('video'), button = film.querySelector('button');
  button.addEventListener('click', () => {
    document.querySelectorAll('.film video').forEach((other) => { if (other !== video) other.pause(); });
    button.hidden = true;
    video.controls = true;
    video.play();
    video.focus();
  });
});
