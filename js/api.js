// Apı classı
class API {
  // KURUCU METOT
  constructor() {
    // baseurl classı yapısı içerisinde
    this.baseUrl = "https://shazam.p.rapidapi.com";
    // options objesini tanımla
    this.options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": "efae15182cmshe059fd13d0aa2d4p164acfjsn7ffdcf809f3d",
        "x-rapidapi-host": "shazam.p.rapidapi.com",
      },
    };

    // müzik verisi
    this.music = [];
  }

  // popüler müzikleri alacak fonksiyon
  async getPopularMusics() {
    // apiden popüler müzikleri alması
    try {
      // api isteği at

      const response = await fetch(
        "${this.baseUrl}/search?term=neffex",
        this.options
      );

      // api den gelen responsu js cevir
      const data = await response.json();

      // müzik verisi formatla
      const formatted = data.tracks.hits.map((item) => item.track);

      // classın içerisine api den gelen müzikleri kaydet
      this.musics = formatted;

      // elde edilen veriyi proje içerisinde kullanacağımız formata getirme
      return formatted;
    } catch (error) {
      // eğer api isteği sırasında bir hata oluşursa
      alert("Şarkılar alınırken bir hata oluştu!!");

      // hata durumunda boş bir dizi return et
      return [];
    }
  }

  // aratılan şarkiları alacak fonksiyon

  async getSearchMusics(query) {
    //

    try {
      // api isteği at
      const response = await response.json();

      // müzik verisini formatla
      const formatted = data.tracks.hits.map((item) => item.track);

      // clasın içerisine api den gelen müzikleri kaydet
      this.musics = formatted;

      // Api den gelen ve js içerisinde kullanabilecek şekilde

      return formatted;
    } catch (error) {
      // kullanıcıya bildirimde bulun
      alert(
        "Arama işlemi sırasında bir hata oluştu. Lütfen daha sonra tekrar deneyiniz."
      );

      // hata durumunda boş bir dizi return et
      return [];
    }
  }
}

export default API;
