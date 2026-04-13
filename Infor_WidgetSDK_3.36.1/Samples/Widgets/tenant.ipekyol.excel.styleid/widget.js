System.register(["lime"], function (exports_1, context_1) {
    "use strict";
    var lime_1, ExcelStyleIdWidget, widgetFactory;
    var __moduleName = context_1 && context_1.id;
    return {
        setters: [
            function (lime_1_1) {
                lime_1 = lime_1_1;
            }
        ],
        execute: function () {
            ExcelStyleIdWidget = class ExcelStyleIdWidget {
                constructor(context) {
                    this.rows = [];
                    this.sheetJsLoaded = false;
                    this.widgetContext = context;
                    this.container = this.widgetContext.getElement();
                    this.loadSheetJs().then(() => {
                        this.render();
                    });
                }
                settingsSaved() { }
                // ── SheetJS'i CDN'den yükle ──────────────────────────────────────────────
                loadSheetJs() {
                    return new Promise((resolve) => {
                        if (window.XLSX) {
                            this.sheetJsLoaded = true;
                            resolve();
                            return;
                        }
                        const script = document.createElement("script");
                        script.src = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
                        script.onload = () => {
                            this.sheetJsLoaded = true;
                            lime_1.Log.debug("[ExcelStyleId] SheetJS loaded");
                            resolve();
                        };
                        script.onerror = () => {
                            lime_1.Log.error("[ExcelStyleId] SheetJS load failed");
                            resolve();
                        };
                        document.head.appendChild(script);
                    });
                }
                // ── Ana UI ───────────────────────────────────────────────────────────────
                render() {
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
                    cursor: pointer;
                    transition: border-color 0.15s;
                }
                .esw-upload-area:hover { border-color: #2578a9; }
                .esw-upload-area input { display: none; }
                .esw-upload-label {
                    font-size: 13px;
                    color: #555;
                    cursor: pointer;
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
                .esw-info {
                    font-size: 12px;
                    color: #888;
                }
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
                    <input type="file" id="file-input" accept=".xlsx,.xls,.csv" />
                    <div class="esw-upload-label" id="file-label">
                        Excel dosyasını seçin veya buraya sürükleyin (.xlsx)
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
                attachEvents() {
                    const $fileInput = this.container.find('#file-input');
                    const $browseBtn = this.container.find('#browse-btn');
                    const $runBtn = this.container.find('#run-btn');
                    const $clearBtn = this.container.find('#clear-btn');
                    const $dropArea = this.container.find('#drop-area');
                    $browseBtn.on('click', () => $fileInput.trigger('click'));
                    $fileInput.on('change', (e) => {
                        const file = e.target.files?.[0];
                        if (file)
                            this.parseExcel(file);
                    });
                    // Drag & drop
                    $dropArea.on('dragover', (e) => {
                        e.preventDefault();
                        $dropArea.css('border-color', '#2578a9');
                    });
                    $dropArea.on('dragleave', () => {
                        $dropArea.css('border-color', '#c0c8d8');
                    });
                    $dropArea.on('drop', (e) => {
                        e.preventDefault();
                        $dropArea.css('border-color', '#c0c8d8');
                        const file = e.originalEvent?.dataTransfer?.files?.[0];
                        if (file)
                            this.parseExcel(file);
                    });
                    $runBtn.on('click', () => this.runQueries());
                    $clearBtn.on('click', () => this.clearAll());
                }
                // ── Excel parse (SheetJS) ────────────────────────────────────────────────
                parseExcel(file) {
                    if (!this.sheetJsLoaded || !window.XLSX) {
                        this.showSummary("❌ SheetJS yüklenemedi, sayfayı yenileyin", "red");
                        return;
                    }
                    const XLSX = window.XLSX;
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        try {
                            const data = new Uint8Array(e.target.result);
                            const wb = XLSX.read(data, { type: 'array' });
                            const ws = wb.Sheets[wb.SheetNames[0]];
                            const json = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
                            // İlk satır header mı kontrol et
                            let startRow = 0;
                            if (json.length > 0) {
                                const firstCell = String(json[0][0]).trim().toLowerCase();
                                if (firstCell === 'styleid' || firstCell === 'style_id' || isNaN(Number(firstCell))) {
                                    startRow = 1; // header satırını atla
                                }
                            }
                            const ids = [];
                            for (let r = startRow; r < json.length; r++) {
                                const val = json[r][0];
                                const num = parseInt(String(val).trim());
                                if (!isNaN(num) && num > 0) {
                                    ids.push(num);
                                }
                            }
                            if (ids.length === 0) {
                                this.showSummary("⚠️ Geçerli StyleId bulunamadı", "orange");
                                return;
                            }
                            this.rows = ids.map(id => ({ styleId: id, styleCode: null, status: "pending" }));
                            this.container.find('#file-label').text(`✅ ${file.name} — ${ids.length} StyleId okundu`);
                            this.container.find('#run-btn').prop('disabled', false);
                            this.container.find('#clear-btn').prop('disabled', false);
                            this.showSummary(`${ids.length} StyleId yüklendi. "Sorguyu Başlat" butonuna basın.`, "");
                            this.renderTable();
                            lime_1.Log.debug(`[ExcelStyleId] Parsed ${ids.length} IDs from ${file.name}`);
                        }
                        catch (err) {
                            lime_1.Log.error('[ExcelStyleId] Parse error: ' + String(err));
                            this.showSummary("❌ Dosya okunamadı: " + String(err?.message || err), "red");
                        }
                    };
                    reader.readAsArrayBuffer(file);
                }
                // ── API sorguları (sıralı, her biri 300ms ara ile) ───────────────────────
                async runQueries() {
                    if (this.rows.length === 0)
                        return;
                    this.container.find('#run-btn').prop('disabled', true);
                    this.container.find('#clear-btn').prop('disabled', true);
                    this.container.find('#progress-area').show();
                    let doneCount = 0;
                    for (let i = 0; i < this.rows.length; i++) {
                        const row = this.rows[i];
                        row.status = "loading";
                        this.updateRow(i);
                        this.container.find('#progress-text').text(`Sorgulanıyor… ${i + 1} / ${this.rows.length}`);
                        try {
                            const code = await this.fetchStyleCode(row.styleId);
                            row.styleCode = code;
                            row.status = "done";
                        }
                        catch (err) {
                            row.status = "error";
                            row.error = String(err?.message || err || "API hatası");
                            lime_1.Log.error(`[ExcelStyleId] StyleId ${row.styleId} error: ${row.error}`);
                        }
                        doneCount++;
                        this.updateRow(i);
                        // API'yi çok hızlı çağırmamak için kısa bekleme
                        if (i < this.rows.length - 1) {
                            await this.delay(300);
                        }
                    }
                    this.container.find('#progress-area').hide();
                    this.container.find('#clear-btn').prop('disabled', false);
                    const errorCount = this.rows.filter(r => r.status === "error").length;
                    const doneMsg = errorCount > 0
                        ? `✅ Tamamlandı: ${doneCount - errorCount} başarılı, ${errorCount} hatalı`
                        : `✅ Tamamlandı: ${doneCount} StyleId sorgulandı`;
                    this.showSummary(doneMsg, errorCount > 0 ? "orange" : "green");
                    lime_1.Log.debug(`[ExcelStyleId] All done. ${doneCount} queried.`);
                }
                // ── Tek StyleId API çağrısı ───────────────────────────────────────────────
                fetchStyleCode(styleId) {
                    return new Promise((resolve, reject) => {
                        const url = `/FASHIONPLM/odata2/api/odata2/Style?$filter=StyleId eq ${styleId}&$select=StyleId,StyleCode`;
                        const request = { method: "GET", url, cache: false };
                        this.widgetContext.executeIonApiAsync(request).subscribe((response) => {
                            const items = response?.data?.value;
                            if (items && items.length > 0 && items[0].StyleCode) {
                                resolve(items[0].StyleCode);
                            }
                            else {
                                reject(new Error("Kayıt bulunamadı"));
                            }
                        }, (error) => {
                            reject(new Error(error?.status ? `HTTP ${error.status}` : "API bağlantı hatası"));
                        });
                    });
                }
                // ── Tablo render / güncelle ───────────────────────────────────────────────
                renderTable() {
                    this.container.find('#empty-msg').hide();
                    const $table = this.container.find('#result-table');
                    $table.show();
                    const $body = this.container.find('#result-body');
                    $body.empty();
                    this.rows.forEach((row, idx) => {
                        $body.append(this.buildRow(row, idx));
                    });
                }
                updateRow(idx) {
                    const row = this.rows[idx];
                    const $tr = this.container.find(`#result-body tr[data-idx="${idx}"]`);
                    if ($tr.length) {
                        $tr.replaceWith(this.buildRow(row, idx));
                    }
                }
                buildRow(row, idx) {
                    const badgeClass = `badge badge-${row.status}`;
                    const statusLabel = {
                        pending: "Bekliyor",
                        loading: "Sorgulanıyor…",
                        done: "Tamamlandı",
                        error: "Hata"
                    };
                    const styleCodeCell = row.status === "done"
                        ? `<strong>${this.escape(row.styleCode || "")}</strong>`
                        : row.status === "error"
                            ? `<span style="color:#dc3545; font-size:11px;">${this.escape(row.error || "Hata")}</span>`
                            : "—";
                    const spinner = row.status === "loading"
                        ? `<span class="esw-spinner" style="vertical-align:middle;"></span> `
                        : "";
                    return `
            <tr data-idx="${idx}">
                <td style="color:#888; width:36px;">${idx + 1}</td>
                <td><strong>${row.styleId}</strong></td>
                <td>${styleCodeCell}</td>
                <td>${spinner}<span class="${badgeClass}">${statusLabel[row.status]}</span></td>
            </tr>
        `;
                }
                // ── Temizle ───────────────────────────────────────────────────────────────
                clearAll() {
                    this.rows = [];
                    this.container.find('#file-input').val('');
                    this.container.find('#file-label').text('Excel dosyasını seçin veya buraya sürükleyin (.xlsx)');
                    this.container.find('#run-btn').prop('disabled', true);
                    this.container.find('#clear-btn').prop('disabled', true);
                    this.container.find('#result-table').hide();
                    this.container.find('#result-body').empty();
                    this.container.find('#empty-msg').show();
                    this.container.find('#progress-area').hide();
                    this.showSummary("", "");
                }
                // ── Yardımcılar ───────────────────────────────────────────────────────────
                showSummary(msg, color) {
                    const $el = this.container.find('#summary-text');
                    $el.text(msg);
                    $el.css('color', color || '#888');
                }
                escape(str) {
                    const d = document.createElement('div');
                    d.textContent = str;
                    return d.innerHTML;
                }
                delay(ms) {
                    return new Promise(resolve => setTimeout(resolve, ms));
                }
            };
            exports_1("widgetFactory", widgetFactory = (context) => {
                return new ExcelStyleIdWidget(context);
            });
        }
    };
});
//# sourceMappingURL=widget.js.map