const img = document.querySelector("img");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progressContainer = document.getElementById("progress-container");
const progress = document.getElementById("progress");
const audio = document.querySelector("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

// Music
const songs = [
  {
    name: "jacinto-1",
    displayName: "Electric Chill Machine",
    artist: "Jacinto Design",
  },
  {
    name: "jacinto-2",
    displayName: "Seven Nation Army (Remix)",
    artist: "Jacinto Design",
  },
  {
    name: "jacinto-3",
    displayName: "Goodnight, Disco Queen",
    artist: "Jacinto Design",
  },
  {
    name: "metric-1",
    displayName: "Front Row (Remix)",
    artist: "Metric/Jacinto Design",
  },
];

// Check if Playing
let isPlaying = false;
let nowPlaying = 0;
const list = songs.length;

function just(current) {
  playBtn.setAttribute("class", "fas fa-pause main-button");
  playBtn.setAttribute("title", "Pause");
  playBtn.setAttribute("id", "pause");
  isPlaying = true;
  audio.src = `music/${songs[nowPlaying].name}.mp3`;
  audio.play();

  title.textContent = songs[current].displayName;
  artist.textContent = songs[current].artist;
  img.src = `img/${songs[current].name}.jpg`;
}

function playFun() {
  audio.src = `music/${songs[nowPlaying].name}.mp3`;
  this.classList.toggle("fa-play");
  this.classList.contains("fa-pause") || this.classList.add("fa-pause");
  if (!isPlaying) {
    playBtn.setAttribute("title", "Pause");
    isPlaying = true;
    audio.play();
  } else {
    playBtn.setAttribute("title", "Play");
    isPlaying = false;
    audio.pause();
  }
}

function prevFun() {
  if (nowPlaying < 1) nowPlaying = list;
  nowPlaying--;
  just(nowPlaying);
}

function nextFun() {
  if (nowPlaying >= list - 1) nowPlaying = 0;
  else nowPlaying++;
  just(nowPlaying);
}
prevBtn.addEventListener("click", prevFun);
playBtn.addEventListener("click", playFun);
nextBtn.addEventListener("click", nextFun);

audio.addEventListener("loadeddata", function () {
  const min =
    audio.duration / 60 < 1
      ? Math.floor(audio.duration)
      : Math.floor(audio.duration / 60);
  const sec = (audio.duration % 60).toFixed(0);
  duration.textContent = `${min}:${sec < 10 ? "0" + sec : sec}`;
});

audio.addEventListener("timeupdate", function (e) {
  if (isPlaying) {
    const min =
      Math.floor(audio.currentTime) / 60 < 1
        ? "0"
        : Math.floor(audio.currentTime / 60);
    const sec = (audio.currentTime % 60).toFixed(0);
    currentTime.textContent = `${min}:${sec < 10 ? "0" + sec : sec}`;

    progress.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
  }
});

audio.addEventListener("ended", nextFun);

progressContainer.addEventListener("click", function (e) {
  audio.currentTime = (e.offsetX / this.clientWidth) * audio.duration;
  progress.style.width = `${((e.offsetX / this.clientWidth) * 100).toFixed(
    0
  )}%`;
});

document.addEventListener("keydown", function (e) {
  console.log(e);
  if (e.key === " ") {
    playFun.call(playBtn);
  }
  if (e.key === "ArrowRight") {
    nextFun.call(nextBtn);
  }
  if (e.key === "ArrowLeft") {
    prevFun.call(prevBtn);
  }
});
