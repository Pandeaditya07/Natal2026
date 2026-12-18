/* ============================================
   MUSIC SYSTEM (Autoplay + Play/Pause & Mute/Unmute)
   ============================================ */

(function () {
  const audio = document.getElementById("bg-music");
  const toggleBtn = document.getElementById("music-toggle");
  const muteBtn = document.getElementById("mute-toggle");

  let isPlaying = false;

  function updateIcons() {
    if (window.lucide) {
      toggleBtn.innerHTML = `<i data-lucide="${isPlaying ? "pause" : "music"}"></i>`;
      muteBtn.innerHTML = `<i data-lucide="${audio.muted ? "volume-x" : "volume-2"}"></i>`;
      window.lucide.createIcons();
    }
  }

  window.startChristmasMusic = function () {
    if (!audio || isPlaying) return;
    audio.volume = 0.45;
    audio
      .play()
      .then(() => {
        isPlaying = true;
        updateIcons();
      })
      .catch(() => {
        isPlaying = false;
      });
  };

  window.addEventListener("load", () => {
    window.startChristmasMusic();
  });

  const unlockAudio = () => {
    if (!isPlaying) {
      window.startChristmasMusic();
    }
    document.removeEventListener("click", unlockAudio);
    document.removeEventListener("touchstart", unlockAudio);
  };
  document.addEventListener("click", unlockAudio);
  document.addEventListener("touchstart", unlockAudio);

  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (audio.paused) {
      audio
        .play()
        .then(() => {
          isPlaying = true;
          updateIcons();
        })
        .catch(() => {});
    } else {
      audio.pause();
      isPlaying = false;
      updateIcons();
    }
  });

  muteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    audio.muted = !audio.muted;
    updateIcons();
  });
})();
