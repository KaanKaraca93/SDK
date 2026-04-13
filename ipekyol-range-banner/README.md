# Ipekyol Range Banner Widget

Infor Ming.le (Homepages) için custom widget - Range tamamlanma durumunu gösterir.

## 📋 Özellikler

- ✅ Ürün Kategorisi ve Tema bazlı tamamlanma oranları
- ✅ Otomatik 30 saniyede bir güncelleme
- ✅ Responsive tasarım
- ✅ Modern gradient kartlar
- ✅ Progress bar gösterimi

## 🛠️ Widget SDK ile Kullanım

### Gereksinimler

- Node.js >= 14.0
- Infor Homepages Widget SDK
- TypeScript

### Kurulum

Bu widget klasörünü Infor Widget SDK'nın Samples/Widgets dizinine kopyalayın.

### Build

```bash
# SDK ana dizininde
npm install
npm run build
```

### Test

```bash
# Geliştirme sunucusu
npm start

# Tarayıcıda: http://localhost:8080
```

`index.html` dosyasını düzenleyin:

```html
<lm-page-container [devWidget]="'ipekyol.range.banner'"></lm-page-container>
```

### Deploy

1. Widget'ı build edin
2. Oluşan dosyaları zip'leyin
3. Infor Ming.le > Administration > Widget Management
4. Upload widget
5. Dashboard'a widget ekleyin

## ⚙️ Konfigürasyon

Widget settings:

```json
{
  "apiUrl": "https://rangecount-652fcc1f20d9.herokuapp.com/api/banner"
}
```

## 📊 API Response Formatı

```json
{
  "success": true,
  "data": {
    "urunKategorisi": {
      "toplamPOpt": 1234,
      "toplamGOpt": 890,
      "fark": 344,
      "tamamlanmaOrani": "72%"
    },
    "tema": {
      "toplamPOpt": 567,
      "toplamGOpt": 445,
      "fark": 122,
      "tamamlanmaOrani": "78%"
    }
  }
}
```

## 📚 Referanslar

- [Infor Homepages Widget SDK](https://docs.infor.com/homepages/)
- [Widget SDK Migration Guide](../MigrationGuide.650857878.pdf)

## 🎨 Özelleştirme

CSS değişiklikleri için `widget.ts` dosyasındaki `<style>` bölümünü düzenleyin.

## 📝 Notlar

- Framework: jQuery
- TypeScript ile yazılmıştır
- Otomatik refresh: 30 saniye
- Widget dispose edildiğinde interval temizlenir
