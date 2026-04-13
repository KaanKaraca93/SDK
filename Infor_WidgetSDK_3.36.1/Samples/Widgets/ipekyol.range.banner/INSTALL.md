# 📦 Ipekyol Range Banner Widget - Kurulum Kılavuzu

## Native Infor Homepages Widget (SDK Gerektirmez)

### 🎯 Widget Paket İçeriği

```
ipekyol-range-banner/
├── manifest.json    # Widget tanımı
├── widget.js        # Widget kodu (Vanilla JavaScript)
├── icon.svg         # Widget ikonu
└── README.md        # Dokümantasyon
```

---

## 📥 Kurulum Adımları

### Adım 1: Widget Paketini Hazırla

**Windows (PowerShell):**

```powershell
# Widget klasörüne git
cd C:\Users\kaank\Downloads\InforSDK

# ZIP oluştur (Windows 10+)
Compress-Archive -Path ipekyol-range-banner -DestinationPath ipekyol-range-banner.zip -Force
```

**veya Manuel:**
- `ipekyol-range-banner` klasörüne sağ tıklayın
- "Sıkıştırılmış (zip) klasöre gönder" seçin

---

### Adım 2: Infor Ming.le'ye Yükle

1. **Infor Ming.le Admin Paneline Git:**
   - Ming.le > **☰ Menu** > **Administration**

2. **Widget Management:**
   - **Homepages** bölümü
   - **Widget Management** tıklayın

3. **Upload Widget:**
   - **Upload** veya **Import** butonuna tıklayın
   - `ipekyol-range-banner.zip` dosyasını seçin
   - **Upload** yapın

4. **Aktivasyon:**
   - Widget listesinde **"Range Banner Widget"** görünecek
   - Status: **Active** olarak işaretleyin

---

### Adım 3: Dashboard'a Ekle

1. **Dashboard'a Git:**
   - Ming.le ana sayfası
   - İstediğiniz dashboard'u açın

2. **Widget Ekle:**
   - **+ Add Widget** butonuna tıklayın
   - **"Range Banner Widget"** arayın ve seçin

3. **Konfigürasyon (Opsiyonel):**
   - Widget settings'ten **API URL** değiştirebilirsiniz
   - Varsayılan: `https://rangecount-652fcc1f20d9.herokuapp.com/api/banner`

4. **Kaydet:**
   - Widget dashboard'a eklenecek
   - Veriler otomatik yüklenecek

---

## ⚙️ Widget Settings (Ayarlar)

Widget'ı dashboard'a ekledikten sonra:

1. Widget'ın **⋮** (üç nokta) menüsüne tıklayın
2. **Settings** veya **Configure** seçin
3. API URL'i değiştirin:

```json
{
  "apiUrl": "https://your-api-url.com/api/banner"
}
```

---

## 🔧 Troubleshooting

### Widget Görünmüyor
- **Çözüm:** Admin panelinde widget'ın **Active** olduğundan emin olun
- Browser cache'i temizleyin (Ctrl+Shift+Del)

### API Hatası
- **Çözüm:** API URL'in doğru olduğundan emin olun
- Network tab'de (F12) response'u kontrol edin
- CORS ayarlarını kontrol edin

### Data Yüklenmiyor
- **Çözüm:** API response formatını kontrol edin:
  ```json
  {
    "success": true,
    "data": {
      "urunKategorisi": { ... },
      "tema": { ... }
    }
  }
  ```

### Browser Uyumluluk
- **Desteklenen:** Chrome 90+, Edge 90+, Firefox 88+
- **Fetch API** ve **ES5** kullanılır (eski tarayıcı desteği)

---

## 🔄 Güncelleme

Widget'ı güncellemek için:

1. Yeni versiyonu hazırlayın
2. `manifest.json` dosyasında **version** numarasını artırın
3. Yeni ZIP oluşturun
4. Ming.le Admin > Widget Management
5. **Upload New Version** ile yükleyin

---

## 📊 Widget Özellikleri

- ✅ Otomatik 30 saniye refresh
- ✅ Modern gradient tasarım
- ✅ Progress bar animasyonları
- ✅ Responsive (mobil uyumlu)
- ✅ Hata yönetimi
- ✅ Türkçe format desteği

---

## 🆘 Destek

Sorun yaşarsanız:
1. Browser console'u kontrol edin (F12)
2. Network tab'de API çağrılarını kontrol edin
3. Widget settings'te API URL'i doğrulayın

---

## 📝 Notlar

- **SDK Gerekmez:** Bu widget standalone JavaScript kullanır
- **Dependencies Yok:** Vanilla JS, harici kütüphane yok
- **Performans:** Hafif ve hızlı (~5KB)
- **Güvenlik:** HTTPS zorunlu, CORS gerekli
