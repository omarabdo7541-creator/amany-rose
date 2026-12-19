// The rose and its one-time animation are rendered directly by the browser.
const song = document.getElementById('song');
function startSong() {
  const attempt = song.play();
  if (attempt) attempt.catch(() => {});
}
startSong();
for (const event of ['pointerdown', 'touchend', 'keydown']) {
  addEventListener(event, startSong, { passive: true });
}
