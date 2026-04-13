// ============================================================
// tenant.ipekyol.similar.products
// Benzer Ürün Karşılaştırma Widget'ı
// BrandId + ProductSubSubCategoryId eşleşmesine göre ürünleri
// listeler, seçilen ürünle yan yana maliyet karşılaştırması yapar.
// Görsel galeri modalı üzerinden de seçim yapılabilir.
// ============================================================
import { IWidgetContext, IWidgetInstance, Log } from "lime";

// ─── Bilinen Extended Field GUID'leri ─────────────────────────
const G_ALIM_USD = 'daa197bf-717f-4374-9b0c-5a19b8cb2f3a'; // AlımFiyat_USD
const G_ALIM_TRY = '79cb5b20-3028-44d4-a85e-ed18c00af3c8'; // AlımFiyat_TRY
const G_COST1    = '7409ed42-9c49-4665-b6fe-fe59b19813c5'; // Cost1
const G_COST2    = 'fe0a5d4a-7a34-475a-a777-7a700c1576e4'; // Cost2
const G_COST3    = '87a09361-310b-47ea-b87f-375ef843a5ee'; // Cost3 (Kumaş Birim Fiyatı)
const G_COST12   = 'fecb3018-180f-4b18-9858-95bc91d49dbc'; // Cost12
const KDV        = 0.1;

// ─── Veri Tipleri ─────────────────────────────────────────────
interface StyleSummary {
    styleId:   number;
    styleCode: string;
    seasonId:  number;
    psf:       number;   // RetailPrice / MarketField3
    cost1:     number;   // AlımFiyat_TRY
    alimUSD:   number;   // AlımFiyat_USD
    cost2:     number;   // Cost2
    markup:    number;   // PSF / (1+KDV) / cost1 — hesaplanır
    cfilename: string;   // Görsel dosya adı
}

interface StyleMetrics extends StyleSummary {
    cost3:    number;    // Cost3
    cost12:   number;    // Cost12
    mcost:    number;    // MCOST / Cost7 (isim bazlı)
    cost11:   number;    // Cost11 / MarkUp (extended field veya hesaplanan)
    imageUrl: string;
}

// ============================================================
// Widget Sınıfı
// ============================================================
class SimilarProductsWidget implements IWidgetInstance {

    private currentStyleId:  number = 0;
    private currentBrandId:  number = 0;
    private currentCatId:    number = 0;

    private currentMetrics:  StyleMetrics | null = null;
    private similarStyles:   StyleSummary[]      = [];
    private selectedMetrics: StyleMetrics | null = null;
    private selectedStyleId: number = 0;

    private imageUrls:    Record<number, string> = {};
    private isLoading:       boolean = false;
    private isLoadingDetail: boolean = false;
    private showGallery:     boolean = false;
    private galleryFilter:   string  = '';

    constructor(private widgetContext: IWidgetContext) {
        this.renderLoading('Widget başlatılıyor...');
        this.widgetContext.receive('inforBusinessContext').subscribe(
            (ctxData: any) => {
                const ctx = ctxData?.entities?.find(
                    (e: any) => e.entityType === 'CSPLMF_ContextMessage'
                );
                if (ctx?.moduleId) {
                    const sid = parseInt(ctx.moduleId, 10);
                    if (!isNaN(sid) && sid !== this.currentStyleId) {
                        this.currentStyleId  = sid;
                        this.imageUrls       = {};
                        this.selectedMetrics = null;
                        this.selectedStyleId = 0;
                        this.loadCurrentStyle();
                    }
                } else {
                    this.renderLoading('Lütfen bir stil seçin.');
                }
            },
            (err: any) => {
                Log.error('[SimilarProducts] Context hatası: ' + JSON.stringify(err));
                this.renderLoading('Context okunamadı.');
            }
        );
    }

    settingsSaved(): void { /* noop */ }

    onRefresh() {
        this.imageUrls       = {};
        this.selectedMetrics = null;
        this.selectedStyleId = 0;
        this.loadCurrentStyle();
    }

    // ──────────────────────────────────────────────────────────
    // Yükleme gösterici
    // ──────────────────────────────────────────────────────────
    private renderLoading(msg: string): void {
        this.widgetContext.getElement().html(`
<div style="padding:24px;font-family:Arial,sans-serif;color:#888;text-align:center;">
  <div style="font-size:24px;margin-bottom:8px;">⏳</div>
  <div>${msg}</div>
</div>`);
    }

    // ──────────────────────────────────────────────────────────
    // ADIM 1 — Mevcut ürünü yükle
    // ──────────────────────────────────────────────────────────
    private loadCurrentStyle(): void {
        if (!this.currentStyleId) {
            this.renderLoading('Style ID context\'ten okunamadı.');
            return;
        }
        this.isLoading = true;
        this.renderLoading('Mevcut ürün bilgileri yükleniyor…');

        const extFilter = [G_ALIM_USD, G_ALIM_TRY, G_COST1, G_COST2, G_COST3, G_COST12]
            .map(g => `ExtFldId eq ${g}`).join(' or ');

        const url = `/FASHIONPLM/odata2/api/odata2/Style?` +
            `$filter=StyleId eq ${this.currentStyleId}` +
            `&$select=StyleId,StyleCode,BrandId,ProductSubSubCategoryId,RetailPrice,SeasonId` +
            `&$expand=MarketField3($select=Name),` +
            `Attachments($filter=Code eq 'E0012' and IsDefault eq 1;$select=CFilename),` +
            `STYLEEXTENDEDFIELDVALUES($select=ExtFldId,NumberValue;$filter=${extFilter};$expand=STYLEEXTENDEDFIELDS($select=Name))`;

        this.widgetContext.executeIonApiAsync({ method: 'GET', url, cache: false } as any)
            .subscribe(
                (res: any) => {
                    const s = (res?.data?.value || [])[0];
                    if (!s) { this.renderLoading('Ürün bulunamadı.'); return; }
                    this.currentBrandId = s.BrandId || 0;
                    this.currentCatId   = s.ProductSubSubCategoryId || 0;
                    this.currentMetrics = this.parseMetrics(s);
                    this.isLoading      = false;
                    // Mevcut ürünün görselini de yükle
                    const cfn = s.Attachments?.[0]?.CFilename;
                    if (cfn) this.fetchImageUrls([cfn], { [cfn]: s.StyleId });
                    this.loadSimilarStyles();
                },
                (err: any) => {
                    this.isLoading = false;
                    Log.error('[SimilarProducts] Mevcut ürün hatası: ' + JSON.stringify(err));
                    this.renderLoading('Veri yüklenirken hata oluştu.');
                }
            );
    }

    // ──────────────────────────────────────────────────────────
    // ADIM 2 — Benzer ürünleri yükle (Dropdown + Galeri için)
    // ──────────────────────────────────────────────────────────
    private loadSimilarStyles(): void {
        if (!this.currentBrandId || !this.currentCatId) {
            this.render();
            return;
        }

        // Galeri için: AlımUSD, Cost2, AlımTRY/Cost1 yeterli
        const extFilter = [G_ALIM_USD, G_ALIM_TRY, G_COST1, G_COST2]
            .map(g => `ExtFldId eq ${g}`).join(' or ');

        const url = `/FASHIONPLM/odata2/api/odata2/Style?` +
            `$filter=BrandId eq ${this.currentBrandId} and ProductSubSubCategoryId eq ${this.currentCatId}` +
            ` and IsDeleted eq 0 and Status ne 103 and Status ne 106` +
            `&$select=StyleId,StyleCode,RetailPrice,SeasonId` +
            `&$expand=MarketField3($select=Name),` +
            `Attachments($filter=Code eq 'E0012' and IsDefault eq 1;$select=CFilename),` +
            `STYLEEXTENDEDFIELDVALUES($select=ExtFldId,NumberValue;$filter=${extFilter})` +
            `&$orderby=StyleCode&$top=200`;

        this.widgetContext.executeIonApiAsync({ method: 'GET', url, cache: false } as any)
            .subscribe(
                (res: any) => {
                    const all: any[] = res?.data?.value || [];
                    this.similarStyles = all
                        .filter(s => s.StyleId !== this.currentStyleId)
                        .map(s => this.parseSummary(s));
                    this.render();
                    // Görselleri lazy-load
                    this.loadImages(all.filter(s => s.StyleId !== this.currentStyleId));
                },
                (err: any) => {
                    Log.error('[SimilarProducts] Benzer ürün hatası: ' + JSON.stringify(err));
                    this.render();
                }
            );
    }

    // ──────────────────────────────────────────────────────────
    // ADIM 3 — Seçilen ürünün tam detayını yükle
    // ──────────────────────────────────────────────────────────
    private loadSelectedStyle(styleId: number): void {
        this.isLoadingDetail = true;
        this.selectedStyleId = styleId;
        this.selectedMetrics = null;
        this.render();

        const extFilter = [G_ALIM_USD, G_ALIM_TRY, G_COST1, G_COST2, G_COST3, G_COST12]
            .map(g => `ExtFldId eq ${g}`).join(' or ');

        const url = `/FASHIONPLM/odata2/api/odata2/Style?` +
            `$filter=StyleId eq ${styleId}` +
            `&$select=StyleId,StyleCode,RetailPrice,SeasonId` +
            `&$expand=MarketField3($select=Name),` +
            `Attachments($filter=Code eq 'E0012' and IsDefault eq 1;$select=CFilename),` +
            `STYLEEXTENDEDFIELDVALUES($select=ExtFldId,NumberValue;$filter=${extFilter};$expand=STYLEEXTENDEDFIELDS($select=Name))`;

        this.widgetContext.executeIonApiAsync({ method: 'GET', url, cache: false } as any)
            .subscribe(
                (res: any) => {
                    this.isLoadingDetail = false;
                    const s = (res?.data?.value || [])[0];
                    if (!s) { this.render(); return; }
                    this.selectedMetrics = this.parseMetrics(s);
                    // Görsel cache'te varsa direkt ata, yoksa yükle
                    const cached = this.imageUrls[styleId];
                    if (cached) {
                        this.selectedMetrics.imageUrl = cached;
                        this.render();
                    } else {
                        this.render(); // placeholder göster
                        const cfn = s.Attachments?.[0]?.CFilename;
                        if (cfn) this.fetchImageUrls([cfn], { [cfn]: styleId });
                    }
                },
                (err: any) => {
                    this.isLoadingDetail = false;
                    Log.error('[SimilarProducts] Detay hatası: ' + JSON.stringify(err));
                    this.render();
                }
            );
    }

    // ──────────────────────────────────────────────────────────
    // Parse Yardımcıları
    // ──────────────────────────────────────────────────────────
    private parseExtMap(s: any): Record<string, number> {
        const arr: any[] = s.StyleExtendedFieldValues || s.STYLEEXTENDEDFIELDVALUES || [];
        const map: Record<string, number> = {};
        for (const f of arr) {
            const guid = (f.ExtFldId || '').toLowerCase();
            const val  = parseFloat(f.NumberValue) || 0;
            if (guid) map[guid] = val;
            const name = (f.StyleExtendedFields?.Name || f.STYLEEXTENDEDFIELDS?.Name || '').toLowerCase().trim();
            if (name) map[`n:${name}`] = val;
        }
        return map;
    }

    private extVal(map: Record<string, number>, guid: string): number {
        return map[guid.toLowerCase()] || 0;
    }

    private parseSummary(s: any): StyleSummary {
        const psf     = parseFloat(s.MarketField3?.Name) || parseFloat(s.RetailPrice) || 0;
        const ext     = this.parseExtMap(s);
        const cost1   = this.extVal(ext, G_COST1) || this.extVal(ext, G_ALIM_TRY);
        const alimUSD = this.extVal(ext, G_ALIM_USD);
        const cost2   = this.extVal(ext, G_COST2);
        const markup  = (psf > 0 && cost1 > 0) ? psf / (1 + KDV) / cost1 : 0;
        return {
            styleId:   s.StyleId || 0,
            styleCode: s.StyleCode || String(s.StyleId),
            seasonId:  s.SeasonId || 0,
            psf, cost1, alimUSD, cost2, markup,
            cfilename: s.Attachments?.[0]?.CFilename || ''
        };
    }

    private parseMetrics(s: any): StyleMetrics {
        const sum  = this.parseSummary(s);
        const ext  = this.parseExtMap(s);
        const cost3  = this.extVal(ext, G_COST3);
        const cost12 = this.extVal(ext, G_COST12);
        // Cost11: extended field veya hesaplanan MarkUp
        const cost11 = ext['n:cost11'] || sum.markup;
        // MCOST: Cost7 name-based veya "mcost"
        const mcost  = ext['n:cost7'] || ext['n:mcost'] || 0;
        return {
            ...sum, cost3, cost12, cost11, mcost,
            imageUrl: this.imageUrls[s.StyleId || 0] || ''
        };
    }

    // ──────────────────────────────────────────────────────────
    // Görsel Yükleme (Board widget mantığıyla aynı)
    // ──────────────────────────────────────────────────────────
    private loadImages(styles: any[]): void {
        const fileMap: Record<string, number> = {};
        for (const s of styles) {
            const cfn = s.Attachments?.[0]?.CFilename;
            if (cfn) fileMap[cfn] = s.StyleId;
        }
        const filenames = Object.keys(fileMap);
        if (!filenames.length) return;
        // 25'lik parçalara böl
        for (let i = 0; i < filenames.length; i += 25) {
            this.fetchImageUrls(filenames.slice(i, i + 25), fileMap);
        }
    }

    private fetchImageUrls(filenames: string[], fileMap: Record<string, number>): void {
        this.widgetContext.executeIonApiAsync({
            method: 'POST',
            url: 'FASHIONPLM/documents/api/document/doclib/items',
            cache: false,
            headers: { 'Content-Type': 'application/json' },
            data: JSON.stringify({ files: filenames })
        } as any).subscribe(
            (res: any) => {
                const raw  = res?.data;
                const list: any[] = Array.isArray(raw)               ? raw
                    : Array.isArray(raw?.documents) ? raw.documents
                    : Array.isArray(raw?.value)     ? raw.value
                    : Array.isArray(raw?.files)     ? raw.files
                    : Array.isArray(raw?.items)     ? raw.items
                    : [];

                let changed = false;
                for (const item of list) {
                    const fname = item.filename || item.fileName || item.name
                               || item.CFilename || item.FileName || '';
                    const url   = item.url || item.downloadUrl || item.href
                               || item.fileUrl || item.Url || '';
                    if (!fname || !url) continue;
                    const sid = fileMap[fname];
                    if (!sid) continue;
                    this.imageUrls[sid] = url;
                    if (this.selectedMetrics?.styleId === sid) this.selectedMetrics.imageUrl = url;
                    if (this.currentMetrics?.styleId  === sid) this.currentMetrics.imageUrl  = url;
                    changed = true;
                }

                // Görsel URL'leri cache'e aldıktan sonra render'ı güncelle:
                // Önce mevcut placeholder'ları jQuery ile direkt değiştir (hızlı yol)
                if (changed) {
                    const el = this.widgetContext.getElement();
                    for (const item of list) {
                        const fname = item.filename || item.fileName || item.name
                                   || item.CFilename || item.FileName || '';
                        const url   = item.url || item.downloadUrl || item.href
                                   || item.fileUrl || item.Url || '';
                        if (!fname || !url) continue;
                        const sid = fileMap[fname];
                        if (!sid) continue;
                        // Her boyuttaki placeholder için (karşılaştırma + galeri)
                        el.find(`.sp-thumb[data-sid="${sid}"]`).each((_i: any, el2: any) => {
                            const imgStyle = (el2 as HTMLElement).getAttribute('data-imgstyle') || 'max-width:100%;max-height:160px;object-fit:contain;display:block;margin:0 auto;';
                            el.find(el2 as any).replaceWith(
                                `<img src="${url}" style="${imgStyle}" alt="${sid}" onerror="this.style.display='none'" />`
                            );
                        });
                    }
                }
            },
            (err: any) => Log.error('[SimilarProducts] Görsel hatası: ' + JSON.stringify(err))
        );
    }

    // ──────────────────────────────────────────────────────────
    // RENDER — Ana Widget
    // ──────────────────────────────────────────────────────────
    private render(): void {
        const el = this.widgetContext.getElement();
        const cm = this.currentMetrics;
        if (!cm) { this.renderLoading('Yükleniyor…'); return; }

        const fStyles = this.galleryFilter
            ? this.similarStyles.filter(s => s.styleCode.toLowerCase().includes(this.galleryFilter.toLowerCase()))
            : this.similarStyles;

        el.html(`
<div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#333;padding:8px;box-sizing:border-box;">

  <!-- Başlık Bandı -->
  <div style="background:linear-gradient(135deg,#2e7d32,#388e3c);color:white;padding:10px 14px;
              border-radius:6px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;">
    <div>
      <div style="font-size:13px;font-weight:700;">🔍 Benzer Ürün Karşılaştırması</div>
      <div style="font-size:10px;opacity:0.85;margin-top:2px;">
        Marka: ${this.currentBrandId} | Kategori: ${this.currentCatId} | ${this.similarStyles.length} benzer ürün
      </div>
    </div>
    <div style="display:flex;align-items:center;gap:8px;">
      <span style="background:rgba(255,255,255,0.2);padding:3px 10px;border-radius:12px;font-size:11px;font-weight:600;">${cm.styleCode}</span>
      <button id="sp-refresh" style="background:rgba(255,255,255,0.2);border:none;color:white;padding:4px 8px;border-radius:4px;cursor:pointer;font-size:12px;">🔄</button>
    </div>
  </div>

  <!-- Ürün Seçim Satırı -->
  <div style="display:flex;gap:8px;margin-bottom:10px;align-items:center;flex-wrap:wrap;">
    <input id="sp-search" type="text" placeholder="Stil kodu ara…" value="${this.escHtml(this.galleryFilter)}"
           style="flex:1;min-width:120px;padding:6px 10px;border:1px solid #a5d6a7;border-radius:4px;font-size:11px;box-sizing:border-box;" />
    <select id="sp-select"
            style="flex:2;min-width:160px;max-width:260px;padding:6px 8px;border:1px solid #a5d6a7;border-radius:4px;font-size:11px;">
      <option value="">— Benzer ürün seç —</option>
      ${fStyles.map(s =>
          `<option value="${s.styleId}" ${s.styleId === this.selectedStyleId ? 'selected' : ''}>` +
          `${this.escHtml(s.styleCode)}${s.seasonId ? ' (' + s.seasonId + ')' : ''}</option>`
      ).join('')}
    </select>
    <button id="sp-gallery-btn"
            style="padding:6px 12px;background:#1976d2;color:white;border:none;border-radius:4px;cursor:pointer;font-size:11px;white-space:nowrap;">
      🖼️ Görsel Galeri
    </button>
  </div>

  <!-- Karşılaştırma Tablosu -->
  ${this.renderComparison(cm)}

  <!-- Galeri Modal (showGallery ise) -->
  ${this.showGallery ? this.renderGallery(fStyles) : ''}

</div>`);

        this.attachHandlers();
    }

    // ──────────────────────────────────────────────────────────
    // Karşılaştırma Tablosu
    // ──────────────────────────────────────────────────────────
    private renderComparison(cm: StyleMetrics): string {
        const sm = this.selectedMetrics;

        const thumbStyle = 'max-width:100%;max-height:155px;object-fit:contain;display:block;margin:0 auto;';

        const thumb = (m: StyleMetrics | null, label: string, forceSid?: number) => {
            const sid = m?.styleId || forceSid || 0;
            const url = sid ? (this.imageUrls[sid] || m?.imageUrl || '') : '';
            const img = url
                ? `<img src="${url}" style="${thumbStyle}" alt="${sid}" onerror="this.style.display='none'" />`
                : `<div class="sp-thumb" data-sid="${sid}" data-imgstyle="${thumbStyle}"
                        style="width:120px;height:155px;background:#f5f5f5;border-radius:4px;display:flex;
                               align-items:center;justify-content:center;font-size:32px;color:#ccc;margin:0 auto;">🖼</div>`;
            return `<div style="text-align:center;padding:8px 4px;">
              <div style="font-size:9px;color:#888;font-weight:700;text-transform:uppercase;letter-spacing:0.3px;margin-bottom:3px;">${label}</div>
              <div style="font-size:11px;font-weight:700;color:#2e7d32;margin-bottom:6px;">${m ? m.styleCode : '—'}</div>
              ${img}
            </div>`;
        };

        const row = (label: string, curVal: number, selVal: number | null,
                     unit: string, dec = 2, invertGood = false) => {
            const f   = (n: number) => n > 0 ? n.toFixed(dec) : '—';
            const cur = `<span style="font-weight:600;">${f(curVal)}</span> <span style="color:#888;font-size:10px;">${unit}</span>`;

            let selHtml = '';
            if (this.isLoadingDetail && !sm) {
                selHtml = `<span style="color:#aaa;font-size:10px;">yükleniyor…</span>`;
            } else if (selVal === null || selVal === undefined) {
                selHtml = `<span style="color:#ccc;">—</span>`;
            } else {
                let badge = '';
                if (curVal > 0 && selVal > 0) {
                    const d    = selVal - curVal;
                    const pct  = (d / curVal * 100);
                    const good = invertGood ? d > 0 : d < 0;
                    const sign = d > 0 ? '+' : '';
                    badge = `<span style="font-size:9px;padding:1px 5px;border-radius:8px;margin-left:4px;
                                         background:${good ? '#c8e6c9' : '#ffcdd2'};color:${good ? '#1b5e20' : '#b71c1c'};">
                               ${sign}${pct.toFixed(1)}%
                             </span>`;
                }
                selHtml = `<span style="font-weight:600;">${f(selVal)}</span> <span style="color:#888;font-size:10px;">${unit}</span>${badge}`;
            }

            return `<tr style="border-bottom:1px solid #f0f0f0;">
  <td style="padding:5px 8px;font-size:10px;color:#757575;font-weight:700;text-transform:uppercase;
             letter-spacing:0.3px;white-space:nowrap;">${label}</td>
  <td style="padding:5px 10px;text-align:right;">${cur}</td>
  <td style="padding:5px 10px;text-align:right;">${selHtml}</td>
</tr>`;
        };

        return `
<div style="background:white;border:1px solid #e0e0e0;border-radius:6px;overflow:hidden;">

  <!-- Görsel Satırı -->
  <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:2px solid #e8f5e9;background:#fafff5;">
    ${thumb(cm, 'Mevcut Ürün')}
    ${sm
        ? thumb(sm, 'Seçilen Ürün')
        : `<div style="display:flex;align-items:center;justify-content:center;
                        color:#ccc;font-size:11px;padding:24px;text-align:center;">
             ${this.isLoadingDetail
                 ? '<div>⏳ Yükleniyor…</div>'
                 : `<div class="sp-thumb" data-sid="${this.selectedStyleId}" data-imgstyle="${thumbStyle}"
                         style="font-size:28px;flex-direction:column;width:100px;height:130px;
                                background:#f5f5f5;border-radius:4px;display:flex;align-items:center;
                                justify-content:center;color:#ddd;">🖼
                      <div style="font-size:10px;margin-top:6px;">← Ürün seçin</div>
                    </div>`
             }
           </div>`
    }
  </div>

  <!-- Başlık Satırı -->
  <div style="display:grid;grid-template-columns:130px 1fr 1fr;background:#f5f5f5;border-bottom:1px solid #e0e0e0;">
    <div style="padding:5px 8px;font-size:9px;color:#888;font-weight:700;text-transform:uppercase;">Alan</div>
    <div style="padding:5px 8px;font-size:9px;color:#2e7d32;font-weight:700;text-transform:uppercase;text-align:right;">${cm.styleCode}</div>
    <div style="padding:5px 8px;font-size:9px;color:#1565c0;font-weight:700;text-transform:uppercase;text-align:right;">${sm ? sm.styleCode : 'Seçilen'}</div>
  </div>

  <!-- Veri Satırları -->
  <table style="width:100%;border-collapse:collapse;">
    <tbody>
      ${row('PSF',                    cm.psf,     sm?.psf     ?? null, 'TRY', 0)}
      ${row('AlımFiyat_TRY / Cost1',  cm.cost1,   sm?.cost1   ?? null, 'TRY', 2)}
      ${row('AlımFiyat_USD',          cm.alimUSD, sm?.alimUSD ?? null, 'USD', 2)}
      ${row('Cost2',                  cm.cost2,   sm?.cost2   ?? null, 'USD', 2)}
      ${row('Cost11 / Mark-Up',       cm.markup,  sm?.markup  ?? null, '×',   2, true)}
      ${row('Cost3 (Kumaş Birim)',    cm.cost3,   sm?.cost3   ?? null, 'USD', 2)}
      ${row('Cost12',                 cm.cost12,  sm?.cost12  ?? null, 'USD', 2)}
      ${row('MCOST / Cost7',          cm.mcost,   sm?.mcost   ?? null, 'TRY', 2)}
    </tbody>
  </table>
</div>`;
    }

    // ──────────────────────────────────────────────────────────
    // Görsel Galeri Modalı
    // ──────────────────────────────────────────────────────────
    private renderGallery(styles: StyleSummary[]): string {
        const f2 = (n: number) => n > 0 ? n.toFixed(2) : '—';
        const f0 = (n: number) => n > 0 ? n.toFixed(0) : '—';
        const cardThumbStyle = 'width:130px;height:160px;object-fit:contain;display:block;margin:0 auto;border-radius:2px;';

        const cards = styles.map(s => {
            const url  = this.imageUrls[s.styleId] || '';
            const sel  = s.styleId === this.selectedStyleId;
            const imgHtml = url
                ? `<img src="${url}" style="${cardThumbStyle}" alt="${s.styleCode}" onerror="this.style.display='none'" />`
                : `<div class="sp-thumb" data-sid="${s.styleId}" data-imgstyle="${cardThumbStyle}"
                        style="width:130px;height:160px;background:#f5f5f5;border-radius:4px;
                               display:flex;align-items:center;justify-content:center;font-size:32px;color:#ccc;margin:0 auto;">🖼</div>`;
            return `
<div class="sp-gcard" data-sid="${s.styleId}"
     style="width:158px;border:2px solid ${sel ? '#1565c0' : '#e0e0e0'};border-radius:6px;padding:8px;
            cursor:pointer;background:${sel ? '#e3f2fd' : 'white'};
            text-align:center;flex-shrink:0;transition:border-color 0.15s;box-sizing:border-box;">
  ${imgHtml}
  <div style="font-size:10px;font-weight:700;color:#1565c0;margin-top:6px;
              overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${s.styleCode}">${s.styleCode}</div>
  ${s.seasonId ? `<div style="font-size:9px;color:#aaa;">${s.seasonId}</div>` : ''}
  <div style="margin-top:5px;display:grid;grid-template-columns:1fr 1fr;gap:2px;">
    <div style="background:#f3f4f8;border-radius:3px;padding:3px;font-size:9px;">
      <div style="color:#9e9e9e;font-size:8px;">AlımUSD</div>
      <strong>${f2(s.alimUSD)}</strong>
    </div>
    <div style="background:#f3f4f8;border-radius:3px;padding:3px;font-size:9px;">
      <div style="color:#9e9e9e;font-size:8px;">Cost2</div>
      <strong>${f2(s.cost2)}</strong>
    </div>
  </div>
  <div style="margin-top:2px;background:#fafff5;border:1px solid #a5d6a7;border-radius:3px;
              padding:3px;font-size:9px;">
    <div style="color:#9e9e9e;font-size:8px;">Cost11 / MU</div>
    <strong>${s.markup > 0 ? s.markup.toFixed(2) + '×' : '—'}</strong>
  </div>
  <div style="margin-top:2px;font-size:8px;color:#9e9e9e;">PSF: ${f0(s.psf)} TRY</div>
  ${sel ? `<div style="margin-top:4px;font-size:9px;font-weight:700;color:#1565c0;">✓ Seçili</div>` : ''}
</div>`;
        });

        return `
<div id="sp-gallery-overlay"
     style="position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.55);
            z-index:9000;display:flex;align-items:center;justify-content:center;">
  <div style="background:white;border-radius:8px;box-shadow:0 8px 32px rgba(0,0,0,0.3);
              max-width:96vw;max-height:92vh;overflow:hidden;display:flex;flex-direction:column;
              min-width:480px;">

    <!-- Başlık -->
    <div style="padding:12px 16px;border-bottom:1px solid #e0e0e0;
                display:flex;align-items:center;gap:10px;background:#fafafa;flex-shrink:0;">
      <span style="font-weight:700;font-size:13px;color:#333;">🖼️ Görsel Galeri — Benzer Ürünler</span>
      <input id="sp-gsearch" type="text" placeholder="Stil kodu ara…" value="${this.escHtml(this.galleryFilter)}"
             style="flex:1;padding:5px 8px;border:1px solid #ddd;border-radius:4px;font-size:11px;" />
      <span style="font-size:11px;color:#888;white-space:nowrap;">${styles.length} ürün</span>
      <button id="sp-gclose" style="background:none;border:none;font-size:22px;cursor:pointer;color:#666;line-height:1;padding:0 4px;">✕</button>
    </div>

    <!-- Kartlar -->
    <div style="overflow-y:auto;padding:14px;flex:1;">
      <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-start;">
        ${cards.length
            ? cards.join('')
            : `<div style="color:#aaa;padding:32px;text-align:center;width:100%;">Eşleşen ürün bulunamadı.</div>`
        }
      </div>
    </div>

  </div>
</div>`;
    }

    // ──────────────────────────────────────────────────────────
    // Event Handler'lar
    // ──────────────────────────────────────────────────────────
    private attachHandlers(): void {
        const el = this.widgetContext.getElement();

        // Refresh
        el.find('#sp-refresh').on('click', () => this.onRefresh());

        // Arama kutusu → Dropdown'ı filtrele
        el.find('#sp-search').on('input', (e: any) => {
            this.galleryFilter = (e.target as HTMLInputElement).value;
            const fStyles = this.galleryFilter
                ? this.similarStyles.filter(s => s.styleCode.toLowerCase().includes(this.galleryFilter.toLowerCase()))
                : this.similarStyles;
            const opt = '<option value="">— Benzer ürün seç —</option>' +
                fStyles.map(s =>
                    `<option value="${s.styleId}" ${s.styleId === this.selectedStyleId ? 'selected' : ''}>${s.styleCode}${s.seasonId ? ' (' + s.seasonId + ')' : ''}</option>`
                ).join('');
            el.find('#sp-select').html(opt);
        });

        // Dropdown seçimi
        el.find('#sp-select').on('change', (e: any) => {
            const sid = parseInt((e.target as HTMLSelectElement).value, 10);
            if (sid && sid !== this.selectedStyleId) {
                this.galleryFilter = '';
                this.loadSelectedStyle(sid);
            }
        });

        // Galeri butonu aç
        el.find('#sp-gallery-btn').on('click', () => {
            this.showGallery = true;
            this.render();
        });

        // Galeri kapat (buton veya overlay tıklama)
        el.find('#sp-gclose').on('click', () => {
            this.showGallery = false;
            this.render();
        });
        el.find('#sp-gallery-overlay').on('click', (e: any) => {
            if ((e.target as HTMLElement).id === 'sp-gallery-overlay') {
                this.showGallery = false;
                this.render();
            }
        });

        // Galeri arama
        el.find('#sp-gsearch').on('input', (e: any) => {
            this.galleryFilter = (e.target as HTMLInputElement).value;
            this.render();
        });

        // Galeri kart seçimi
        el.find('.sp-gcard').on('click', (e: any) => {
            const target = e.currentTarget as HTMLElement;
            const sid = parseInt(target.getAttribute('data-sid') || '0', 10);
            if (sid && sid !== this.selectedStyleId) {
                this.showGallery    = false;
                this.galleryFilter  = '';
                this.loadSelectedStyle(sid);
            }
        });
    }

    // ──────────────────────────────────────────────────────────
    // Yardımcılar
    // ──────────────────────────────────────────────────────────
    private escHtml(s: string): string {
        return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    }
}

// ============================================================
export const widgetFactory = (widgetContext: IWidgetContext): IWidgetInstance => {
    return new SimilarProductsWidget(widgetContext);
};
