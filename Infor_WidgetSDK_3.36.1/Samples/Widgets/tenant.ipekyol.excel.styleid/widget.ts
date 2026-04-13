import { IWidgetContext, IWidgetInstance, Log } from "lime";

interface StyleRow {
    styleId: number;
    styleCode: string | null;
    status: "pending" | "loading" | "done" | "error";
    error?: string;
}

class ExcelStyleIdWidget implements IWidgetInstance {
    private widgetContext: IWidgetContext;
    private container: JQuery;
    private rows: StyleRow[] = [];

    constructor(context: IWidgetContext) {
        this.widgetContext = context;
        this.container = this.widgetContext.getElement();
        this.render();
    }

    settingsSaved(): void {}

    // ── Ana UI ───────────────────────────────────────────────────────────────
    private render() {
        this.container.html(`
            <style>
                .esw-wrap {
                    font-family: 'Source Sans Pro', Arial, sans-serif;
                    padding: 14px;
                    background: #f5f6fa;
                    height: 100%;
                    box-sizing: border-box;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                }
                .esw-header {
                    font-size: 15px;
                    font-weight: 700;
                    color: #1a2b4a;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .esw-upload-area {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    background: white;
                    border: 2px dashed #c0c8d8;
                    border-radius: 8px;
                    padding: 16px 18px;
                    transition: border-color 0.15s;
                }
                .esw-upload-area:hover { border-color: #2578a9; }
                .esw-upload-area input { display: none; }
                .esw-upload-label {
                    font-size: 13px;
                    color: #555;
                    flex: 1;
                }
                .esw-btn {
                    padding: 8px 16px;
                    background: #2578a9;
                    color: white;
                    border: none;
                    border-radius: 4px;
                    font-size: 13px;
                    font-weight: 600;
                    cursor: pointer;
                    white-space: nowrap;
                    transition: background 0.15s;
                }
                .esw-btn:hover:not(:disabled) { background: #1d5f8a; }
                .esw-btn:disabled { background: #aaa; cursor: not-allowed; }
                .esw-btn-danger { background: #dc3545; }
                .esw-btn-danger:hover:not(:disabled) { background: #b02a37; }
                .esw-info { font-size: 12px; color: #888; }
                .esw-table-wrap {
                    background: white;
                    border-radius: 8px;
                    border: 1px solid #e1e4e8;
                    overflow-y: auto;
                    flex: 1;
                }
                .esw-table {
                    width: 100%;
                    border-collapse: collapse;
                    font-size: 13px;
                }
                .esw-table th {
                    background: #1a2b4a;
                    color: white;
                    padding: 9px 12px;
                    text-align: left;
                    font-weight: 600;
                    position: sticky;
                    top: 0;
                }
                .esw-table td {
                    padding: 8px 12px;
                    border-bottom: 1px solid #eef0f3;
                    vertical-align: middle;
                }
                .esw-table tr:nth-child(even) td { background: #f8f9fb; }
                .esw-table tr:hover td { background: #eef4fb; }
                .badge {
                    display: inline-block;
                    padding: 2px 8px;
                    border-radius: 10px;
                    font-size: 11px;
                    font-weight: 600;
                }
                .badge-pending  { background: #e2e3e5; color: #383d41; }
                .badge-loading  { background: #fff3cd; color: #856404; }
                .badge-done     { background: #d4edda; color: #155724; }
                .badge-error    { background: #f8d7da; color: #721c24; }
                .esw-empty {
                    padding: 40px;
                    text-align: center;
                    color: #aaa;
                    font-size: 13px;
                }
                .esw-progress {
                    font-size: 12px;
                    color: #555;
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }
                .esw-spinner {
                    width: 14px; height: 14px;
                    border: 2px solid #ddd;
                    border-left-color: #2578a9;
                    border-radius: 50%;
                    animation: esw-spin 0.7s linear infinite;
                    display: inline-block;
                    flex-shrink: 0;
                }
                @keyframes esw-spin { to { transform: rotate(360deg); } }
            </style>

            <div class="esw-wrap">
                <div class="esw-header">📊 Excel StyleId Sorgulama</div>

                <div class="esw-upload-area" id="drop-area">
                    <input type="file" id="file-input" accept=".xlsx,.csv" />
                    <div class="esw-upload-label" id="file-label">
                        Excel dosyasını seçin (.xlsx) veya buraya sürükleyin
                    </div>
                    <button class="esw-btn" id="browse-btn" type="button">Dosya Seç</button>
                </div>

                <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
                    <button class="esw-btn" id="run-btn" type="button" disabled>▶ Sorguyu Başlat</button>
                    <button class="esw-btn esw-btn-danger" id="clear-btn" type="button" disabled>✕ Temizle</button>
                    <div class="esw-progress" id="progress-area" style="display:none;">
                        <span class="esw-spinner"></span>
                        <span id="progress-text">Sorgulanıyor…</span>
                    </div>
                    <div class="esw-info" id="summary-text"></div>
                </div>

                <div class="esw-table-wrap">
                    <div class="esw-empty" id="empty-msg">
                        Excel yükleyip "Sorguyu Başlat" butonuna basın
                    </div>
                    <table class="esw-table" id="result-table" style="display:none;">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>StyleId</th>
                                <th>StyleCode</th>
                                <th>Durum</th>
                            </tr>
                        </thead>
                        <tbody id="result-body"></tbody>
                    </table>
                </div>
            </div>
        `);

        this.attachEvents();
    }

    // ── Event'leri bağla ─────────────────────────────────────────────────────
    private attachEvents() {
        const $fileInput = this.container.find('#file-input');
        const $browseBtn = this.container.find('#browse-btn');
        const $runBtn    = this.container.find('#run-btn');
        const $clearBtn  = this.container.find('#clear-btn');
        const $dropArea  = this.container.find('#drop-area');

        $browseBtn.on('click', () => $fileInput.trigger('click'));

        $fileInput.on('change', (e: any) => {
            const file = e.target.files?.[0];
            if (file) { this.loadFile(file); }
        });

        $dropArea.on('dragover', (e: any) => {
            e.preventDefault();
            $dropArea.css('border-color', '#2578a9');
        });
        $dropArea.on('dragleave', () => {
            $dropArea.css('border-color', '#c0c8d8');
        });
        $dropArea.on('drop', (e: any) => {
            e.preventDefault();
            $dropArea.css('border-color', '#c0c8d8');
            const file = e.originalEvent?.dataTransfer?.files?.[0];
            if (file) { this.loadFile(file); }
        });

        $runBtn.on('click', () => this.runQueries());
        $clearBtn.on('click', () => this.clearAll());
    }

    // ── Dosya yükle (xlsx veya csv) ──────────────────────────────────────────
    private loadFile(file: File) {
        const name = file.name.toLowerCase();
        if (name.endsWith('.csv')) {
            this.parseCsv(file);
        } else {
            this.parseXlsx(file);
        }
    }

    // ── CSV parse ────────────────────────────────────────────────────────────
    private parseCsv(file: File) {
        const reader = new FileReader();
        reader.onload = (e: any) => {
            const text: string = e.target.result as string;
            const ids = this.extractIdsFromLines(text.split(/[\r\n,;]+/));
            this.applyIds(ids, file.name);
        };
        reader.readAsText(file);
    }

    // ── XLSX parse (native browser APIs — no external lib) ───────────────────
    private parseXlsx(file: File) {
        const reader = new FileReader();
        reader.onload = async (e: any) => {
            try {
                const buffer = e.target.result as ArrayBuffer;
                const ids = await this.extractIdsFromXlsx(buffer);
                this.applyIds(ids, file.name);
            } catch (err: any) {
                Log.error('[ExcelStyleId] XLSX parse error: ' + String(err));
                this.showSummary('❌ Dosya okunamadı: ' + String(err?.message || err), 'red');
            }
        };
        reader.readAsArrayBuffer(file);
    }

    // ── Minimal XLSX parser (ZIP + XML, native browser APIs) ─────────────────
    private async extractIdsFromXlsx(buffer: ArrayBuffer): Promise<number[]> {
        const bytes = new Uint8Array(buffer);

        // ZIP: End of Central Directory record — signature 0x06054b50
        let eocd = -1;
        for (let i = bytes.length - 22; i >= 0; i--) {
            if (bytes[i] === 0x50 && bytes[i + 1] === 0x4b &&
                bytes[i + 2] === 0x05 && bytes[i + 3] === 0x06) {
                eocd = i;
                break;
            }
        }
        if (eocd === -1) { throw new Error('Geçersiz xlsx dosyası'); }

        const cdOffset  = this.u32(bytes, eocd + 16);
        const numFiles  = this.u16(bytes, eocd + 10);

        // Central directory → dosya offsetlerini bul
        const fileMap: Record<string, { offset: number; compSize: number; method: number }> = {};
        let pos = cdOffset;
        for (let i = 0; i < numFiles; i++) {
            if (bytes[pos] !== 0x50 || bytes[pos + 1] !== 0x4b) { break; }
            const method    = this.u16(bytes, pos + 10);
            const compSize  = this.u32(bytes, pos + 20);
            const fnLen     = this.u16(bytes, pos + 28);
            const extraLen  = this.u16(bytes, pos + 30);
            const cmtLen    = this.u16(bytes, pos + 32);
            const lhOffset  = this.u32(bytes, pos + 42);
            const fileName  = new TextDecoder().decode(bytes.slice(pos + 46, pos + 46 + fnLen));
            fileMap[fileName] = { offset: lhOffset, compSize, method };
            pos += 46 + fnLen + extraLen + cmtLen;
        }

        // Shared strings (varsa)
        let sharedStrings: string[] = [];
        if (fileMap['xl/sharedStrings.xml']) {
            const xml = await this.readZipEntry(bytes, fileMap['xl/sharedStrings.xml']);
            sharedStrings = this.parseSharedStrings(xml);
        }

        // Sheet1 XML
        const sheetKey = fileMap['xl/worksheets/sheet1.xml']
            ? 'xl/worksheets/sheet1.xml'
            : Object.keys(fileMap).find(k => k.startsWith('xl/worksheets/') && k.endsWith('.xml'));

        if (!sheetKey) { throw new Error('Worksheet bulunamadı'); }

        const sheetXml = await this.readZipEntry(bytes, fileMap[sheetKey]);
        return this.parseSheetIds(sheetXml, sharedStrings);
    }

    // ── ZIP entry'yi decompress et ───────────────────────────────────────────
    private async readZipEntry(
        bytes: Uint8Array,
        entry: { offset: number; compSize: number; method: number }
    ): Promise<string> {
        const fnLen    = this.u16(bytes, entry.offset + 26);
        const exLen    = this.u16(bytes, entry.offset + 28);
        const dataStart = entry.offset + 30 + fnLen + exLen;
        const raw      = bytes.slice(dataStart, dataStart + entry.compSize);

        if (entry.method === 0) {
            return new TextDecoder().decode(raw);
        }

        const ds = new (window as any).DecompressionStream('deflate-raw');
        const writer = ds.writable.getWriter();
        writer.write(raw);
        writer.close();

        const chunks: Uint8Array[] = [];
        const reader = ds.readable.getReader();
        let reading = true;
        while (reading) {
            const { done, value } = await reader.read();
            reading = !done;
            if (!done) { chunks.push(value as Uint8Array); }
        }

        const total  = chunks.reduce((s: number, c: Uint8Array) => s + c.length, 0);
        const result = new Uint8Array(total);
        let off = 0;
        for (const chunk of chunks) { result.set(chunk, off); off += chunk.length; }
        return new TextDecoder().decode(result);
    }

    // ── sharedStrings.xml parse ──────────────────────────────────────────────
    private parseSharedStrings(xml: string): string[] {
        const doc = new DOMParser().parseFromString(xml, 'text/xml');
        const items = doc.querySelectorAll('si');
        const result: string[] = [];
        items.forEach(si => { result.push(si.textContent || ''); });
        return result;
    }

    // ── sheet1.xml'den StyleId'leri çıkar ───────────────────────────────────
    private parseSheetIds(xml: string, sharedStrings: string[]): number[] {
        const doc  = new DOMParser().parseFromString(xml, 'text/xml');
        const rows = doc.querySelectorAll('row');
        const ids: number[] = [];
        let firstRow = true;

        rows.forEach(row => {
            // Sadece A kolonundaki hücreyi al
            const cells = row.querySelectorAll('c');
            let aCell: Element | null = null;
            cells.forEach(c => {
                const ref = c.getAttribute('r') || '';
                if (/^A\d+$/.test(ref)) { aCell = c; }
            });
            if (!aCell) { return; }

            const vEl  = (aCell as Element).querySelector('v');
            const type = (aCell as Element).getAttribute('t');
            const raw  = vEl ? (vEl.textContent || '').trim() : '';

            let strVal = raw;
            if (type === 's') {
                strVal = sharedStrings[parseInt(raw)] || '';
            }

            const num = parseInt(strVal);
            if (!isNaN(num) && num > 0) {
                // İlk satır sayısal değilse (header) atla
                if (firstRow && isNaN(parseInt(strVal))) { firstRow = false; return; }
                ids.push(num);
            }
            firstRow = false;
        });

        return ids;
    }

    // ── Satırlardan id çıkar (CSV için) ─────────────────────────────────────
    private extractIdsFromLines(lines: string[]): number[] {
        const ids: number[] = [];
        lines.forEach(line => {
            const trimmed = line.trim();
            const num = parseInt(trimmed);
            if (!isNaN(num) && num > 0) { ids.push(num); }
        });
        return ids;
    }

    // ── Id'leri tabloya uygula ───────────────────────────────────────────────
    private applyIds(ids: number[], fileName: string) {
        if (ids.length === 0) {
            this.showSummary('⚠️ Geçerli StyleId bulunamadı', 'orange');
            return;
        }
        this.rows = ids.map(id => ({ styleId: id, styleCode: null, status: 'pending' as const }));
        this.container.find('#file-label').text(`✅ ${fileName} — ${ids.length} StyleId okundu`);
        this.container.find('#run-btn').prop('disabled', false);
        this.container.find('#clear-btn').prop('disabled', false);
        this.showSummary(`${ids.length} StyleId yüklendi. "Sorguyu Başlat" butonuna basın.`, '');
        this.renderTable();
        Log.debug(`[ExcelStyleId] Loaded ${ids.length} IDs from ${fileName}`);
    }

    // ── API sorguları ────────────────────────────────────────────────────────
    private async runQueries() {
        if (this.rows.length === 0) { return; }

        this.container.find('#run-btn').prop('disabled', true);
        this.container.find('#clear-btn').prop('disabled', true);
        this.container.find('#progress-area').show();

        let doneCount = 0;

        for (let i = 0; i < this.rows.length; i++) {
            const row = this.rows[i];
            row.status = 'loading';
            this.updateRow(i);
            this.container.find('#progress-text').text(`Sorgulanıyor… ${i + 1} / ${this.rows.length}`);

            try {
                row.styleCode = await this.fetchStyleCode(row.styleId);
                row.status = 'done';
            } catch (err: any) {
                row.status = 'error';
                row.error  = String(err?.message || err || 'API hatası');
                Log.error(`[ExcelStyleId] StyleId ${row.styleId} error: ${row.error}`);
            }

            doneCount++;
            this.updateRow(i);

            if (i < this.rows.length - 1) { await this.delay(300); }
        }

        this.container.find('#progress-area').hide();
        this.container.find('#clear-btn').prop('disabled', false);

        const errCount = this.rows.filter(r => r.status === 'error').length;
        this.showSummary(
            errCount > 0
                ? `✅ Tamamlandı: ${doneCount - errCount} başarılı, ${errCount} hatalı`
                : `✅ Tamamlandı: ${doneCount} StyleId sorgulandı`,
            errCount > 0 ? 'orange' : 'green'
        );
    }

    // ── Tek StyleId API çağrısı ───────────────────────────────────────────────
    private fetchStyleCode(styleId: number): Promise<string> {
        return new Promise((resolve, reject) => {
            const url = `/FASHIONPLM/odata2/api/odata2/Style?$filter=StyleId eq ${styleId}&$select=StyleId,StyleCode`;
            this.widgetContext.executeIonApiAsync({ method: 'GET', url, cache: false }).subscribe(
                (response: any) => {
                    const items = response?.data?.value;
                    if (items && items.length > 0 && items[0].StyleCode) {
                        resolve(items[0].StyleCode);
                    } else {
                        reject(new Error('Kayıt bulunamadı'));
                    }
                },
                (error: any) => {
                    reject(new Error(error?.status ? `HTTP ${error.status}` : 'API bağlantı hatası'));
                }
            );
        });
    }

    // ── Tablo render / güncelle ───────────────────────────────────────────────
    private renderTable() {
        this.container.find('#empty-msg').hide();
        const $table = this.container.find('#result-table');
        $table.show();
        const $body = this.container.find('#result-body');
        $body.empty();
        this.rows.forEach((row, idx) => { $body.append(this.buildRow(row, idx)); });
    }

    private updateRow(idx: number) {
        const $tr = this.container.find(`#result-body tr[data-idx="${idx}"]`);
        if ($tr.length) { $tr.replaceWith(this.buildRow(this.rows[idx], idx)); }
    }

    private buildRow(row: StyleRow, idx: number): string {
        const labels: Record<StyleRow['status'], string> = {
            pending: 'Bekliyor', loading: 'Sorgulanıyor…', done: 'Tamamlandı', error: 'Hata'
        };
        const codeCell = row.status === 'done'
            ? `<strong>${this.esc(row.styleCode || '')}</strong>`
            : row.status === 'error'
                ? `<span style="color:#dc3545;font-size:11px;">${this.esc(row.error || 'Hata')}</span>`
                : '—';
        const spinner = row.status === 'loading' ? `<span class="esw-spinner" style="vertical-align:middle;"></span> ` : '';
        return `<tr data-idx="${idx}">
            <td style="color:#888;width:36px;">${idx + 1}</td>
            <td><strong>${row.styleId}</strong></td>
            <td>${codeCell}</td>
            <td>${spinner}<span class="badge badge-${row.status}">${labels[row.status]}</span></td>
        </tr>`;
    }

    // ── Temizle ───────────────────────────────────────────────────────────────
    private clearAll() {
        this.rows = [];
        this.container.find('#file-input').val('');
        this.container.find('#file-label').text('Excel dosyasını seçin (.xlsx) veya buraya sürükleyin');
        this.container.find('#run-btn').prop('disabled', true);
        this.container.find('#clear-btn').prop('disabled', true);
        this.container.find('#result-table').hide();
        this.container.find('#result-body').empty();
        this.container.find('#empty-msg').show();
        this.container.find('#progress-area').hide();
        this.showSummary('', '');
    }

    // ── Yardımcılar ───────────────────────────────────────────────────────────
    private showSummary(msg: string, color: string) {
        const $el = this.container.find('#summary-text');
        $el.text(msg).css('color', color || '#888');
    }

    private esc(str: string): string {
        const d = document.createElement('div');
        d.textContent = str;
        return d.innerHTML;
    }

    private delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    private u16(b: Uint8Array, o: number): number {
        return b[o] | (b[o + 1] << 8);
    }

    private u32(b: Uint8Array, o: number): number {
        return (b[o] | (b[o + 1] << 8) | (b[o + 2] << 16) | (b[o + 3] << 24)) >>> 0;
    }
}

export const widgetFactory = (context: IWidgetContext): IWidgetInstance => {
    return new ExcelStyleIdWidget(context);
};
