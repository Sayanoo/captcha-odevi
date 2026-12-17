// =====================================================
//  GÜVENLİK FONKSİYONLARI (bütün sayfalar kullanır)
// =====================================================

const KULLANICI_ANAHTARI = "gp_kullanicilar"; // kayıtlı kullanıcılar
const KILIT_ANAHTARI = "gp_kilitler";         // hatalı giriş sayıları
const OTURUM_ANAHTARI = "gp_oturum";          // açık oturum

const MAKS_HATALI_DENEME = 3;        // 3 hatalı denemeden sonra kilit
const KILIT_SURESI_SN = 30;          // kilit süresi (saniye)
const OTURUM_ZAMAN_ASIMI_DK = 5;     // 5 dakika işlem yapılmazsa çıkış

// ---------- Kullanıcı kayıtları ----------
function kullanicilariGetir() {
  return JSON.parse(localStorage.getItem(KULLANICI_ANAHTARI) || "{}");
}
function kullanicilariKaydet(liste) {
  localStorage.setItem(KULLANICI_ANAHTARI, JSON.stringify(liste));
}

// ---------- Şifreleme (hash + tuz) ----------
// Şifre hiçbir zaman açık metin olarak saklanmaz.
// Rastgele bir "tuz" eklenip SHA-256 ile özeti (hash) alınır.
async function sha256(metin) {
  const veri = new TextEncoder().encode(metin);
  const ozet = await crypto.subtle.digest("SHA-256", veri);
  return [...new Uint8Array(ozet)].map(b => b.toString(16).padStart(2, "0")).join("");
}
function rastgeleTuz() {
  const dizi = new Uint8Array(16);
  crypto.getRandomValues(dizi);
  return [...dizi].map(b => b.toString(16).padStart(2, "0")).join("");
}

// ---------- Şifre kuralları ----------
function sifreKurallari(sifre) {
  return {
    uzunluk: sifre.length >= 8,
    buyuk: /[A-ZÇĞİÖŞÜ]/.test(sifre),
    kucuk: /[a-zçğıöşü]/.test(sifre),
    rakam: /[0-9]/.test(sifre),
  };
}
function sifreGucluMu(sifre) {
  return Object.values(sifreKurallari(sifre)).every(Boolean);
}

// ---------- DOĞRULAMA KODU (CAPTCHA) ----------
// Karışabilecek karakterler (0-O, 1-I) kullanılmaz.
const CAPTCHA_KARAKTERLER = "ABCDEFGHJKLMNPRSTUVYZ23456789";
let captchaKodu = "";

function rastgeleSayi(n) {
  const dizi = new Uint32Array(1);
  crypto.getRandomValues(dizi);
  return dizi[0] % n;
}
function rastgeleRenk(min, max) {
  const r = () => min + Math.floor(Math.random() * (max - min));
  return `rgb(${r()},${r()},${r()})`;
}

// Kodu bir resim (canvas) olarak çizer; robotların okumasını zorlaştırmak için
// harfler döndürülür, renkleri değişir, üstüne çizgi ve noktalar eklenir.
function captchaCiz(canvas) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width, h = canvas.height;

  captchaKodu = "";
  for (let i = 0; i < 6; i++) captchaKodu += CAPTCHA_KARAKTERLER[rastgeleSayi(CAPTCHA_KARAKTERLER.length)];

  ctx.fillStyle = "#eef2f7";
  ctx.fillRect(0, 0, w, h);

  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = rastgeleRenk(140, 220);
    ctx.beginPath();
    ctx.arc(Math.random() * w, Math.random() * h, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = 0; i < captchaKodu.length; i++) {
    ctx.save();
    const x = 16 + i * ((w - 24) / 6);
    const y = h / 2 + (Math.random() * 10 - 5);
    ctx.translate(x, y);
    ctx.rotate((Math.random() - 0.5) * 0.8);
    ctx.font = `bold ${22 + Math.floor(Math.random() * 8)}px Georgia, serif`;
    ctx.fillStyle = rastgeleRenk(20, 110);
    ctx.textBaseline = "middle";
    ctx.fillText(captchaKodu[i], 0, 0);
    ctx.restore();
  }

  for (let i = 0; i < 5; i++) {
    ctx.strokeStyle = rastgeleRenk(80, 180);
    ctx.lineWidth = 1 + Math.random() * 1.5;
    ctx.beginPath();
    ctx.moveTo(Math.random() * w, Math.random() * h);
    ctx.bezierCurveTo(Math.random() * w, Math.random() * h, Math.random() * w, Math.random() * h, Math.random() * w, Math.random() * h);
    ctx.stroke();
  }
}

function captchaDogruMu(girilen) {
  return girilen.trim().toUpperCase() === captchaKodu;
}

// ---------- Hatalı deneme kilidi (kaba kuvvet saldırısına karşı) ----------
function kilitleriGetir() {
  return JSON.parse(localStorage.getItem(KILIT_ANAHTARI) || "{}");
}
function kilitleriKaydet(k) {
  localStorage.setItem(KILIT_ANAHTARI, JSON.stringify(k));
}
function kalanKilitSaniye(kullaniciAdi) {
  const k = kilitleriGetir()[kullaniciAdi];
  if (!k || !k.kilitBitis) return 0;
  return Math.max(0, Math.ceil((k.kilitBitis - Date.now()) / 1000));
}
function hataliDenemeEkle(kullaniciAdi) {
  const kilitler = kilitleriGetir();
  const k = kilitler[kullaniciAdi] || { hata: 0, kilitBitis: 0 };
  k.hata++;
  if (k.hata >= MAKS_HATALI_DENEME) {
    k.kilitBitis = Date.now() + KILIT_SURESI_SN * 1000;
    k.hata = 0;
  }
  kilitler[kullaniciAdi] = k;
  kilitleriKaydet(kilitler);
  return k;
}
function denemeleriSifirla(kullaniciAdi) {
  const kilitler = kilitleriGetir();
  delete kilitler[kullaniciAdi];
  kilitleriKaydet(kilitler);
}

// ---------- Oturum ----------
function oturumAc(kullaniciAdi) {
  sessionStorage.setItem(OTURUM_ANAHTARI, JSON.stringify({
    kullanici: kullaniciAdi,
    girisZamani: Date.now(),
    sonHareket: Date.now(),
  }));
}
function oturumGetir() {
  const o = JSON.parse(sessionStorage.getItem(OTURUM_ANAHTARI) || "null");
  if (!o) return null;
  if (Date.now() - o.sonHareket > OTURUM_ZAMAN_ASIMI_DK * 60 * 1000) {
    oturumKapat();
    return null;
  }
  return o;
}
function oturumHareket() {
  const o = oturumGetir();
  if (o) {
    o.sonHareket = Date.now();
    sessionStorage.setItem(OTURUM_ANAHTARI, JSON.stringify(o));
  }
}
function oturumKapat() {
  sessionStorage.removeItem(OTURUM_ANAHTARI);
}

// ---------- Deneme kullanıcısı ----------
// Site ilk açıldığında hiç kullanıcı yoksa "demo / Demo1234" hesabını oluşturur.
async function demoKullaniciOlustur() {
  const liste = kullanicilariGetir();
  if (Object.keys(liste).length > 0) return;
  const tuz = rastgeleTuz();
  liste["demo"] = { tuz, hash: await sha256(tuz + "Demo1234"), kayitTarihi: Date.now() };
  kullanicilariKaydet(liste);
}

// ---------- Şifreyi göster / gizle ----------
function sifreGosterBagla() {
  document.querySelectorAll(".goster-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const input = btn.parentElement.querySelector("input");
      const gizli = input.type === "password";
      input.type = gizli ? "text" : "password";
      btn.textContent = gizli ? "Gizle" : "Göster";
    });
  });
}

// ---------- Caps Lock uyarısı ----------
// Şifre yazarken Caps Lock açıksa uyarır (yanlış şifre girmeyi önler).
function capsLockBagla() {
  document.querySelectorAll('input[type="password"]').forEach(input => {
    const uyari = document.createElement("p");
    uyari.className = "aciklama";
    uyari.style.color = "#b45309";
    uyari.style.display = "none";
    uyari.textContent = "⚠ Caps Lock açık!";
    input.parentElement.after(uyari);
    const kontrol = e => {
      if (e.getModifierState) uyari.style.display = e.getModifierState("CapsLock") ? "block" : "none";
    };
    input.addEventListener("keydown", kontrol);
    input.addEventListener("keyup", kontrol);
  });
}
