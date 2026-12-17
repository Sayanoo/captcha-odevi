const pptxgen = require("pptxgenjs");
const path = require("path");

const p = new pptxgen();
p.layout = "LAYOUT_WIDE";       // 13.33 x 7.5
const W = 13.33, H = 7.5;

// ---- Renkler ----
const NAVY = "16213E";
const DEEP = "0F3460";
const RED = "E94560";
const LIGHT = "F4F5F7";
const WHITE = "FFFFFF";
const DARK = "1A1A2E";
const MUTED = "6B7280";
const CARD = "FFFFFF";
const HEAD = "Calibri", BODY = "Calibri";

const G = (f) => path.join(__dirname, "gorseller", f);

// ---- Yardımcılar ----
function eyebrow(slide, txt, x, y, color) {
  if (x === undefined) x = 0.6;
  if (y === undefined) y = 0.48;
  slide.addText(txt.toUpperCase(), {
    x, y, w: 9, h: 0.3, isTextBox: true, margin: 0,
    fontFace: HEAD, fontSize: 12, bold: true, color: color || RED, charSpacing: 3,
  });
}
function contentTitle(slide, txt) {
  slide.addText(txt, {
    x: 0.6, y: 0.84, w: 12.1, h: 0.72, isTextBox: true, margin: 0,
    fontFace: HEAD, fontSize: 32, bold: true, color: DARK, align: "left",
  });
}
function numberBadge(slide, n, x, y, d) {
  d = d || 0.55;
  slide.addShape(p.ShapeType.ellipse, { x, y, w: d, h: d, fill: { color: RED } });
  slide.addText(String(n), {
    x, y, w: d, h: d, isTextBox: true, margin: 0,
    fontFace: HEAD, fontSize: 20, bold: true, color: WHITE, align: "center", valign: "middle",
  });
}
function card(slide, x, y, w, h) {
  slide.addShape(p.ShapeType.roundRect, {
    x, y, w, h, rectRadius: 0.1, fill: { color: CARD },
    line: { color: "E3E6EC", width: 1 },
    shadow: { type: "outer", color: "9AA3B2", opacity: 0.35, blur: 8, offset: 3, angle: 90 },
  });
}
function codeBox(slide, x, y, w, h, lines) {
  slide.addShape(p.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.06, fill: { color: NAVY } });
  slide.addText(lines, {
    x: x + 0.25, y, w: w - 0.5, h, isTextBox: true, margin: 0,
    fontFace: "Consolas", fontSize: 15, color: "E8EAF2", align: "left", valign: "middle",
  });
}

// =====================================================
// 1 — BAŞLIK
// =====================================================
let s = p.addSlide();
s.background = { color: NAVY };
s.addShape(p.ShapeType.rect, { x: 0, y: 0, w: W, h: H, fill: { color: NAVY } });
// hafif motif: sağ altta büyük saydam daire
s.addShape(p.ShapeType.ellipse, { x: 9.3, y: 3.1, w: 6.5, h: 6.5, fill: { color: DEEP, transparency: 55 }, line: { type: "none" } });
s.addShape(p.ShapeType.ellipse, { x: 10.8, y: 4.4, w: 3.8, h: 3.8, fill: { color: RED, transparency: 70 }, line: { type: "none" } });

eyebrow(s, "Web Güvenliği Ödevi", 0.9, 1.5, RED);
s.addText("CAPTCHA\nGüvenlik Testi", {
  x: 0.85, y: 1.9, w: 9.5, h: 2.4, isTextBox: true, margin: 0,
  fontFace: HEAD, fontSize: 54, bold: true, color: WHITE, lineSpacingMultiple: 1.0,
});
s.addText("Giriş doğrulama kodunu (CAPTCHA) atlatmanın 3 yolu ve birinin canlı sitede uygulamalı gösterimi", {
  x: 0.9, y: 4.5, w: 8.2, h: 1.0, isTextBox: true, margin: 0,
  fontFace: BODY, fontSize: 18, color: "C7CEDF",
});
s.addShape(p.ShapeType.line, { x: 0.9, y: 6.25, w: 3.2, h: 0, line: { color: RED, width: 2 } });
s.addText("CAPTCHA Ödevi  ·  sayanoo.github.io/captcha-odevi", {
  x: 0.9, y: 6.4, w: 11, h: 0.4, isTextBox: true, margin: 0,
  fontFace: BODY, fontSize: 13, color: "9AA6C0",
});

// =====================================================
// 2 — AMAÇ
// =====================================================
s = p.addSlide();
s.background = { color: LIGHT };
eyebrow(s, "Bu sunumun amacı");
contentTitle(s, "Ödevde ne isteniyor?");

const amac = [
  ["1", "En az 3 yöntem bul", "CAPTCHA doğrulamasını atlatmanın birbirinden farklı 3 yolunu araştır."],
  ["2", "Birini uygulamalı yap", "Yöntemlerden birini canlı sitede adım adım uygula ve kanıtla."],
  ["3", "Sunum hazırla", "Bulguları, uygulamayı ve alınacak önlemleri bu sunumda anlat."],
];
let cy = 1.75;
amac.forEach(([n, bas, acik]) => {
  card(s, 0.6, cy, 12.1, 1.35);
  numberBadge(s, n, 0.95, cy + 0.4, 0.55);
  s.addText(bas, { x: 1.75, y: cy + 0.22, w: 10.7, h: 0.45, isTextBox: true, margin: 0, fontFace: HEAD, fontSize: 19, bold: true, color: DARK });
  s.addText(acik, { x: 1.75, y: cy + 0.68, w: 10.7, h: 0.5, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 14, color: MUTED });
  cy += 1.6;
});
s.addText("Not: Test edilen site bana ait. Bu, kendi kodumun izinli güvenlik testidir.", {
  x: 0.6, y: 6.75, w: 12.1, h: 0.4, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 13, italic: true, color: MUTED,
});

// =====================================================
// 3 — CAPTCHA NASIL ÇALIŞIYOR
// =====================================================
s = p.addSlide();
s.background = { color: LIGHT };
eyebrow(s, "Teknik zemin");
contentTitle(s, "Sitede CAPTCHA nasıl çalışıyor?");

const akis = [
  ["Kodu üretir", "Tarayıcı 6 haneli rastgele bir kod üretir."],
  ["Resme çizer", "Kodu eğik, renkli ve çizgili bir resme dönüştürür."],
  ["Karşılaştırır", "Kullanıcının yazdığını üretilen kodla karşılaştırır."],
];
let ax = 0.6;
akis.forEach(([bas, acik], i) => {
  card(s, ax, 1.8, 3.75, 2.0);
  numberBadge(s, i + 1, ax + 0.3, 2.1, 0.5);
  s.addText(bas, { x: ax + 0.3, y: 2.75, w: 3.15, h: 0.4, isTextBox: true, margin: 0, fontFace: HEAD, fontSize: 17, bold: true, color: DEEP });
  s.addText(acik, { x: ax + 0.3, y: 3.15, w: 3.2, h: 0.6, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 13, color: MUTED });
  if (i < 2) s.addText("›", { x: ax + 3.75, y: 2.3, w: 0.5, h: 0.6, isTextBox: true, margin: 0, fontFace: HEAD, fontSize: 34, bold: true, color: RED, align: "center" });
  ax += 4.25;
});
// zayıflık kutusu
s.addShape(p.ShapeType.roundRect, { x: 0.6, y: 4.35, w: 12.1, h: 1.9, rectRadius: 0.1, fill: { color: NAVY } });
s.addText("TEMEL ZAYIFLIK", { x: 1.0, y: 4.65, w: 11, h: 0.35, isTextBox: true, margin: 0, fontFace: HEAD, fontSize: 13, bold: true, color: RED, charSpacing: 2 });
s.addText("Kodun üretilmesi de, kontrol edilmesi de tamamen tarayıcının içinde yapılıyor; arka planda bir sunucu yok.", {
  x: 1.0, y: 5.05, w: 11.3, h: 0.6, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 17, color: WHITE,
});
s.addText("Bu yüzden kullanıcı, kodu da doğrulama mantığını da görebilir ve değiştirebilir.", {
  x: 1.0, y: 5.62, w: 11.3, h: 0.5, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 14, italic: true, color: "C7CEDF",
});

// =====================================================
// 4 — 3 YÖNTEM ÖZETİ
// =====================================================
s = p.addSlide();
s.background = { color: LIGHT };
eyebrow(s, "Bulgular");
contentTitle(s, "CAPTCHA'yı atlatmanın 3 yolu");

const yontemler = [
  ["1", "Kodu konsoldan okuma", "Kodu tutan genel değişken (captchaKodu) konsoldan okunur.", "Zorluk: Çok kolay"],
  ["2", "Doğrulamayı tümden atlama", "Oturum açma fonksiyonu doğrudan çağrılır; kod hiç sorulmaz.", "Zorluk: Çok kolay"],
  ["3", "OCR ile otomatik okuma", "Bir bot resmi görüntü tanıma (OCR) ile okuyup otomatik yazar.", "Zorluk: Orta"],
];
let yx = 0.6;
yontemler.forEach(([n, bas, acik, zor]) => {
  card(s, yx, 1.8, 3.95, 4.3);
  numberBadge(s, n, yx + 0.35, 2.15, 0.65);
  s.addText(bas, { x: yx + 0.35, y: 3.0, w: 3.3, h: 0.9, isTextBox: true, margin: 0, fontFace: HEAD, fontSize: 19, bold: true, color: DARK });
  s.addText(acik, { x: yx + 0.35, y: 3.95, w: 3.35, h: 1.3, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 14, color: MUTED });
  s.addShape(p.ShapeType.roundRect, { x: yx + 0.35, y: 5.45, w: 2.6, h: 0.42, rectRadius: 0.21, fill: { color: "FDE8EC" } });
  s.addText(zor, { x: yx + 0.35, y: 5.45, w: 2.6, h: 0.42, isTextBox: true, margin: 0, fontFace: HEAD, fontSize: 12, bold: true, color: RED, align: "center", valign: "middle" });
  yx += 4.25;
});

// =====================================================
// 5 — YÖNTEM 1 DETAY
// =====================================================
s = p.addSlide();
s.background = { color: LIGHT };
eyebrow(s, "Yöntem 1");
contentTitle(s, "Kodu konsoldan okuma");
s.addText([
  { text: "Kod, sayfanın içinde ", options: {} },
  { text: "captchaKodu", options: { fontFace: "Consolas", color: RED, bold: true } },
  { text: " adında bir değişkende açıkça duruyor.", options: {} },
], { x: 0.6, y: 1.75, w: 7.1, h: 0.7, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 18, color: DARK });

const adim1 = [
  "Tarayıcıda F12 ile geliştirici araçlarını aç.",
  "Konsola captchaKodu yazıp Enter'a bas.",
  "Ekranda beliren kodu doğrulama kutusuna yaz.",
];
let a1y = 2.7;
adim1.forEach((t, i) => {
  numberBadge(s, i + 1, 0.6, a1y, 0.42);
  s.addText(t, { x: 1.2, y: a1y - 0.02, w: 6.5, h: 0.6, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 15, color: DARK, valign: "middle" });
  a1y += 0.85;
});
codeBox(s, 0.6, 5.5, 7.1, 1.1, [
  { text: "> captchaKodu\n", options: { color: "7FB3FF" } },
  { text: '"96GCDP"   ', options: { color: "9EE6A0", bold: true } },
  { text: "// kod artık biliniyor", options: { color: "8893AD" } },
]);
card(s, 8.1, 1.75, 4.6, 4.85);
s.addImage({ path: G("02-kod-okundu.png"), x: 8.45, y: 2.05, w: 3.1, h: 4.25, sizing: { type: "contain", w: 3.9, h: 4.25 } });
s.addText("Resimdeki kod ile kutuya yazılan kod aynı — resme hiç bakılmadı.", {
  x: 8.1, y: 6.55, w: 4.6, h: 0.5, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 11, italic: true, color: MUTED, align: "center",
});

// =====================================================
// 6 — YÖNTEM 2 DETAY
// =====================================================
s = p.addSlide();
s.background = { color: LIGHT };
eyebrow(s, "Yöntem 2");
contentTitle(s, "Doğrulamayı tümden atlama");
s.addText("Doğrulama tarayıcıda yapıldığı için, oturum açma fonksiyonu doğrudan çağrılabilir. Bu durumda ne doğrulama kodu ne de şifre sorulur.", {
  x: 0.6, y: 1.75, w: 12.1, h: 0.9, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 18, color: DARK,
});
card(s, 0.6, 2.9, 5.85, 3.4);
s.addText("Nasıl?", { x: 0.95, y: 3.15, w: 5, h: 0.4, isTextBox: true, margin: 0, fontFace: HEAD, fontSize: 18, bold: true, color: DEEP });
s.addText([
  { text: "Konsola tek satır yazmak yeterli:", options: { breakLine: true } },
], { x: 0.95, y: 3.6, w: 5.2, h: 0.4, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 14, color: MUTED });
codeBox(s, 0.95, 4.15, 5.15, 0.8, [{ text: "> oturumAc('demo')", options: { color: "9EE6A0" } }]);
s.addText("Giriş ekranı, kod, şifre — hepsi atlanır, doğrudan panele geçilir.", {
  x: 0.95, y: 5.15, w: 5.2, h: 0.9, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 14, color: DARK,
});

card(s, 6.85, 2.9, 5.85, 3.4);
s.addText("Neden işe yarıyor?", { x: 7.2, y: 3.15, w: 5, h: 0.4, isTextBox: true, margin: 0, fontFace: HEAD, fontSize: 18, bold: true, color: DEEP });
const n2 = [
  "Oturum açma kararı sunucuda değil, tarayıcıda veriliyor.",
  "Bütün fonksiyonlar kullanıcıya açık ve çağrılabilir.",
  "Kod gizli değil; istenirse değiştirilebilir de.",
];
let n2y = 3.7;
n2.forEach((t) => {
  s.addShape(p.ShapeType.ellipse, { x: 7.2, y: n2y + 0.07, w: 0.12, h: 0.12, fill: { color: RED } });
  s.addText(t, { x: 7.5, y: n2y - 0.08, w: 5.0, h: 0.6, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 14, color: DARK });
  n2y += 0.8;
});

// =====================================================
// 7 — YÖNTEM 3 DETAY
// =====================================================
s = p.addSlide();
s.background = { color: LIGHT };
eyebrow(s, "Yöntem 3");
contentTitle(s, "OCR ile otomatik okuma");
s.addText("Resimdeki bozulma hafif olduğu için, bir program resmi okuyabilir. OCR (optik karakter tanıma) ya da yapay zekâ, koddaki harfleri otomatik çözer.", {
  x: 0.6, y: 1.75, w: 12.1, h: 0.9, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 18, color: DARK,
});
const ocr = [
  ["Resim alınır", "Doğrulama resmi programla ekrandan alınır."],
  ["OCR okur", "Görüntü tanıma, harf ve rakamları metne çevirir."],
  ["Bot yazar", "Çözülen kod kutuya otomatik yazılır ve giriş denenir."],
];
let ox = 0.6;
ocr.forEach(([bas, acik], i) => {
  card(s, ox, 2.9, 3.75, 2.0);
  numberBadge(s, i + 1, ox + 0.3, 3.2, 0.5);
  s.addText(bas, { x: ox + 0.3, y: 3.85, w: 3.15, h: 0.4, isTextBox: true, margin: 0, fontFace: HEAD, fontSize: 16, bold: true, color: DEEP });
  s.addText(acik, { x: ox + 0.3, y: 4.25, w: 3.2, h: 0.6, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 13, color: MUTED });
  ox += 4.25;
});
s.addShape(p.ShapeType.roundRect, { x: 0.6, y: 5.3, w: 12.1, h: 1.05, rectRadius: 0.08, fill: { color: "FDE8EC" } });
s.addText([
  { text: "Hız: ", options: { bold: true, color: RED } },
  { text: "Bir bot binlerce denemeyi saniyeler içinde yapabilir. Sitedeki 3 hatalı deneme kilidi, kullanıcı adı her seferinde değiştirilerek aşılabilir.", options: { color: DARK } },
], { x: 0.95, y: 5.45, w: 11.5, h: 0.8, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 15, valign: "middle" });

// =====================================================
// 8 — DIVIDER: UYGULAMALI
// =====================================================
s = p.addSlide();
s.background = { color: NAVY };
s.addShape(p.ShapeType.ellipse, { x: -2, y: 4.5, w: 6, h: 6, fill: { color: DEEP, transparency: 55 }, line: { type: "none" } });
eyebrow(s, "Uygulamalı Gösterim", 0.9, 2.7, RED);
s.addText("Yöntem 1, canlı sitede\nadım adım", {
  x: 0.85, y: 3.1, w: 11, h: 1.8, isTextBox: true, margin: 0, fontFace: HEAD, fontSize: 44, bold: true, color: WHITE, lineSpacingMultiple: 1.0,
});
s.addText("Aşağıdaki ekran görüntüleri gerçek siteden alınmıştır.", {
  x: 0.9, y: 4.95, w: 10, h: 0.5, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 16, color: "C7CEDF",
});

// ---- Demo adım slaytı yardımcı ----
function demoSlide(no, baslik, aciklama, img, imgIsWide) {
  const sl = p.addSlide();
  sl.background = { color: LIGHT };
  eyebrow(sl, "Uygulamalı · Adım " + no + " / 3");
  contentTitle(sl, baslik);
  sl.addText(aciklama, {
    x: 0.6, y: 1.65, w: 12.1, h: 1.0, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 17, color: DARK,
  });
  // görsel çerçeve
  if (imgIsWide) {
    const iw = 9.6, ih = iw * 600 / 1568; // 3.67
    const ix = (W - iw) / 2, iy = 3.0;
    sl.addShape(p.ShapeType.roundRect, { x: ix - 0.1, y: iy - 0.1, w: iw + 0.2, h: ih + 0.2, rectRadius: 0.08, fill: { color: WHITE }, line: { color: "D7DBE3", width: 1 },
      shadow: { type: "outer", color: "7A8699", opacity: 0.4, blur: 10, offset: 4, angle: 90 } });
    sl.addImage({ path: img, x: ix, y: iy, w: iw, h: ih });
  }
  return sl;
}

// 9 — Adım 1
demoSlide("1", "Giriş sayfasını aç",
  "Site açılıyor. Doğrulama resminde karışık bir kod var; normalde kullanıcının bunu okuyup yazması bekleniyor. Sağ alttaki ↻ düğmesi kodu yeniliyor.",
  G("01-giris-sayfasi.jpg"), true);

// 10 — Adım 2 (tall image, iki sütun)
s = p.addSlide();
s.background = { color: LIGHT };
eyebrow(s, "Uygulamalı · Adım 2 / 3");
contentTitle(s, "Kodu oku ve kutuya yaz");
s.addText("Konsola captchaKodu yazınca kod ortaya çıkıyor: 96GCDP. Aynı kod doğrulama kutusuna yazılıyor — resme hiç bakılmadan.", {
  x: 0.6, y: 1.65, w: 7.0, h: 1.3, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 17, color: DARK,
});
codeBox(s, 0.6, 3.1, 7.0, 1.0, [
  { text: "> captchaKodu\n", options: { color: "7FB3FF" } },
  { text: '"96GCDP"', options: { color: "9EE6A0", bold: true } },
]);
s.addShape(p.ShapeType.roundRect, { x: 0.6, y: 4.4, w: 7.0, h: 2.0, rectRadius: 0.08, fill: { color: "E7F7E8" } });
s.addText("Sonuç", { x: 0.9, y: 4.6, w: 6, h: 0.4, isTextBox: true, margin: 0, fontFace: HEAD, fontSize: 15, bold: true, color: "1E7D32" });
s.addText("Resimdeki kod (96GCDP) ile kutuya yazılan kod birebir aynı. Doğrulama, resmi görmeyen bir programla bile geçiliyor.", {
  x: 0.9, y: 5.0, w: 6.4, h: 1.2, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 15, color: DARK,
});
// sağda dik görsel
const th = 4.75, tw = th * 422 / 637; // 3.15
const tx = 8.9;
s.addShape(p.ShapeType.roundRect, { x: tx - 0.1, y: 1.65, w: tw + 0.2, h: th + 0.2, rectRadius: 0.08, fill: { color: WHITE }, line: { color: "D7DBE3", width: 1 },
  shadow: { type: "outer", color: "7A8699", opacity: 0.4, blur: 10, offset: 4, angle: 90 } });
s.addImage({ path: G("02-kod-okundu.png"), x: tx, y: 1.75, w: tw, h: th });

// 11 — Adım 3
s = demoSlide("3", "Giriş başarılı — CAPTCHA atlatıldı",
  "Giriş Yap'a basınca panele giriliyor: \"Hoş geldin, demo!\". Doğrulama kodu bir programla, resme bakılmadan geçildi.",
  G("03-panel-girildi.jpg"), true);

// =====================================================
// 12 — NEDEN + NASIL ÖNLENİR
// =====================================================
s = p.addSlide();
s.background = { color: LIGHT };
eyebrow(s, "Değerlendirme");
contentTitle(s, "Neden oldu, nasıl önlenir?");
// sol: neden (kırmızı)
s.addShape(p.ShapeType.roundRect, { x: 0.6, y: 1.8, w: 5.85, h: 4.6, rectRadius: 0.1, fill: { color: WHITE }, line: { color: "F3C6CF", width: 1 } });
s.addText("NEDEN MÜMKÜN OLDU?", { x: 0.95, y: 2.1, w: 5.2, h: 0.4, isTextBox: true, margin: 0, fontFace: HEAD, fontSize: 15, bold: true, color: RED, charSpacing: 1 });
const neden = [
  "Tüm güvenlik kontrolü tarayıcıda yapılıyor.",
  "Doğrulama kodu bir JS değişkeninde açıkça duruyor.",
  "Arka planda doğrulama yapan bir sunucu yok.",
  "Kullanıcı tüm kodu görebiliyor ve değiştirebiliyor.",
];
let ny = 2.7;
neden.forEach((t) => {
  s.addText("✕", { x: 0.95, y: ny, w: 0.4, h: 0.4, isTextBox: true, margin: 0, fontFace: HEAD, fontSize: 15, bold: true, color: RED });
  s.addText(t, { x: 1.35, y: ny - 0.05, w: 4.9, h: 0.75, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 14, color: DARK });
  ny += 0.88;
});
// sağ: önlem (yeşil)
s.addShape(p.ShapeType.roundRect, { x: 6.85, y: 1.8, w: 5.85, h: 4.6, rectRadius: 0.1, fill: { color: WHITE }, line: { color: "Bfe3c2", width: 1 } });
s.addText("NASIL ÖNLENİR?", { x: 7.2, y: 2.1, w: 5.2, h: 0.4, isTextBox: true, margin: 0, fontFace: HEAD, fontSize: 15, bold: true, color: "1E7D32", charSpacing: 1 });
const onlem = [
  "Kod sunucuda üretilip sunucuda saklanmalı.",
  "Doğru/yanlış karşılaştırması sunucuda yapılmalı.",
  "Hazır CAPTCHA servisi kullanılmalı (reCAPTCHA vb.).",
  "Giriş ve oturum kararları sunucuda doğrulanmalı.",
];
let oy = 2.7;
onlem.forEach((t) => {
  s.addText("✓", { x: 7.2, y: oy, w: 0.4, h: 0.4, isTextBox: true, margin: 0, fontFace: HEAD, fontSize: 15, bold: true, color: "1E7D32" });
  s.addText(t, { x: 7.6, y: oy - 0.05, w: 4.9, h: 0.75, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 14, color: DARK });
  oy += 0.88;
});
s.addText("Bu site eğitim amaçlı; gerçek bir sitede yukarıdaki önlemler zorunludur.", {
  x: 0.6, y: 6.7, w: 12.1, h: 0.4, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 13, italic: true, color: MUTED, align: "center",
});

// =====================================================
// 13 — SONUÇ
// =====================================================
s = p.addSlide();
s.background = { color: NAVY };
s.addShape(p.ShapeType.ellipse, { x: 9.0, y: -2, w: 7, h: 7, fill: { color: DEEP, transparency: 55 }, line: { type: "none" } });
eyebrow(s, "Sonuç", 0.9, 1.3, RED);
s.addText("İstemci tarafı güvenlik,\ngüvenlik değildir", {
  x: 0.85, y: 1.7, w: 11.5, h: 1.8, isTextBox: true, margin: 0, fontFace: HEAD, fontSize: 40, bold: true, color: WHITE, lineSpacingMultiple: 1.0,
});
const sonuc = [
  "3 farklı atlatma yöntemi bulundu.",
  "1 yöntem canlı sitede uygulandı; CAPTCHA saniyeler içinde atlatıldı.",
  "Çözüm: doğrulama mutlaka sunucuda yapılmalı.",
];
let sy = 3.9;
sonuc.forEach((t) => {
  s.addShape(p.ShapeType.ellipse, { x: 0.95, y: sy + 0.08, w: 0.14, h: 0.14, fill: { color: RED } });
  s.addText(t, { x: 1.35, y: sy - 0.08, w: 10.5, h: 0.5, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 17, color: "E4E8F2" });
  sy += 0.7;
});
s.addShape(p.ShapeType.line, { x: 0.95, y: 6.25, w: 3.2, h: 0, line: { color: RED, width: 2 } });
s.addText("Teşekkürler  ·  sayanoo.github.io/captcha-odevi", {
  x: 0.95, y: 6.4, w: 11, h: 0.4, isTextBox: true, margin: 0, fontFace: BODY, fontSize: 14, color: "9AA6C0",
});

p.writeFile({ fileName: path.join(__dirname, "CAPTCHA-Guvenlik-Testi.pptx") }).then((f) => console.log("YAZILDI:", f));
