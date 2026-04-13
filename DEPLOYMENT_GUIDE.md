# Infor Ming.le Cloud - Custom Widget Deployment Guide

## 📋 Özet
Bu doküman, Infor Ming.le **Cloud ortamına** custom widget deploy etme sürecini detaylıca anlatır.

**Önemli:** Cloud ve On-Premise deployment farklıdır! Bu doküman sadece **Cloud** içindir.

---

## 🎯 Temel Bilgiler

### Cloud vs On-Premise

| Özellik | Cloud | On-Premise |
|---------|-------|------------|
| Standard Widget Upload | ❌ Manuel yok (Registry'den otomatik) | ✅ Manuel upload var |
| Tenant Widget Upload | ✅ Test/development için var | ✅ Var |
| Unsigned Widget | ❌ Default olarak kapalı | ⚙️ Ayarlanabilir |
| Deployment Yöntemi | Tenant Widget olarak | Standard veya Tenant |

---

## 🔧 Gereksinimler

### Yazılım
- Node.js (v14+)
- Infor Widget SDK 3.36.1+
- Git
- Text Editor (VS Code önerilir)

### Hesaplar
- Ming.le Cloud tenant
- Tenant Widget upload yetkisi
- GitHub (opsiyonel, deployment için)
- Heroku (opsiyonel, external widget API için)

---

## 📦 Widget Tipleri

### 1. Inline Widget (jQuery/Angular)

**Avantajlar:**
- Ming.le API'lerine doğrudan erişim
- User/Tenant bilgisi alabilir
- ION API entegrasyonu
- Widget-to-Widget iletişim

**Dezavantajlar:**
- ❌ `fetch()`, `XMLHttpRequest`, `axios` YASAK
- ❌ Sadece ION API kullanılabilir
- ❌ Harici API'lere doğrudan çağrı yapılamaz
- ❌ **CSS Class'lar Ming.le ile충돌 edebilir** → ⚠️ **Inline style kullanın!**
- Lint hataları widget'ı reddeder

**Ne Zaman Kullanılır:**
- ION API ile PLM/M3 verisi çekerken
- Ming.le context'ine ihtiyaç varsa
- User/Tenant bilgisi gerekiyorsa

**⚠️ KRİTİK: CSS Sorunu**
Inline widget'larda **CSS class yerine inline style kullanın!** Ming.le'nin kendi CSS'i class'larınızı override eder.

```typescript
// ❌ YANLIŞ - CSS class
<button class="btn-save">Kaydet</button>
<style>.btn-save { background: blue; }</style>

// ✅ DOĞRU - Inline style
<button style="background: blue; padding: 10px; width: 100%;">Kaydet</button>
```

---

### 2. External Widget (iframe)

**Avantajlar:**
- ✅ Tüm HTTP API'ler kullanılabilir (fetch, axios, etc)
- ✅ Lint kuralları uygulanmaz
- ✅ React, Vue, Angular kullanılabilir
- ✅ Tam özgürlük

**Dezavantajlar:**
- Ming.le context API'sine erişim yok
- User/Tenant bilgisi alınamaz (URL parametreleriyle alınabilir)
- iframe içinde çalışır

**Ne Zaman Kullanılır:**
- Harici API'ler kullanılacaksa
- Kompleks frontend framework gerekiyorsa
- Ming.le context'ine ihtiyaç yoksa

---

## 🚀 Deployment Süreci

### Adım 1: Widget SDK Kurulumu

```bash
# SDK'yı indirin
# https://docs.infor.com/ → Widget SDK 3.36.1

# Extract edin
cd C:\Users\YourName\Downloads\Infor_WidgetSDK_3.36.1\Samples

# Bağımlılıkları yükleyin
npm install
```

---

### Adım 2: Widget Geliştirme

#### A) Inline Widget (jQuery)

**Klasör Yapısı:**
```
Widgets/
  └── tenant.mycompany.mywidget/
      ├── widget.manifest
      ├── widget.ts
      └── icon.svg (opsiyonel)
```

**widget.manifest (Inline):**
```json
{
  "widgetId": "tenant.mycompany.mywidget",
  "type": "inline",
  "framework": "jquery",
  "name": "My Widget",
  "version": "1.0.0",
  "category": "data",
  "applicationLogicalId": "lid://infor.homepages",
  "moduleName": "widget",
  "localization": {
    "en-US": {
      "widgetTitle": "My Widget",
      "widgetDescription": "Description here"
    }
  }
}
```

**widget.ts (Inline - jQuery):**
```typescript
import { IWidgetContext, IWidgetInstance } from "lime";

class MyWidget implements IWidgetInstance {
  private container: JQuery;

  constructor(private context: IWidgetContext) {
    this.container = context.container;
  }

  // Widget yüklendiğinde
  async init() {
    this.render();
    await this.loadData();
  }

  private render() {
    this.container.html(`
      <div class="my-widget">
        <h3>My Widget</h3>
        <div id="content">Loading...</div>
      </div>
    `);
  }

  private async loadData() {
    // ⚠️ SADECE ION API kullanılabilir!
    // fetch() KULLANMAYIN!
    
    const ionRequest = {
      method: "GET",
      path: "/my-api/endpoint"
    };
    
    this.context.executeIonApiAsync(ionRequest).subscribe(
      response => {
        this.container.find("#content").html(JSON.stringify(response));
      },
      error => {
        console.error("Error:", error);
      }
    );
  }
}

export const widgetFactory = (context: IWidgetContext): IWidgetInstance => {
  return new MyWidget(context);
};
```

---

#### B) External Widget (iframe)

**Klasör Yapısı:**
```
Widgets/
  └── tenant.mycompany.mywidget.external/
      └── widget.manifest
```

**widget.manifest (External):**
```json
{
  "widgetId": "tenant.mycompany.mywidget.external",
  "type": "external",
  "name": "My External Widget",
  "version": "1.0.0",
  "category": "data",
  "applicationLogicalId": "lid://infor.homepages",
  "url": "https://your-app.herokuapp.com/widget.html",
  "standardParameters": true,
  "localization": {
    "en-US": {
      "widgetTitle": "My External Widget",
      "widgetDescription": "Description here"
    }
  }
}
```

**HTML Sayfası (Heroku/Netlify/etc.):**
```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Widget</title>
    <style>
        body { font-family: Arial, sans-serif; padding: 16px; }
        .widget-container { max-width: 100%; }
    </style>
</head>
<body>
    <div class="widget-container">
        <h3>My Widget</h3>
        <div id="content">Loading...</div>
    </div>
    
    <script>
        // ✅ fetch() kullanılabilir!
        const API_URL = 'https://your-api.com/api/data';
        
        async function loadData() {
            try {
                const response = await fetch(API_URL);
                const data = await response.json();
                document.getElementById('content').innerHTML = 
                    JSON.stringify(data, null, 2);
            } catch (error) {
                console.error('Error:', error);
                document.getElementById('content').innerHTML = 
                    'Error loading data';
            }
        }
        
        loadData();
        // Auto-refresh her 5 dakika
        setInterval(loadData, 5 * 60 * 1000);
    </script>
</body>
</html>
```

---

### Adım 3: Widget Paketleme

**ÖNEMLİ:** Cloud'da **tenant widget** olarak paketleyin!

```bash
cd C:\Path\To\Infor_WidgetSDK_3.36.1\Samples

# Tenant widget olarak paketle (--asTenant flag)
node homepages pack --widget "Widgets/tenant.mycompany.mywidget" --asTenant
```

**Ne yapar `--asTenant` flag:**
1. Widget ID'ye `tenant.` prefix ekler (yoksa)
2. `author` field'ı ekler
3. `displayVersion` ekler
4. Cloud'da upload edilebilir hale getirir

**Output:**
```
Builds/tenant.mycompany.mywidget-1.0.0.20260217-120000.zip
```

---

### Adım 4: Manifest Validasyon

**Packaging öncesi kontrol:**

✅ **Doğru:**
- Widget ID: `tenant.` ile başlıyor
- Klasör adı = Widget ID
- `widget.manifest` dosyası var
- Dosya encoding: UTF-8 (BOM'suz)

❌ **Yanlış:**
- Widget ID `tenant.` ile başlamıyor
- Klasör adı ≠ Widget ID
- JSON syntax hatası
- BOM marker var

---

### Adım 5: Ming.le'ya Upload

1. **Ming.le'da Tenant Widgets sayfasına git:**
   ```
   Ming.le → Administration → Homepages Administration → Tenant Widgets
   ```

2. **Import butonuna tıkla**

3. **Dosya seç:**
   ```
   tenant.mycompany.mywidget-1.0.0.20260217-120000.zip
   ```

4. **Widget ID gir:**
   ```
   tenant.mycompany.mywidget
   ```

5. **OK'a tıkla**

---

### Adım 6: Sonuç Kontrol

**✅ Başarılı:**
- Widget listede görünür
- Status: **Active**
- Log: "Validation successful"

**❌ Başarısız:**
- Status: **Validation failed**
- Log: Hata detayları

---

## 🐛 Sık Karşılaşılan Hatalar ve Çözümleri

### Hata 1: "Lint errors: @infor-lime/no-ajax"

**Hata Mesajı:**
```
Ajax, XHR, fetch and similar HTTP API:s should not be used.
Use the provided methods for communicating with ION API instead
```

**Sebep:**
Inline widget'ta `fetch()`, `axios`, `XMLHttpRequest` kullanılmış.

**Çözüm A - ION API Kullan (Inline Widget):**
```typescript
// ❌ YANLIŞ
const response = await fetch('/api/data');

// ✅ DOĞRU
this.context.executeIonApiAsync({
  method: "GET",
  path: "/api/data"
}).subscribe(response => {
  // ...
});
```

**Çözüm B - External Widget Yap:**
```json
{
  "widgetId": "tenant.mycompany.mywidget.external",
  "type": "external",
  "url": "https://your-app.com/widget.html"
}
```

---

### Hata 2: "Widget directory must match widgetId"

**Hata Mesajı:**
```
Widget source code must be located in a folder with the same name
as the widget id (tenant.mycompany.mywidget)
```

**Sebep:**
Klasör adı ≠ Widget ID

**Çözüm:**
```bash
# Klasörü yeniden adlandır
cd Widgets
mv mywidget tenant.mycompany.mywidget
```

---

### Hata 3: "Failed to fetch" (External Widget)

**Sebep:**
- HTTPS/HTTP mixed content
- CORS hatası
- API çalışmıyor

**Çözüm - Mixed Content:**
```javascript
// ❌ YANLIŞ
const API_URL = 'http://your-api.com/api/data';

// ✅ DOĞRU (Her zaman HTTPS)
const API_URL = 'https://your-api.com/api/data';
```

**Çözüm - CORS (Backend):**
```javascript
// Express.js
const cors = require('cors');
app.use(cors({
  origin: '*', // veya specific Ming.le domain
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));
```

---

### Hata 4: "manifest validation failed" (Detay yok)

**Olası Sebepler:**
1. JSON syntax hatası
2. Required field eksik
3. Invalid widgetId format
4. Encoding sorunu (BOM marker)

**Çözüm:**
```bash
# JSON validate et
node -e "console.log(JSON.parse(require('fs').readFileSync('widget.manifest')))"

# Encoding kontrol (VS Code)
# File → Save with Encoding → UTF-8

# Widget ID kontrol (lowercase, dots only)
# ✅ tenant.mycompany.widget
# ❌ tenant.MyCompany.Widget
# ❌ tenant_mycompany_widget
```

---

### Hata 5: "EnabledUnsignedTenantWidgets disabled"

**Hata:**
Tenant widget'lar upload edilemiyor.

**Sebep:**
Cloud tenant'ta tenant widget upload'ı kapalı.

**Çözüm:**
Infor Support'a ticket:
```
Subject: Enable Tenant Widget Upload in Cloud Ming.le
Priority: Medium

Description:
We are developing custom widgets using Homepages SDK 3.36.1.
Please enable "EnabledUnsignedTenantWidgets" setting for our tenant
for development and testing purposes.

Tenant: [TENANT_NAME]
Environment: Cloud Multi-Tenant
```

---

## 🎨 Best Practices

### 1. Widget ID Naming

**✅ Doğru:**
```
tenant.companyname.widgetname
tenant.ipekyol.range.banner
tenant.mycompany.sales.dashboard
```

**❌ Yanlış:**
```
MyWidget                    (tenant. prefix yok)
tenant.MyWidget             (uppercase)
tenant_my_widget            (underscore)
tenant.my-widget            (dash - yerine dot kullan)
```

---

### 2. Versioning

```json
{
  "version": "1.0.0",
  "displayVersion": "1.0.0.20260217-120000"
}
```

- `version`: Semantic versioning (major.minor.patch)
- `displayVersion`: Auto-generated by SDK (timestamp içerir)

---

### 3. Localization

```json
{
  "localization": {
    "en-US": {
      "widgetTitle": "Range Banner",
      "widgetDescription": "Shows range completion status"
    },
    "tr-TR": {
      "widgetTitle": "Range Banner",
      "widgetDescription": "Range tamamlanma durumunu gösterir"
    }
  }
}
```

---

### 4. Error Handling

```typescript
// Inline Widget
this.context.executeIonApiAsync(request).subscribe(
  response => {
    // Success
  },
  error => {
    // Error handling
    this.context.showWidgetMessage("Error loading data", true);
  }
);

// External Widget
async function loadData() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    render(data);
  } catch (error) {
    document.getElementById('content').innerHTML = 
      `<div class="error">❌ ${error.message}</div>`;
  }
}
```

---

### 5. Performance

**Auto-refresh:**
```javascript
// ✅ Reasonable interval (5-10 minutes)
setInterval(loadData, 5 * 60 * 1000);

// ❌ Too frequent (1 second)
setInterval(loadData, 1000);
```

**Caching:**
```javascript
let cachedData = null;
let lastFetch = null;

async function loadData(forceRefresh = false) {
  const now = Date.now();
  const cacheAge = now - lastFetch;
  
  if (!forceRefresh && cachedData && cacheAge < 5 * 60 * 1000) {
    return cachedData; // Use cache
  }
  
  const response = await fetch(API_URL);
  cachedData = await response.json();
  lastFetch = now;
  return cachedData;
}
```

---

## 📚 Ek Kaynaklar

### Resmi Dokümantasyon
- [Infor Homepages Widget SDK](https://docs.infor.com/)
- [Widget SDK Developers Guide](./Documentation/DevelopersGuide.pdf)
- [Migration Guide](./Documentation/MigrationGuide.pdf)

### Sample Widgets (SDK içinde)
- `infor.sample.helloworld` - jQuery basics
- `infor.sample.angular.helloworld` - Angular basics
- `infor.sample.external.app` - External widget
- `infor.sample.ionapi` - ION API usage
- `tenant.sample.angular.helloworld` - Tenant widget örneği

### Community
- [Infor Community - Homepages Forum](https://community.infor.com/)
- GitHub: `infor-cloud` organization

---

## 🎯 Proje Örneği: Range Banner Widget

### Gereksinim
- PLM'den range tamamlanma durumunu göster
- Ürün Kategorisi ve Tema bazında
- Real-time güncelleme
- Heroku'da API

### Seçilen Yöntem: External Widget

**Neden?**
- Heroku API'sine fetch() ile çağrı gerekli
- ION API üzerinden proxy yapmak gereksiz kompleks
- UI tam kontrolümüzde

### Mimari

```
┌─────────────────────────────────────────────┐
│           Ming.le Dashboard                  │
│  ┌────────────────────────────────────────┐ │
│  │   Range Banner Widget (iframe)         │ │
│  │   tenant.ipekyol.range.banner.external │ │
│  │                                         │ │
│  │   [Fetches HTTPS]                      │ │
│  └────────────────────────────────────────┘ │
└──────────────────┬──────────────────────────┘
                   │
                   │ HTTPS GET /widget.html
                   ▼
┌─────────────────────────────────────────────┐
│    Heroku App (rangecount-*.herokuapp.com)  │
│  ┌────────────────────────────────────────┐ │
│  │  GET /widget.html                      │ │
│  │  (HTML + CSS + JS inline)              │ │
│  └────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────┐ │
│  │  GET /api/banner                       │ │
│  │  (Returns JSON data)                   │ │
│  └────────────────────────────────────────┘ │
└──────────────────┬──────────────────────────┘
                   │
                   │ OAuth2 + API
                   ▼
┌─────────────────────────────────────────────┐
│              Infor PLM API                   │
│  (Style, Range, Theme data)                  │
└─────────────────────────────────────────────┘
```

### Implementasyon Adımları

**1. Backend (Heroku - Express.js):**
```javascript
app.get('/widget.html', (req, res) => {
  res.send(`<!DOCTYPE html>
    <html>
    <head>
      <style>/* ... */</style>
    </head>
    <body>
      <div id="widget">Loading...</div>
      <script>
        fetch('https://${req.get('host')}/api/banner')
          .then(r => r.json())
          .then(data => render(data));
      </script>
    </body>
    </html>`);
});

app.get('/api/banner', async (req, res) => {
  const data = await fetchFromPLM();
  res.json({ success: true, data });
});
```

**2. Widget Manifest:**
```json
{
  "widgetId": "tenant.ipekyol.range.banner.external",
  "type": "external",
  "url": "https://rangecount-*.herokuapp.com/widget.html",
  "framework": "external",
  "standardParameters": true
}
```

**3. Package & Deploy:**
```bash
node homepages pack --widget "tenant.ipekyol.range.banner.external" --asTenant
# Upload to Ming.le
```

### Sonuç
✅ Widget başarıyla deploy edildi  
✅ Real-time data görünüyor  
✅ Auto-refresh çalışıyor  
✅ HTTPS güvenli  

---

## 🔐 Güvenlik

### API Keys
```javascript
// ❌ YANLIŞ - Widget kodunda hardcode
const API_KEY = "secret123";

// ✅ DOĞRU - Backend'de environment variable
// Backend (.env)
API_KEY=secret123

// Backend (Node.js)
const apiKey = process.env.API_KEY;
```

### CORS
```javascript
// Backend
app.use(cors({
  origin: [
    'https://*.inforcloudsuite.com',
    'https://mingle-portal.*.inforcloudsuite.com'
  ],
  credentials: true
}));
```

### HTTPS
```javascript
// ✅ Her zaman HTTPS kullan
const API_URL = 'https://api.example.com/data';

// ❌ HTTP kullanma (Mixed Content hatası)
const API_URL = 'http://api.example.com/data';
```

---

## 📊 Testing

### Local Testing
```bash
cd Infor_WidgetSDK_3.36.1/Samples

# Server başlat
npm start

# Browser'da aç
http://localhost:8080

# index.html'de widget'ı ekle
<lm-app devWidget="tenant.mycompany.mywidget"></lm-app>
```

### Production Testing Checklist
- [ ] Widget Ming.le'da görünüyor
- [ ] Active durumda
- [ ] Dashboard'a eklenebiliyor
- [ ] Veriler doğru yükleniyor
- [ ] HTTPS çalışıyor (mixed content yok)
- [ ] Error handling çalışıyor
- [ ] Auto-refresh çalışıyor
- [ ] Responsive (mobile/tablet)
- [ ] Farklı browser'larda test edildi

---

## 🎓 Sonuç

Cloud Ming.le'da custom widget deployment:
1. ✅ Mümkün (**Tenant Widget** olarak)
2. ⚠️ Inline widget'ta fetch() yasak → ION API veya External Widget
3. ✅ External widget tam özgürlük
4. ✅ `--asTenant` flag şart
5. ✅ Heroku/Netlify gibi hosting ile external widget ideal

**Önerilen Yöntem:**  
External Widget + Backend API (Heroku/Netlify) → En esnek çözüm

---

## 📞 Destek

**Infor Support:**
- https://support.infor.com
- Ticket aç: "Homepages Widget Development"

**Community:**
- https://community.infor.com/ux/f/infor-homepages

**Bu Doküman:**
- Tarih: 2026-02-17
- SDK Version: 3.36.1
- Ming.le: Cloud Multi-Tenant
- Test Ortamı: Production

---

## ✅ Checklist (Hızlı Referans)

### Widget Geliştirme
- [ ] SDK indirildi ve npm install yapıldı
- [ ] Widget ID `tenant.` ile başlıyor
- [ ] Klasör adı = Widget ID
- [ ] Manifest JSON geçerli
- [ ] Inline widget ise ION API kullanılıyor (fetch yok)
- [ ] **⚠️ Inline widget ise INLINE STYLE kullanılıyor (CSS class değil!)**
- [ ] External widget ise HTTPS URL var
- [ ] `console.log` yerine `Log.error/debug` kullanılıyor
- [ ] `alert()` kullanılmıyor

### Packaging
- [ ] `node homepages pack --asTenant` kullanıldı
- [ ] ZIP oluştu
- [ ] ZIP içinde manifest var
- [ ] Klasör yapısı doğru (no subdirectories in ZIP)

### Upload
- [ ] Ming.le → Tenant Widgets
- [ ] Import tıklandı
- [ ] ZIP seçildi
- [ ] Widget ID girildi
- [ ] Validation başarılı
- [ ] **⚠️ Cache sorunu varsa Widget ID değiştirildi**

### Testing
- [ ] Widget listede görünüyor
- [ ] Status: Active
- [ ] Dashboard'a eklenebiliyor
- [ ] Veriler yükleniyor
- [ ] Hata durumları test edildi

---

## 🔥 KRİTİK DERSLER: Inline Widget CSS Sorunu

### ⚠️ Problem: Buton veya Element Görünmüyor

**Semptomlar:**
- Widget yükleniyor ama buton görünmüyor
- Scroll aşağı inince de buton yok
- Console'da hata yok
- Widget ID değiştirince de aynı sorun

**Kök Neden:**
Ming.le'nin kendi CSS'i widget içindeki class'ları override ediyor!

---

### 🔍 CSS Specificity Sorunu

**Ming.le Framework CSS:**
```css
.widget-container .btn {
  display: inline-block;
  padding: 5px 10px;
  /* ... */
}
```

**Sizin CSS'iniz (Çalışmaz!):**
```css
.btn-save {
  width: 100%;
  padding: 10px;
  background: #28a745;
}
```

**Sonuç:**
- Ming.le CSS: `.widget-container .btn` (Specificity: 20)
- Sizin CSS: `.btn-save` (Specificity: 10)
- **Ming.le kazanır!** ❌ Butonunuz Ming.le'nin stillerini alır

---

### ✅ ÇÖZÜM: Inline Style Kullan!

**Çalışan Kod:**
```typescript
const html = `
  <button 
    id="save-btn"
    style="width: 100%; 
           padding: 10px 16px; 
           background: #2578a9; 
           color: white; 
           border: none; 
           border-radius: 4px;
           font-size: 14px; 
           font-weight: 600; 
           cursor: pointer;">
    Kaydet
  </button>
`;
```

**Neden Çalışıyor:**
- Inline style Specificity: **1000** (en yüksek!)
- Ming.le CSS override edemez
- Garantili görünürlük

---

### 📊 CSS Specificity Tablosu

| Yöntem | Specificity | Örnek | Çalışır mı? |
|--------|-------------|-------|-------------|
| `!important` | 10000 | `color: red !important;` | ✅ Ama kötü practice |
| **Inline style** | **1000** | `style="color: red;"` | ✅ **Önerilen** |
| ID selector | 100 | `#myId { color: red; }` | ⚠️ Riskli |
| Class selector | 10 | `.myClass { color: red; }` | ❌ Override edilir |
| Element selector | 1 | `button { color: red; }` | ❌ Override edilir |

---

### 🎯 Best Practices

#### ✅ DOĞRU Yöntemler

```typescript
// 1. Inline style (Önerilen)
<button style="background: #2578a9; padding: 10px;">

// 2. Tüm stiller inline
const html = `
  <div style="padding: 20px; background: white;">
    <input style="width: 100%; padding: 8px; border: 1px solid #ccc;">
    <button style="width: 100%; padding: 10px; background: blue; color: white;">
      Kaydet
    </button>
  </div>
`;

// 3. Dynamic style manipulation
$element.css({
  'background': '#28a745',
  'padding': '10px',
  'width': '100%'
});
```

#### ❌ YANLIŞ Yöntemler

```typescript
// 1. CSS class (Override edilir!)
<button class="btn-save">Kaydet</button>
<style>
  .btn-save { background: blue; }
</style>

// 2. Style tag içinde class (Override edilir!)
const styles = `
  <style>
    .my-button {
      background: #28a745;
      padding: 10px;
    }
  </style>
`;

// 3. External CSS dosyası (Yüklenmez!)
<link rel="stylesheet" href="my-styles.css">
```

---

### 🐛 Diğer Yaygın Sorunlar

#### 1. **Dynamic Show/Hide**

**Sorun:**
```typescript
// Element scroll dışında kalıyor
<div style="display: none;">
  <button>Kaydet</button>
</div>

// Sonra...
$('.result-section').show();  // Buton görünmüyor!
```

**Çözüm:**
```typescript
// Her zaman render, disabled kullan
<button id="save-btn" disabled style="...">Kaydet</button>

// Sonra...
$('#save-btn').prop('disabled', false);  // ✅ Çalışır
```

---

#### 2. **Ming.le Cache Sorunu**

**Sorun:**
- Aynı Widget ID ile upload edince güncelleme gelmiyor
- Browser cache + Ming.le cache
- Kod değişiklikleri yansımıyor

**Çözüm:**
```typescript
// Her test için YENİ Widget ID kullan!
// ÖNCE
"widgetId": "tenant.ipekyol.price.calculator"

// SONRA (test için)
"widgetId": "tenant.ipekyol.price.calculator.v2"
"widgetId": "tenant.ipekyol.price.final"
"widgetId": "tenant.ipekyol.markup.tool"
```

**Production'da:**
- Version numbering kullan: `tenant.company.widget.v1`, `v2`, etc.
- Eski widget'ı sil, yenisini yükle

---

#### 3. **Lint Hataları**

**Yasaklı Komutlar:**
```typescript
// ❌ YASAK
console.log('debug');
alert('Mesaj');
confirm('Emin misiniz?');
fetch('https://api.example.com');
axios.get('/api/data');
$.ajax({ url: '/api' });
```

**Alternatifler:**
```typescript
// ✅ DOĞRU
import { Log } from "lime";
Log.debug('[Widget] Debug message');
Log.error('[Widget] Error: ' + JSON.stringify(error));

// Message gösterme
widgetContext.showWidgetMessage({
  message: 'İşlem başarılı',
  type: WidgetMessageType.Success
});

// ION API kullanımı
widgetContext.executeIonApiAsync({
  method: 'GET',
  url: '/FASHIONPLM/api/...'
}).subscribe(response => { ... });
```

---

### 🧪 Test Stratejisi

#### Adım 1: Basit Test Widget

```typescript
// Minimal kod, sadece buton testi
class SimpleTestWidget implements IWidgetInstance {
  constructor(private widgetContext: IWidgetContext) {
    const html = `
      <div style="padding: 20px;">
        <button 
          id="test-btn" 
          style="width: 100%; padding: 10px; background: blue; color: white;">
          TEST BUTONU
        </button>
      </div>
    `;
    this.widgetContext.getElement().html(html);
    
    this.widgetContext.getElement().find('#test-btn').on('click', () => {
      this.widgetContext.getElement().find('#test-btn').text('ÇALIŞTI! ✅');
    });
  }
  settingsSaved() {}
}
```

**Test:**
- Bu widget çalışıyor mu?
- Buton görünüyor mu?
- Tıklanabiliyor mu?

**Evet ise:** Inline style çalışıyor, özellik ekleyebilirsiniz.  
**Hayır ise:** Ming.le widget height/container sorunu var.

---

#### Adım 2: Özellik Ekle

Basit widget'a adım adım ekleyin:
1. ✅ Buton çalışıyor → Input ekle
2. ✅ Input çalışıyor → Context dinleme ekle
3. ✅ Context çalışıyor → ION API ekle
4. ✅ ION API çalışıyor → CRUD işlemleri ekle

**Her adımda test edin!** Sorun çıkarsa son değişikliği geri alın.

---

### 💡 Geliştirme İpuçları

#### 1. **Chrome DevTools Kullanımı**

```
1. Widget'a sağ tık → Inspect
2. Elements tab → Widget container'ı bul
3. Computed tab → Hangi CSS'ler uygulanmış?
4. Buton elementine tıkla → Styles tab
   - Hangi CSS kuralları var?
   - Hangisi override edilmiş? (üstü çizili)
   - Ming.le CSS mi kazanıyor?
```

**İpucu:** Override edilen class'ları inline style'a çevirin!

---

#### 2. **Incremental Development**

```typescript
// Versiyon 1: Static HTML
const html = `<button style="...">Kaydet</button>`;

// Versiyon 2: Event handler ekle
$element.find('#btn').on('click', () => { ... });

// Versiyon 3: Context ekle
widgetContext.receive("inforBusinessContext").subscribe(...);

// Versiyon 4: ION API ekle
widgetContext.executeIonApiAsync(...).subscribe(...);

// Versiyon 5: CRUD ekle
const request = { method: "PATCH", url: "/...", data: {...} };
```

Herbir versiyon **ayrı Widget ID** ile test edin!

---

#### 3. **Debug Logging**

```typescript
import { Log } from "lime";

class MyWidget implements IWidgetInstance {
  constructor(private widgetContext: IWidgetContext) {
    Log.debug('[MyWidget] Constructor called');
    this.render();
  }
  
  private render() {
    Log.debug('[MyWidget] Rendering...');
    const html = `...`;
    this.widgetContext.getElement().html(html);
    Log.debug('[MyWidget] Rendered successfully');
  }
  
  private loadData() {
    Log.debug('[MyWidget] Loading data...');
    this.widgetContext.executeIonApiAsync(request).subscribe(
      response => {
        Log.debug('[MyWidget] Data loaded: ' + JSON.stringify(response.data));
      },
      error => {
        Log.error('[MyWidget] Load error: ' + JSON.stringify(error));
      }
    );
  }
}
```

**Log'ları görmek için:**
- Browser DevTools → Console
- Filter: `[MyWidget]`

---

### 🎓 Sonuç

**En Önemli Ders:**  
Ming.le inline widget'larda **inline style zorunludur!**

**Hatırlayın:**
1. CSS class yerine inline style
2. Basit HTML yapısı
3. Her element her zaman render
4. Test için her seferinde yeni Widget ID
5. Browser DevTools ile debug

**Bu kurallara uyarsanız widget'larınız çalışır!** ✅

---

## 🔗 KRİTİK DERS: Ming.le İçinde Sayfa Navigasyonu (Drillback)

### ⚠️ Problem: PLM Kaydına Link Vermek

Widget içinden PLM'deki bir style/ürün sayfasına nasıl link verilir?

**Denenip BAŞARISIZ olan yöntemler:**

| Yöntem | Sorun |
|--------|-------|
| `window.open(url, '_blank')` | Yeni sekme açar → oturum yok → `{"message":"Missing Authentication Token"}` |
| `window.location.href = url` | Lint hatası: `no-restricted-properties` — `window.location` yasak |
| `<a href="?LogicalId=...">` | Full page reload olur → oturum kaybolur → aynı auth hatası |
| `widgetContext.publish("navigate", {...})` | TypeScript hatası: `TS2339: Property 'publish' does not exist` |
| `infor.companyon.client.listeningMessageTypes.applicationDrillback[0].handler({...})` | Runtime'da nesne bulunamıyor → hiçbir şey olmaz |

---

### ✅ DOĞRU YÖNTEM: `sendPrepareDrillbackMessage`

**Resmi SDK API'si — `node_modules/lime/infor.d.ts` içinde tanımlı:**

```typescript
declare namespace infor {
  export namespace companyon {
    export namespace client {
      /** Send "prepareApplicationDrillback" message to handle the drillback execution */
      var sendPrepareDrillbackMessage: (link: string) => void;
    }
  }
}
```

**Kullanımı:**

```typescript
import { IWidgetContext, IWidgetInstance, Log } from "lime";
// "infor" namespace'i global olarak declare edilmiş — import gerekmez!

class MyWidget implements IWidgetInstance {
  constructor(private widgetContext: IWidgetContext) {
    this.widgetContext.getElement().html(`
      <button
        id="open-plm"
        type="button"
        style="padding: 8px 14px; background: #2578a9; color: white;
               border: none; border-radius: 4px; cursor: pointer;">
        PLM'de Aç ↗
      </button>
    `);

    // Event delegation ile bağla
    this.widgetContext.getElement().on('click', '#open-plm', () => {
      this.navigateToPLM(12069);
    });
  }

  settingsSaved() {}

  private navigateToPLM(styleId: number) {
    const drillbackUrl = `?LogicalId=lid://infor.fashionplm.fplm&module=styles&moduleId=${styleId}`;
    Log.debug('[Widget] Drillback to: ' + drillbackUrl);

    // ✅ DOĞRU: Ming.le'nın Angular SPA router'ına mesaj gönderir
    // Full page reload olmaz, oturum korunur!
    infor.companyon.client.sendPrepareDrillbackMessage(drillbackUrl);
  }
}

export const widgetFactory = (context: IWidgetContext): IWidgetInstance =>
  new MyWidget(context);
```

---

### 🧩 Drillback URL Formatı

**Context'ten otomatik okuma (önerilen):**
```typescript
// Context'te zaten drillbackURL geliyor!
this.widgetContext.receive("inforBusinessContext").subscribe((ctx: any) => {
  const entity = ctx?.entities?.find(
    (e: any) => e.entityType === 'CSPLMF_ContextMessage'
  );
  if (entity?.drillbackURL) {
    // Örnek: "?LogicalId=lid://infor.fashionplm.fplm&module=styles&moduleId=12069"
    this.drillbackUrl = entity.drillbackURL;
  }
  if (entity?.moduleId) {
    this.moduleId = parseInt(entity.moduleId);
  }
});
```

**Manuel oluşturma:**
```typescript
// StyleId biliniyorsa
const drillbackUrl = `?LogicalId=lid://infor.fashionplm.fplm&module=styles&moduleId=${styleId}`;

// Trim için
const drillbackUrl = `?LogicalId=lid://infor.fashionplm.fplm&module=trim&moduleId=${trimId}`;

// Genel format:
// ?LogicalId=lid://[appId]&module=[moduleName]&moduleId=[id]
```

---

### 🖱️ Tıklanamayan Buton Sorunu

**Semptom:** Buton görünüyor ama tıklanınca hiçbir şey olmuyor.

**Kök Neden:** jQuery event binding, dinamik HTML'de güvenilir olmayabiliyor.

```typescript
// ❌ YANLIŞ — HTML eklendikten sonra .find() ile bağlama
$container.html(html);
$container.find('#my-btn').on('click', () => { ... }); // Bazen çalışmaz!

// ✅ DOĞRU — Event delegation (container'da dinle)
this.widgetContext.getElement().on('click', '#my-btn', () => { ... });
// Bu satır constructor'da bir kez çalışır, her HTML değişiminde geçerlidir
```

**Buton CSS'i için pointer-events garantisi:**
```typescript
<button
  style="cursor: pointer;
         pointer-events: all;   /* Ming.le overlay'e karşı */
         position: relative;    /* z-index için gerekli */
         z-index: 10;">         /* Invisible overlay'i geç */
  Tıkla
</button>
```

---

### 📋 OData Arama Notları

**Fashion PLM OData v2 filter sözdizimi:**

```typescript
// ✅ Exact match — çalışır
`$filter=StyleCode eq 'IW6260002169'`

// ❌ Substring search — PLM 400 hatası verir
`$filter=substringof('IW626',StyleCode) eq true`

// ⚠️ ÖNEMLI: Filter URL'i encode etme! SDK bunu halleder.
// ❌ YANLIŞ
const filter = encodeURIComponent(`StyleCode eq 'term'`);  // Bozuyor!

// ✅ DOĞRU
const url = `/FASHIONPLM/odata2/api/odata2/Style?$filter=StyleCode eq '${term}'&$select=StyleId,StyleCode,Name`;
```

---

### 🔍 `infor.d.ts` — Kullanılabilir Global API'ler

`node_modules/lime/infor.d.ts` dosyasında tüm Ming.le global API'leri tanımlı:

```typescript
declare namespace infor {
  namespace lime {
    var version: string;
    var language: string;
    var locale: string;
  }

  namespace companyon {
    namespace client {
      // ✅ Drillback navigation (sayfa geçişi)
      var sendPrepareDrillbackMessage: (link: string) => void;

      // Favoriler
      var sendPrepareFavoritesMessage: (link: string) => void;

      // Genel mesaj gönderme
      var sendMessage: (name: string, data: any) => void;

      // Mesaj handler kaydetme
      var registerMessageHandler: (
        name: string,
        handler: Function,
        namespace?: string
      ) => void;

      // Environment bilgisi
      var getEnvironmentInformation: (callback: (data: any) => void) => void;

      // Ming.le ana URL
      var getInforMingleHomeUrl: (callback: (url: string) => void) => void;
    }
  }
}
```

> 💡 **İpucu:** Widget geliştirirken her zaman `node_modules/lime/*.d.ts` dosyalarını okuyun.  
> Mevcut tüm API'ler burada belgelenmiştir!

---

**Son Güncelleme:** 2026-02-17  
**Doküman Versiyonu:** 1.0  
**Yazar:** AI Assistant (Cursor IDE)
