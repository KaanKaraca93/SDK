# Excel Tabanlı Bulk İşlem Widget'ı — Teknik Rehber & Mimari Risk Analizi

> **Versiyon:** 1.0  
> **Tarih:** 2026-03-23  
> **Bağlam:** POC olarak başlayan `tenant.ipekyol.excel.styleid` widget'ının geliştirilme sürecinde edinilen tecrübeler  
> **Amaç:** Mimari kararlar alınırken bu risklerin değerlendirilebilmesi

---

## 1. Ne Yapıldı (POC Özeti)

```
Excel Upload (xlsx) 
    → Browser'da parse (native API'ler)
    → StyleId listesi çıkar
    → Her StyleId için ION API çağrısı (sıralı, 300ms aralıklı)
    → Sonuçları tabloda göster
```

Widget ID: `tenant.ipekyol.excel.styleid`  
Framework: Inline jQuery widget (TypeScript)  
Hedef ortam: Infor Ming.le Cloud, FashionPLM OData2 API

---

## 2. Build Süreci — Kritik Dersler

### 2.1 Paketleme Komutu

```bash
# ❌ YANLIŞ — Elle zip oluşturmak
Compress-Archive -Path widget.js, widget.manifest -DestinationPath widget.zip

# ✅ DOĞRU — SDK'nın kendi pack komutu
cd Infor_WidgetSDK_3.36.1/Samples
node homepages.js pack --widget "Widgets/tenant.ipekyol.excel.styleid" --asTenant
```

`--asTenant` flag olmadan upload'da **"Author is missing"** hatası alınır.  
Bu komut otomatik olarak manifest'e `author` ve `displayVersion` ekler.

---

### 2.2 Dış Kütüphane Kullanımı — SheetJS Sorunu ve Çözüm Yolu

**Sorun 1: CDN yasak**  
Ming.le, CSP (Content Security Policy) nedeniyle CDN bağlantılarını engeller.

```typescript
// ❌ YANLIŞ — Runtime CDN yüklemesi
const script = document.createElement("script");
script.src = "https://cdnjs.cloudflare.com/libs/xlsx/0.18.5/xlsx.full.min.js";
// → Hata: SheetJS yüklenemedi
```

**Sorun 2: npm paketi → Lint hatası**  
`import * as XLSX from "xlsx"` yapılıp bundle edildiğinde, SheetJS'in kendi kodundaki `no-throw-literal`, `no-console` ihlalleri Ming.le'nın lint kontrolünden geçmez.

```
Lint errors:
  no-throw-literal [169, 45]
  no-console [2171, 16]
  ...
```

**Çözüm: Native browser API'leri ile sıfır-dependency xlsx parser**

```typescript
// ✅ DOĞRU — Hiçbir dış kütüphane yok
// xlsx = ZIP + XML formatı
// DecompressionStream  → ZIP entry'yi DEFLATE ile açar (native browser API)
// DOMParser            → XML'i parse eder (native browser API)
// FileReader           → Dosyayı ArrayBuffer olarak okur (native browser API)
```

Minimal xlsx parser şeması:
```
xlsx dosyası (ArrayBuffer)
    ↓ ZIP central directory oku (byte parsing)
    ↓ xl/worksheets/sheet1.xml bul
    ↓ DecompressionStream('deflate-raw') ile aç
    ↓ DOMParser ile XML parse et
    ↓ <row> → <c r="A*"> → <v> değerlerini çıkar
    → StyleId listesi []
```

> ⚠️ **DecompressionStream** IE/eski Edge'de desteklenmez. Hedef ortamda Chromium tabanlı browser olduğu için sorun değil.

---

### 2.3 Rollup — npm Paketi Bundle Etme

SDK'nın `homepages.js` rollup konfigürasyonu varsayılan olarak sadece TypeScript plugin içerir. Harici npm paketleri bundle etmek için `node-resolve` ve `commonjs` plugin'leri gerekir:

```javascript
// homepages.js içine eklendi (SDK'nın yerel kopyasına)
const plugin_node_resolve_1 = require("@rollup/plugin-node-resolve");
const plugin_commonjs_1 = require("@rollup/plugin-commonjs");

// rollup çağrısında:
plugins: [
    plugin_node_resolve_1.default({ browser: true, preferBuiltins: false }),
    plugin_commonjs_1.default(),
    plugin_typescript_1.default(typescriptOptions)
]
```

Ancak bu yol SheetJS'in lint sorunlarını çözmez — bu nedenle native parser yaklaşımı tercih edildi.

---

### 2.4 Ming.le Lint Kuralları

Ming.le upload'da bundled `.js` dosyasını **kendi lint kurallarıyla** tarıyor.  
Yerel `.eslintrc` sadece `*.ts` dosyaları için geçerli, bundled output için değil.

Kesinlikle yasak olan yapılar:

| Kural | Açıklama | Geçici Çözüm |
|-------|----------|--------------|
| `no-throw-literal` | `throw "string"` veya `throw 0` gibi | `throw new Error("mesaj")` kullan |
| `no-console` | `console.log/warn/error` | `Log.debug/error` (lime import) kullan |
| `no-constant-condition` | `while(true)` | `let running = true; while(running)` |
| `lime/no-ajax` | `fetch()`, `axios`, `XMLHttpRequest` | Sadece `executeIonApiAsync()` |
| `lime/no-window-location` | `window.location.*` | `infor.companyon.client.sendPrepareDrillbackMessage()` |

> **Kritik:** Bu kurallar bundle'a dahil olan **tüm kodlara** uygulanır — kütüphaneler dahil.  
> Bu nedenle dış npm paketi bundle etmekten kaçınılmalı, ya native API ya da lint-temiz kütüphaneler kullanılmalıdır.

---

## 3. Mimari Risk Analizi — Browser'dan Bulk API İşlemi

Bu bölüm, Excel'den veri okuyup **toplu kayıt oluşturma/güncelleme** senaryosu için mimari kararları desteklemek amacıyla yazılmıştır.

### 3.1 Senaryo

```
1000 satır x 20 sütun Excel
    → Her satır = 1 ürün (payload)
    → FashionPLM'de ürün oluştur/güncelle
    → Browser tabanlı inline widget üzerinden
```

---

### 3.2 Risk Envanteri

#### 🔴 Risk 1: İşlem Yarıda Kesilmesi (Kritik)

**Neden:** Browser tab'ı kapatılırsa, Ming.le içinde başka sayfaya gidilirse veya oturum zaman aşımına uğrarsa JavaScript execution durur.

**Etki:**
- 1000 kayıttan 600'ü oluşturulmuş, 400'ü oluşturulmamış olabilir
- Hangi kayıtların işlendiği bilgisi kaybolur
- Partial state → veri tutarsızlığı

**Çözüm Önerileri:**
- İşlem state'ini `localStorage`'a yaz (her satır sonrası güncelle)
- Widget yeniden açıldığında "kaldığın yerden devam et?" seçeneği sun
- Ya da backend/ION Bus'a taşı (aşağıda)

---

#### 🔴 Risk 2: ION API Session Timeout (Kritik)

**Neden:** 1000 sıralı istek ~10-15 dakika sürer. Ming.le OAuth token süresi bu esnada dolabilir.

**Etki:** Token expire olunca tüm istekler 401 döner, işlem tamamen durur.

**Çözüm Önerileri:**
- Token yenileme mekanizması ekle (Ming.le SDK'sı bunu destekliyor mu araştırılmalı)
- Batch endpoint varsa tek seferde gönder (token tek seferde kullanılır)
- İşlem süresini kısa tut (paralel gruplar, batch API)

---

#### 🟠 Risk 3: ION API Rate Limiting (Orta-Yüksek)

**Neden:** Infor Cloud API'lerinde rate limit var. Kesin değer bilinmiyor.

**Etki:** Paralel istekler throttle veya 429 hatası alabilir. Sıralı 300ms aralıklı gönderimde risk daha az ama yüksek hacimde de tetiklenebilir.

**Mevcut Durum:** 300ms aralıklı sıralı gönderim → ~3 istek/saniye → genellikle güvenli  
**Paralel 5'li gruplar:** ~15 istek/saniye → risk bölgesi

**Çözüm Önerileri:**
- Rate limit değerini Infor destek dokümantasyonundan öğren
- Retry mekanizması ekle (429 alınınca exponential backoff)
- Batch endpoint kullan

---

#### 🟠 Risk 4: Rollback / Hata Yönetimi Yok (Orta)

**Neden:** Her API çağrısı bağımsız. 600. kayıt başarıyla oluşturulup 601. hata alırsa geri alma mekanizması yok.

**Etki:** Veri tutarsızlığı. Hangi kayıtların oluşturulduğu belirsiz olabilir.

**Çözüm Önerileri:**
- Her satır için başarı/hata durumunu arayüzde göster (mevcut POC bunu yapıyor)
- Hatalı satırları "Tekrar Dene" ile yeniden işleyebilir hale getir
- İdempotent API design: Aynı kayıt iki kez gönderilse de sorun olmayacak şekilde (duplicate kontrolü API tarafında)

---

#### 🟡 Risk 5: Performans ve UX (Düşük-Orta)

**Neden:** Uzun süren işlem sırasında kullanıcı başka şey yapamaz (veya yanlışlıkla sayfayı kapatır).

**Süre Tahmini:**

| Satır | Sıralı 300ms | Paralel 5'li |
|-------|--------------|--------------|
| 100   | ~30 sn       | ~8 sn        |
| 300   | ~1.5 dk      | ~22 sn       |
| 500   | ~2.5 dk      | ~38 sn       |
| 1000  | ~5 dk        | ~1.5 dk      |

**Çözüm Önerileri:**
- Progress bar + kalan süre tahmini göster
- "İşlem devam ediyor, sayfayı kapatmayın" uyarısı
- `beforeunload` event ile kapatma uyarısı

---

#### 🟢 Risk 6: Excel Parse — Browser Memory (Düşük)

**Neden:** xlsx dosyası ArrayBuffer olarak belleğe yüklenir, ZIP açılır, XML parse edilir.

**Etki:** 1000 satır x 20 sütun xlsx ~1-5 MB. Modern browser'da sorunsuz.

**Sonuç:** Bu risk kabul edilebilir seviyelerde.

---

### 3.3 Mimari Karar Matrisi

```
                    ┌─────────────────────────────────────────────────────────┐
                    │           SENARYO: Bulk ürün oluşturma/güncelleme       │
                    └─────────────────────────────────────────────────────────┘
                                              │
              ┌───────────────────────────────┴───────────────────────────────┐
              │                                                               │
    ┌─────────▼──────────┐                                        ┌──────────▼──────────┐
    │  FashionPLM'de     │                                        │  FashionPLM'de      │
    │  Batch API VAR mı? │                                        │  Batch API YOK      │
    └─────────┬──────────┘                                        └──────────┬──────────┘
              │ EVET                                                          │
              │                                              ┌────────────────┴──────────────────┐
    ┌─────────▼──────────┐                                  │                                   │
    │  Browser Widget    │                       ┌──────────▼──────────┐             ┌──────────▼──────────┐
    │  Excel parse et    │                       │  100-200 kayıt       │             │  500+ kayıt          │
    │  Tek API çağrısı   │                       │  Browser Widget OK   │             │  Backend Gerekli    │
    │  ✅ En temiz       │                       │  Resume + retry ekle │             │  ION Job / Servis   │
    └────────────────────┘                       └──────────────────────┘             └─────────────────────┘
```

---

### 3.4 Önerilen Production Mimarisi (500+ Kayıt)

```
┌─────────────────────────────────────────────────────────────┐
│                    Ming.le Widget                            │
│  1. Excel yükle + parse                                      │
│  2. Önizleme göster (kaç satır, örnek veri)                 │
│  3. "İşlemi Başlat" butonu                                  │
│  4. Payload'ları oluştur → Backend'e POST et (tek istek)    │
│  5. Job ID al → polling ile ilerlemeyi takip et             │
└───────────────────────────────┬─────────────────────────────┘
                                │ HTTPS POST /api/bulk-create
                                │ { rows: [...1000 satır...] }
                                ▼
┌─────────────────────────────────────────────────────────────┐
│              Backend Servis (Node.js / .NET / Python)        │
│  - Kuyruğa al (BullMQ, Hangfire, Celery, vb.)              │
│  - ION token'ını server-side yönet (refresh dahil)          │
│  - Rate limit kontrolü                                       │
│  - Her kayıt için FashionPLM API çağrısı                    │
│  - Başarı/hata logla                                         │
│  - Job status endpoint sun: GET /api/job/{id}               │
└───────────────────────────────┬─────────────────────────────┘
                                │ OData2 API calls
                                ▼
┌─────────────────────────────────────────────────────────────┐
│                    FashionPLM API                            │
└─────────────────────────────────────────────────────────────┘
```

---

### 3.5 Batch API Araştırma Noktaları (FashionPLM)

Üretim mimarisine geçmeden önce şunlar araştırılmalı:

- [ ] `POST /FASHIONPLM/odata2/api/odata2/$batch` endpoint'i var mı?
- [ ] Varsa kaç kayıt kabul ediyor? (genellikle 20-100 arası sınırlı)
- [ ] ION API üzerinden batch nasıl gönderilir? (`Content-Type: multipart/mixed`)
- [ ] Rate limit değeri nedir? (Infor destek / Community)
- [ ] FashionPLM'de "bulk import" özelliği var mı? (ION BOD üzerinden)

---

## 4. Sonraki Adımlar için Kod Referansları

### 4.1 Mevcut POC Widget (tenant.ipekyol.excel.styleid)

```
Konum: Infor_WidgetSDK_3.36.1/Samples/Widgets/tenant.ipekyol.excel.styleid/
Dosyalar:
  widget.ts       → Ana kaynak kod
  widget.manifest → Widget tanımı
  widget.js       → Derlenmiş output (tsc)
```

**Mevcut özellikler:**
- ✅ xlsx dosyası parse (ZIP + XML, native browser API)
- ✅ CSV dosyası parse
- ✅ Drag & drop dosya yükleme
- ✅ Sıralı API sorguları (300ms aralıklı)
- ✅ Satır bazlı durum takibi (Bekliyor / Sorgulanıyor / Tamamlandı / Hata)
- ✅ Canlı progress gösterimi

**Eksik (production için gerekli):**
- ❌ Resume mekanizması (localStorage ile)
- ❌ Retry (hatalı satırlar için)
- ❌ Session timeout yönetimi
- ❌ `beforeunload` uyarısı
- ❌ Paralel istek gruplama
- ❌ Yazma (POST/PATCH) API'leri (şu an sadece GET/okuma)

---

### 4.2 xlsx Parse Mantığı (Referans)

```typescript
// Sıfır dependency xlsx parser — native browser API'leri
private async extractIdsFromXlsx(buffer: ArrayBuffer): Promise<number[]> {
    // 1. ZIP Central Directory'yi byte-level oku
    // 2. xl/worksheets/sheet1.xml'i bul
    // 3. DecompressionStream('deflate-raw') ile DEFLATE aç
    // 4. DOMParser ile XML parse et
    // 5. <c r="A*"> hücrelerinden <v> değerlerini çıkar
}
```

Bu pattern, farklı sütunlar için de genişletilebilir (A, B, C... sütunları için ref regex'i güncelle).

---

### 4.3 Çoklu Sütun Okuma için Güncelleme

Mevcut kod sadece A kolonunu okuyor. Tüm sütunları okumak için:

```typescript
// Mevcut (sadece A kolonu):
if (/^A\d+$/.test(ref)) { aCell = c; }

// Genişletilmiş (tüm kolonlar, satır bazlı veri toplama):
private parseSheetRows(xml: string, sharedStrings: string[]): Record<string, string>[][] {
    const doc = new DOMParser().parseFromString(xml, 'text/xml');
    const rows = doc.querySelectorAll('row');
    const result: Record<string, string>[][] = [];
    
    rows.forEach(row => {
        const rowData: Record<string, string> = {};
        row.querySelectorAll('c').forEach(cell => {
            const ref = cell.getAttribute('r') || '';
            const col = ref.replace(/\d+/, ''); // "A", "B", "AB" gibi
            const vEl = cell.querySelector('v');
            const type = cell.getAttribute('t');
            let val = vEl?.textContent?.trim() || '';
            if (type === 's') { val = sharedStrings[parseInt(val)] || ''; }
            rowData[col] = val;
        });
        result.push([rowData]);
    });
    
    return result;
}
```

---

## 5. Özet Tablo

| Konu | POC Durumu | Production Gereksinimi |
|------|-----------|----------------------|
| Excel parse | ✅ Native API, çalışıyor | Aynı pattern, sütun sayısı artırılır |
| CSV parse | ✅ Çalışıyor | — |
| API okuma (GET) | ✅ Çalışıyor | — |
| API yazma (POST/PATCH) | ❌ Yok | Eklenmeli |
| Resume (kaldığın yerden devam) | ❌ Yok | localStorage ile eklenmeli |
| Retry mekanizması | ❌ Yok | Hatalı satırlar için eklenmeli |
| Session timeout yönetimi | ❌ Yok | Token yenileme veya batch endpoint |
| Rate limit koruması | ⚠️ Kısmi (300ms aralık) | Retry + exponential backoff |
| 100 kayıt altı kullanım | ✅ Browser widget yeterli | — |
| 500+ kayıt production | ❌ Browser widget riskli | Backend servis + kuyruk sistemi |
| beforeunload uyarısı | ❌ Yok | Eklenmeli |
| Batch API (FashionPLM) | ❓ Araştırılmadı | Varsa tüm riskler ortadan kalkar |

---

**Son Güncelleme:** 2026-03-23  
**Yazar:** AI Assistant (Cursor IDE)  
**Widget Versiyonu:** tenant.ipekyol.excel.styleid v1.0.0
