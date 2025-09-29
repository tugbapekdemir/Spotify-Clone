// ui işlemleri için oluşrtırulan uı clası
class UI {
  constructor() {
    // html dden js e eleman çekme
    this.musicList = document.querySelector(".music-list");
    this.form = document.querySelector("form");
    this.musicTitle = document.querySelector("#music-title");
    this.player = document.querySelector(".player");
  }

  // şarkı kartlarını renderlayacak fonksiyon
  renderCard(songs) {
    this.musicList.innerHTML = "";

    songs.forEach((song) => {
      const card = document.createElement("div");

      // oluşturulan kart elemanına card clası ekle

      card.className = "card";

      card.innerHTML = `
              <figure>
                <img
                  src="${song.images.coverarthq}"
                  alt="music-image"
                />

                <div class="play" data-id="${song.key}">
                  <i class="bi bi-play-fill"></i>
                </div>
              </figure>

              <div class="music-info">
                <h4>${song.title}</h4>
                <h4>${song.subtitle}</h4>
              </div>
            `;

      this.musicList.appendChild(card);
    });
  }

  //   loader kısmına render edecek fonksiyon
  renderLoader() {
    this.musicList.innerHTML = `

 <div class="loader-wrapper">
<div class="loader">
  <div class="cell d-0"></div>
  <div class="cell d-1"></div>
  <div class="cell d-2"></div>

  <div class="cell d-1"></div>
  <div class="cell d-2"></div>
  
  
  <div class="cell d-2"></div>
  <div class="cell d-3"></div>
  
  
  <div class="cell d-3"></div>
  <div class="cell d-4"></div>

  
</div>
</div>

`;
  }

  renderplayer(music) {
    this.player.innerHTML = `
      <div class="info">
        <img
          id="music-image"
          src="${music.images.coverart}"
          alt="music-image"
        />

        <div>
          <h5 title="${music.title}">${music.title}</h5>
          <p>${music.subtitle}</p>
        </div>
      </div>

      <div class="audio-wrapper">
      <audio
       volume
        src="${music.hub.actions[1].uri}"
        controls
      ></audio>
      </div>

      <div class="icons">
        <i class="bi bi-apple-music"></i>
        <i class="bi bi-music-note-list"></i>
        <i class="bi bi-pc-display"></i>
      </div>
    `;

    // audio elementine eriş

    const audioElement = document.querySelector("audio");

    audioElement.volume = 0.05;
    audioElement.autoplay = true;

    audioElement.addEventListener("play", () => {
      const image = document.querySelector("#music-image");

      image.classList.remove("animate");
    });
  }
}

export default UI;
