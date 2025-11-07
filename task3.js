const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const stopBtn = document.getElementById('stop');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const cover = document.getElementById('cover');
const progress = document.getElementById('progress');
const progressContainer = document.getElementById('progress-container');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volumeSlider = document.getElementById('volume');
const fileInput = document.getElementById('fileInput');

// Default songs
const songs = [
  { name: "song1", title: "Shape of You", artist: "Ed Sheeran", cover: "/Task 3/images/headphone.jpg" },
  { name: "song2", title: "Blinding Lights", artist: "The Weeknd", cover: "/Task 3/images/headphone.jpg" },
  { name: "song3", title: "Levitating", artist: "Dua Lipa", cover: "/Task 3/images/headphone.jpg" }
];

let songIndex = 0;

// Load song
function loadSong(song) {
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = `${song.name}.mp3`;
  cover.src = song.cover;
}

// Play song
function playSong() {
  audio.play();
  playBtn.textContent = '⏸';
}

// Pause song
function pauseSong() {
  audio.pause();
  playBtn.textContent = '▶';
}

// Stop song
function stopSong() {
  audio.pause();
  audio.currentTime = 0;
  playBtn.textContent = '▶';
  progress.style.width = '0%';
  currentTimeEl.textContent = '0:00';
}

// Toggle play/pause
playBtn.addEventListener('click', () => {
  const isPlaying = !audio.paused;
  isPlaying ? pauseSong() : playSong();
});

// Event listeners for next, previous, stop
nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);
stopBtn.addEventListener('click', stopSong);

// Next & Previous
function nextSong() {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
}

function prevSong() {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
}

// Progress bar
audio.addEventListener('timeupdate', updateProgress);
function updateProgress(e) {
  const { duration, currentTime } = e.srcElement;
  const progressPercent = (currentTime / duration) * 100;
  progress.style.width = `${progressPercent}%`;

  const currentMinutes = Math.floor(currentTime / 60);
  const currentSeconds = Math.floor(currentTime % 60);
  const durationMinutes = Math.floor(duration / 60);
  const durationSeconds = Math.floor(duration % 60);

  if (duration) {
    currentTimeEl.textContent = `${currentMinutes}:${currentSeconds < 10 ? '0' + currentSeconds : currentSeconds}`;
    durationEl.textContent = `${durationMinutes}:${durationSeconds < 10 ? '0' + durationSeconds : durationSeconds}`;
  }
}

// Click on progress bar
progressContainer.addEventListener('click', (e) => {
  const width = progressContainer.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
});

// Volume control
volumeSlider.addEventListener('input', (e) => {
  audio.volume = e.target.value;
});

// Auto next song
audio.addEventListener('ended', nextSong);

// Load initial song
loadSong(songs[songIndex]);

// Add new song dynamically
fileInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) {
    const fileURL = URL.createObjectURL(file);
    audio.src = fileURL;
    title.textContent = file.name.replace(".mp3", "");
    artist.textContent = "Custom Upload";
    cover.src = "cover1.jpg";
    playSong();
  }
});
