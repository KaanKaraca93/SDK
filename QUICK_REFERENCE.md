# Infor Ming.le Widget - Quick Reference Cheatsheet

## 🚀 Hızlı Başlangıç

### Cloud Widget Deployment (3 Adım)
```bash
# 1. Widget oluştur (klasör adı = widget ID)
mkdir tenant.mycompany.mywidget

# 2. Paketle
cd Infor_WidgetSDK_3.36.1/Samples
node homepages pack --widget "Widgets/tenant.mycompany.mywidget" --asTenant

# 3. Ming.le'ya yükle
# → Tenant Widgets → Import → ZIP seç → Widget ID gir → OK
```

---

## 📋 Widget Tipleri Karşılaştırma

| Özellik | Inline (jQuery) | Inline (Angular) | External (iframe) |
|---------|----------------|------------------|-------------------|
| `fetch()` kullanımı | ❌ | ❌ | ✅ |
| ION API | ✅ | ✅ | ❌ |
| Ming.le Context | ✅ | ✅ | ❌ |
| Framework | jQuery | Angular | Any |
| **CSS** | **⚠️ Inline style ZORUNLU** | **⚠️ Inline style ZORUNLU** | ✅ Normal CSS |
| Lint check | ✅ | ✅ | ❌ |
| Komplekslik | Düşük | Orta | Yüksek |
| **Ne zaman?** | ION API | ION API + Angular | Harici API |

**⚠️ KRİTİK:** Inline widget'larda CSS class kullanmayın! Ming.le override eder. **Inline style kullanın!**

---

## 📝 Manifest Şablonları

### Inline Widget (jQuery)
```json
{
  "widgetId": "tenant.company.widget",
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
      "widgetDescription": "Description"
    }
  }
}
```

### External Widget (iframe)
```json
{
  "widgetId": "tenant.company.widget.external",
  "type": "external",
  "name": "My Widget",
  "version": "1.0.0",
  "category": "data",
  "applicationLogicalId": "lid://infor.homepages",
  "url": "https://your-app.com/widget.html",
  "standardParameters": true,
  "localization": {
    "en-US": {
      "widgetTitle": "My Widget",
      "widgetDescription": "Description"
    }
  }
}
```

---

## 💻 Kod Şablonları

### Inline Widget - jQuery (⚠️ Inline Style Kullanımı)
```typescript
import { IWidgetContext, IWidgetInstance, Log } from "lime";

class MyWidget implements IWidgetInstance {
  constructor(private widgetContext: IWidgetContext) {
    this.render();
  }
  
  settingsSaved() {}
  
  private render() {
    // ⚠️ KRİTİK: Tüm stiller INLINE olmalı!
    const html = `
      <div style="padding: 15px; background: white;">
        <h3 style="margin: 0 0 10px 0; color: #2c3e50;">My Widget</h3>
        <input 
          type="text" 
          id="my-input"
          style="width: 100%; padding: 8px; border: 1px solid #ccc; 
                 border-radius: 4px; box-sizing: border-box; margin-bottom: 10px;">
        <button 
          id="my-btn"
          style="width: 100%; padding: 10px; background: #2578a9; 
                 color: white; border: none; border-radius: 4px; 
                 font-size: 14px; font-weight: 600; cursor: pointer;">
          Kaydet
        </button>
      </div>
    `;
    
    this.widgetContext.getElement().html(html);
    
    // Event handler
    this.widgetContext.getElement().find('#my-btn').on('click', () => {
      const value = this.widgetContext.getElement().find('#my-input').val();
      Log.debug('[MyWidget] Button clicked, value: ' + value);
    });
  }
}

export const widgetFactory = (context: IWidgetContext): IWidgetInstance => {
  return new MyWidget(context);
};
```

### Inline Widget - Context + ION API
```typescript
import { IWidgetContext, IWidgetInstance, Log } from "lime";

class ContextWidget implements IWidgetInstance {
  private currentModuleId: number | null = null;

  constructor(private widgetContext: IWidgetContext) {
    this.renderEmpty();
    
    // Business Context'i dinle
    this.widgetContext.receive("inforBusinessContext").subscribe(
      (contextData: any) => {
        if (contextData?.entities) {
          const ctx = contextData.entities.find(
            (e: any) => e.entityType === 'CSPLMF_ContextMessage'
          );
          if (ctx?.moduleId) {
            this.currentModuleId = parseInt(ctx.moduleId);
            this.loadData();
          }
        }
      },
      error => Log.error('[ContextWidget] Context error: ' + JSON.stringify(error))
    );
  }
  
  settingsSaved() {}
  
  private renderEmpty() {
    this.widgetContext.getElement().html(`
      <div style="padding: 20px; text-align: center; color: #666;">
        📋 Lütfen bir kayıt seçin
      </div>
    `);
  }
  
  private loadData() {
    const request = {
      method: "GET",
      url: `/FASHIONPLM/odata2/api/odata2/Style?$filter=StyleId eq ${this.currentModuleId}`,
      cache: false
    };
    
    this.widgetContext.executeIonApiAsync(request).subscribe(
      response => {
        if (response?.data?.value?.[0]) {
          this.render(response.data.value[0]);
        }
      },
      error => Log.error('[ContextWidget] API error: ' + JSON.stringify(error))
    );
  }
  
  private render(data: any) {
    const html = `
      <div style="padding: 15px; background: white;">
        <div style="margin-bottom: 10px; padding-bottom: 10px; 
                    border-bottom: 2px solid #2578a9;">
          <strong style="font-size: 16px;">${data.StyleCode}</strong>
        </div>
        <div style="font-size: 14px; color: #555;">
          <p><strong>Name:</strong> ${data.Name}</p>
          <p><strong>Status:</strong> ${data.Status}</p>
        </div>
      </div>
    `;
    this.widgetContext.getElement().html(html);
  }
}

export const widgetFactory = (context: IWidgetContext): IWidgetInstance => {
  return new ContextWidget(context);
};
```

### External Widget - HTML
```html
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <style>
        body { font-family: Arial; padding: 16px; }
    </style>
</head>
<body>
    <div id="content">Loading...</div>
    <script>
        const API_URL = 'https://your-api.com/api/data';
        
        async function loadData() {
            try {
                const response = await fetch(API_URL);
                const data = await response.json();
                document.getElementById('content').innerHTML = 
                    JSON.stringify(data, null, 2);
            } catch (error) {
                document.getElementById('content').innerHTML = 
                    'Error: ' + error.message;
            }
        }
        
        loadData();
        setInterval(loadData, 5 * 60 * 1000); // 5 min refresh
    </script>
</body>
</html>
```

---

## 🐛 Hata Çözümleri

### "Lint errors: @infor-lime/no-ajax"
```
❌ SORUN: fetch() kullanıldı
✅ ÇÖZÜM: 
  - Seçenek A: ION API kullan
  - Seçenek B: External widget yap
```

### "Widget directory must match widgetId"
```
❌ SORUN: Klasör adı ≠ Widget ID
✅ ÇÖZÜM: mv old-name tenant.company.widget
```

### "Failed to fetch" (External Widget)
```
❌ SORUN: HTTP/HTTPS mixed content
✅ ÇÖZÜM: const API_URL = 'https://...'  (HTTPS zorunlu)
```

### "manifest validation failed"
```
❌ SORUN: JSON syntax veya encoding
✅ ÇÖZÜM:
  - JSON validate: node -e "JSON.parse(require('fs').readFileSync('widget.manifest'))"
  - Encoding: UTF-8 (BOM'suz) kaydet
```

### "EnabledUnsignedTenantWidgets disabled"
```
❌ SORUN: Tenant widget upload kapalı
✅ ÇÖZÜM: Infor Support'a ticket aç
```

### "Buton veya Element Görünmüyor"
```
❌ SORUN: CSS class Ming.le tarafından override ediliyor
✅ ÇÖZÜM: CSS class yerine inline style kullan!

// ❌ YANLIŞ
<button class="btn-save">Kaydet</button>
<style>.btn-save { background: blue; }</style>

// ✅ DOĞRU
<button style="background: blue; padding: 10px; width: 100%;">Kaydet</button>
```

### "Widget Güncelleme Gelmiyor"
```
❌ SORUN: Ming.le cache + Browser cache
✅ ÇÖZÜM: Her test için farklı Widget ID kullan!

// Test sırasında
tenant.mywidget.v1
tenant.mywidget.v2
tenant.mywidget.final

// Production'da
- Eski widget'ı sil
- Yeni widget'ı yükle
- Hard refresh (Ctrl+F5)
```

### "Drillback / PLM'e Link"
```
❌ SORUN: window.open → yeni sekme → oturum yok → 403/auth hatası
❌ SORUN: window.location → Lint hatası (no-restricted-properties)
❌ SORUN: <a href="..."> → Full page reload → oturum kaybolur
❌ SORUN: widgetContext.publish() → TS2339 derleme hatası

✅ ÇÖZÜM: infor.companyon.client.sendPrepareDrillbackMessage(url)
→ Ming.le SPA içinde router üzerinden geçiş yapar
→ Oturum korunur, lint hatası vermez

// Drillback URL formatı
const url = `?LogicalId=lid://infor.fashionplm.fplm&module=styles&moduleId=${styleId}`;
infor.companyon.client.sendPrepareDrillbackMessage(url);

// ÖNEMLI: "infor" namespace global declare, import gerekmez!
// Tanım: node_modules/lime/infor.d.ts
```

### "Buton Tıklanamıyor (dynamik HTML)"
```
❌ SORUN: jQuery event binding, dinamik HTML'e eklenen elemanlarda çalışmaz
  $container.html(html);
  $container.find('#btn').on('click', handler); // Bazen kaybolur!

✅ ÇÖZÜM: Event delegation — constructor'da bir kez bağla
  this.widgetContext.getElement().on('click', '#btn', handler);
  // HTML her değişse de event yakalanır

✅ CSS garantisi için butona ekle:
  style="cursor: pointer; pointer-events: all; position: relative; z-index: 10;"
```

---

## 🔧 Komutlar

### Packaging
```bash
# Tenant widget olarak paketle (Cloud için)
node homepages pack --widget "Widgets/tenant.mywidget" --asTenant

# Standart widget (On-premise için)
node homepages pack --widget "Widgets/infor.mywidget"

# Çoklu widget
node homepages pack --widgets "widget1,widget2" --asTenant

# Custom output path
node homepages pack --widget "Widgets/tenant.mywidget" --asTenant --outputPath "C:\Builds"

# Debug mode
node homepages pack --widget "Widgets/tenant.mywidget" --asTenant --trace --clearTemp=false
```

### Local Development
```bash
cd Infor_WidgetSDK_3.36.1/Samples

# Dependencies install
npm install

# Start dev server
npm start
# veya
node server

# Browser'da aç
http://localhost:8080
```

### Git & Deploy
```bash
# Git commit
git add .
git commit -m "Add widget"
git push origin main

# Heroku deploy (auto-deploy varsa otomatik)
# Manuel deploy:
git push heroku main
```

---

## 📐 Widget ID Kuralları

### ✅ Doğru
```
tenant.company.widget
tenant.ipekyol.range.banner
tenant.myapp.sales.dashboard
```

### ❌ Yanlış
```
MyWidget                   ❌ tenant. prefix yok
tenant.MyWidget            ❌ uppercase
tenant_my_widget           ❌ underscore
tenant.my-widget           ❌ dash
company.widget             ❌ tenant. ile başlamıyor (cloud için)
```

---

## 🎨 Styling Best Practices

### CSS Reset
```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
```

### Infor Colors
```css
/* Primary */
--infor-blue: #1D7FF0;
--infor-blue-hover: #1565c0;

/* Status */
--success: #28a745;
--warning: #ffc107;
--error: #dc3545;
--info: #17a2b8;

/* Neutrals */
--dark: #2c3e50;
--gray: #6c757d;
--light-gray: #e1e4e8;
--background: #f8f9fa;
```

### Responsive
```css
@media (max-width: 768px) {
  .container { padding: 8px; }
  .table { font-size: 12px; }
}
```

---

## 🔐 Güvenlik

### API Keys
```javascript
// ❌ YANLIŞ
const API_KEY = "hardcoded-key";

// ✅ DOĞRU (Backend)
const API_KEY = process.env.API_KEY;
```

### CORS (Backend)
```javascript
const cors = require('cors');
app.use(cors({
  origin: 'https://*.inforcloudsuite.com',
  credentials: true
}));
```

### HTTPS Only
```javascript
// ✅ Her zaman HTTPS
const API_URL = 'https://api.example.com';
```

---

## 📊 Performance

### Caching
```javascript
let cache = { data: null, timestamp: 0 };
const CACHE_TTL = 5 * 60 * 1000; // 5 min

async function getData() {
  const now = Date.now();
  if (cache.data && (now - cache.timestamp) < CACHE_TTL) {
    return cache.data;
  }
  cache.data = await fetch(API_URL).then(r => r.json());
  cache.timestamp = now;
  return cache.data;
}
```

### Debounce
```javascript
function debounce(func, wait) {
  let timeout;
  return function(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

input.addEventListener('input', debounce(() => {
  search(input.value);
}, 300));
```

---

## 🧪 Testing Checklist

- [ ] Widget Ming.le'da görünüyor
- [ ] Status: Active
- [ ] Dashboard'a eklenebiliyor
- [ ] Veriler doğru yükleniyor
- [ ] HTTPS çalışıyor
- [ ] Error handling var
- [ ] Loading state var
- [ ] Empty state var
- [ ] Auto-refresh çalışıyor
- [ ] Responsive
- [ ] Chrome test edildi
- [ ] Edge test edildi
- [ ] Firefox test edildi

---

## 📱 Ming.le URL Parametreleri

External widget'ta Ming.le bilgilerine erişim:

```javascript
// URL: https://your-app.com/widget.html?inforCurrentLanguage=en-US&...

const params = new URLSearchParams(window.location.search);
const language = params.get('inforCurrentLanguage'); // en-US
const locale = params.get('inforCurrentLocale');     // en-US
const theme = params.get('inforThemeName');           // Light/Dark
const timezone = params.get('inforTimeZone');         // UTC+03:00
```

---

## 🔗 Useful Links

- **SDK Download:** https://docs.infor.com/
- **Community:** https://community.infor.com/ux/f/infor-homepages
- **Support:** https://support.infor.com
- **GitHub:** https://github.com/infor-cloud

---

## 📞 Destek Şablonu

### Infor Support Ticket
```
Subject: [Cloud] Enable Tenant Widget Upload

Environment: Cloud Multi-Tenant
Tenant: [TENANT_NAME]
User: [USER_EMAIL]

Request:
Please enable "EnabledUnsignedTenantWidgets" setting for 
our tenant to allow custom widget development and testing.

SDK Version: 3.36.1
Widget ID: tenant.[company].[widgetname]

Thank you.
```

---

## ✅ Deployment Checklist

### Pre-deployment
- [ ] Widget ID correct format
- [ ] Folder name = Widget ID
- [ ] Manifest JSON valid
- [ ] UTF-8 encoding (no BOM)
- [ ] No subdirectories in ZIP
- [ ] Icons included (optional)
- [ ] Tested locally

### Deployment
- [ ] Packaged with `--asTenant`
- [ ] ZIP created successfully
- [ ] Uploaded to Tenant Widgets
- [ ] Widget ID entered correctly
- [ ] Validation passed

### Post-deployment
- [ ] Widget visible in list
- [ ] Status: Active
- [ ] Added to dashboard
- [ ] Data loads correctly
- [ ] No console errors
- [ ] Tested in production

---

**Yazdır ve masada tut! 📌**

**Son Güncelleme:** 2026-03-13  
**Versiyon:** 2.0 — Drillback (sendPrepareDrillbackMessage), event delegation, OData filter notları eklendi
