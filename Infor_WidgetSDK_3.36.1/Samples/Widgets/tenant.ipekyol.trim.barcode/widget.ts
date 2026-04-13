import { IWidgetContext, IWidgetInstance, Log } from "lime";

// ─── Interfaces ─────────────────────────────────────────────────────────────

interface Colorway {
    TrimColorwayId: number;
    Code: string;
}

interface TrimSize {
    SizeId: number;
    Size: { SizeId: number; SizeCode: string };
}

interface SizeRange {
    TrimSizes: TrimSize[];
}

interface ExistingSKU {
    SkuId: number;
    TrimId: number;
    ColorMasterId: number;
    MakeSizeId: number | null;
    SkuCode: string | null;
}

interface TrimData {
    Id: number;
    Code: string;
    Name: string;
    TrimColorways: Colorway[];
    TrimSizeRange: SizeRange[];
    TrimSKU: ExistingSKU[];
}

interface SKURow {
    colorwayId: number;
    colorCode: string;
    sizeId: number | null;
    sizeCode: string;
    existingSkuId: number | null;
    existingBarcode: string | null;
    isChecked: boolean;
    barcode: string;
}

// ─── Widget ──────────────────────────────────────────────────────────────────

class TrimBarcodeWidget implements IWidgetInstance {
    private widgetContext: IWidgetContext;
    private currentTrimId: number | null = null;
    private schema: string = 'FSH1';
    private trimData: TrimData | null = null;
    private skuRows: SKURow[] = [];

    constructor(context: IWidgetContext) {
        this.widgetContext = context;
        this.renderEmpty();

        this.widgetContext.receive("inforBusinessContext").subscribe(
            (contextData: any) => {
                Log.debug('[TrimBarcode] Context received');
                this.onContextChanged(contextData);
            },
            (error: any) => {
                Log.error('[TrimBarcode] Context error: ' + JSON.stringify(error));
                this.renderError('Context yüklenirken hata oluştu');
            }
        );
    }

    settingsSaved(): void { }

    // ── Context ──────────────────────────────────────────────────────────────

    private onContextChanged(contextData: any) {
        if (!contextData?.entities) { this.renderEmpty(); return; }

        const ctx = contextData.entities.find(
            (e: any) => e.entityType === 'CSPLMF_ContextMessage'
        );

        if (ctx?.moduleId) {
            if (ctx.schema) this.schema = ctx.schema;

            const newTrimId = parseInt(ctx.moduleId);
            if (this.currentTrimId !== newTrimId) {
                this.currentTrimId = newTrimId;
                this.loadTrimData(newTrimId);
            }
        } else {
            this.currentTrimId = null;
            this.renderEmpty();
        }
    }

    // ── Data Loading ─────────────────────────────────────────────────────────

    private loadTrimData(trimId: number) {
        this.renderLoading('Trim ve SKU verileri yükleniyor...');

        const expand = [
            'TrimColorways($select=TrimColorwayId,Code)',
            'TrimSizeRange($select=TrimId,Id,SizeRangeId;$expand=TrimSizes($select=SizeId;$expand=Size($select=SizeId,SizeCode)))',
            'TrimSKU($select=SkuId,TrimId,ColorMasterId,MakeSizeId,SkuCode)'
        ].join(',');

        const request = {
            method: "GET",
            url: `/FASHIONPLM/odata2/api/odata2/Trim?$filter=Id eq ${trimId}&$expand=${encodeURIComponent(expand)}&$select=Id,Code,Name`,
            cache: false
        };

        this.widgetContext.executeIonApiAsync(request).subscribe(
            (response: any) => {
                if (response?.data?.value?.[0]) {
                    this.trimData = response.data.value[0];
                    this.buildSKURows();
                    this.renderGrid();
                } else {
                    this.renderError('Trim verisi bulunamadı (ID: ' + trimId + ')');
                }
            },
            (error: any) => {
                Log.error('[TrimBarcode] API error: ' + JSON.stringify(error));
                this.renderError('Trim verisi yüklenirken hata oluştu');
            }
        );
    }

    // ── Build SKU Rows ───────────────────────────────────────────────────────

    private buildSKURows() {
        if (!this.trimData) return;

        const colorways = this.trimData.TrimColorways || [];
        const sizeRanges = this.trimData.TrimSizeRange || [];
        const existingSKUs = this.trimData.TrimSKU || [];

        // Flatten sizes from all SizeRanges (deduplicated by SizeId)
        const sizes: Array<{ sizeId: number; sizeCode: string }> = [];
        sizeRanges.forEach(sr => {
            (sr.TrimSizes || []).forEach(ts => {
                if (ts.Size?.SizeCode && !sizes.find(s => s.sizeId === ts.SizeId)) {
                    sizes.push({ sizeId: ts.SizeId, sizeCode: ts.Size.SizeCode });
                }
            });
        });

        this.skuRows = [];

        for (const cw of colorways) {
            if (sizes.length === 0) {
                // No size range → single row per color (MakeSizeId = null)
                const existing = existingSKUs.find(
                    s => s.ColorMasterId === cw.TrimColorwayId &&
                        (s.MakeSizeId === null || s.MakeSizeId === undefined || s.MakeSizeId === 0)
                );
                this.skuRows.push({
                    colorwayId: cw.TrimColorwayId,
                    colorCode: cw.Code,
                    sizeId: null,
                    sizeCode: '—',
                    existingSkuId: existing?.SkuId ?? null,
                    existingBarcode: existing?.SkuCode ?? null,
                    isChecked: !!existing,
                    barcode: existing?.SkuCode ?? ''
                });
            } else {
                for (const sz of sizes) {
                    const existing = existingSKUs.find(
                        s => s.ColorMasterId === cw.TrimColorwayId && s.MakeSizeId === sz.sizeId
                    );
                    this.skuRows.push({
                        colorwayId: cw.TrimColorwayId,
                        colorCode: cw.Code,
                        sizeId: sz.sizeId,
                        sizeCode: sz.sizeCode,
                        existingSkuId: existing?.SkuId ?? null,
                        existingBarcode: existing?.SkuCode ?? null,
                        isChecked: !!existing,
                        barcode: existing?.SkuCode ?? ''
                    });
                }
            }
        }
    }

    // ── Render Grid ──────────────────────────────────────────────────────────

    private renderGrid() {
        if (!this.trimData) return;

        const trim = this.trimData;
        const totalCount = this.skuRows.length;
        const existingCount = this.skuRows.filter(r => r.existingSkuId).length;
        const newCount = totalCount - existingCount;

        const rows = this.skuRows.map((row, i) => {
            const badge = row.existingSkuId
                ? `<span style="background:#e8f5e9;color:#2e7d32;padding:2px 7px;border-radius:10px;font-size:11px;white-space:nowrap;">✓ Mevcut</span>`
                : `<span style="background:#fff3e0;color:#e65100;padding:2px 7px;border-radius:10px;font-size:11px;white-space:nowrap;">+ Yeni</span>`;

            return `
            <tr style="border-bottom:1px solid #f0f0f0;" class="sku-row-${i}">
              <td style="padding:7px 6px;text-align:center;width:36px;">
                <input type="checkbox" data-idx="${i}" class="sku-chk" ${row.isChecked ? 'checked' : ''}
                  style="width:15px;height:15px;cursor:pointer;accent-color:#1D7FF0;">
              </td>
              <td style="padding:7px 8px;font-size:12px;font-weight:600;color:#333;">${this.esc(row.colorCode)}</td>
              <td style="padding:7px 8px;font-size:12px;color:#555;">${this.esc(row.sizeCode)}</td>
              <td style="padding:7px 8px;text-align:center;">${badge}</td>
              <td style="padding:7px 6px;">
                <input type="text" data-idx="${i}" class="bc-input"
                  value="${this.esc(row.barcode)}"
                  placeholder="Barkod..."
                  style="width:100%;padding:4px 7px;border:1px solid #ccc;border-radius:3px;
                         font-size:12px;box-sizing:border-box;font-family:inherit;">
              </td>
            </tr>`;
        }).join('');

        const html = `
        <div style="font-family:'Source Sans Pro',Arial,sans-serif;padding:14px;
                    box-sizing:border-box;height:100%;display:flex;flex-direction:column;">

          <!-- Header -->
          <div style="flex-shrink:0;margin-bottom:10px;padding-bottom:8px;border-bottom:2px solid #1D7FF0;">
            <div style="font-size:14px;font-weight:700;color:#1D7FF0;">🏷️ Trim Barcode Tool</div>
            <div style="font-size:12px;color:#444;margin-top:2px;">
              <strong>${this.esc(trim.Code)}</strong> — ${this.esc(trim.Name)}
            </div>
            <div style="font-size:11px;color:#888;margin-top:2px;">
              ID: ${trim.Id} &nbsp;|&nbsp; Schema: ${this.esc(this.schema)} &nbsp;|&nbsp;
              Toplam: <b>${totalCount}</b> kombinasyon
              (<span style="color:#2e7d32;">${existingCount} mevcut</span>,
               <span style="color:#e65100;">${newCount} yeni</span>)
            </div>
          </div>

          <!-- Table wrapper -->
          <div style="flex:1;overflow-y:auto;min-height:0;">
            <table style="width:100%;border-collapse:collapse;">
              <thead>
                <tr style="background:#f5f5f5;position:sticky;top:0;z-index:1;">
                  <th style="padding:7px 6px;text-align:center;width:36px;">
                    <input type="checkbox" id="sel-all" title="Tümü"
                      style="width:14px;height:14px;cursor:pointer;accent-color:#1D7FF0;">
                  </th>
                  <th style="padding:7px 8px;text-align:left;font-size:11px;font-weight:700;color:#555;white-space:nowrap;">RENK KODU</th>
                  <th style="padding:7px 8px;text-align:left;font-size:11px;font-weight:700;color:#555;white-space:nowrap;">BEDEN</th>
                  <th style="padding:7px 8px;text-align:center;font-size:11px;font-weight:700;color:#555;">DURUM</th>
                  <th style="padding:7px 8px;text-align:left;font-size:11px;font-weight:700;color:#555;">BARKOD</th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>

          <!-- Footer -->
          <div style="flex-shrink:0;margin-top:8px;display:flex;gap:6px;justify-content:flex-end;align-items:center;">
            <div id="msg-area" style="flex:1;font-size:12px;"></div>
            <button id="btn-refresh"
              style="padding:6px 14px;background:#fff;color:#555;border:1px solid #ccc;
                     border-radius:3px;cursor:pointer;font-size:12px;font-family:inherit;">
              🔄 Yenile
            </button>
            <button id="btn-save"
              style="padding:6px 18px;background:#1D7FF0;color:#fff;border:none;
                     border-radius:3px;cursor:pointer;font-size:13px;font-weight:700;font-family:inherit;">
              💾 Kaydet
            </button>
          </div>

        </div>`;

        this.widgetContext.getElement().html(html);
        this.bindEvents();
    }

    // ── Events ───────────────────────────────────────────────────────────────

    private bindEvents() {
        const $el = this.widgetContext.getElement();

        // Row checkbox
        $el.on('change', '.sku-chk', (e: any) => {
            const idx = parseInt(e.target.getAttribute('data-idx'));
            this.skuRows[idx].isChecked = e.target.checked;
            this.updateSelectAllState();
        });

        // Barcode input
        $el.on('input', '.bc-input', (e: any) => {
            const idx = parseInt(e.target.getAttribute('data-idx'));
            this.skuRows[idx].barcode = e.target.value;
        });

        // Select all
        $el.on('change', '#sel-all', (e: any) => {
            const checked = e.target.checked;
            $el.find('.sku-chk').prop('checked', checked);
            this.skuRows.forEach(r => { r.isChecked = checked; });
        });

        // Refresh
        $el.on('click', '#btn-refresh', () => {
            if (this.currentTrimId) this.loadTrimData(this.currentTrimId);
        });

        // Save
        $el.on('click', '#btn-save', () => this.handleSave());
    }

    private updateSelectAllState() {
        const $el = this.widgetContext.getElement();
        const all = this.skuRows.every(r => r.isChecked);
        const none = this.skuRows.every(r => !r.isChecked);
        const $chk = $el.find('#sel-all') as any;
        $chk.prop('checked', all);
        $chk.prop('indeterminate', !all && !none);
    }

    // ── Save Flow ────────────────────────────────────────────────────────────

    private handleSave() {
        const selected = this.skuRows.filter(r => r.isChecked);

        if (selected.length === 0) {
            this.showMsg('⚠️ Kaydetmek için en az bir satır seçin.', 'warn');
            return;
        }

        const noBarcode = selected.filter(r => !r.barcode?.trim());
        if (noBarcode.length > 0) {
            this.showMsg(`⚠️ ${noBarcode.length} seçili satırda barkod eksik.`, 'warn');
            return;
        }

        this.setBtnState(true, '⏳ Kaydediliyor...');

        const toCreate = selected.filter(r => !r.existingSkuId);
        const toUpdate = selected.filter(r => !!r.existingSkuId);

        Log.debug(`[TrimBarcode] Save → ${toCreate.length} yeni SKU, ${toUpdate.length} güncelleme`);

        if (toCreate.length > 0) {
            this.createSKUs(toCreate, toUpdate);
        } else {
            this.updateBarcodes(toUpdate, [], () => this.onSaveComplete());
        }
    }

    /** Step A: POST /pdm/sku/save to create new SKUs */
    private createSKUs(toCreate: SKURow[], toUpdate: SKURow[]) {
        const payload = {
            moduleType: 3,
            objectId: this.currentTrimId,
            skuList: toCreate.map(r => ({
                colorMasterId: r.colorwayId,
                isIncluded: true,
                makeSizeId: r.sizeId
            })),
            Schema: this.schema
        };

        const request = {
            method: "POST",
            url: `/FASHIONPLM/pdm/api/pdm/sku/save`,
            cache: false,
            headers: { 'Content-Type': 'application/json' },
            data: payload
        };

        this.widgetContext.executeIonApiAsync(request).subscribe(
            (_res: any) => {
                Log.debug('[TrimBarcode] SKU create OK');
                // Step B: fetch newly created SKU IDs
                this.fetchSkuIds(toCreate, toUpdate);
            },
            (err: any) => {
                Log.error('[TrimBarcode] SKU create error: ' + JSON.stringify(err));
                this.showMsg('❌ SKU oluşturma hatası: ' + (err?.data?.message || JSON.stringify(err?.data || err)), 'err');
                this.setBtnState(false, '💾 Kaydet');
            }
        );
    }

    /** Step B: GET TrimSKU for this Trim to find new SKU IDs */
    private fetchSkuIds(toCreate: SKURow[], toUpdate: SKURow[]) {
        const request = {
            method: "GET",
            url: `/FASHIONPLM/odata2/api/odata2/TrimSKU?$select=SkuId,TrimId,ColorMasterId,MakeSizeId&$filter=TrimId eq ${this.currentTrimId}`,
            cache: false
        };

        this.widgetContext.executeIonApiAsync(request).subscribe(
            (response: any) => {
                const allSKUs: ExistingSKU[] = response?.data?.value || [];

                // Map newly created rows to their SkuId
                const enriched: SKURow[] = toCreate.map(row => {
                    const found = allSKUs.find(
                        s => s.ColorMasterId === row.colorwayId && s.MakeSizeId === row.sizeId
                    );
                    return { ...row, existingSkuId: found?.SkuId ?? null };
                }).filter(r => r.existingSkuId !== null);

                // Step C: update barcodes for all (enriched new + existing)
                this.updateBarcodes([...toUpdate, ...enriched], [], () => this.onSaveComplete());
            },
            (err: any) => {
                Log.error('[TrimBarcode] fetchSkuIds error: ' + JSON.stringify(err));
                this.showMsg('❌ SKU ID\'leri alınamadı', 'err');
                this.setBtnState(false, '💾 Kaydet');
            }
        );
    }

    /** Step C: PATCH TrimSKU one-by-one (sequential to avoid rate limits) */
    private updateBarcodes(rows: SKURow[], results: { ok: boolean }[], onDone: () => void) {
        if (rows.length === 0) {
            const ok = results.filter(r => r.ok).length;
            const fail = results.filter(r => !r.ok).length;
            this.showMsg(
                fail === 0
                    ? `✅ ${ok} barkod başarıyla güncellendi.`
                    : `⚠️ ${ok} başarılı, ${fail} hatalı.`,
                fail === 0 ? 'ok' : 'warn'
            );
            onDone();
            return;
        }

        const [row, ...rest] = rows;
        if (!row.existingSkuId || !row.barcode?.trim()) {
            this.updateBarcodes(rest, results, onDone);
            return;
        }

        const request = {
            method: "PATCH",
            url: `/FASHIONPLM/odata2/api/odata2/TrimSKU(${row.existingSkuId})`,
            cache: false,
            headers: { 'Content-Type': 'application/json' },
            data: { SkuCode: row.barcode.trim() }
        };

        this.widgetContext.executeIonApiAsync(request).subscribe(
            () => this.updateBarcodes(rest, [...results, { ok: true }], onDone),
            (err: any) => {
                Log.error('[TrimBarcode] barcode update error SKU=' + row.existingSkuId + ': ' + JSON.stringify(err));
                this.updateBarcodes(rest, [...results, { ok: false }], onDone);
            }
        );
    }

    private onSaveComplete() {
        this.setBtnState(false, '💾 Kaydet');
        // Reload data to reflect actual state from PLM
        setTimeout(() => {
            if (this.currentTrimId) this.loadTrimData(this.currentTrimId);
        }, 800);
    }

    // ── UI Helpers ───────────────────────────────────────────────────────────

    private renderEmpty() {
        this.widgetContext.getElement().html(`
            <div style="padding:30px;text-align:center;color:#888;
                        font-family:'Source Sans Pro',Arial,sans-serif;">
              <div style="font-size:40px;margin-bottom:8px;">📋</div>
              <div style="font-size:13px;">Lütfen bir Trim seçin</div>
            </div>`);
    }

    private renderLoading(msg: string = 'Yükleniyor...') {
        this.widgetContext.getElement().html(`
            <div style="padding:30px;text-align:center;font-family:'Source Sans Pro',Arial,sans-serif;">
              <div style="width:34px;height:34px;border:4px solid #e0e0e0;border-top:4px solid #1D7FF0;
                          border-radius:50%;animation:spin .8s linear infinite;margin:0 auto 10px;"></div>
              <div style="color:#666;font-size:13px;">${msg}</div>
            </div>
            <style>@keyframes spin{to{transform:rotate(360deg)}}</style>`);
    }

    private renderError(msg: string) {
        this.widgetContext.getElement().html(`
            <div style="padding:20px;text-align:center;font-family:'Source Sans Pro',Arial,sans-serif;">
              <div style="font-size:34px;margin-bottom:8px;">⚠️</div>
              <div style="color:#c62828;font-size:13px;font-weight:600;">${msg}</div>
              <button onclick="location.reload()"
                style="margin-top:12px;padding:5px 14px;background:#f5f5f5;border:1px solid #ccc;
                       border-radius:3px;cursor:pointer;font-size:12px;">Yenile</button>
            </div>`);
    }

    private showMsg(text: string, type: 'ok' | 'warn' | 'err') {
        const $msg = this.widgetContext.getElement().find('#msg-area');
        const colors: Record<string, string> = {
            ok: '#2e7d32', warn: '#e65100', err: '#c62828'
        };
        $msg.html(`<span style="color:${colors[type]};font-weight:600;">${text}</span>`);
        if (type === 'ok') {
            setTimeout(() => $msg.html(''), 4000);
        }
    }

    private setBtnState(disabled: boolean, label: string) {
        const $btn = this.widgetContext.getElement().find('#btn-save') as any;
        $btn.prop('disabled', disabled).text(label);
    }

    private esc(s: string | null | undefined): string {
        if (!s) return '';
        return String(s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }
}

// ─── Factory ─────────────────────────────────────────────────────────────────

export const widgetFactory = (context: IWidgetContext): IWidgetInstance => {
    return new TrimBarcodeWidget(context);
};
