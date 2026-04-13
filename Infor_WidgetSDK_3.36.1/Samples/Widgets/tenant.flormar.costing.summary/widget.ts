import { IWidgetContext, IWidgetInstance, Log } from "lime";

// ============================================================
// FLORMAR — MALİYET ÖZETİ & KARŞILAŞTIRMA  v3.0
// ⚠️  Tüm stiller inline — Ming.le CSS override'ına karşı
// ============================================================

interface CostDef { code: string; label: string; isTotal?: boolean; pct?: boolean; }
const COST_DEFS: CostDef[] = [
    { code: "YM01",  label: "Yarı Mamül Fiyatı" },
    { code: "TPAC",  label: "Toplam Paketleme Fiyatı" },
    { code: "TCON",  label: "Toplam Conversion Fiyatı" },
    { code: "WST01", label: "Fire Oranı",          pct: true },
    { code: "OTV",   label: "OTV Vergi Oranı",     pct: true },
    { code: "EXP",   label: "Export Maliyeti" },
    { code: "TOTAL", label: "Toplam Maliyet",       isTotal: true },
];

interface MetricDef {
    key:    string;
    label:  string;
    unit?:  string;
    pct?:   boolean;
    lowerGood?: boolean; // true → düşük değer daha iyi (maliyet gibi)
    dec?:   number;
}
const METRIC_DEFS: MetricDef[] = [
    { key: "psf",         label: "PSF",              unit: "₺",  dec: 0 },
    { key: "karMarji",    label: "Kar Marjı",         pct: true,  dec: 1 },
    { key: "quantity",    label: "Sipariş Adet",      unit: "ad", dec: 0 },
    { key: "totalSales",  label: "Toplam Satış Adet", unit: "ad", dec: 0 },
    { key: "sellThrough", label: "Sell Through",      pct: true,  dec: 1 },
    { key: "gmroi",       label: "GMROI",             unit: "x",  dec: 2 },
];

interface CostSnapshot {
    styleId:     number;
    styleCode:   string;
    supName:     string;
    supStatus:   number;
    hasCosting:  boolean;
    values:      Record<string, number>;
    psf:         number;
    karMarji:    number;
    totalSales:  number;
    sellThrough: number;
    gmroi:       number;
    quantity:    number;
}

interface BoardStyle {
    styleId:     number;
    styleCode:   string;
    sellThrough: number;
    gmroi:       number;
    totalSales:  number;
    karMarji:    number;
    cfilename:   string;
}

interface BenchmarkStyle {
    styleId:    number;
    styleCode:  string;
    psf:        number;
    karMarji:   number;
    quantity:   number;
    total:      number;
    hasTotal:   boolean;
    isCurrent:  boolean;
}

// ─── Palette ──────────────────────────────────────────────────
const C = {
    primary:   "#1a237e",
    primary2:  "#283593",
    accent:    "#1565c0",
    green:     "#2e7d32",
    greenL:    "#c8e6c9",
    greenD:    "#1b5e20",
    redL:      "#ffcdd2",
    redD:      "#b71c1c",
    total:     "#e8f5e9",
    totalBor:  "#66bb6a",
    txt:       "#263238",
    sub:       "#546e7a",
    muted:     "#90a4ae",
    border:    "#eceff1",
    bg:        "#eef2f7",
    white:     "#fff",
    hdr1:      "#1a237e",
    hdr2:      "#283593",
    hdr3:      "#3949ab",
};

const SPINCS = `<style>
@keyframes fcw-spin{to{transform:rotate(360deg);}}
.fcw-bcard:hover{box-shadow:0 4px 16px rgba(21,101,192,.25)!important;transform:translateY(-2px);transition:all .15s;}
</style>`;

// ─── Inline style helpers ──────────────────────────────────────
const S = {
    root:    `font-family:'Segoe UI',Roboto,Arial,sans-serif;font-size:13px;color:${C.txt};background:${C.bg};min-height:100%;`,
    hdr:     `background:linear-gradient(135deg,${C.hdr1} 0%,${C.hdr2} 60%,${C.hdr3} 100%);color:#fff;padding:18px 22px 14px;`,
    hdrTop:  `display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:12px;`,
    code:    `font-size:22px;font-weight:700;letter-spacing:1.5px;color:#fff;`,
    supBadge:`background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.3);border-radius:20px;padding:4px 14px;font-size:11px;color:#e8eaf6;display:inline-flex;align-items:center;gap:6px;`,
    tagWrap: `display:flex;flex-wrap:wrap;gap:6px;`,
    tag:     `background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);border-radius:12px;padding:4px 12px;font-size:11px;color:#c5cae9;`,
    tagS:    `color:#fff;font-weight:600;`,
    secLbl:  `padding:14px 20px 8px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#607d8b;display:flex;align-items:center;gap:6px;`,
    secLine: `flex:1;height:1px;background:#cfd8dc;margin-left:6px;display:inline-block;`,
    kpiGrid: `display:grid;grid-template-columns:repeat(7,1fr);gap:8px;padding:4px 16px 12px;`,
    kpiCard: `background:#fff;border-radius:10px;padding:10px 6px 8px;box-shadow:0 1px 5px rgba(0,0,0,.07);text-align:center;overflow:hidden;`,
    kpiVal:  `font-size:15px;font-weight:700;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;`,
    kpiLbl:  `font-size:8.5px;color:#90a4ae;margin-top:5px;text-transform:uppercase;letter-spacing:.4px;`,
    kpiSub:  `font-size:7.5px;color:#b0bec5;margin-top:2px;font-style:italic;`,
    tblWrap: `margin:0 16px 14px;border-radius:10px;overflow-x:auto;box-shadow:0 2px 8px rgba(0,0,0,.09);`,
    tbl:     `width:100%;border-collapse:collapse;background:#fff;font-size:12px;`,
    th:      `padding:11px 14px;text-align:left;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;white-space:nowrap;color:#eceff1;background:${C.primary};`,
    thC:     `padding:11px 14px;text-align:right;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;white-space:nowrap;color:#eceff1;background:${C.accent};`,
    thM:     `padding:11px 14px;text-align:right;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;white-space:nowrap;color:#eceff1;background:${C.primary};`,
    thD:     `padding:11px 14px;text-align:right;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;white-space:nowrap;color:#eceff1;background:#263238;`,
    td:      `padding:9px 14px;border-bottom:1px solid ${C.border};vertical-align:middle;`,
    tdNum:   `padding:9px 14px;border-bottom:1px solid ${C.border};vertical-align:middle;text-align:right;`,
    tdCode:  `padding:9px 14px;border-bottom:1px solid ${C.border};vertical-align:middle;font-weight:700;color:#37474f;font-family:Consolas,monospace;font-size:11px;`,
    tdSub:   `padding:9px 14px;border-bottom:1px solid ${C.border};vertical-align:middle;color:${C.sub};`,
    tdMain:  `padding:9px 14px;border-bottom:1px solid ${C.border};vertical-align:middle;text-align:right;color:${C.primary};font-weight:700;`,
    tdComp:  `padding:9px 14px;border-bottom:1px solid ${C.border};vertical-align:middle;text-align:right;color:${C.accent};font-weight:600;`,
    tdDelta: `padding:9px 14px;border-bottom:1px solid ${C.border};vertical-align:middle;text-align:right;`,
    // total row
    tot:     `background:${C.total};border-top:2px solid ${C.totalBor};`,
    tdTCode: `padding:9px 14px;border-bottom:1px solid ${C.border};vertical-align:middle;font-weight:700;font-family:Consolas,monospace;font-size:11px;background:${C.total};border-top:2px solid ${C.totalBor};color:${C.greenD};`,
    tdTLbl:  `padding:9px 14px;border-bottom:1px solid ${C.border};vertical-align:middle;background:${C.total};border-top:2px solid ${C.totalBor};font-weight:700;color:${C.greenD};`,
    tdTNum:  `padding:9px 14px;border-bottom:1px solid ${C.border};vertical-align:middle;text-align:right;background:${C.total};border-top:2px solid ${C.totalBor};font-weight:700;`,
    // section header
    secRow:  `background:#f0f4ff;`,
    tdSH:    `padding:8px 14px;font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.8px;color:${C.primary};border-bottom:1px solid #c5cae9;`,
    // foot
    foot:    `text-align:right;padding:4px 20px 14px;font-size:10px;color:#b0bec5;`,
    spinner: `width:36px;height:36px;border:3px solid #e3f2fd;border-top-color:${C.primary};border-radius:50%;animation:fcw-spin .75s linear infinite;`,
    stateW:  `display:flex;flex-direction:column;align-items:center;justify-content:center;height:200px;gap:14px;`,
    stateT:  `font-size:13px;color:#90a4ae;`,
    badge:   `display:inline-block;background:#ffd740;color:${C.primary};font-size:8px;font-weight:800;border-radius:3px;padding:1px 5px;margin-right:4px;`,
    s4b:     `display:inline-block;background:#43a047;color:#fff;font-size:8px;font-weight:800;border-radius:3px;padding:1px 5px;margin-left:3px;`,
    ver:     `font-size:9px;opacity:.7;font-weight:400;margin-top:2px;`,
};

// ============================================================
class FlormarCostingWidget implements IWidgetInstance {

    private currentStyleId: number = 0;
    private mainData: any = null;
    private subCategoryId: number = 0;
    private freeField3: string = "";

    private compData: any = null;         // raw API response for comparison style
    private compSnap: CostSnapshot | null = null;
    private isLoadingComp: boolean = false;
    private compStyleId: number = 0;

    private boardStyles: BoardStyle[] = [];
    private isLoadingBoard: boolean = false;
    private showBoard: boolean = false;
    private boardFilter: string = "";

    private imageUrls: Record<number, string> = {};

    // ── Benchmark state ─────────────────────────────────────
    private divisionId: number = 0;
    private benchmarkType: "division" | "subcategory" | null = null;
    private benchmarkItems: BenchmarkStyle[] = [];
    private isLoadingBenchmark: boolean = false;
    private showBenchmark: boolean = false;
    private bmSortCol: string = "psf";
    private bmSortAsc: boolean = false;

    constructor(private ctx: IWidgetContext) {
        this.getEl().html(`<div id="fcw-inner" style="${S.root}">${this.stateHtml("empty")}</div>`);

        ctx.receive("inforBusinessContext").subscribe(
            (ctxData: any) => {
                const ent = ctxData?.entities?.find((e: any) => e.entityType === "CSPLMF_ContextMessage");
                if (ent?.moduleId) {
                    const sid = parseInt(ent.moduleId, 10);
                    if (!isNaN(sid) && sid > 0 && sid !== this.currentStyleId) {
                        this.currentStyleId = sid;
                        this.reset();
                        this.loadMain();
                    }
                } else {
                    this.setInner(this.stateHtml("empty"));
                }
            },
            (err: any) => Log.error("[FlormarCosting] ctx: " + JSON.stringify(err))
        );
    }

    settingsSaved() {}

    // ─── Core helpers ──────────────────────────────────────────
    private getEl()                  { return this.ctx.getElement(); }
    private setInner(html: string)   { this.getEl().find("#fcw-inner").html(html); }

    private reset() {
        this.mainData = null; this.compData = null; this.compSnap = null;
        this.isLoadingComp = false; this.compStyleId = 0;
        this.boardStyles = []; this.isLoadingBoard = false;
        this.showBoard = false; this.boardFilter = "";
        this.freeField3 = ""; this.subCategoryId = 0; this.imageUrls = {};
        this.divisionId = 0; this.benchmarkType = null; this.benchmarkItems = [];
        this.isLoadingBenchmark = false; this.showBenchmark = false;
        this.bmSortCol = "psf"; this.bmSortAsc = false;
    }

    private fmt(val: any, dec = 2, pct = false, unit = ""): string {
        if (val === null || val === undefined || val === "") return "—";
        const n = Number(val);
        if (isNaN(n)) return String(val);
        const s = n.toLocaleString("tr-TR", { minimumFractionDigits: dec, maximumFractionDigits: dec });
        if (pct)  return `%${s}`;
        if (unit) return `${s} ${unit}`;
        return s;
    }

    private fmtMetric(snap: CostSnapshot | null, def: MetricDef): string {
        if (!snap) return "—";
        const v = (snap as any)[def.key];
        return this.fmt(v, def.dec ?? 2, !!def.pct, def.unit ?? "");
    }

    private esc(s: string): string {
        return String(s ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
    }

    private stateHtml(type: "empty" | "loading" | "error", msg?: string): string {
        if (type === "loading") return `${SPINCS}<div style="${S.stateW}"><div style="${S.spinner}"></div><div style="${S.stateT}">${msg ?? "Yükleniyor…"}</div></div>`;
        if (type === "error")   return `<div style="${S.stateW}"><div style="font-size:40px;">⚠️</div><div style="color:#c62828;font-size:13px;font-weight:600;">${msg ?? "Hata"}</div></div>`;
        return `<div style="${S.stateW}"><div style="font-size:40px;">🔍</div><div style="${S.stateT}">Bir ürün seçin</div></div>`;
    }

    // ─── Costing helpers ───────────────────────────────────────
    private supVal(element: any, supplierId: number): number | null {
        const v = (element?.StyleCostingSupplierVals ?? [])
            .find((x: any) => x.StyleCostingSupplierId === supplierId);
        return v !== undefined ? Number(v.Value) : null;
    }

    /**
     * Always returns a snapshot (never null).
     * hasCosting=false when there are no suppliers / no costing data.
     */
    private buildSnapshot(styleData: any): CostSnapshot {
        const costing   = styleData?.StyleCosting?.[0];
        const suppliers: any[] = costing?.StyleCostSuppliers ?? [];
        const elements:  any[] = costing?.StyleCostElements  ?? [];

        const byCode: Record<string, any> = {};
        elements.forEach((e: any) => { byCode[e.Code] = e; });

        // Status=4 öncelik; yoksa ilk tedarikçi
        const mainSup = suppliers.find((s: any) => s.Status === 4) ?? suppliers[0] ?? null;

        const values: Record<string, number> = {};
        if (mainSup) {
            for (const def of COST_DEFS) {
                const el  = byCode[def.code];
                const val = el ? this.supVal(el, mainSup.Id) : null;
                values[def.code] = val ?? 0;
            }
        }

        return {
            styleId:     Number(styleData.StyleId),
            styleCode:   styleData.StyleCode ?? String(styleData.StyleId),
            supName:     mainSup?.StyleSupplier?.SupplierName ?? "",
            supStatus:   mainSup?.Status ?? 0,
            hasCosting:  !!mainSup,
            values,
            psf:         Number(styleData.FreeField4)         || 0,
            karMarji:    Number(styleData.RetailPriceMargin)  || 0,
            totalSales:  Number(styleData.MarketSpecNumber)   || 0,
            sellThrough: Number(styleData.StylePatternNumber) || 0,
            gmroi:       Number(styleData.PatternSpecNumber)  || 0,
            quantity:    Number(styleData.Quantity)           || 0,
        };
    }

    // ─── Image fetching ────────────────────────────────────────
    private fetchImages(styles: { styleId: number; cfilename: string }[]): void {
        const fileMap: Record<string, number> = {};
        for (const s of styles) { if (s.cfilename) fileMap[s.cfilename] = s.styleId; }
        const fnames = Object.keys(fileMap);
        if (!fnames.length) return;
        for (let i = 0; i < fnames.length; i += 25) this.fetchImgBatch(fnames.slice(i, i + 25), fileMap);
    }

    private fetchImgBatch(filenames: string[], fileMap: Record<string, number>): void {
        this.ctx.executeIonApiAsync({
            method: "POST",
            url: "FASHIONPLM/documents/api/document/doclib/items",
            cache: false,
            headers: { "Content-Type": "application/json" },
            data: JSON.stringify({ files: filenames })
        } as any).subscribe(
            (res: any) => {
                const raw  = res?.data;
                const list: any[] = Array.isArray(raw)              ? raw
                    : Array.isArray(raw?.documents) ? raw.documents
                    : Array.isArray(raw?.value)     ? raw.value
                    : Array.isArray(raw?.files)     ? raw.files
                    : Array.isArray(raw?.items)     ? raw.items
                    : [];
                const el = this.getEl();
                for (const item of list) {
                    const fname = item.filename ?? item.fileName ?? item.name ?? item.CFilename ?? item.FileName ?? "";
                    const url   = item.url ?? item.downloadUrl ?? item.href ?? item.fileUrl ?? item.Url ?? "";
                    if (!fname || !url) continue;
                    const sid = fileMap[fname];
                    if (!sid) continue;
                    this.imageUrls[sid] = url;
                    el.find(`.fcw-imgph[data-sid="${sid}"]`).replaceWith(
                        `<img src="${url}" style="width:100%;height:110px;object-fit:contain;display:block;" alt="${sid}" onerror="this.style.display='none'" />`
                    );
                }
            },
            (err: any) => Log.error("[FlormarCosting] imgBatch: " + JSON.stringify(err))
        );
    }

    // ─── API: Main style ──────────────────────────────────────
    private loadMain(): void {
        this.setInner(this.stateHtml("loading", "Ürün bilgileri yükleniyor…"));

        const sel = "StyleId,StyleCode,SubCategoryId,DivisionId,FreeField3,RetailPrice,NumericValue2," +
                    "RetailPriceMargin,FreeField4,Quantity,MarketSpecNumber,StylePatternNumber,PatternSpecNumber,Remark";
        const exp = [
            "STYLECOSTING($expand=STYLECOSTELEMENTS($expand=STYLECOSTINGSUPPLIERVALS)," +
            "STYLECOSTSUPPLIERS($expand=STYLESUPPLIER($select=Id,SupplierId,Code,SupplierName));$select=Id,CostModelId,CurrencyId)",
            "Division", "Brand", "Category", "SubCategory"
        ].join(",");

        this.ctx.executeIonApiAsync({
            method: "GET",
            url: `/FASHIONPLM/odata2/api/odata2/Style?$filter=StyleId eq ${this.currentStyleId}&$select=${sel}&$expand=${exp}`
        } as any).subscribe(
            (res: any) => {
                const s = res?.data?.value?.[0];
                if (!s) { this.setInner(this.stateHtml("error", "Ürün bulunamadı")); return; }
                this.mainData      = s;
                this.subCategoryId = Number(s.SubCategoryId) || 0;
                this.divisionId    = Number(s.DivisionId)    || 0;
                this.freeField3    = (s.FreeField3 ?? "").trim();
                this.render();
                if (this.freeField3) this.loadCompByCode(this.freeField3);
            },
            (err: any) => {
                Log.error("[FlormarCosting] main: " + JSON.stringify(err));
                this.setInner(this.stateHtml("error", "API hatası"));
            }
        );
    }

    // ─── API: Comp by style code ───────────────────────────────
    private loadCompByCode(styleCode: string): void {
        this.isLoadingComp = true;
        this.render();
        const exp = "STYLECOSTING($expand=STYLECOSTELEMENTS($expand=STYLECOSTINGSUPPLIERVALS)," +
                    "STYLECOSTSUPPLIERS($expand=STYLESUPPLIER($select=Id,SupplierId,Code,SupplierName));$select=Id,CostModelId,CurrencyId)";
        this.ctx.executeIonApiAsync({
            method: "GET",
            url: `/FASHIONPLM/odata2/api/odata2/Style?$filter=StyleCode eq '${styleCode}'` +
                 `&$select=StyleId,StyleCode,FreeField4,RetailPriceMargin,MarketSpecNumber,StylePatternNumber,PatternSpecNumber,Quantity,Remark` +
                 `&$expand=${exp}`
        } as any).subscribe(
            (res: any) => {
                this.isLoadingComp = false;
                const s = res?.data?.value?.[0];
                if (s) { this.compData = s; this.compStyleId = s.StyleId; this.compSnap = this.buildSnapshot(s); }
                this.render();
            },
            (err: any) => { this.isLoadingComp = false; Log.error("[FlormarCosting] compCode: " + JSON.stringify(err)); this.render(); }
        );
    }

    // ─── API: Comp by style id ────────────────────────────────
    private loadCompById(styleId: number): void {
        this.isLoadingComp = true;
        this.compStyleId   = styleId;
        this.compData      = null;
        this.compSnap      = null;
        this.showBoard     = false;
        this.render();
        const exp = "STYLECOSTING($expand=STYLECOSTELEMENTS($expand=STYLECOSTINGSUPPLIERVALS)," +
                    "STYLECOSTSUPPLIERS($expand=STYLESUPPLIER($select=Id,SupplierId,Code,SupplierName));$select=Id,CostModelId,CurrencyId)";
        this.ctx.executeIonApiAsync({
            method: "GET",
            url: `/FASHIONPLM/odata2/api/odata2/Style?$filter=StyleId eq ${styleId}` +
                 `&$select=StyleId,StyleCode,FreeField4,RetailPriceMargin,MarketSpecNumber,StylePatternNumber,PatternSpecNumber,Quantity,Remark` +
                 `&$expand=${exp}`
        } as any).subscribe(
            (res: any) => {
                this.isLoadingComp = false;
                const s = res?.data?.value?.[0];
                if (s) { this.compData = s; this.compSnap = this.buildSnapshot(s); }
                this.render();
            },
            (err: any) => { this.isLoadingComp = false; Log.error("[FlormarCosting] compId: " + JSON.stringify(err)); this.render(); }
        );
    }

    // ─── API: Board styles ────────────────────────────────────
    private loadBoard(): void {
        if (!this.subCategoryId) { this.showBoard = true; this.render(); return; }
        this.isLoadingBoard = true;
        this.showBoard      = true;
        this.render();
        this.ctx.executeIonApiAsync({
            method: "GET",
            url: `/FASHIONPLM/odata2/api/odata2/Style?` +
                 `$filter=SubCategoryId eq ${this.subCategoryId} and IsDeleted eq 0 and StyleId ne ${this.currentStyleId}` +
                 `&$select=StyleId,StyleCode,StylePatternNumber,PatternSpecNumber,MarketSpecNumber,RetailPriceMargin` +
                 `&$expand=Attachments($filter=IsDefault eq 1;$select=CFilename,Code;$top=1)` +
                 `&$orderby=StyleCode&$top=200`
        } as any).subscribe(
            (res: any) => {
                this.isLoadingBoard = false;
                const all: any[] = res?.data?.value ?? [];
                this.boardStyles = all.map((s: any) => {
                    // Önce IsDefault=1 olan, yoksa ilk attachment
                    const atts: any[] = s.Attachments ?? [];
                    const att = atts.find((a: any) => a.IsDefault === true || a.IsDefault === 1)
                             ?? atts[0]
                             ?? null;
                    return {
                        styleId:     s.StyleId,
                        styleCode:   s.StyleCode ?? String(s.StyleId),
                        sellThrough: Number(s.StylePatternNumber) || 0,
                        gmroi:       Number(s.PatternSpecNumber)  || 0,
                        totalSales:  Number(s.MarketSpecNumber)   || 0,
                        karMarji:    Number(s.RetailPriceMargin)  || 0,
                        cfilename:   att?.CFilename ?? "",
                    };
                });
                this.render();
                this.fetchImages(this.boardStyles.map(s => ({ styleId: s.styleId, cfilename: s.cfilename })));
            },
            (err: any) => { this.isLoadingBoard = false; Log.error("[FlormarCosting] board: " + JSON.stringify(err)); this.render(); }
        );
    }

    // ══════════════════════════════════════════════════════════
    //  RENDER
    // ══════════════════════════════════════════════════════════
    private render(): void {
        if (!this.mainData) return;
        const s = this.mainData;

        const costing   = s.StyleCosting?.[0];
        const elements:  any[] = costing?.StyleCostElements  ?? [];
        const suppliers: any[] = costing?.StyleCostSuppliers ?? [];
        const sortedSups = [...suppliers].sort((a: any, b: any) => (a.BOMVersionId ?? 0) - (b.BOMVersionId ?? 0));
        const byCode: Record<string, any> = {};
        elements.forEach((e: any) => { byCode[e.Code] = e; });

        const mainSup = sortedSups.find((x: any) => x.IsMainVersion);
        const status4 = suppliers.find((x: any) => x.Status === 4);

        // ── Header ────────────────────────────────────────────
        const header = `
        <div style="${S.hdr}">
            <div style="${S.hdrTop}">
                <div style="${S.code}">${this.esc(s.StyleCode ?? "—")}</div>
                ${mainSup?.StyleSupplier?.SupplierName
                    ? `<div style="${S.supBadge}">🏭 ${this.esc(mainSup.StyleSupplier.SupplierName)}</div>` : ""}
            </div>
            <div style="${S.tagWrap}">
                ${this.htag("🏢 Bölüm",       s.Division?.Name)}
                ${this.htag("🏷 Marka",        s.Brand?.Name)}
                ${this.htag("📁 Kategori",     s.Category?.Name)}
                ${this.htag("📂 Alt Kategori", s.SubCategory?.Name)}
                ${this.freeField3 ? this.htag("🔗 Kıyaslama", this.freeField3) : ""}
            </div>
        </div>`;

        // ── KPI bar ──────────────────────────────────────────
        const kpiBar = `
        <div style="${S.secLbl}">📊 Performans Metrikleri<span style="${S.secLine}"></span></div>
        <div style="${S.kpiGrid}">
            ${this.kpiCard("PSF",          this.fmt(s.FreeField4, 0, false, "₺"),            "#1565c0")}
            ${this.kpiCard("Kar Marjı",    this.fmt(s.RetailPriceMargin, 1, true),            "#2e7d32")}
            ${this.kpiCard("Sipariş Adet", this.fmt(s.Quantity, 0, false, "ad"),              "#6a1b9a")}
            ${this.kpiCard("Öneri Adet",   this.fmt(s.NumericValue2, 0, false, "ad"),         "#0277bd")}
            ${this.kpiCard("Toplam Satış", this.fmt(s.MarketSpecNumber, 0, false, "ad"),      "#e65100")}
            ${this.kpiCard("Sell Through", this.fmt(s.StylePatternNumber, 1, true),           "#ad1457", "Son 4 Hafta")}
            ${this.kpiCard("GMROI",        this.fmt(s.PatternSpecNumber, 2, false, "x"),      "#558b2f", "Son 12 Hafta")}
        </div>`;

        // ── Sell-Out trend chart ─────────────────────────────
        const trendChart = this.renderTrendChart();

        // ── Costing table (multi-supplier) ───────────────────
        const supHeaders = sortedSups.map((sup: any, i: number) => {
            const isMain = !!sup.IsMainVersion;
            const isS4   = sup.Status === 4;
            const nm     = sup.StyleSupplier?.SupplierName ?? "Tedarikçi";
            const bg     = isMain ? C.primary : C.accent;
            return `<th style="padding:11px 14px;text-align:right;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;white-space:nowrap;color:#eceff1;background:${bg};min-width:110px;">
                ${isMain ? `<span style="${S.badge}">ANA</span>` : ""}${this.esc(nm)}
                ${isS4 ? `<span style="${S.s4b}">✓ S4</span>` : ""}
                <div style="${S.ver}">${i + 1}. Ver${isMain ? " ★" : ""}${isS4 ? " · Onaylı" : ""}</div>
            </th>`;
        }).join("");

        const costRows = COST_DEFS.map(def => {
            const el  = byCode[def.code];
            const isT = !!def.isTotal;
            const isS4Row = status4 && el && this.supVal(el, status4.Id) !== null;

            const valCols = sortedSups.map((sup: any) => {
                const val    = el ? this.supVal(el, sup.Id) : null;
                const isMain = !!sup.IsMainVersion;
                const disp   = val !== null ? (def.pct ? this.fmt(val,1,true) : this.fmt(val,2)) : "—";
                const base   = isT ? S.tdTNum : S.tdNum;
                const color  = isMain ? `color:${C.primary};font-weight:700;` : "";
                return `<td style="${base}${color}">${disp}</td>`;
            }).join("");

            const s4Dot = isS4Row ? `<span title="Status=4 tedarikçi değeri mevcut" style="display:inline-block;width:6px;height:6px;border-radius:50%;background:#43a047;margin-right:4px;vertical-align:middle;"></span>` : "";

            return `<tr>
                <td style="${isT ? S.tdTCode : S.tdCode}">${def.code}</td>
                <td style="${isT ? S.tdTLbl  : S.tdSub}">${s4Dot}${def.label}</td>
                ${valCols}${sortedSups.length === 0 ? `<td style="${S.tdNum}">—</td>` : ""}
            </tr>`;
        }).join("");

        const costTable = `
        <div style="${S.secLbl}">💰 Maliyet Kalemleri<span style="${S.secLine}"></span></div>
        <div style="${S.tblWrap}">
            <table style="${S.tbl}">
                <thead><tr>
                    <th style="${S.th}width:72px;">Kod</th>
                    <th style="${S.th}">Kalem</th>
                    ${supHeaders}${sortedSups.length === 0 ? `<th style="${S.thC}">Değer</th>` : ""}
                </tr></thead>
                <tbody>${costRows}</tbody>
            </table>
        </div>`;

        // ── Comparison section ────────────────────────────────
        const compSection = this.renderComp();

        // ── Benchmark section (buttons) ───────────────────────
        const benchSection = this.renderBenchmarkSection();

        // ── Footer ───────────────────────────────────────────
        const footer = `<div style="${S.foot}">StyleId: ${s.StyleId} &nbsp;|&nbsp; ${new Date().toLocaleString("tr-TR")}</div>`;

        this.setInner(header + kpiBar + trendChart + costTable + benchSection + compSection + footer);

        if (this.showBoard)      this.getEl().find("#fcw-inner").append(this.renderBoard());
        if (this.showBenchmark)  this.getEl().find("#fcw-inner").append(this.renderBenchmarkModal());
        this.attachHandlers();
    }

    // ══════════════════════════════════════════════════════════
    //  COMPARISON SECTION  (unified side-by-side table)
    // ══════════════════════════════════════════════════════════
    private renderComp(): string {
        const btnBar = `
        <div style="padding:4px 16px 10px;display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
            <button id="fcw-board-btn"
                    style="background:${C.primary};color:#fff;border:none;border-radius:6px;
                           padding:8px 18px;font-size:12px;font-weight:600;cursor:pointer;
                           pointer-events:all;position:relative;z-index:10;">
                🔍 Kıyaslama Ürünü Seç
            </button>
            ${this.compSnap
                ? `<button id="fcw-clear-btn"
                           style="background:#ef5350;color:#fff;border:none;border-radius:6px;
                                  padding:8px 12px;font-size:12px;font-weight:600;cursor:pointer;
                                  pointer-events:all;position:relative;z-index:10;">
                       ✕ Kıyaslamayı Kaldır
                   </button>
                   <span style="font-size:11px;color:${C.sub};align-self:center;">
                       Kıyaslanan: <strong>${this.esc(this.compSnap.styleCode)}</strong>
                       ${this.compSnap.supName ? `· 🏭 ${this.esc(this.compSnap.supName)}` : ""}
                       ${this.compSnap.supStatus === 4 ? `<span style="${S.s4b}">✓ S4</span>` : ""}
                   </span>`
                : ""}
        </div>`;

        const secHdr = `<div style="${S.secLbl}">⚖️ Maliyet & Metrik Karşılaştırması<span style="${S.secLine}"></span></div>`;

        if (this.isLoadingComp) return `
            ${secHdr}${btnBar}${SPINCS}
            <div style="${S.stateW}height:90px;">
                <div style="${S.spinner}"></div>
                <div style="${S.stateT}">Kıyaslama ürünü yükleniyor…</div>
            </div>`;

        if (!this.compSnap) return `
            ${secHdr}${btnBar}
            <div style="margin:0 16px 16px;background:#fff;border-radius:10px;padding:20px;
                        text-align:center;color:${C.muted};font-size:12px;
                        box-shadow:0 1px 5px rgba(0,0,0,.07);">
                ${this.freeField3
                    ? `🔗 <strong>${this.esc(this.freeField3)}</strong> ürünü bulunamadı veya maliyet/metrik verisi yok.`
                    : "Üstteki butona tıklayarak kıyaslanacak ürünü seçin."}
            </div>`;

        // ── Build the unified comparison table ────────────────
        const mainSnap = this.buildSnapshot(this.mainData);
        const comp     = this.compSnap;

        const colMain = this.esc(mainSnap.styleCode);
        const colComp = this.esc(comp.styleCode);

        // Helper: delta cell
        const delta = (mVal: number, cVal: number, lowerGood = false): string => {
            if (!mVal || !cVal) return `<td style="${S.tdDelta}">—</td>`;
            const d    = cVal - mVal;
            const pct  = d / Math.abs(mVal) * 100;
            const sign = d >= 0 ? "+" : "";
            // "good" direction depends on metric
            const good = lowerGood ? d < 0 : d > 0;
            return `<td style="${S.tdDelta}">
                <span style="font-size:10px;padding:2px 6px;border-radius:8px;font-weight:600;
                             background:${good ? C.greenL : C.redL};color:${good ? C.greenD : C.redD};">
                    ${sign}${pct.toFixed(1)}%
                </span>
            </td>`;
        };

        // ── Section: Metrics ──────────────────────────────────
        const metricRows = METRIC_DEFS.map(def => {
            const mv  = (mainSnap as any)[def.key] as number;
            const cv  = (comp     as any)[def.key] as number;
            const mD  = this.fmtMetric(mainSnap, def);
            const cD  = this.fmtMetric(comp,     def);
            return `<tr>
                <td style="${S.tdSub}padding-left:20px;">${def.label}</td>
                <td style="${S.tdMain}">${mD}</td>
                <td style="${S.tdComp}">${cD}</td>
                ${delta(mv, cv, !!def.lowerGood)}
            </tr>`;
        }).join("");

        // ── Section: Cost Elements ────────────────────────────
        const costRows = COST_DEFS.map(def => {
            const isT  = !!def.isTotal;
            const mv   = mainSnap.hasCosting ? (mainSnap.values[def.code] ?? 0) : 0;
            const cv   = comp.hasCosting     ? (comp.values[def.code]     ?? 0) : 0;
            const mD   = mainSnap.hasCosting ? (def.pct ? this.fmt(mv,1,true) : this.fmt(mv,2)) : "—";
            const cD   = comp.hasCosting     ? (def.pct ? this.fmt(cv,1,true) : this.fmt(cv,2)) : "—";
            const bg   = isT ? `background:${C.total};border-top:2px solid ${C.totalBor};` : "";
            const fw   = isT ? "font-weight:700;" : "";
            const lbl  = isT ? S.tdTLbl : S.tdSub;
            const mainStyle = `padding:9px 14px;border-bottom:1px solid ${C.border};text-align:right;vertical-align:middle;${bg}${fw}color:${C.primary};`;
            const compStyle = `padding:9px 14px;border-bottom:1px solid ${C.border};text-align:right;vertical-align:middle;${bg}${fw}color:${C.accent};`;
            const dltStyle  = `padding:9px 14px;border-bottom:1px solid ${C.border};text-align:right;vertical-align:middle;${bg}`;
            let dltCell = `<td style="${dltStyle}">—</td>`;
            if (mainSnap.hasCosting && comp.hasCosting && mv > 0 && cv > 0) {
                const d    = cv - mv;
                const pct  = d / Math.abs(mv) * 100;
                const sign = d >= 0 ? "+" : "";
                // cost items: lower=good
                const good = d < 0;
                dltCell = `<td style="${dltStyle}">
                    <span style="font-size:10px;padding:2px 6px;border-radius:8px;font-weight:600;
                                 background:${good ? C.greenL : C.redL};color:${good ? C.greenD : C.redD};">
                        ${sign}${pct.toFixed(1)}%
                    </span>
                </td>`;
            }
            return `<tr>
                <td style="${lbl}${bg}${fw}padding-left:20px;">${def.label}</td>
                <td style="${mainStyle}">${mD}</td>
                <td style="${compStyle}">${cD}</td>
                ${dltCell}
            </tr>`;
        }).join("");

        // No costing notice
        const noCostNotice = (!mainSnap.hasCosting || !comp.hasCosting)
            ? `<tr><td colspan="4" style="padding:6px 20px;font-size:10px;color:${C.muted};font-style:italic;">
                ${!mainSnap.hasCosting ? `• ${this.esc(mainSnap.styleCode)}: maliyet verisi yok.  ` : ""}
                ${!comp.hasCosting ? `• ${this.esc(comp.styleCode)}: maliyet verisi yok.` : ""}
               </td></tr>` : "";

        const table = `
        <div style="${S.tblWrap}">
          <table style="${S.tbl}">
            <thead>
              <tr>
                <th style="${S.th}min-width:180px;">Metrik / Kalem</th>
                <th style="${S.thM}min-width:130px;">
                    <div style="font-size:9px;opacity:.7;margin-bottom:2px;">Mevcut Ürün</div>
                    ${colMain}
                </th>
                <th style="${S.thC}min-width:130px;">
                    <div style="font-size:9px;opacity:.7;margin-bottom:2px;">Kıyaslama Ürünü</div>
                    ${colComp}
                </th>
                <th style="${S.thD}min-width:90px;">Fark (Δ%)</th>
              </tr>
            </thead>
            <tbody>
              <!-- Performans Metrikleri -->
              <tr style="${S.secRow}">
                <td colspan="4" style="${S.tdSH}">📊 Performans Metrikleri</td>
              </tr>
              ${metricRows}
              <!-- Maliyet Kalemleri -->
              <tr style="${S.secRow}">
                <td colspan="4" style="${S.tdSH}">💰 Maliyet Kalemleri
                    ${comp.supName ? `<span style="font-weight:400;font-size:9px;color:${C.sub};margin-left:8px;">
                        (Kıyas: ${this.esc(comp.supName)}${comp.supStatus===4?` ✓ S4`:""})</span>` : ""}
                </td>
              </tr>
              ${noCostNotice}
              ${costRows}
            </tbody>
          </table>
        </div>`;

        return `${secHdr}${btnBar}${table}`;
    }

    // ══════════════════════════════════════════════════════════
    //  BOARD OVERLAY
    // ══════════════════════════════════════════════════════════
    private renderBoard(): string {
        const filtered = this.boardFilter
            ? this.boardStyles.filter(s => s.styleCode.toLowerCase().includes(this.boardFilter.toLowerCase()))
            : this.boardStyles;

        const cards = filtered.map(s => {
            const sel    = s.styleId === this.compStyleId;
            const imgUrl = this.imageUrls[s.styleId];
            const img    = imgUrl
                ? `<img src="${imgUrl}" style="width:100%;height:110px;object-fit:contain;display:block;" alt="${s.styleCode}" onerror="this.style.display='none'" />`
                : `<div class="fcw-imgph" data-sid="${s.styleId}"
                        style="width:100%;height:110px;background:#f5f7fa;display:flex;
                               align-items:center;justify-content:center;font-size:28px;color:#cfd8dc;">🖼</div>`;
            return `
            <div class="fcw-bcard" data-sid="${s.styleId}"
                 style="width:162px;border:2px solid ${sel ? C.accent : "#e0e0e0"};border-radius:10px;
                        padding:0;cursor:pointer;background:${sel ? "#e3f2fd" : C.white};
                        box-sizing:border-box;pointer-events:all;position:relative;z-index:10;
                        overflow:hidden;flex-shrink:0;transition:all .15s;">
                <div style="overflow:hidden;border-radius:8px 8px 0 0;background:#f5f7fa;">${img}</div>
                <div style="padding:8px;">
                    <div style="font-size:11px;font-weight:700;color:${C.accent};margin-bottom:6px;
                                overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"
                         title="${this.esc(s.styleCode)}">${this.esc(s.styleCode)}</div>
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:3px;">
                        ${this.miniKpi("GMROI",  this.fmt(s.gmroi,2,false,"x"))}
                        ${this.miniKpi("ST",     this.fmt(s.sellThrough,1,true))}
                        ${this.miniKpi("Satış",  this.fmt(s.totalSales,0))}
                        ${this.miniKpi("Kar",    this.fmt(s.karMarji,1,true))}
                    </div>
                    ${sel ? `<div style="margin-top:5px;font-size:9px;font-weight:700;color:${C.accent};text-align:center;">✓ Seçili</div>` : ""}
                </div>
            </div>`;
        }).join("");

        const body = this.isLoadingBoard
            ? `${SPINCS}<div style="${S.stateW}"><div style="${S.spinner}"></div><div style="${S.stateT}">Yükleniyor…</div></div>`
            : filtered.length === 0
                ? `<div style="padding:40px;text-align:center;color:${C.muted};width:100%;">Ürün bulunamadı.</div>`
                : cards;

        return `
        <div id="fcw-board-overlay"
             style="position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.55);
                    z-index:9000;display:flex;align-items:center;justify-content:center;">
          <div style="background:#fff;border-radius:12px;box-shadow:0 8px 32px rgba(0,0,0,.3);
                      max-width:96vw;max-height:90vh;overflow:hidden;display:flex;
                      flex-direction:column;min-width:540px;">

            <div style="padding:14px 18px;border-bottom:1px solid #e0e0e0;
                        display:flex;align-items:center;gap:10px;background:#fafafa;flex-shrink:0;">
                <span style="font-weight:700;font-size:13px;color:${C.txt};">🔍 Kıyaslama Ürünü Seç</span>
                <input id="fcw-bsearch" type="text" placeholder="Stil kodu ara…"
                       value="${this.esc(this.boardFilter)}"
                       style="flex:1;padding:6px 10px;border:1px solid #ddd;border-radius:4px;font-size:11px;" />
                <span style="font-size:11px;color:${C.muted};white-space:nowrap;">${filtered.length} ürün</span>
                <button id="fcw-bclose"
                        style="background:none;border:none;font-size:22px;cursor:pointer;
                               color:#666;line-height:1;padding:0 4px;
                               pointer-events:all;position:relative;z-index:10;">✕</button>
            </div>

            <div style="overflow-y:auto;padding:16px;flex:1;">
                <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-start;align-items:flex-start;">
                    ${body}
                </div>
            </div>
          </div>
        </div>`;
    }

    // ══════════════════════════════════════════════════════════
    //  SELL-OUT TREND CHART  (pure SVG, no dependencies)
    // ══════════════════════════════════════════════════════════
    private parseRemark(remark: string): number[] {
        if (!remark) return [];
        return remark.trim().split("-")
            .map(v => parseFloat(v.trim()))
            .filter(n => !isNaN(n));
    }

    private renderTrendChart(): string {
        const mainVals = this.parseRemark(this.mainData?.Remark ?? "");
        const compVals = this.compSnap ? this.parseRemark(this.compData?.Remark ?? "") : [];

        if (!mainVals.length) return "";   // no Remark data → no chart

        const mainCode = this.esc(this.mainData?.StyleCode ?? "Ana Ürün");
        const compCode = compVals.length ? this.esc(this.compSnap?.styleCode ?? "Kıyaslama") : "";

        // SVG dimensions
        const W = 800, H = 160;
        const PAD = { top: 28, right: 20, bottom: 28, left: 42 };
        const cW  = W - PAD.left - PAD.right;
        const cH  = H - PAD.top  - PAD.bottom;

        const n       = Math.max(mainVals.length, compVals.length);
        const allVals = [...mainVals, ...compVals].filter(v => v > 0);
        const maxV    = allVals.length ? Math.max(...allVals) : 1;
        const minV    = 0;

        const xOf = (i: number) => PAD.left + (n <= 1 ? cW / 2 : (i / (n - 1)) * cW);
        const yOf = (v: number) => PAD.top + cH - ((v - minV) / (maxV - minV || 1)) * cH;

        // ── Grid lines + Y-axis ticks ──────────────────────────
        const ticks = [0, 0.25, 0.5, 0.75, 1].map(t => {
            const v    = minV + t * (maxV - minV);
            const yPos = yOf(v).toFixed(1);
            return `<line x1="${PAD.left}" y1="${yPos}" x2="${W - PAD.right}" y2="${yPos}"
                          stroke="#eceff1" stroke-width="1"/>
                    <text x="${PAD.left - 5}" y="${(Number(yPos) + 4).toFixed(1)}"
                          text-anchor="end" font-size="9" fill="#b0bec5">${v.toFixed(0)}</text>`;
        }).join("");

        // ── Gradient area fill ────────────────────────────────
        const gradId  = "fcw-grad-main";
        const gradId2 = "fcw-grad-comp";

        const areaPath = (vals: number[], gradRef: string): string => {
            if (!vals.length) return "";
            const pts = vals.map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(" L ");
            const last = vals.length - 1;
            const bot  = (PAD.top + cH).toFixed(1);
            return `<path d="M ${xOf(0).toFixed(1)},${yOf(vals[0]).toFixed(1)} L ${pts} L ${xOf(last).toFixed(1)},${bot} L ${xOf(0).toFixed(1)},${bot} Z"
                         fill="url(#${gradRef})" />`;
        };

        // ── Polyline + dots ───────────────────────────────────
        const polyline = (vals: number[], color: string, dashed = false): string => {
            if (!vals.length) return "";
            const pts  = vals.map((v, i) => `${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(" ");
            const dots = vals.map((v, i) =>
                `<circle cx="${xOf(i).toFixed(1)}" cy="${yOf(v).toFixed(1)}" r="3.5"
                         fill="${color}" stroke="#fff" stroke-width="1.5"/>
                 <title>Gün ${i + 1}: ${v}</title>`
            ).join("");
            return `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5"
                              stroke-linejoin="round" stroke-linecap="round"
                              ${dashed ? 'stroke-dasharray="7,4"' : ""}/>` + dots;
        };

        // ── X-axis day labels ─────────────────────────────────
        const xLabels = Array.from({ length: n }, (_, i) =>
            `<text x="${xOf(i).toFixed(1)}" y="${H - 4}" text-anchor="middle"
                   font-size="9" fill="#90a4ae">${i + 1}</text>`
        ).join("");

        // ── Legend ────────────────────────────────────────────
        const legendMain = `<rect x="${PAD.left}" y="6" width="18" height="4" rx="2" fill="${C.primary}"/>
            <text x="${PAD.left + 22}" y="12" font-size="10" fill="${C.sub}">${mainCode}</text>`;
        const legendComp = compVals.length
            ? `<rect x="${PAD.left + mainCode.length * 6 + 32}" y="6" width="18" height="4" rx="2"
                     fill="${C.accent}" fill-opacity=".6" stroke-dasharray="5,3" stroke="${C.accent}" stroke-width="1"/>
               <text x="${PAD.left + mainCode.length * 6 + 54}" y="12" font-size="10" fill="${C.sub}">${compCode}</text>`
            : "";

        const svg = `
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:${H}px;display:block;"
             xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stop-color="${C.primary}" stop-opacity="0.18"/>
                <stop offset="100%" stop-color="${C.primary}" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="${gradId2}" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stop-color="${C.accent}" stop-opacity="0.14"/>
                <stop offset="100%" stop-color="${C.accent}" stop-opacity="0"/>
            </linearGradient>
          </defs>
          ${legendMain}${legendComp}
          ${ticks}
          ${areaPath(mainVals, gradId)}
          ${areaPath(compVals, gradId2)}
          ${polyline(mainVals, C.primary)}
          ${polyline(compVals, C.accent, true)}
          ${xLabels}
          <text x="${W / 2}" y="${H - 2}" text-anchor="middle" font-size="8.5" fill="#cfd8dc">Gün</text>
        </svg>`;

        return `
        <div style="${S.secLbl}">📈 Sell-Out Son 14 Gün Trendi<span style="${S.secLine}"></span></div>
        <div style="margin:0 16px 14px;background:#fff;border-radius:10px;
                    padding:12px 14px 8px;box-shadow:0 1px 5px rgba(0,0,0,.07);overflow:hidden;">
            ${svg}
        </div>`;
    }

    // ══════════════════════════════════════════════════════════
    //  BENCHMARK  (Division / SubKategori karşılaştırması)
    // ══════════════════════════════════════════════════════════

    private loadBenchmark(type: "division" | "subcategory"): void {
        const filterId = type === "division" ? this.divisionId : this.subCategoryId;
        const filterField = type === "division" ? "DivisionId" : "SubCategoryId";
        if (!filterId) {
            this.showBenchmark   = true;
            this.benchmarkType   = type;
            this.benchmarkItems  = [];
            this.isLoadingBenchmark = false;
            this.render();
            return;
        }

        this.benchmarkType      = type;
        this.isLoadingBenchmark = true;
        this.benchmarkItems     = [];
        this.showBenchmark      = true;
        this.bmSortCol          = "psf";
        this.bmSortAsc          = false;
        this.render();

        const costingExp =
            "STYLECOSTING($expand=" +
            "STYLECOSTELEMENTS($expand=STYLECOSTINGSUPPLIERVALS)," +
            "STYLECOSTSUPPLIERS($expand=STYLESUPPLIER($select=Id,SupplierId,Code,SupplierName));" +
            "$select=Id;$top=1)";

        const url =
            `/FASHIONPLM/odata2/api/odata2/Style?` +
            `$filter=${filterField} eq ${filterId} and IsDeleted eq 0` +
            `&$select=StyleId,StyleCode,FreeField4,RetailPriceMargin,Quantity` +
            `&$expand=${costingExp}` +
            `&$orderby=StyleCode&$top=150`;

        this.ctx.executeIonApiAsync({ method: "GET", url } as any).subscribe(
            (res: any) => {
                this.isLoadingBenchmark = false;
                const all: any[] = res?.data?.value ?? [];

                const parse = (s: any): BenchmarkStyle => {
                    const costing  = s.StyleCosting?.[0];
                    const sups: any[] = costing?.StyleCostSuppliers ?? [];
                    const els:  any[] = costing?.StyleCostElements  ?? [];
                    const sup  = sups.find((x: any) => x.Status === 4) ?? sups[0] ?? null;
                    const el   = els.find((e: any) => e.Code === "TOTAL");
                    let total  = 0; let hasTotal = false;
                    if (sup && el) {
                        const sv = (el.StyleCostingSupplierVals ?? [])
                            .find((x: any) => x.StyleCostingSupplierId === sup.Id);
                        if (sv !== undefined) { total = Number(sv.Value) || 0; hasTotal = true; }
                    }
                    return {
                        styleId:   s.StyleId,
                        styleCode: s.StyleCode ?? String(s.StyleId),
                        psf:       Number(s.FreeField4)        || 0,
                        karMarji:  Number(s.RetailPriceMargin) || 0,
                        quantity:  Number(s.Quantity)          || 0,
                        total, hasTotal,
                        isCurrent: s.StyleId === this.currentStyleId,
                    };
                };

                // Include current product even if it appears (de-dup by styleId)
                const seen  = new Set<number>();
                const items: BenchmarkStyle[] = [];

                // Pin current first
                const curItem = parse(this.mainData);
                curItem.isCurrent = true;
                items.push(curItem); seen.add(this.currentStyleId);

                for (const s of all) {
                    if (seen.has(s.StyleId)) continue;
                    seen.add(s.StyleId);
                    items.push(parse(s));
                }

                this.benchmarkItems = items;
                this.render();
            },
            (err: any) => {
                this.isLoadingBenchmark = false;
                Log.error("[FlormarCosting] benchmark: " + JSON.stringify(err));
                this.render();
            }
        );
    }

    // ── Benchmark buttons section ─────────────────────────────
    private renderBenchmarkSection(): string {
        return `
        <div style="${S.secLbl}">📊 Grup Kıyaslaması<span style="${S.secLine}"></span></div>
        <div style="padding:0 16px 16px;display:flex;gap:10px;flex-wrap:wrap;">
            <button id="fcw-bm-div"
                    style="background:#37474f;color:#fff;border:none;border-radius:6px;
                           padding:9px 18px;font-size:12px;font-weight:600;cursor:pointer;
                           pointer-events:all;position:relative;z-index:10;
                           display:flex;align-items:center;gap:6px;">
                🏢 Division Kıyaslaması
            </button>
            <button id="fcw-bm-sub"
                    style="background:#546e7a;color:#fff;border:none;border-radius:6px;
                           padding:9px 18px;font-size:12px;font-weight:600;cursor:pointer;
                           pointer-events:all;position:relative;z-index:10;
                           display:flex;align-items:center;gap:6px;">
                📂 SubKategori Kıyaslaması
            </button>
            <span style="font-size:10px;color:${C.muted};align-self:center;">
                PSF · Kar Marjı · TOTAL · Adet karşılaştırması
            </span>
        </div>`;
    }

    // ── Benchmark modal ───────────────────────────────────────
    private renderBenchmarkModal(): string {
        const type  = this.benchmarkType!;
        const title = type === "division" ? "🏢 Division Kıyaslaması" : "📂 SubKategori Kıyaslaması";
        const otherLabel = type === "division" ? "📂 SubKategori" : "🏢 Division";
        const otherId    = type === "division" ? "fcw-bm-switch-sub" : "fcw-bm-switch-div";

        // Sort
        const sorted = [...this.benchmarkItems].sort((a, b) => {
            if (a.isCurrent) return -1;
            if (b.isCurrent) return 1;
            const av = (a as any)[this.bmSortCol] as number;
            const bv = (b as any)[this.bmSortCol] as number;
            return this.bmSortAsc ? av - bv : bv - av;
        });

        // Column max values for bar scaling
        const maxPsf  = Math.max(...this.benchmarkItems.map(x => x.psf),   1);
        const maxKar  = Math.max(...this.benchmarkItems.map(x => x.karMarji), 1);
        const maxQty  = Math.max(...this.benchmarkItems.map(x => x.quantity), 1);
        const maxTot  = Math.max(...this.benchmarkItems.map(x => x.total),  1);

        const arw = (col: string) => {
            if (this.bmSortCol !== col) return `<span style="color:#546e7a;margin-left:3px;">↕</span>`;
            return `<span style="color:#ffd740;margin-left:3px;">${this.bmSortAsc ? "↑" : "↓"}</span>`;
        };

        const thBtn = (col: string, label: string, extra = "") =>
            `<th data-bmcol="${col}" style="padding:10px 12px;text-align:right;font-size:10px;
                font-weight:700;text-transform:uppercase;letter-spacing:.5px;white-space:nowrap;
                color:#eceff1;background:${C.primary};cursor:pointer;${extra}">
                ${label}${arw(col)}
             </th>`;

        const bar = (val: number, max: number, color: string, highlight = false): string => {
            const pct = max > 0 ? Math.min((val / max) * 100, 100) : 0;
            return `<div style="display:flex;align-items:center;gap:6px;justify-content:flex-end;">
                <span style="font-weight:${highlight ? "800" : "600"};font-size:11px;min-width:52px;text-align:right;">${this.fmt(val, 2)}</span>
                <div style="width:60px;height:7px;background:#eceff1;border-radius:4px;overflow:hidden;flex-shrink:0;">
                    <div style="height:100%;width:${pct.toFixed(1)}%;background:${color};border-radius:4px;
                                transition:width .3s;"></div>
                </div>
            </div>`;
        };

        const rows = this.isLoadingBenchmark
            ? `<tr><td colspan="5" style="padding:40px;text-align:center;">
                   ${SPINCS}<div style="${S.spinner}margin:0 auto;"></div>
                   <div style="${S.stateT}margin-top:12px;">Yükleniyor…</div>
               </td></tr>`
            : sorted.length === 0
            ? `<tr><td colspan="5" style="padding:40px;text-align:center;color:${C.muted};font-size:12px;">
                   ${this.benchmarkType === "division" ? "DivisionId" : "SubCategoryId"} bilgisi bulunamadı veya bu grupta başka ürün yok.
               </td></tr>`
            : sorted.map(item => {
                const cur = item.isCurrent;
                const rowBg = cur ? "background:#e8eaf6;" : "";
                const border = cur ? `border-left:4px solid ${C.primary};` : "border-left:4px solid transparent;";
                const star   = cur ? `<span style="color:#ffd740;margin-right:4px;font-size:12px;">★</span>` : "";
                return `<tr style="${rowBg}">
                    <td style="padding:9px 12px;border-bottom:1px solid ${C.border};${border}
                               white-space:nowrap;max-width:180px;overflow:hidden;text-overflow:ellipsis;">
                        ${star}<span style="font-weight:${cur ? "800" : "600"};font-size:11px;
                            color:${cur ? C.primary : C.txt};">${this.esc(item.styleCode)}</span>
                        ${cur ? `<span style="font-size:8px;background:${C.primary};color:#fff;
                            border-radius:3px;padding:1px 4px;margin-left:4px;">SİZ</span>` : ""}
                    </td>
                    <td style="padding:9px 12px;border-bottom:1px solid ${C.border};${rowBg}">
                        ${bar(item.psf,     maxPsf, "#1565c0", cur)}
                    </td>
                    <td style="padding:9px 12px;border-bottom:1px solid ${C.border};${rowBg}">
                        ${bar(item.karMarji, maxKar, "#2e7d32", cur)}
                    </td>
                    <td style="padding:9px 12px;border-bottom:1px solid ${C.border};${rowBg}">
                        ${item.hasTotal
                            ? bar(item.total, maxTot, "#ad1457", cur)
                            : `<span style="color:${C.muted};font-size:10px;display:block;text-align:right;">—</span>`}
                    </td>
                    <td style="padding:9px 12px;border-bottom:1px solid ${C.border};${rowBg}">
                        ${bar(item.quantity, maxQty, "#6a1b9a", cur)}
                    </td>
                </tr>`;
            }).join("");

        const count = this.benchmarkItems.length;

        return `
        <div id="fcw-bm-overlay"
             style="position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.6);
                    z-index:9100;display:flex;align-items:center;justify-content:center;">
          <div style="background:#fff;border-radius:12px;box-shadow:0 8px 40px rgba(0,0,0,.35);
                      max-width:98vw;max-height:90vh;overflow:hidden;display:flex;
                      flex-direction:column;min-width:640px;width:860px;">

            <!-- Modal Header -->
            <div style="padding:14px 18px;border-bottom:1px solid #e0e0e0;
                        background:linear-gradient(135deg,${C.primary} 0%,${C.accent} 100%);
                        display:flex;align-items:center;gap:12px;flex-shrink:0;">
                <span style="font-weight:700;font-size:13px;color:#fff;flex:1;">${title}</span>
                <button id="${otherId}"
                        style="background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.3);
                               color:#fff;border-radius:6px;padding:5px 12px;font-size:11px;
                               font-weight:600;cursor:pointer;pointer-events:all;z-index:10;">
                    ${otherLabel} Kıyas
                </button>
                <span style="font-size:11px;color:rgba(255,255,255,.7);">${count} ürün</span>
                <button id="fcw-bm-close"
                        style="background:none;border:none;font-size:22px;cursor:pointer;
                               color:rgba(255,255,255,.8);line-height:1;padding:0 4px;
                               pointer-events:all;z-index:10;">✕</button>
            </div>

            <!-- Legend row -->
            <div style="padding:8px 18px;background:#fafafa;border-bottom:1px solid #eeeeee;
                        display:flex;gap:18px;flex-wrap:wrap;flex-shrink:0;">
                ${this.bmLegend("#1565c0","PSF")}
                ${this.bmLegend("#2e7d32","Kar Marjı")}
                ${this.bmLegend("#ad1457","TOTAL Maliyet")}
                ${this.bmLegend("#6a1b9a","Sipariş Adet")}
                <span style="font-size:9px;color:${C.muted};align-self:center;margin-left:auto;">
                    Çubuk: sütun maksimumuna oransal — Başlığa tıkla: sırala
                </span>
            </div>

            <!-- Stats panel -->
            ${this.renderBenchmarkStats()}

            <!-- Table -->
            <div style="overflow-y:auto;flex:1;">
              <table style="${S.tbl}">
                <thead style="position:sticky;top:0;z-index:5;">
                  <tr>
                    <th style="padding:10px 12px;text-align:left;font-size:10px;font-weight:700;
                               text-transform:uppercase;letter-spacing:.5px;color:#eceff1;
                               background:${C.primary};min-width:160px;">Stil Kodu</th>
                    ${thBtn("psf",      "PSF")}
                    ${thBtn("karMarji", "Kar Marjı")}
                    ${thBtn("total",    "TOTAL")}
                    ${thBtn("quantity", "Adet")}
                  </tr>
                </thead>
                <tbody>${rows}</tbody>
              </table>
            </div>

          </div>
        </div>`;
    }

    // ── Benchmark summary stats panel ────────────────────────
    private renderBenchmarkStats(): string {
        const items = this.benchmarkItems;
        if (items.length < 2) return "";

        const others  = items.filter(x => !x.isCurrent);
        const current = items.find(x => x.isCurrent);
        if (!current || !others.length) return "";

        const avg = (arr: number[]) =>
            arr.length ? arr.reduce((s, v) => s + v, 0) / arr.length : 0;

        // Diğer ort.
        const oAvg = {
            psf:      avg(others.map(x => x.psf)),
            karMarji: avg(others.map(x => x.karMarji)),
            total:    avg(others.filter(x => x.hasTotal).map(x => x.total)),
            quantity: avg(others.map(x => x.quantity)),
        };
        // Yeni ort. (tüm liste dahil)
        const aAvg = {
            psf:      avg(items.map(x => x.psf)),
            karMarji: avg(items.map(x => x.karMarji)),
            total:    avg(items.filter(x => x.hasTotal).map(x => x.total)),
            quantity: avg(items.map(x => x.quantity)),
        };

        interface ColDef { key: string; label: string; pct?: boolean; unit?: string; lowerGood?: boolean; }
        const COLS: ColDef[] = [
            { key: "psf",      label: "PSF",        unit: "₺" },
            { key: "karMarji", label: "Kar Marjı",  pct: true },
            { key: "total",    label: "TOTAL",       lowerGood: true },
            { key: "quantity", label: "Adet" },
        ];

        const fv = (v: number, def: ColDef) =>
            v === 0 ? "—" : this.fmt(v, def.pct ? 1 : 2, !!def.pct, def.unit ?? "");

        const pctBadge = (base: number, val: number, lowerGood = false): string => {
            if (!base || !val) return `<span style="color:${C.muted};font-size:10px;">—</span>`;
            const d    = val - base;
            const p    = (d / Math.abs(base)) * 100;
            const sign = d >= 0 ? "+" : "";
            const good = lowerGood ? d < 0 : d > 0;
            return `<span style="font-size:10px;font-weight:700;padding:2px 7px;border-radius:10px;
                background:${good ? C.greenL : C.redL};color:${good ? C.greenD : C.redD};">
                ${sign}${p.toFixed(1)}%
            </span>`;
        };

        const cell = (label: string, value: string, badge: string, isTitle = false) =>
            `<td style="padding:8px 12px;border-right:1px solid ${C.border};vertical-align:top;">
                ${isTitle
                    ? `<div style="font-size:10px;font-weight:700;color:${C.sub};margin-bottom:2px;">${label}</div>`
                    : ""}
                <div style="font-size:13px;font-weight:700;color:${C.txt};">${value}</div>
                <div style="margin-top:3px;">${badge}</div>
            </td>`;

        const rows = COLS.map(def => {
            const ov = (oAvg as any)[def.key] as number;
            const cv = (current as any)[def.key] as number;
            const av = (aAvg  as any)[def.key] as number;

            return `
            <td style="padding:8px 12px;border-right:1px solid ${C.border};vertical-align:middle;
                       min-width:120px;">
                <!-- Diğer ort. -->
                <div style="font-size:10px;color:${C.muted};margin-bottom:1px;">Diğer ort.</div>
                <div style="font-size:13px;font-weight:600;color:${C.txt};">${fv(ov, def)}</div>
                <!-- Boşluk -->
                <div style="height:6px;"></div>
                <!-- Bu ürün -->
                <div style="font-size:10px;color:${C.primary};font-weight:700;margin-bottom:1px;">Bu ürün</div>
                <div style="font-size:13px;font-weight:800;color:${C.primary};">${fv(cv, def)}</div>
                <div style="margin-top:3px;">${pctBadge(ov, cv, !!def.lowerGood)}</div>
                <!-- Boşluk -->
                <div style="height:6px;"></div>
                <!-- Yeni ort. -->
                <div style="font-size:10px;color:${C.muted};margin-bottom:1px;">Yeni ort.</div>
                <div style="font-size:13px;font-weight:600;color:${C.sub};">${fv(av, def)}</div>
                <div style="margin-top:3px;">${pctBadge(ov, av, !!def.lowerGood)}</div>
            </td>`;
        }).join("");

        return `
        <div style="padding:12px 16px;background:#f8f9ff;border-bottom:2px solid ${C.border};flex-shrink:0;">
            <table style="border-collapse:collapse;width:100%;">
                <tbody>
                    <tr>
                        <!-- Row label column -->
                        <td style="padding:8px 12px;border-right:2px solid ${C.border};
                                   vertical-align:middle;width:90px;">
                            <div style="font-size:10px;font-weight:800;text-transform:uppercase;
                                        letter-spacing:.6px;color:${C.primary};">Özet</div>
                            <div style="font-size:8px;color:${C.muted};margin-top:4px;line-height:1.4;">
                                ${items.length} ürün<br>${others.length} diğer
                            </div>
                        </td>
                        ${rows}
                    </tr>
                </tbody>
            </table>
        </div>`;
    }

    private bmLegend(color: string, label: string): string {
        return `<div style="display:flex;align-items:center;gap:5px;">
            <div style="width:10px;height:10px;border-radius:2px;background:${color};"></div>
            <span style="font-size:9px;color:${C.sub};">${label}</span>
        </div>`;
    }

    // ══════════════════════════════════════════════════════════
    //  EVENT HANDLERS
    // ══════════════════════════════════════════════════════════
    private attachHandlers(): void {
        const el = this.getEl();

        el.find("#fcw-board-btn").on("click", () => {
            if (this.boardStyles.length === 0 && !this.isLoadingBoard) this.loadBoard();
            else { this.showBoard = true; this.render(); }
        });

        el.find("#fcw-clear-btn").on("click", () => {
            this.compSnap = null; this.compData = null; this.compStyleId = 0; this.render();
        });

        el.find("#fcw-bclose").on("click", () => {
            this.showBoard = false; this.render();
        });

        // Close on backdrop click
        el.find("#fcw-board-overlay").on("click", (e: any) => {
            if ((e.target as HTMLElement).id === "fcw-board-overlay") {
                this.showBoard = false; this.render();
            }
        });

        // Search filter
        el.find("#fcw-bsearch").on("input", (e: any) => {
            this.boardFilter = (e.target as HTMLInputElement).value;
            this.render();
        });

        // Card click — event delegation on overlay
        el.find("#fcw-board-overlay").on("click", ".fcw-bcard", (e: any) => {
            const sid = parseInt((e.currentTarget as HTMLElement).getAttribute("data-sid") || "0", 10);
            if (sid && sid !== this.compStyleId) this.loadCompById(sid);
        });

        // ── Benchmark buttons ───────────────────────────────
        el.find("#fcw-bm-div").on("click", () => this.loadBenchmark("division"));
        el.find("#fcw-bm-sub").on("click", () => this.loadBenchmark("subcategory"));

        // Benchmark modal: close button
        el.find("#fcw-bm-close").on("click", () => {
            this.showBenchmark = false; this.render();
        });

        // Benchmark modal: backdrop close
        el.find("#fcw-bm-overlay").on("click", (e: any) => {
            if ((e.target as HTMLElement).id === "fcw-bm-overlay") {
                this.showBenchmark = false; this.render();
            }
        });

        // Benchmark modal: switch type button
        el.find("#fcw-bm-switch-div").on("click", () => this.loadBenchmark("division"));
        el.find("#fcw-bm-switch-sub").on("click", () => this.loadBenchmark("subcategory"));

        // Benchmark modal: sortable column headers
        el.find("[data-bmcol]").on("click", (e: any) => {
            const col = (e.currentTarget as HTMLElement).getAttribute("data-bmcol") ?? "psf";
            if (this.bmSortCol === col) {
                this.bmSortAsc = !this.bmSortAsc;
            } else {
                this.bmSortCol = col;
                this.bmSortAsc = false;
            }
            // Re-render only the modal overlay content
            el.find("#fcw-bm-overlay").remove();
            el.find("#fcw-inner").append(this.renderBenchmarkModal());
            this.attachHandlers();
        });
    }

    // ─── UI micro-components ──────────────────────────────────
    private htag(label: string, val?: string | null): string {
        if (!val) return "";
        return `<span style="${S.tag}">${label}: <span style="${S.tagS}">${this.esc(val)}</span></span>`;
    }

    private kpiCard(label: string, value: string, color: string, sub?: string): string {
        return `<div style="${S.kpiCard}border-top:3px solid ${color};">
            <div style="${S.kpiVal}color:${color};">${value}</div>
            <div style="${S.kpiLbl}">${label}</div>
            ${sub ? `<div style="${S.kpiSub}">${sub}</div>` : ""}
        </div>`;
    }

    private miniKpi(label: string, value: string): string {
        return `<div style="background:#f5f7fa;border-radius:4px;padding:4px 3px;">
            <div style="color:#9e9e9e;font-size:8px;text-transform:uppercase;">${label}</div>
            <div style="font-weight:700;font-size:10px;color:#37474f;">${value}</div>
        </div>`;
    }
}

// ============================================================
export const widgetFactory = (widgetContext: IWidgetContext): IWidgetInstance => {
    return new FlormarCostingWidget(widgetContext);
};
