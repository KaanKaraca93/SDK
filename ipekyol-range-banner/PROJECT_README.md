# İpekyol Range Banner Widget - Project Documentation

## 📋 Proje Özeti

**Widget Adı:** İpekyol Range Banner Widget  
**Widget ID:** `tenant.ipekyol.range.banner.external`  
**Tip:** External Widget (iframe)  
**Platform:** Infor Ming.le Cloud  
**Backend:** Heroku (Node.js/Express)  
**Versiyon:** 1.0.0  
**Tarih:** 2026-02-17  

---

## 🎯 Amaç

PLM'den gelen range tamamlanma verilerini Ming.le dashboard'unda görsel olarak göstermek:
- **Ürün Kategorisi** bazında progress
- **Tema** bazında progress
- Real-time güncelleme
- P Option / G Option karşılaştırması

---

## 🏗️ Mimari

```
┌─────────────────────────────────────────────┐
│           Ming.le Dashboard                  │
│  ┌────────────────────────────────────────┐ │
│  │  Range Banner Widget (iframe)          │ │
│  │  tenant.ipekyol.range.banner.external  │ │
│  │                                         │ │
│  │  HTTPS GET /widget.html                │ │
│  └────────────────┬───────────────────────┘ │
└───────────────────┼─────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────────┐
│  Heroku: rangecount-652fcc1f20d9.herokuapp  │
│  ┌────────────────────────────────────────┐ │
│  │  GET /widget.html                      │ │
│  │  - HTML + CSS + JS inline              │ │
│  │  - Calls /api/banner                   │ │
│  └────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────┐ │
│  │  GET /api/banner                       │ │
│  │  - Fetches from PLM                    │ │
│  │  - Returns JSON                        │ │
│  └────────────────┬───────────────────────┘ │
└───────────────────┼─────────────────────────┘
                    │
                    ▼
┌─────────────────────────────────────────────┐
│        Infor PLM API (OAuth2)                │
│  - Style data                                │
│  - Range data                                │
│  - Theme data                                │
└─────────────────────────────────────────────┘
```

---

## 📁 Dosya Yapısı

### Widget (Ming.le)
```
tenant.ipekyol.range.banner.external/
├── widget.manifest           # Widget metadata
└── (icon.svg - optional)
```

### Backend (Heroku)
```
IpekyolRangeSayac/
├── src/
│   ├── index.js              # Main Express app
│   │   └── GET /widget.html  # Widget HTML endpoint ⭐
│   │   └── GET /api/banner   # Data API
│   ├── routes/
│   │   └── banner.routes.js  # Banner API logic
│   └── services/
│       ├── plmRangeService.js
│       └── plmThemeService.js
├── package.json
├── Procfile
└── .env
```

---

## 🔧 Kurulum ve Deployment

### 1. Backend Deployment (Heroku)

```bash
cd C:\Users\kaank\Downloads\IpekyolRangeSayac

# Git commit
git add src/index.js
git commit -m "Add widget.html endpoint"

# Deploy to Heroku (auto-deploy varsa otomatik)
git push origin main

# Manuel deploy
git push heroku main
```

**Test:**
```
https://rangecount-652fcc1f20d9.herokuapp.com/widget.html
```

---

### 2. Widget Packaging

```bash
cd C:\Users\kaank\Downloads\InforSDK\Infor_WidgetSDK_3.36.1\Samples

# Paketle
node homepages pack \
  --widget "C:\Users\kaank\Downloads\InforSDK\tenant.ipekyol.range.banner.external" \
  --asTenant

# Output:
# Builds/tenant.ipekyol.range.banner.external-1.0.0.YYYYMMDD-HHMMSS.zip
```

---

### 3. Ming.le Upload

1. **Ming.le → Administration → Homepages Administration**
2. **Tenant Widgets → Import**
3. **Dosya seç:** `tenant.ipekyol.range.banner.external-*.zip`
4. **Widget ID:** `tenant.ipekyol.range.banner.external`
5. **OK**

**Sonuç:**
- Status: ✅ Active
- Validation: ✅ Successful

---

## 📊 API Endpoints

### Backend (Heroku)

#### GET /widget.html
**Açıklama:** Widget HTML sayfası (iframe içinde gösterilir)

**Response:** HTML page
```html
<!DOCTYPE html>
<html>
  <head>
    <style>/* ... */</style>
  </head>
  <body>
    <div id="widget">...</div>
    <script>
      fetch('/api/banner')...
    </script>
  </body>
</html>
```

---

#### GET /api/banner
**Açıklama:** Range tamamlanma verileri

**Response:**
```json
{
  "success": true,
  "data": {
    "urunKategorisi": {
      "toplamPOpt": 566,
      "toplamGOpt": 720,
      "fark": -154,
      "tamamlanmaOrani": "127%"
    },
    "tema": {
      "toplamPOpt": 482,
      "toplamGOpt": 494,
      "fark": -12,
      "tamamlanmaOrani": "102%"
    }
  }
}
```

**Backend Logic:**
```javascript
const [rangeData, themeData] = await Promise.all([
  plmRangeService.calculateRangeFromPLM(),
  plmThemeService.calculateThemeProgress()
]);

res.json({
  success: true,
  data: {
    urunKategorisi: rangeData,
    tema: themeData
  }
});
```

---

## 🎨 Widget Özellikleri

### UI Components
- **Header:** "📊 Range Tamamlanma Durumu"
- **Category Sections:**
  - Ürün Kategorisi
  - Tema
- **Each Section:**
  - Progress bar (yeşil: ≥100%, mavi: <100%)
  - P Option / G Option sayıları
  - Fark (pozitif: yeşil, negatif: kırmızı)
  - Tamamlanma oranı
- **Footer:** Son güncelleme zamanı

### Renkler
```css
--primary: #1D7FF0;      /* Mavi */
--success: #28a745;      /* Yeşil */
--danger: #dc3545;       /* Kırmızı */
--gray: #5c666f;         /* Koyu gri */
--light-gray: #f8f9fa;   /* Açık gri */
```

### Auto-refresh
```javascript
setInterval(loadData, 5 * 60 * 1000); // Her 5 dakikada
```

---

## 🐛 Karşılaşılan Sorunlar ve Çözümleri

### Sorun 1: "Lint errors: @infor-lime/no-ajax"

**Açıklama:**
İlk versiyonda inline widget (jQuery) kullanıldı ve `fetch()` API ile veri çekildi.

**Hata:**
```
Ajax, XHR, fetch and similar HTTP API:s should not be used.
Use the provided methods for communicating with ION API instead
```

**Çözüm:**
External widget'a geçiş yapıldı. External widget'larda `fetch()` kullanımı serbesttir.

---

### Sorun 2: "Failed to fetch" (Mixed Content)

**Açıklama:**
Widget HTTPS ile açıldı ama API çağrısı HTTP ile yapıldı.

**Hata:**
```
Request URL: http://rangecount-....herokuapp.com/api/banner
```

**Çözüm:**
API URL'sini HTTPS'e zorladık:
```javascript
// Önce
const API_URL = '${req.protocol}://${req.get('host')}/api/banner';

// Sonra
const API_URL = 'https://${req.get('host')}/api/banner';
```

---

### Sorun 3: Browser Cache

**Açıklama:**
Kod deploy oldu ama browser eski sayfayı göstermeye devam etti.

**Hata:**
```
heroku[router]: status=304 bytes=0
```

**Çözüm:**
Hard refresh (Ctrl+Shift+R) veya Incognito mode.

---

### Sorun 4: Widget ID / Klasör Adı Uyuşmazlığı

**Açıklama:**
Widget klasör adı `widgetId` ile aynı olmalı.

**Hata:**
```
Widget source code must be located in a folder with the same name 
as the widget id (tenant.ipekyol.range.banner.external)
```

**Çözüm:**
```bash
cd C:\Users\kaank\Downloads\InforSDK
mv ipekyol-range-banner-external tenant.ipekyol.range.banner.external
```

---

## ✅ Test Sonuçları

### Widget HTML (Standalone)
- ✅ Browser'da açılıyor
- ✅ API çağrısı başarılı
- ✅ Veriler doğru render ediliyor
- ✅ Progress bar'lar çalışıyor
- ✅ Auto-refresh çalışıyor
- ✅ Responsive

### Ming.le Integration
- ✅ Widget yüklemesi başarılı
- ✅ Status: Active
- ✅ Dashboard'a eklendi
- ✅ iframe içinde çalışıyor
- ✅ Veriler yükleniyor
- ✅ Görsel olarak doğru

### Browser Compatibility
- ✅ Chrome 120+
- ✅ Edge 120+
- ✅ Firefox 120+

---

## 📈 Gelecek Geliştirmeler

### Kısa Vadeli
- [ ] Click to detail (modal)
- [ ] Export to Excel
- [ ] Filter by season
- [ ] Customizable refresh interval (widget settings)

### Orta Vadeli
- [ ] Historical data chart
- [ ] Trend analysis
- [ ] Alert notifications (>100% veya <80%)
- [ ] Multiple season comparison

### Uzun Vadeli
- [ ] Multi-widget dashboard
- [ ] Data entry widget (form)
- [ ] CRUD operations for ranges
- [ ] Integration with other PLM modules

---

## 🔐 Güvenlik

### Credentials
```bash
# .env (Backend)
PLM_CLIENT_ID=xxx
PLM_CLIENT_SECRET=xxx
PLM_TOKEN_URL=https://...
PLM_API_URL=https://...
```

### HTTPS
- ✅ Widget: HTTPS (Ming.le serves via HTTPS)
- ✅ Backend: HTTPS (Heroku default)
- ✅ PLM API: HTTPS (Infor standard)

### CORS
```javascript
// Backend: CORS open (widget iframe'den çağırıyor)
// Daha güvenli: Origin kontrolü eklenebilir
app.use(cors({
  origin: 'https://*.inforcloudsuite.com'
}));
```

---

## 📞 İletişim ve Destek

**Proje Sahibi:** İpekyol IT Team  
**Geliştirici:** Kaan Karaca  
**Email:** kaan.karaca93@gmail.com  

**Infor Support:**
- Portal: https://support.infor.com
- Community: https://community.infor.com/ux/f/infor-homepages

---

## 📚 Referanslar

### Dokümantasyon
- [Deployment Guide](../DEPLOYMENT_GUIDE.md)
- [Development Examples](../WIDGET_DEVELOPMENT_EXAMPLES.md)
- [Quick Reference](../QUICK_REFERENCE.md)

### SDK
- **Location:** `C:\Users\kaank\Downloads\InforSDK\Infor_WidgetSDK_3.36.1`
- **Version:** 3.36.1
- **Framework:** 12.0.67

### Git Repositories
- **Backend:** https://github.com/KaanKaraca93/RangeCount
- **Widget:** (Local files)

---

## 📊 Proje Timeline

| Tarih | Milestone |
|-------|-----------|
| 2026-02-17 08:00 | Proje başlangıcı |
| 2026-02-17 09:00 | Inline widget denendi (başarısız - lint error) |
| 2026-02-17 10:00 | External widget'a geçiş |
| 2026-02-17 11:00 | Heroku endpoint eklendi |
| 2026-02-17 11:30 | Mixed content sorunu çözüldü |
| 2026-02-17 12:00 | Widget başarıyla deploy edildi ✅ |

**Toplam Süre:** ~4 saat  
**Son Durum:** ✅ Production'da çalışıyor

---

## ✅ Deployment Checklist (Completed)

- [x] Backend API hazır ve çalışıyor
- [x] /widget.html endpoint eklendi
- [x] HTTPS zorunlu hale getirildi
- [x] Widget manifest oluşturuldu
- [x] --asTenant flag ile paketlendi
- [x] Ming.le'ya yüklendi
- [x] Validation başarılı
- [x] Dashboard'a eklendi
- [x] Test edildi
- [x] Dokümante edildi

---

## 🎓 Öğrenilen Dersler

### 1. Cloud != On-Premise
Cloud ortamında tenant widget olarak deploy gerekli (`--asTenant`).

### 2. Inline Widget Kısıtlamaları
Inline widget'ta `fetch()` yasak. ION API veya External widget gerekli.

### 3. External Widget Avantajları
- Tam özgürlük
- Herhangi bir API çağrılabilir
- Modern framework kullanılabilir

### 4. Mixed Content Sorunu
HTTPS sayfasından HTTP API çağrısı yapılamaz. Her zaman HTTPS gerekli.

### 5. Browser Cache
Deployment sonrası mutlaka hard refresh (Ctrl+Shift+R) veya incognito.

---

**🎉 Proje Başarıyla Tamamlandı!**

**Son Güncelleme:** 2026-02-17  
**Versiyon:** 1.0  
**Status:** ✅ Production
