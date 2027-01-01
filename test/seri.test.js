const test = require("node:test");
const assert = require("node:assert/strict");
const S = require("../seri.js");

const B = "2026-03-02"; // pazartesi

test("seri bugünü beklerken bozulmaz, dün kaçtıysa biter", () => {
  assert.equal(S.seri(["2026-02-28", "2026-03-01"], B), 2);
  assert.equal(S.seri(["2026-02-28", "2026-03-01", B], B), 3);
  assert.equal(S.seri(["2026-02-27", "2026-02-28"], B), 0);
  assert.equal(S.seri([], B), 0);
});

test("en uzun seri sıralamadan ve tekrarlardan etkilenmez", () => {
  assert.equal(S.enUzunSeri(["2026-01-02", "2025-12-31", "2026-01-01", "2026-01-01", "2026-02-05"]), 3);
  assert.equal(S.enUzunSeri([]), 0);
});

test("yaz saati geçişinde gün atlanmaz", () => {
  assert.equal(S.gunEkle("2026-03-28", 1), "2026-03-29");
  assert.equal(S.gunEkle("2026-03-29", 1), "2026-03-30");
});

test("oran yeni alışkanlığı başladığı günden sayar", () => {
  assert.equal(S.oran(["2026-03-01", B], B, "2026-02-27"), 50);
  assert.equal(S.oran([B], B, B), 100);
  assert.equal(S.oran([B], B, "2025-01-01", 10), 10);
});

test("takvim pazartesiyle başlar, gelecek günler boştur", () => {
  assert.equal(S.haftaGunu(B), 0);
  const t = S.takvim("2026-03-04", 2);
  assert.deepEqual(t[0][0], "2026-02-23");
  assert.deepEqual(t[1], ["2026-03-02", "2026-03-03", "2026-03-04", null, null, null, null]);
});
