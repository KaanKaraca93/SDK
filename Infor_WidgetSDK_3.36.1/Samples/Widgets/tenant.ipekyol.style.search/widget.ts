import { IWidgetContext, IWidgetInstance, Log } from "lime";

interface StyleResult {
    StyleId: number;
    StyleCode: string;
    Name: string;
    Status: number;
    ERPCode: string | null;
}

class StyleSearchWidget implements IWidgetInstance {
    private widgetContext: IWidgetContext;
    private container: JQuery;
    private searchTimer: any = null;

    constructor(context: IWidgetContext) {
        this.widgetContext = context;
        this.container = this.widgetContext.getElement();
        this.renderShell();
        this.attachSearchHandler();
    }

    settingsSaved(): void { /* no-op */ }

    // ─── İlk HTML iskeletini çiz ─────────────────────────────────────────────
    private renderShell() {
        const STATUS_MAP: Record<number, string> = {
            1: "Taslak", 2: "Aktif", 3: "Pasif", 4: "İptal"
        };

        const html = `
            <div style="padding: 12px; background: #f5f6fa;
                        font-family: 'Source Sans Pro', Arial, sans-serif;
                        height: 100%; box-sizing: border-box;">

                <!-- Başlık -->
                <div style="font-size: 15px; font-weight: 700; color: #1a2b4a;
                            margin-bottom: 10px; display: flex; align-items: center; gap: 8px;">
                    <span>🔍</span><span>Style Arama</span>
                </div>

                <!-- Arama Kutusu -->
                <div style="display: flex; gap: 6px; margin-bottom: 10px;">
                    <input
                        id="search-input"
                        type="text"
                        placeholder="Style Code yazın (örn: IW6260002169)"
                        style="flex: 1; padding: 8px 10px; border: 2px solid #d0d5dd;
                               border-radius: 4px; font-size: 13px;
                               outline: none; box-sizing: border-box;
                               transition: border-color 0.15s;" />
                    <button
                        id="clear-btn"
                        type="button"
                        style="padding: 8px 12px; background: #6c757d; color: white;
                               border: none; border-radius: 4px; font-size: 13px;
                               cursor: pointer; white-space: nowrap;">
                        ✕ Temizle
                    </button>
                </div>

                <!-- Sonuç sayacı -->
                <div id="result-count"
                     style="font-size: 12px; color: #888; margin-bottom: 6px; min-height: 16px;"></div>

                <!-- Sonuç Listesi -->
                <div id="results-container"
                     style="background: white; border-radius: 6px;
                            border: 1px solid #e1e4e8; overflow-y: auto;
                            max-height: 420px;">
                    <div id="results-inner"
                         style="padding: 30px; text-align: center; color: #aaa; font-size: 13px;">
                        Style Code'u tam olarak yazın (örn: IW6260002169)
                    </div>
                </div>
            </div>
        `;
        this.container.html(html);
    }

    // ─── Event Handler'ları Bağla ─────────────────────────────────────────────
    private attachSearchHandler() {
        const $input  = this.container.find('#search-input');
        const $clear  = this.container.find('#clear-btn');

        // Event delegation — dinamik eklenen .nav-btn'ler için container'da dinle
        this.container.on('click', '.nav-btn', (e: JQuery.ClickEvent) => {
            e.stopPropagation();
            const $btn = $(e.currentTarget);
            const styleId = parseInt($btn.data('style-id') as string);
            $btn.text('Açılıyor…').css('opacity', '0.7');
            this.navigateToPLM(styleId);
        });

        // Debounced arama (400ms)
        $input.on('input', () => {
            clearTimeout(this.searchTimer);
            const term = ($input.val() as string).trim();

            if (term.length === 0) {
                this.renderPlaceholder('Style Code\'u tam olarak yazın (örn: IW6260002169)');
                this.container.find('#result-count').text('');
                return;
            }
            if (term.length < 5) {
                this.renderPlaceholder('Devam edin… (' + term.length + ' karakter)');
                return;
            }

            this.renderLoading();
            this.searchTimer = setTimeout(() => {
                this.searchStyles(term);
            }, 400);
        });

        // Enter ile de ara
        $input.on('keydown', (e: JQuery.KeyDownEvent) => {
            if (e.key === 'Enter') {
                clearTimeout(this.searchTimer);
                const term = ($input.val() as string).trim();
                if (term.length >= 5) {
                    this.renderLoading();
                    this.searchStyles(term);
                }
            }
        });

        // Temizle
        $clear.on('click', () => {
            $input.val('');
            this.container.find('#result-count').text('');
            this.renderPlaceholder('Aramak istediğiniz style kodunu yazın…');
        });
    }

    // ─── OData API Çağrısı ────────────────────────────────────────────────────
    private searchStyles(term: string) {
        Log.debug('[StyleSearch] Searching: ' + term);

        // Exact match — StyleCode eq 'IW6260002169'
        const url = `/FASHIONPLM/odata2/api/odata2/Style?$filter=StyleCode eq '${term}'&$select=StyleId,StyleCode,Name,Status,ERPCode&$top=10`;

        const request = {
            method: "GET",
            url: url,
            cache: false
        };

        this.widgetContext.executeIonApiAsync(request).subscribe(
            (response: any) => {
                Log.debug('[StyleSearch] Raw response: ' + JSON.stringify(response?.data));
                const results: StyleResult[] = response?.data?.value || [];
                Log.debug('[StyleSearch] Found: ' + results.length + ' results for term: ' + term);
                this.renderResults(results, term);
            },
            (error: any) => {
                Log.error('[StyleSearch] API error: ' + JSON.stringify(error));
                const errMsg = error?.status
                    ? 'HTTP ' + error.status + ': ' + (error.statusText || 'Bilinmeyen hata')
                    : 'API bağlantı hatası';
                this.renderError(errMsg);
            }
        );
    }

    // ─── Sonuçları Render Et ──────────────────────────────────────────────────
    private renderResults(results: StyleResult[], term: string) {
        const $count   = this.container.find('#result-count');
        const $inner   = this.container.find('#results-inner');

        if (results.length === 0) {
            $count.text('');
            $inner.html(`
                <div style="padding: 30px; text-align: center; color: #aaa; font-size: 13px;">
                    😕 "<strong>${term}</strong>" için sonuç bulunamadı.
                </div>
            `);
            return;
        }

        $count.text(`${results.length} sonuç bulundu`);

        const rows = results.map((s, idx) => {
            const statusColor = this.statusColor(s.Status);
            const statusLabel = this.statusLabel(s.Status);
            const bg = idx % 2 === 0 ? '#ffffff' : '#f8f9fb';
            // StyleCode içinde aranan terimi highlight et
            const highlighted = s.StyleCode.replace(
                new RegExp(term, 'gi'),
                (m: string) => `<mark style="background:#fff176; padding:0 2px; border-radius:2px;">${m}</mark>`
            );

            return `
                <div
                    data-style-id="${s.StyleId}"
                    style="display: flex; align-items: center; justify-content: space-between;
                           padding: 10px 14px; border-bottom: 1px solid #eef0f3;
                           background: ${bg}; cursor: default;">

                    <!-- Sol: Code + Name -->
                    <div style="flex: 1; min-width: 0;">
                        <div style="font-size: 13px; font-weight: 700; color: #1a2b4a;
                                    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                            ${highlighted}
                        </div>
                        <div style="font-size: 12px; color: #555; margin-top: 2px;
                                    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                            ${s.Name || '—'}
                            ${s.ERPCode ? `<span style="color:#999; margin-left:6px;">(ERP: ${s.ERPCode})</span>` : ''}
                        </div>
                    </div>

                    <!-- Orta: Status badge -->
                    <div style="margin: 0 12px; flex-shrink: 0;">
                        <span style="background: ${statusColor.bg}; color: ${statusColor.text};
                                     padding: 2px 8px; border-radius: 10px; font-size: 11px;
                                     font-weight: 600; white-space: nowrap;">
                            ${statusLabel}
                        </span>
                    </div>

                    <!-- Sağ: Drillback butonu — Ming.le applicationDrillback API -->
                    <button
                        class="nav-btn"
                        data-style-id="${s.StyleId}"
                        type="button"
                        style="flex-shrink: 0; display: inline-flex; align-items: center; gap: 4px;
                               padding: 5px 10px; background: #2578a9; color: white;
                               border: none; border-radius: 4px; font-size: 12px; font-weight: 600;
                               cursor: pointer; white-space: nowrap;
                               pointer-events: all; position: relative; z-index: 10;">
                        PLM'de Aç ↗
                    </button>
                </div>
            `;
        }).join('');

        $inner.html(rows);
    }

    // ─── PLM'e Git — Ming.le resmi drillback API ──────────────────────────────
    private navigateToPLM(styleId: number) {
        const drillbackUrl = `?LogicalId=lid://infor.fashionplm.fplm&module=styles&moduleId=${styleId}`;
        Log.debug('[StyleSearch] Drillback to: ' + drillbackUrl);

        // infor.d.ts'den resmi API:
        // infor.companyon.client.sendPrepareDrillbackMessage(link: string): void
        infor.companyon.client.sendPrepareDrillbackMessage(drillbackUrl);
    }

    // ─── Yardımcı Render Fonksiyonları ────────────────────────────────────────
    private renderLoading() {
        this.container.find('#results-inner').html(`
            <div style="padding: 30px; text-align: center; color: #555; font-size: 13px;">
                <div style="border: 3px solid rgba(0,0,0,0.1); border-left-color: #2578a9;
                            border-radius: 50%; width: 28px; height: 28px;
                            animation: spin 0.8s linear infinite;
                            margin: 0 auto 12px auto;"></div>
                Aranıyor…
            </div>
            <style>@keyframes spin { to { transform: rotate(360deg); } }</style>
        `);
    }

    private renderPlaceholder(msg: string) {
        this.container.find('#results-inner').html(`
            <div style="padding: 30px; text-align: center; color: #aaa; font-size: 13px;">
                ${msg}
            </div>
        `);
    }

    private renderError(msg: string) {
        this.container.find('#result-count').text('');
        this.container.find('#results-inner').html(`
            <div style="padding: 30px; text-align: center; color: #dc3545;
                        font-size: 13px; font-weight: 600;">
                ❌ ${msg}
            </div>
        `);
    }

    // ─── Status Helpers ───────────────────────────────────────────────────────
    private statusLabel(status: number): string {
        const map: Record<number, string> = {
            1: "Taslak", 2: "Aktif", 3: "Pasif", 4: "İptal"
        };
        return map[status] || String(status);
    }

    private statusColor(status: number): { bg: string; text: string } {
        const map: Record<number, { bg: string; text: string }> = {
            1: { bg: "#fff3cd", text: "#856404" },
            2: { bg: "#d4edda", text: "#155724" },
            3: { bg: "#e2e3e5", text: "#383d41" },
            4: { bg: "#f8d7da", text: "#721c24" }
        };
        return map[status] || { bg: "#e2e3e5", text: "#383d41" };
    }
}

export const widgetFactory = (context: IWidgetContext): IWidgetInstance => {
    return new StyleSearchWidget(context);
};
