# İpekyol / Flormar — Infor Ming.le Widget SDK

Bu repo, Infor Ming.le Cloud üzerinde çalışan custom widget'ların kaynak kodlarını ve geliştirme dokümantasyonunu içerir.

## 📁 Klasör Yapısı

```
InforSDK/
│
├── 📂 Infor_WidgetSDK_3.36.1/Samples/Widgets/
│   │
│   ├── tenant.ipekyol.excel.styleid/      ← Excel'den StyleId okuyup PLM'den sorgular (POC)
│   ├── tenant.ipekyol.style.search/       ← StyleCode ile stil arama + PLM drillback
│   ├── tenant.ipekyol.style.colorways/    ← Seçili stil için colorway listesi
│   ├── tenant.ipekyol.costing.calculator/ ← Maliyet hesaplama widget'ı
│   ├── tenant.ipekyol.price.updater/      ← Fiyat güncelleme (PATCH API)
│   ├── tenant.ipekyol.markup.tool/        ← Markup hesaplama
│   ├── tenant.ipekyol.similar.products/   ← Benzer ürünler
│   ├── tenant.ipekyol.trim.barcode/       ← Trim barkod
│   ├── tenant.flormar.costing.summary/    ← Flormar maliyet özeti
│   ├── tenant.flormar.create.quick.project/    ← Hızlı proje oluşturma
│   └── ipekyol.range.banner/              ← Range tamamlanma banner'ı
│
├── 📂 Infor_WidgetSDK_3.36.1/Samples/Builds/
│   └── *.zip                              ← Ming.le'ya upload edilebilir paketler
│
├── 📄 DEPLOYMENT_GUIDE.md                 ← Deploy süreci, lint kuralları, sık hatalar
├── 📄 BULK_EXCEL_WIDGET_GUIDE.md          ← Excel bulk işlem mimarisi + riskler ⭐
├── 📄 WIDGET_DEVELOPMENT_EXAMPLES.md      ← Kod örnekleri (CRUD, form, context API)
├── 📄 WIDGET_ILETISIM_DOKUMANI.md         ← Widget'lar arası iletişim (Pub/Sub)
├── 📄 QUICK_REFERENCE.md                  ← Hızlı referans
└── 📄 StyleId_List.xlsx                   ← Test verisi
```

## 🚀 Hızlı Başlangıç

### Kurulum
```bash
cd Infor_WidgetSDK_3.36.1/Samples
npm install
```

### Widget Build & Pack
```bash
# Derleme (sadece tek widget)
node_modules/.bin/tsc -p Widgets/tsconfig.excel.json

# Paketleme (Ming.le'ya upload için)
node homepages.js pack --widget "Widgets/WIDGET_ID" --asTenant
# Çıktı: Builds/WIDGET_ID-1.0.0.TARIH.zip
```

### Ming.le Upload
```
Ming.le → Administration → Homepages Administration → Tenant Widgets → Import
```

## 📚 Dokümantasyon Okuma Sırası

1. **`DEPLOYMENT_GUIDE.md`** — Genel mimari, deploy süreci, lint kuralları
2. **`WIDGET_DEVELOPMENT_EXAMPLES.md`** — Kod örnekleri ve pattern'lar
3. **`BULK_EXCEL_WIDGET_GUIDE.md`** — Excel tabanlı bulk işlem için risk analizi ⭐
4. **`WIDGET_ILETISIM_DOKUMANI.md`** — Widget'lar arası haberleşme

## ⚠️ Kritik Kurallar

| Kural | Detay |
|-------|-------|
| CSS | Inline widget'larda **inline style** zorunlu (Ming.le CSS override eder) |
| HTTP | `fetch()` yasak, sadece `executeIonApiAsync()` kullan |
| Logging | `console.log` yasak, `Log.debug/error` kullan |
| Pack | Mutlaka `--asTenant` ile paketle, elle zip oluşturma |
| Cache | Test için her seferinde yeni Widget ID kullan |

## 🔑 Ortam Bilgisi

- **Tenant:** HA286TFZ2VY8TRHK_TRN
- **PLM API Base:** `https://mingle-ionapi.eu1.inforcloudsuite.com/HA286TFZ2VY8TRHK_TRN/FASHIONPLM`
- **OData Path:** `/odata2/api/odata2/`
- **SDK Version:** 3.36.1
