const screens = document.querySelectorAll('.screen');
const setScreen = name => { screens.forEach(s => s.classList.toggle('active', s.id === name)); };
document.querySelectorAll('.menu button').forEach(btn => btn.onclick = () => setScreen(btn.dataset.screen));
setScreen('home');

// ДИСКОГРАФИЯ (вставь свои ссылки на mp3 вместо заглушек)
const albumsData = [
  { title: 'Dark & Wild (2014)', tracks: [{ title: 'Danger', url: '[ссылка_на_mp3]' }, { title: 'War of Hormone', url: '[ссылка_на_mp3]' }] },
  { title: 'Wings (2016)', tracks: [{ title: 'Blood Sweat & Tears', url: '[ссылка_на_mp3]' }, { title: 'Spring Day', url: '[ссылка_на_mp3]' }] },
];
function renderAlbums() {
  const root = document.getElementById('app-root'); root.innerHTML = '<h2>Дискография</h2>';
  albumsData.forEach(album => {
    const div = document.createElement('div'); div.className = 'album'; div.innerHTML = `<h3>${album.title}</h3>`;
    album.tracks.forEach(t => {
      const p = document.createElement('div'); p.className = 'track'; p.textContent = t.title;
      p.onclick = () => playTrack(t.url, t.title); div.appendChild(p);
    });
    root.appendChild(div);
  });
}

// ПЛЕЕР
const audio = document.getElementById('audioPlayer');
const trackTitle = document.getElementById('trackTitle');
function playTrack(url, title) { audio.src = url; trackTitle.textContent = title; audio.play(); }

// НАВИГАЦИЯ ПО ЭКРАНАМ
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('albums')?.addEventListener('show', renderAlbums);
  // Здесь позже подключим карточки, концерты, биографию и чат
});
