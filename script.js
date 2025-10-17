const trackListBlock = document.querySelector('.track-list');
const trackInfoBlock = document.querySelector('.track-info');
const backBtn = document.getElementById('backBtn');
const trackList = document.getElementById('trackList');
const audioPlayer = document.getElementById('audioPlayer');
const trackTitle = document.getElementById('trackTitle');
const trackArtist = document.getElementById('trackArtist');
const trackCover = document.getElementById('trackCover');
const togglePlayBtn = document.getElementById('togglePlayBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const volumeControl = document.getElementById('volumeControl');
const shuffleBtn = document.getElementById('shuffleBtn');
const progressBar = document.getElementById('progressBar');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');

let tracks = Array.from(trackList.querySelectorAll('li'));
let currentTrackIndex = -1;

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

function loadTrack(index) {
  const track = tracks[index];
  if (!track) return;

  audioPlayer.src = track.dataset.src;
  trackTitle.textContent = track.dataset.title;
  trackArtist.textContent = track.dataset.artist;
  trackCover.src = track.dataset.cover;
  currentTrackIndex = index;
  audioPlayer.play();
  togglePlayBtn.textContent = '⏸️';

  trackListBlock.classList.remove('active');
  trackInfoBlock.classList.add('active');
}

// Выбор трека из списка
trackList.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li) return;
  const index = tracks.indexOf(li);
  loadTrack(index);
});

// Назад к списку
backBtn.addEventListener('click', () => {
  audioPlayer.pause();
  togglePlayBtn.textContent = '▶️';
  trackInfoBlock.classList.remove('active');
  trackListBlock.classList.add('active');
});

// Воспроизведение/пауза
togglePlayBtn.addEventListener('click', () => {
  if (audioPlayer.paused) {
    audioPlayer.play();
    togglePlayBtn.textContent = '⏸️';
  } else {
    audioPlayer.pause();
    togglePlayBtn.textContent = '▶️';
  }
});

audioPlayer.addEventListener('ended', () => {
  togglePlayBtn.textContent = '▶️';
});

// Предыдущий трек
prevBtn.addEventListener('click', () => {
  let index = (currentTrackIndex - 1 + tracks.length) % tracks.length;
  loadTrack(index);
});

// Следующий трек
nextBtn.addEventListener('click', () => {
  let index = (currentTrackIndex + 1) % tracks.length;
  loadTrack(index);
});

// Перемешать
shuffleBtn.addEventListener('click', () => {
  let index;
  do {
    index = Math.floor(Math.random() * tracks.length);
  } while (index === currentTrackIndex);
  loadTrack(index);
});

// Громкость
volumeControl.addEventListener('input', () => {
  audioPlayer.volume = volumeControl.value;
});

// Прогресс и таймер
audioPlayer.addEventListener('timeupdate', () => {
  progressBar.value = Math.floor(audioPlayer.currentTime);
  currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
});

audioPlayer.addEventListener('loadedmetadata', () => {
  progressBar.max = Math.floor(audioPlayer.duration);
  durationEl.textContent = formatTime(audioPlayer.duration);
});

progressBar.addEventListener('input', () => {
  audioPlayer.currentTime = progressBar.value;
});

// Инициализация
trackListBlock.classList.add('active');
