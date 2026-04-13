# Widget'lar Arası İletişim — Pub/Sub Mekanizması

## Temel Fikir

Infor Ming.le'da inline widget'lar birbirinin JavaScript scope'una doğrudan erişemez.
Ancak hepsi aynı tarayıcı sekmesinde çalıştığından **`window` üzerinde özel event'ler
yayınlayıp dinleyerek** haberleşebilirler. Bu yaklaşıma **Pub/Sub (Publisher/Subscriber)**
denir.

```
┌─────────────────────┐        window event         ┌──────────────────────────┐
│  Publisher Widget   │  ──────────────────────────▶ │  Subscriber Widget A     │
│  (Flormar Ürünleri) │                              │  (Model Detay)           │
│                     │  ──────────────────────────▶ │  Subscriber Widget B     │
│  Kullanıcı satıra   │        aynı event            │  (Kategori Analizi)      │
│  tıkladığında event │                              │                          │
│  fırlatır           │  ──────────────────────────▶ │  Subscriber Widget C     │
└─────────────────────┘                              │  (Proje Bütçesi)         │
                                                     └──────────────────────────┘
```

---

## Adım 1 — Event İsmi Tanımla

Her iletişim kanalı için benzersiz bir event ismi belirlenir.
Çakışmaları önlemek için `namespace:domain:action` formatı kullanılır.

```javascript
// Publisher ve Subscriber'ların ikisinde de aynı sabit tanımlanır
const CTX_EVENT = "ipk:flormar:styleSelected";
const PRJ_EVENT = "ipk:flormar:projectSelected";
```

---

## Adım 2 — Publisher: Event Yayınla

Kullanıcı bir satıra tıkladığında `CustomEvent` oluşturulur ve `window`'a gönderilir.
`detail` alanına paylaşılacak tüm veriler konur.

```javascript
// tenant.ipekyol.flormar.urunleri.widget.js — publishContext()
publishContext(style) {
    const ctx = {
        styleId:    style.StyleId,
        styleCode:  style.StyleCode,
        name:       style.Name,
        brand:      style.Brand?.Name,
        categoryId: style.CategoryId,
        category:   style.Category?.Name,
        colorways:  [ /* ... */ ],
        imageUrl:   this.imageUrls[String(style.StyleId)] || null,
    };

    window.dispatchEvent(new CustomEvent("ipk:flormar:styleSelected", {
        detail: ctx   // ← tüm veri buraya paketlenir
    }));
}
```

---

## Adım 3 — Subscriber: Event Dinle

Subscriber widget `constructor`'ında dinleyiciyi kaydeder, `dispose()`'da kaldırır.

```javascript
// tenant.ipekyol.flormar.model.detay.widget.js
constructor(widgetContext) {
    this.widgetContext = widgetContext;

    // Handler'ı property olarak sakla — dispose'da aynı referansla kaldırılacak
    this._handler = (e) => this.onStyleSelected(e.detail);

    window.addEventListener("ipk:flormar:styleSelected", this._handler);  // ← kaydol
    this.renderShell();
}

dispose() {
    window.removeEventListener("ipk:flormar:styleSelected", this._handler); // ← temizle
    this.widgetContext.getElement().off();
}

onStyleSelected(ctx) {
    // ctx = publisher'ın detail objesinin ta kendisi
    const { styleId, styleCode, name, colorways, imageUrl } = ctx;
    this.render(ctx);
}
```

---

## Mevcut Event Kanalları

| Event İsmi | Publisher | Subscribers | Taşınan Veriler |
|---|---|---|---|
| `ipk:flormar:styleSelected` | Flormar Ürünleri | Model Detay, Kategori Analizi, Benzer Modeller, Projeler (vurgulama) | styleId, styleCode, name, brand, categoryId, category, subcategory, colorways[], imageUrl |
| `ipk:flormar:projectSelected` | Projeler | Proje Bütçesi | projectCode, styleId, styleName |

---

## Kritik Kurallar

### 1. Handler referansını sakla
`addEventListener` ve `removeEventListener` **aynı fonksiyon referansını** almalı.
Farklı referans geçilirse dinleyici kaldırılamaz ve bellek sızıntısı oluşur.

```javascript
// ✅ Doğru — constructor'da property olarak sakla
this._handler = (e) => this.onStyleSelected(e.detail);
window.addEventListener(CTX_EVENT, this._handler);

// dispose()'da aynı referansla kaldır
window.removeEventListener(CTX_EVENT, this._handler);

// ❌ Yanlış — her seferinde yeni fonksiyon oluşur, kaldırılamaz
window.addEventListener(CTX_EVENT, (e) => this.onStyleSelected(e.detail));
```

### 2. dispose()'u mutlaka implement et
Widget Ming.le tarafından destroy edildiğinde `dispose()` çağrılır.
Dinleyici kaldırılmazsa eski widget örnekleri bellekte yaşamaya devam eder.

### 3. detail objesi immutable kabul et
Subscriber `detail` objesini **değiştirmemeli** — diğer subscriber'lar aynı objeyi alır.
Değişiklik gerekiyorsa `{ ...ctx }` ile kopyala.

### 4. window scope paylaşımı
Bu mekanizma yalnızca **aynı tarayıcı sekmesinde** çalışır.
Farklı sekmelerdeki widget'lar birbirini göremez.

---

## Yeni Bir Subscriber Widget Eklemek

1. Constructor'da event adını sabite al ve dinleyici kaydet:
```javascript
const CTX_EVENT = "ipk:flormar:styleSelected";

constructor(widgetContext) {
    this.widgetContext = widgetContext;
    this._handler = (e) => this.onStyleSelected(e.detail);
    window.addEventListener(CTX_EVENT, this._handler);
    this.renderShell();
}
```

2. Handler metodunu yaz:
```javascript
onStyleSelected(ctx) {
    // ctx.styleId, ctx.styleCode, ctx.colorways, ctx.imageUrl vb. kullan
    this.render(ctx);
}
```

3. dispose()'u unutma:
```javascript
dispose() {
    window.removeEventListener(CTX_EVENT, this._handler);
    this.widgetContext.getElement().off();
}
```

---

## Neden window.postMessage veya localStorage değil?

| Yöntem | Sorun |
|---|---|
| `window.postMessage` | Orijin kontrolü gerektirir, Ming.le iframe'leri arası güvenlik kısıtlamaları |
| `localStorage` | Asenkron değil; change event'i tetiklemez aynı sekme içinde |
| `CustomEvent` on `window` | Aynı sekme içinde anında, senkron, tip güvenli, temizlenmesi kolay ✅ |
