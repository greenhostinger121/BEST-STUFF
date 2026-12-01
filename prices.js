// =====================================================
// prices.js  -  precos das 42 pastas
// Muda SO os numeros da lista PRICES (a ordem e: pasta 1, pasta 2, ... pasta 42).
// Os valores abaixo sao hipoteticos (exemplo), muda como quiseres.
// - A ultima pasta continua a usar o preco PROMO do app.js (CONFIG.promo), se estiver ativo.
// - Este ficheiro NAO precisa de assinatura (nao e preciso correr sign.js).
// =====================================================
(function () {
  var PRICES = [
    /* pasta  1 */ 55,
    /* pasta  2 */ 40,
    /* pasta  3 */ 45,
    /* pasta  4 */ 50,
    /* pasta  5 */ 55,
    /* pasta  6 */ 45,
    /* pasta  7 */ 55,
    /* pasta  8 */ 60,
    /* pasta  9 */ 70,
    /* pasta 10 */ 55,
    /* pasta 11 */ 40,
    /* pasta 12 */ 45,
    /* pasta 13 */ 50,
    /* pasta 14 */ 55,
    /* pasta 15 */ 60,
    /* pasta 16 */ 40,
    /* pasta 17 */ 45,
    /* pasta 18 */ 50,
    /* pasta 19 */ 55,
    /* pasta 20 */ 60,
    /* pasta 21 */ 40,
    /* pasta 22 */ 45,
    /* pasta 23 */ 50,
    /* pasta 24 */ 55,
    /* pasta 25 */ 60,
    /* pasta 26 */ 45,
    /* pasta 27 */ 45,
    /* pasta 28 */ 70,
    /* pasta 29 */ 55,
    /* pasta 30 */ 80,
    /* pasta 31 */ 40,
    /* pasta 32 */ 55,
    /* pasta 33 */ 50,
    /* pasta 34 */ 55,
    /* pasta 35 */ 70,
    /* pasta 36 */ 45,
    /* pasta 37 */ 55,
    /* pasta 38 */ 50,
    /* pasta 39 */ 65,
    /* pasta 40 */ 60,
    /* pasta 41 */ 110,
    /* pasta 42 */ 330
  ];
  var DEFAULT_PRICE = 40;   // usado se existir uma pasta alem da 42
  window.SUFONOV_PRICE = function (n, low) {
    var p = PRICES[n - 1];
    return typeof p === 'number' ? p : DEFAULT_PRICE;
  };
})();
