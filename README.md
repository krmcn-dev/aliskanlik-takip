# Alışkanlık Takibi

Kitap okumak, yürümek, su içmek gibi her gün yapmak istediklerini işaretlediğin sade bir takip uygulaması. Kaç gündür aralıksız sürdürdüğünü büyük harflerle gösterir.

![Ekran görüntüsü](ekran.png)

## Çalıştırma

`index.html` dosyasını tarayıcıda aç. Telefonda da çalışır.

## Özellikler

- Son yedi günü tek dokunuşla işaretleme; dünü unuttuysan sonradan ekleyebilirsin
- Şu anki seri, en uzun seri ve son 30 günün yüzdesi
- Son altı ayı gösteren takvim

Bugünü henüz işaretlemediysen seri bozulmuş sayılmaz. Yeni eklenen alışkanlıkta yüzde, başladığın günden hesaplanır.

Bilgiler yalnızca kullandığın tarayıcıda durur. Tarayıcı verilerini temizlersen silinir.

## Testler

```bash
node --test
```
