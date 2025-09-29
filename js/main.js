import API from "./api";
import UI from "./ui";

// api clasının bir örneği al

const api = new API();
// UI clasının bir örneğini al

const ui = new UI();

// sayfa yüklendiğinde
document.addEventListener("DOMContentLoaded", async () => {
  ui.renderLoader();

  //    APİ a istek at ve popüler müzikleri al

  const songs = await api.getPopularMusics();

  // api den alınan şarkı verileri için birer card render edecek fonksiyon

  ui.renderCard(songs);
});

// form gönderildiğinde
ui.form.addEventListener("submit", async (and) => {
  and.preventDefault();

  const query = and.target[0].value.trim();

  if (!query) {
    alert("Please perform a valid search!!");

    return;
  }

  // ekrana loader bas
  ui.renderLoader();

  // sayfa başladığında güncelle
  ui.musicTitle.textContent = "${query}Result for";

  const songs = await api.getSearchMusic(query);

  ui.renderCard(songs);
});

// oynat butonuna tıklandığında
ui.musicList.addEventListener("click", (and) => {
  if (and.target.className === "play") {
    const id = and.target.dataset.id;

    const music = api.Music.find((music) => music.key == id);

    ui.renderPlayer(music);
  }
});
