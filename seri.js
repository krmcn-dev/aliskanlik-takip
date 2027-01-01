// Alışkanlık serileri. Günler "YYYY-AA-GG" biçiminde tutulur.
(function (kok) {
  "use strict";

  const gunEkle = (gun, n) => {
    const d = new Date(`${gun}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
  };
  // Pazartesi 0, pazar 6
  const haftaGunu = (gun) => (new Date(`${gun}T12:00:00Z`).getUTCDay() + 6) % 7;

  // Bugün henüz işaretlenmediyse seri bozulmuş sayılmaz, dünden geriye sayılır.
  function seri(gunler, bugun) {
    const k = new Set(gunler);
    let gun = k.has(bugun) ? bugun : gunEkle(bugun, -1);
    let n = 0;
    for (; k.has(gun); gun = gunEkle(gun, -1)) n++;
    return n;
  }

  function enUzunSeri(gunler) {
    const k = new Set(gunler);
    let enUzun = 0;
    for (const g of k) {
      if (k.has(gunEkle(g, -1))) continue;
      let n = 1;
      while (k.has(gunEkle(g, n))) n++;
      enUzun = Math.max(enUzun, n);
    }
    return enUzun;
  }

  // Son "gun" günün yüzde kaçı yapılmış. Alışkanlık daha yeniyse başladığı günden sayılır.
  function oran(gunler, bugun, baslangic, gun = 30) {
    const ilk = [gunEkle(bugun, 1 - gun), baslangic].sort().at(-1);
    let toplam = 0;
    let yapilan = 0;
    const k = new Set(gunler);
    for (let g = ilk; g <= bugun; g = gunEkle(g, 1)) {
      toplam++;
      if (k.has(g)) yapilan++;
    }
    return toplam ? Math.round((yapilan / toplam) * 100) : 0;
  }

  // Pazartesiyle başlayan haftalar; sonuncusu bu hafta. Gelecek günler null olur.
  function takvim(bugun, hafta) {
    const ilk = gunEkle(bugun, -haftaGunu(bugun) - (hafta - 1) * 7);
    return Array.from({ length: hafta }, (_, h) =>
      Array.from({ length: 7 }, (_, g) => {
        const t = gunEkle(ilk, h * 7 + g);
        return t <= bugun ? t : null;
      })
    );
  }

  const api = { gunEkle, haftaGunu, seri, enUzunSeri, oran, takvim };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else kok.Seri = api;
})(typeof window !== "undefined" ? window : globalThis);
