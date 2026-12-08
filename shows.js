/*
  Спільні налаштування перемикача (їх використовують index.html і pult.html).

  1) API — адреса вашого Google Apps Script «Перемикач програмок»
     (Розгортання → Веб-застосунок → URL, закінчується на /exec).
  2) SHOWS — усі програмки. Нова вистава = ще один рядок:
       "слово-латиницею": { title: "Назва", url: "https://psergiyv.github.io/слово-латиницею/" },
*/
var API = "https://script.google.com/macros/s/AKfycbz7YeX81yCRmDiY7fGLtAoVH-XBEcPDwyLKU7GSU7Cy3BpWTK5LjWNKR-w4eUvYkU1wnw/exec";

// Яку програмку відкривати, поки пульт ще не підключений (або якщо Google не відповів)
var DEFAULT = "svingery";

var SHOWS = {
  "svingery":       { title: "Свінгери",      url: "https://psergiyv.github.io/svingery/" },
  "povia":          { title: "Повія",         url: "https://psergiyv.github.io/povia/" },
  "koroleva-nochi": { title: "Королеви ночі", url: "https://psergiyv.github.io/koroleva-nochi/" }
};
