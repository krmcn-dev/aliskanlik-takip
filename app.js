(function () {
  "use strict";
  const S = window.Seri;
  const $ = (id) => document.getElementById(id);
  const ANAHTAR = "aliskanlik-takip";
  const RENKLER = ["#5b2a86", "#b3391f", "#0b6e5f", "#1d4fb8", "#8f5a00", "#a3195b"];
  const GUNLER = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
  const HAFTA = 26;
  const bugun = () => {
    const d = new Date();
    return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
  };
  const uzunTarih = (g) => new Date(`${g}T12:00:00`).toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" });

  let liste = [];
  try {
    liste = JSON.parse(localStorage.getItem(ANAHTAR)) ?? [];
  } catch {
    liste = [];
  }

  function oge(etiket, yazi, sinif) {
    const e = document.createElement(etiket);
    if (yazi !== undefined) e.textContent = yazi;
    if (sinif) e.className = sinif;
    return e;
  }

  function kart(a, sira) {
    const b = bugun();
    const k = new Set(a.gunler);
    const kutu = oge("article");
    kutu.style.setProperty("--renk", a.renk);
    const sol = oge("div");
    const gunler = oge("div", undefined, "gunler");
    for (let i = 6; i >= 0; i--) {
      const g = S.gunEkle(b, -i);
      const d = oge("button", GUNLER[S.haftaGunu(g)], i === 0 ? "gun bugun" : "gun");
      d.type = "button";
      d.append(oge("b", String(Number(g.slice(8)))));
      d.setAttribute("aria-pressed", k.has(g));
      d.setAttribute("aria-label", `${a.ad}, ${uzunTarih(g)}`);
      d.addEventListener("click", () => {
        a.gunler = k.has(g) ? a.gunler.filter((x) => x !== g) : [...a.gunler, g];
        if (g < a.baslangic) a.baslangic = g;
        ciz();
        $("liste").children[sira].querySelectorAll(".gun")[6 - i].focus();
      });
      gunler.append(d);
    }
    const takvim = oge("div", undefined, "takvim");
    takvim.setAttribute("role", "img");
    takvim.setAttribute("aria-label", "Son altı ay");
    for (const g of S.takvim(b, HAFTA).flat()) {
      const h = oge("i", undefined, g === null ? "yok" : k.has(g) ? "var" : "");
      if (g) h.title = `${uzunTarih(g)}${k.has(g) ? ", yapıldı" : ""}`;
      takvim.append(h);
    }
    sol.append(oge("h2", a.ad), gunler, takvim);

    const sag = oge("div", undefined, "sayi");
    const sil = oge("button", "Sil", "sil");
    sil.type = "button";
    sil.setAttribute("aria-label", `${a.ad} alışkanlığını sil`);
    sil.addEventListener("click", () => {
      if (!confirm(`“${a.ad}” ve bütün geçmişi silinsin mi? Geri alınamaz.`)) return;
      liste.splice(sira, 1);
      ciz();
    });
    sag.append(
      oge("b", String(S.seri(a.gunler, b))),
      oge("p", "gündür aralıksız"),
      oge("p", `En uzun ${S.enUzunSeri(a.gunler)} gün, son 30 günde %${S.oran(a.gunler, b, a.baslangic)}`, "kucuk"),
      sil
    );
    kutu.append(sol, sag);
    return kutu;
  }

  function ciz() {
    try {
      localStorage.setItem(ANAHTAR, JSON.stringify(liste));
    } catch {
      // Kaydedilemezse sayfa açıkken çalışmaya devam eder.
    }
    const b = bugun();
    const kalan = liste.filter((a) => !a.gunler.includes(b)).length;
    $("baslik").textContent = !liste.length
      ? "Her gün yapmak istediğin bir şeyle başla."
      : kalan === 0 ? "Bugünlük hepsi tamam." : `Bugün ${kalan} şey kaldı.`;
    $("liste").replaceChildren(...liste.map(kart));
  }

  $("ekle").addEventListener("submit", (e) => {
    e.preventDefault();
    const ad = e.target.ad.value.trim();
    if (!ad) return;
    const kullanilan = liste.map((a) => a.renk);
    liste.push({ ad, renk: RENKLER.find((r) => !kullanilan.includes(r)) ?? RENKLER[liste.length % RENKLER.length], baslangic: bugun(), gunler: [] });
    e.target.reset();
    ciz();
  });
  // Sayfa gece açık kalırsa gün değişince yenilenir.
  let sonGun = bugun();
  setInterval(() => {
    if (bugun() !== sonGun) {
      sonGun = bugun();
      ciz();
    }
  }, 60000);
  ciz();
})();
