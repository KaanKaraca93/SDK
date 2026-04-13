import { IWidgetContext, IWidgetInstance } from "lime";

// ============================================================
// FLORMAR — HIZLI PROJE OLUŞTUR  v1.2  (Steps 1–2 live)
// 1×1 launcher → tam-ekran modal
// ⚠️  Inline stiller, backend kayıt yok (POC)
// ============================================================

interface StepDef { id: number; icon: string; label: string; }
const STEPS: StepDef[] = [
    { id: 1, icon: "📋", label: "Proje Bilgileri" },
    { id: 2, icon: "🎯", label: "KPI & Koşullar"  },
    { id: 3, icon: "📅", label: "Takvim"           },
    { id: 4, icon: "📦", label: "Referans Ürün"    },
];

// ─── Step 1 form ─────────────────────────────────────────────
interface ProjectForm {
    name: string; code: string; concept: string;
    priority: string; projectClass: string; status: string;
    manager: string; division: string; category: string;
    targetMarket: string; startDate: string; endDate: string; introDate: string;
}

// ─── Step 2 KPI ───────────────────────────────────────────────
interface KpiDef {
    id: string; icon: string; label: string;
    unit: string; dir: "up" | "down"; ph: string; desc: string;
    color: string; // accent colour for card
}
interface KpiState extends KpiDef { active: boolean; target: string; }

const KPI_DEFS: KpiDef[] = [
    { id:"revenue",     icon:"💰", label:"Hedef Ciro",       unit:"₺",    dir:"up",   ph:"ör. 5.000.000", desc:"Proje gelir hedefi",             color:"#1565c0" },
    { id:"margin",      icon:"📈", label:"Kâr Marjı",        unit:"%",    dir:"up",   ph:"ör. 35",         desc:"Brüt kâr marjı hedefi",          color:"#2e7d32" },
    { id:"qty",         icon:"📦", label:"Satış Adedi",       unit:"adet", dir:"up",   ph:"ör. 50.000",     desc:"Dönemsel satış adeti hedefi",    color:"#6a1b9a" },
    { id:"psf",         icon:"🏷", label:"PSF",              unit:"₺",    dir:"up",   ph:"ör. 150",        desc:"Raf fiyatı (Price Shelf Floor)", color:"#00838f" },
    { id:"gmroi",       icon:"🔄", label:"GMROI",            unit:"x",    dir:"up",   ph:"ör. 2.5",        desc:"Brüt kâr yatırım getirisi",      color:"#e65100" },
    { id:"sellthrough", icon:"✅", label:"Sell Through",      unit:"%",    dir:"up",   ph:"ör. 80",         desc:"Stok satış oranı hedefi",        color:"#558b2f" },
    { id:"marketshare", icon:"🥇", label:"Pazar Payı",       unit:"%",    dir:"up",   ph:"ör. 5",          desc:"Hedef kategoride pay",           color:"#c62828" },
    { id:"cost",        icon:"💸", label:"Hedef Maliyet",    unit:"₺",    dir:"down", ph:"ör. 80",         desc:"Birim üretim maliyet tavanı",    color:"#4527a0" },
    { id:"nps",         icon:"⭐", label:"NPS Skoru",        unit:"puan", dir:"up",   ph:"ör. 70",         desc:"Müşteri memnuniyet puanı",       color:"#0277bd" },
];

// ─── Step 2 Conditions ────────────────────────────────────────
interface ConditionGroup { label: string; icon: string; items: { id: string; text: string }[] }
const CONDITION_GROUPS: ConditionGroup[] = [
    { label: "Ürün Geliştirme", icon: "🧪", items: [
        { id:"c_form",   text:"Formülasyon onaylandı" },
        { id:"c_sample", text:"Numune hazırlandı ve test edildi" },
        { id:"c_pkg",    text:"Ambalaj tasarımı onaylandı" },
        { id:"c_sku",    text:"Barkod/SKU atandı" },
        { id:"c_stab",   text:"Stabilite testi tamamlandı" },
    ]},
    { label: "Tedarik & Maliyet", icon: "🏭", items: [
        { id:"c_sup",    text:"Tedarikçi seçildi" },
        { id:"c_cost",   text:"Maliyet analizi tamamlandı" },
        { id:"c_moq",    text:"Minimum sipariş miktarı (MOQ) belirlendi" },
        { id:"c_cont",   text:"Tedarikçi sözleşmesi imzalandı" },
    ]},
    { label: "Pazar & Strateji", icon: "🌍", items: [
        { id:"c_mres",   text:"Pazar araştırması tamamlandı" },
        { id:"c_comp",   text:"Rakip analizi yapıldı" },
        { id:"c_price",  text:"Fiyatlandırma stratejisi belirlendi" },
        { id:"c_seg",    text:"Hedef segment tanımlandı" },
    ]},
    { label: "Onaylar & Uygunluk", icon: "✍️", items: [
        { id:"c_budget", text:"Bütçe onayı alındı" },
        { id:"c_qa",     text:"Kalite onayı alındı" },
        { id:"c_reg",    text:"Mevzuat uygunluğu kontrol edildi" },
        { id:"c_mgmt",   text:"Üst yönetim onayı alındı" },
    ]},
];

// ─── Step 3 Gantt ─────────────────────────────────────────────
interface GanttTask {
    id: string; name: string; phase: string;
    dept: string; assignee: string; color: string;
    startDate: string; endDate: string;
}
interface TaskTemplate {
    id: string; name: string; phase: string; color: string;
    dept: string; startPct: number; endPct: number;
}
const TASK_TEMPLATES: TaskTemplate[] = [
    { id:"t1",  name:"Pazar Araştırması & Rekabet Analizi", phase:"Araştırma",  color:"#1565c0", dept:"Pazarlama",       startPct:0,  endPct:16 },
    { id:"t2",  name:"Konsept Geliştirme & Onay",           phase:"Araştırma",  color:"#1565c0", dept:"Pazarlama",       startPct:8,  endPct:22 },
    { id:"t3",  name:"Formülasyon Çalışması",               phase:"Geliştirme", color:"#6a1b9a", dept:"Ar-Ge",           startPct:18, endPct:46 },
    { id:"t4",  name:"Hammadde Tedariki",                   phase:"Tedarik",    color:"#00838f", dept:"Tedarik Zinciri", startPct:22, endPct:42 },
    { id:"t5",  name:"Ambalaj Tasarımı",                    phase:"Tasarım",    color:"#e65100", dept:"Pazarlama",       startPct:28, endPct:52 },
    { id:"t6",  name:"Barkod & Etiket Hazırlığı",           phase:"Tasarım",    color:"#e65100", dept:"Ürün Geliştirme", startPct:42, endPct:57 },
    { id:"t7",  name:"İlk Numune Üretimi",                  phase:"Üretim",     color:"#558b2f", dept:"Üretim",          startPct:42, endPct:62 },
    { id:"t8",  name:"Stabilite & Güvenlik Testleri",       phase:"Test",       color:"#2e7d32", dept:"Kalite",          startPct:58, endPct:74 },
    { id:"t9",  name:"Mevzuat Uygunluğu",                   phase:"Test",       color:"#2e7d32", dept:"Kalite",          startPct:58, endPct:72 },
    { id:"t10", name:"Tedarikçi Seçimi & Sözleşme",         phase:"Tedarik",    color:"#00838f", dept:"Tedarik Zinciri", startPct:56, endPct:74 },
    { id:"t11", name:"Pilot Üretim",                        phase:"Üretim",     color:"#558b2f", dept:"Üretim",          startPct:70, endPct:84 },
    { id:"t12", name:"Kalite Onayı",                        phase:"Test",       color:"#2e7d32", dept:"Kalite",          startPct:82, endPct:92 },
    { id:"t13", name:"Pazarlama Materyalleri",              phase:"Lansman",    color:"#c62828", dept:"Pazarlama",       startPct:74, endPct:94 },
    { id:"t14", name:"Lansman Hazırlığı & Dağıtım",         phase:"Lansman",    color:"#c62828", dept:"Satış",           startPct:88, endPct:100 },
];
const DEPTS    = ["Pazarlama","Ürün Geliştirme","Ar-Ge","Tedarik Zinciri","Kalite","Üretim","Finans","Satış"];
const ASSIGNEES = ["Ayşe Kaya","Mehmet Demir","Zeynep Yıldız","Can Öztürk","Selin Arslan","Ali Şahin","Fatma Çelik","Emre Kılıç"];

// ─── Step 4 — PLM Style ───────────────────────────────────────
interface PlmStyle {
    styleId:   number;
    styleCode: string;
    psf:       number;
    seasonId:  number;
    category:  string;
    cfilename: string;
}

// ─── Palette & styles ─────────────────────────────────────────
const C = {
    primary:"#1a237e", accent:"#1565c0", done:"#2e7d32",
    border:"#e0e0e0", bg:"#f0f2f8", white:"#fff",
    txt:"#263238", sub:"#546e7a", muted:"#90a4ae", red:"#c62828",
};
const FF    = `font-family:'Segoe UI',Roboto,Arial,sans-serif;`;
const INPB  = `width:100%;box-sizing:border-box;padding:9px 12px;border:1.5px solid ${C.border};border-radius:8px;font-size:13px;color:${C.txt};background:${C.white};outline:none;`;
const SELD  = `${INPB}cursor:pointer;appearance:none;-webkit-appearance:none;` +
              `background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23546e7a' d='M6 8L1 3h10z'/%3E%3C/svg%3E");` +
              `background-repeat:no-repeat;background-position:right 10px center;`;
const TAREA = `${INPB}resize:vertical;min-height:80px;font-family:inherit;`;
const LBL   = `font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.6px;color:${C.sub};display:block;margin-bottom:5px;`;
const ERRTIP= `font-size:10px;color:${C.red};margin-top:3px;`;
const FGRP  = `display:flex;flex-direction:column;`;
const GRID2 = `display:grid;grid-template-columns:1fr 1fr;gap:16px 20px;`;
const GRID3 = `display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px 20px;`;
const HR    = `border:none;border-top:1px solid ${C.border};margin:22px 0;`;
const SH    = `font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.8px;color:${C.primary};display:flex;align-items:center;gap:8px;margin:0 0 14px;`;
const SHL   = `flex:1;height:1px;background:${C.border};`;
const BTNP  = `border:none;border-radius:8px;padding:10px 26px;font-size:13px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:8px;`;
const BTNS  = `background:${C.white};color:${C.sub};border:1.5px solid ${C.border};border-radius:8px;padding:10px 20px;font-size:13px;font-weight:600;cursor:pointer;`;

const PRIORITIES = ["Yüksek","Orta","Düşük"];
const CLASSES    = ["Yeni Ürün Geliştirme","Renovasyon","Ambalaj Değişikliği","Hat Uzantısı","Özel Seri"];
const STATUSES   = ["Taslak","İnceleme Bekliyor","Onaylandı","İptal"];
const DIVISIONS  = ["Makyaj","Cilt Bakımı","Saç Bakımı","Parfümeri","Kişisel Bakım"];
const CATEGORIES = ["Ruj","Fondöten","Maskara","Göz Farı","Nemlendirici","Serum","Temizleyici","Şampuan","Parfüm","Deodorant"];
const MARKETS    = ["Türkiye","Avrupa","Orta Doğu","Afrika","Global"];
const MANAGERS   = ["Ayşe Kaya","Mehmet Demir","Zeynep Yıldız","Can Öztürk","Selin Arslan"];

const MODAL_ID = "qpw-overlay";
const opts = (list: string[], val: string) =>
    list.map(o => `<option value="${o}"${val === o ? " selected" : ""}>${o}</option>`).join("");

// ============================================================
class CreateQuickProjectWidget implements IWidgetInstance {

    private step   = 1;
    private errors: Record<string, string> = {};
    private form: ProjectForm = this.blankForm();

    // Step 2 state
    private kpis: KpiState[] = KPI_DEFS.map(d => ({ ...d, active: false, target: "" }));
    private checkedConditions: Set<string> = new Set();
    private riskLevel = "Orta";

    // Step 3 state
    private tasks: GanttTask[] = [];

    // Step 4 state — PLM
    private plmStyles:    PlmStyle[] = [];
    private plmImageUrls: Record<number, string> = {};
    private plmSearch    = "";
    private isLoadingPlm = false;
    private plmError     = "";
    private selectedStyle: PlmStyle | null = null;
    private devMode: "new" | "existing" | null = null;

    constructor(private ctx: IWidgetContext) { this.renderLauncher(); }
    settingsSaved() {}

    // ── Helpers ──────────────────────────────────────────────
    private getEl() { return this.ctx.getElement(); }
    private $o()    { return jQuery(`#${MODAL_ID}`); }

    private today()      { return new Date().toISOString().split("T")[0]; }
    private addDays(n: number) {
        const d = new Date(); d.setDate(d.getDate() + n);
        return d.toISOString().split("T")[0];
    }
    private esc(s: string) {
        return String(s ?? "").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");
    }
    private genCode() {
        return "NPD-" + new Date().getFullYear() + "-" +
               String(Math.floor(Math.random() * 90000) + 10000);
    }
    private blankForm(): ProjectForm {
        return {
            name:"", code:this.genCode(), concept:"",
            priority:"Yüksek", projectClass:"Yeni Ürün Geliştirme",
            status:"Taslak", manager:MANAGERS[0],
            division:DIVISIONS[0], category:CATEGORIES[0],
            targetMarket:MARKETS[0],
            startDate:this.today(), endDate:this.addDays(180), introDate:this.addDays(210),
        };
    }

    // ── Launcher ──────────────────────────────────────────────
    private renderLauncher(): void {
        this.getEl().css({ display:"block", minHeight:"120px" });
        this.getEl().html(`
        <style>
            #qpw-launch-btn{transition:background .18s,box-shadow .18s,transform .12s;}
            #qpw-launch-btn:hover{background:#1a237e!important;box-shadow:0 6px 20px rgba(21,101,192,.45)!important;transform:translateY(-1px);}
            #qpw-launch-btn:active{transform:translateY(0);}
            #${MODAL_ID} input:focus,#${MODAL_ID} textarea:focus,#${MODAL_ID} select:focus{border-color:${C.accent}!important;box-shadow:0 0 0 3px rgba(21,101,192,.12)!important;outline:none!important;}
        </style>
        <div style="${FF}box-sizing:border-box;width:100%;min-height:120px;padding:16px;
                    display:flex;align-items:center;justify-content:center;
                    background:linear-gradient(145deg,#e8eaf6,#f0f2f8);border-radius:12px;border:1.5px solid #c5cae9;">
            <div style="text-align:center;">
                <button id="qpw-launch-btn"
                        style="${FF}background:${C.accent};color:#fff;border:none;border-radius:10px;
                               padding:12px 20px;font-size:13px;font-weight:700;cursor:pointer;
                               box-shadow:0 4px 14px rgba(21,101,192,.35);
                               display:inline-flex;align-items:center;gap:8px;">
                    <span style="font-size:18px;line-height:1;">➕</span>
                    <span>Hızlı Proje Oluştur</span>
                </button>
                <div style="${FF}font-size:10px;color:${C.muted};margin-top:8px;">Flormar PLM &nbsp;·&nbsp; POC</div>
            </div>
        </div>`);
        this.getEl().find("#qpw-launch-btn").on("click", () => this.openModal());
    }

    // ── Modal open / close ────────────────────────────────────
    private openModal(): void {
        if (jQuery(`#${MODAL_ID}`).length) return;
        jQuery("body").append(`
        <div id="${MODAL_ID}"
             style="position:fixed;top:0;left:0;width:100%;height:100%;
                    background:rgba(10,15,40,.55);backdrop-filter:blur(3px);
                    z-index:99999;display:flex;align-items:center;justify-content:center;${FF}">
            <div id="qpw-panel"
                 style="background:${C.bg};border-radius:16px;width:92%;max-width:940px;
                        max-height:92vh;display:flex;flex-direction:column;
                        box-shadow:0 24px 80px rgba(0,0,0,.35);overflow:hidden;">
                <div style="background:linear-gradient(135deg,#1a237e 0%,#283593 60%,#3949ab 100%);
                             padding:18px 24px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
                    <div>
                        <div style="font-size:18px;font-weight:800;color:#fff;">➕ Hızlı Proje Oluştur</div>
                        <div style="font-size:11px;color:rgba(255,255,255,.7);margin-top:2px;">Flormar PLM · POC Arayüzü</div>
                    </div>
                    <button id="qpw-close"
                            style="background:rgba(255,255,255,.15);color:#fff;border:none;border-radius:8px;
                                   width:34px;height:34px;font-size:18px;cursor:pointer;
                                   display:flex;align-items:center;justify-content:center;${FF}">✕</button>
                </div>
                <div id="qpw-stepper-wrap" style="background:${C.white};padding:14px 24px 10px;border-bottom:1px solid ${C.border};flex-shrink:0;"></div>
                <div id="qpw-mbody" style="flex:1;overflow-y:auto;"></div>
                <div id="qpw-footer" style="flex-shrink:0;border-top:1px solid ${C.border};background:#fafafa;"></div>
            </div>
        </div>`);
        this.renderModalContent();
        this.$o().on("click", (e: any) => { if (e.target.id === MODAL_ID) this.closeModal(); });
        jQuery("#qpw-close").on("click", () => this.closeModal());
    }

    private closeModal() { this.$o().remove(); }

    // ── Render modal ──────────────────────────────────────────
    private renderModalContent(): void {
        this.$o().find("#qpw-stepper-wrap").html(this.buildStepper());
        this.$o().find("#qpw-mbody").html(this.buildStepBody());
        this.$o().find("#qpw-footer").html(this.buildFooter());
        this.updateDurationBadge();
        this.attachHandlers();
    }

    // ── Stepper ───────────────────────────────────────────────
    private buildStepper(): string {
        return `<div style="display:flex;align-items:center;">
        ${STEPS.map((s, i) => {
            const done   = this.step > s.id;
            const active = this.step === s.id;
            const dc = done ? C.done : active ? C.accent : C.border;
            const tc = done ? C.done : active ? C.accent : C.muted;
            const dot = `<div style="width:28px;height:28px;border-radius:50%;border:2px solid ${dc};
                            background:${done ? C.done : active ? C.accent : C.white};
                            display:flex;align-items:center;justify-content:center;
                            font-size:12px;font-weight:700;color:${done||active?"#fff":C.muted};flex-shrink:0;">
                            ${done?"✓":s.id}</div>`;
            const lbl = `<div style="font-size:10px;font-weight:${active?"700":"500"};color:${tc};margin-top:3px;white-space:nowrap;">
                            ${s.icon} ${s.label}</div>`;
            const line = i < STEPS.length - 1
                ? `<div style="flex:1;height:2px;background:${done?C.done:C.border};margin:0 8px;margin-bottom:12px;"></div>` : "";
            return `<div style="display:flex;flex-direction:column;align-items:center;">${dot}${lbl}</div>${line}`;
        }).join("")}
        </div>`;
    }

    // ── Step dispatcher ───────────────────────────────────────
    private buildStepBody(): string {
        if (this.step === 1) return this.buildStep1();
        if (this.step === 2) return this.buildStep2();
        if (this.step === 3) { this.initTasks(); return this.buildStep3(); }
        if (this.step === 4) return this.buildStep4();
        return this.buildPlaceholder(STEPS[this.step - 1]);
    }

    // ── Init tasks from project dates ─────────────────────────
    private initTasks(): void {
        if (this.tasks.length > 0) return; // already initialized
        const start    = new Date(this.form.startDate || this.today());
        const end      = new Date(this.form.endDate   || this.addDays(180));
        const totalMs  = end.getTime() - start.getTime();
        const assignee = this.form.manager || ASSIGNEES[0];

        this.tasks = TASK_TEMPLATES.map((t, i) => {
            const tStart = new Date(start.getTime() + totalMs * t.startPct / 100);
            const tEnd   = new Date(start.getTime() + totalMs * t.endPct   / 100);
            return {
                id:        t.id,
                name:      t.name,
                phase:     t.phase,
                dept:      t.dept,
                assignee:  ASSIGNEES[i % ASSIGNEES.length] || assignee,
                color:     t.color,
                startDate: tStart.toISOString().split("T")[0],
                endDate:   tEnd.toISOString().split("T")[0],
            };
        });
    }

    // ── STEP 3 — Gantt Takvim ────────────────────────────────
    private buildStep3(): string {
        const projStart = new Date(this.form.startDate || this.today());
        const projEnd   = new Date(this.form.endDate   || this.addDays(180));
        const totalDays = Math.max(1, Math.round((projEnd.getTime() - projStart.getTime()) / 86400000));

        // compute month headers
        const months: { label: string; pct: number }[] = [];
        const cur = new Date(projStart.getFullYear(), projStart.getMonth(), 1);
        const monthNames = ["Oca","Şub","Mar","Nis","May","Haz","Tem","Ağu","Eyl","Eki","Kas","Ara"];
        while (cur <= projEnd) {
            const offset = Math.max(0, Math.round((cur.getTime() - projStart.getTime()) / 86400000));
            months.push({ label: `${monthNames[cur.getMonth()]} ${cur.getFullYear()}`, pct: offset / totalDays * 100 });
            cur.setMonth(cur.getMonth() + 1);
        }

        const barLeft  = (task: GanttTask) => {
            const s = new Date(task.startDate);
            return Math.max(0, Math.round((s.getTime() - projStart.getTime()) / 86400000) / totalDays * 100);
        };
        const barWidth = (task: GanttTask) => {
            const s = new Date(task.startDate), e = new Date(task.endDate);
            return Math.max(1, Math.round((e.getTime() - s.getTime()) / 86400000) / totalDays * 100);
        };
        const durLabel = (task: GanttTask) => {
            const d = Math.round((new Date(task.endDate).getTime() - new Date(task.startDate).getTime()) / 86400000);
            return `${d}g`;
        };

        // Phase legend
        const phases   = [...new Set(TASK_TEMPLATES.map(t => t.phase))];
        const phColors: Record<string,string> = {};
        TASK_TEMPLATES.forEach(t => { phColors[t.phase] = t.color; });
        const legend = phases.map(p =>
            `<span style="display:inline-flex;align-items:center;gap:5px;font-size:10px;color:${C.sub};margin-right:10px;">
                <span style="width:10px;height:10px;border-radius:2px;background:${phColors[p]};display:inline-block;"></span>${p}
             </span>`).join("");

        // Month header divs (absolute positioned)
        const monthDivs = months.map((m, i) => {
            const nextPct = i < months.length - 1 ? months[i + 1].pct : 100;
            const w = nextPct - m.pct;
            return `<div style="position:absolute;left:${m.pct.toFixed(1)}%;width:${w.toFixed(1)}%;
                                border-left:1px solid ${C.border};padding:0 4px;box-sizing:border-box;
                                font-size:9px;font-weight:700;color:${C.muted};white-space:nowrap;overflow:hidden;">
                        ${m.label}
                    </div>`;
        }).join("");

        // Column grid lines
        const gridLines = months.map(m =>
            m.pct > 0
                ? `<div style="position:absolute;left:${m.pct.toFixed(1)}%;top:0;bottom:0;width:1px;background:#f0f0f0;"></div>`
                : ""
        ).join("");

        // Task rows
        const SEL_SM = `padding:4px 6px;border:1px solid ${C.border};border-radius:5px;font-size:11px;color:${C.txt};background:${C.white};outline:none;cursor:pointer;max-width:100%;`;
        const INP_DATE = `padding:4px 6px;border:1px solid ${C.border};border-radius:5px;font-size:10px;color:${C.txt};background:${C.white};outline:none;width:100px;`;

        const taskRows = this.tasks.map(task => {
            const bl = barLeft(task).toFixed(1);
            const bw = Math.max(barWidth(task), 2).toFixed(1);
            const dur = durLabel(task);
            const deptOpts  = DEPTS.map(d => `<option${d===task.dept?" selected":""}>${d}</option>`).join("");
            const asnOpts   = ASSIGNEES.map(a => `<option${a===task.assignee?" selected":""}>${a}</option>`).join("");

            return `<tr class="qpw-gantt-row" data-id="${task.id}" style="border-bottom:1px solid #f5f5f5;">
                <!-- Task info: fixed left panel -->
                <td style="padding:6px 8px;min-width:190px;max-width:190px;white-space:nowrap;overflow:hidden;
                            border-right:1px solid ${C.border};vertical-align:middle;">
                    <div style="display:flex;align-items:center;gap:6px;">
                        <span style="width:8px;height:8px;border-radius:2px;background:${task.color};
                                     display:inline-block;flex-shrink:0;"></span>
                        <span style="font-size:11px;font-weight:600;color:${C.txt};overflow:hidden;text-overflow:ellipsis;">
                            ${task.name}
                        </span>
                    </div>
                </td>
                <!-- Dept -->
                <td style="padding:4px 6px;border-right:1px solid ${C.border};vertical-align:middle;min-width:120px;">
                    <select class="qpw-gantt-dept" data-id="${task.id}" style="${SEL_SM}width:100%;">
                        ${deptOpts}
                    </select>
                </td>
                <!-- Assignee -->
                <td style="padding:4px 6px;border-right:1px solid ${C.border};vertical-align:middle;min-width:100px;">
                    <select class="qpw-gantt-asgn" data-id="${task.id}" style="${SEL_SM}width:100%;">
                        ${asnOpts}
                    </select>
                </td>
                <!-- Dates -->
                <td style="padding:4px 6px;border-right:1px solid ${C.border};vertical-align:middle;white-space:nowrap;">
                    <input class="qpw-gantt-sd" data-id="${task.id}" type="date" value="${task.startDate}" style="${INP_DATE}" />
                </td>
                <td style="padding:4px 6px;border-right:1px solid ${C.border};vertical-align:middle;white-space:nowrap;">
                    <input class="qpw-gantt-ed" data-id="${task.id}" type="date" value="${task.endDate}" style="${INP_DATE}" />
                </td>
                <!-- Gantt bar -->
                <td style="padding:4px 0;vertical-align:middle;position:relative;min-width:300px;">
                    <div style="position:relative;height:28px;${gridLines}">
                        <div class="qpw-gantt-bar" data-id="${task.id}"
                             style="position:absolute;left:${bl}%;width:${bw}%;
                                    top:4px;height:20px;border-radius:5px;
                                    background:${task.color};opacity:.85;
                                    display:flex;align-items:center;justify-content:center;
                                    font-size:9px;color:#fff;font-weight:700;white-space:nowrap;overflow:hidden;
                                    box-shadow:0 1px 4px rgba(0,0,0,.15);">
                            ${dur}
                        </div>
                    </div>
                </td>
            </tr>`;
        }).join("");

        return `<div style="padding:16px 0 0;">

            <!-- Legend + summary -->
            <div style="display:flex;align-items:center;justify-content:space-between;padding:0 20px 12px;flex-wrap:wrap;gap:8px;">
                <div>${legend}</div>
                <div style="font-size:10px;color:${C.muted};">
                    📅 ${projStart.toLocaleDateString("tr-TR")} → ${projEnd.toLocaleDateString("tr-TR")}
                    &nbsp;·&nbsp; ${totalDays} gün
                </div>
            </div>

            <!-- Scrollable table -->
            <div style="overflow-x:auto;">
                <table style="width:100%;border-collapse:collapse;min-width:860px;${FF}">
                    <thead>
                        <tr style="background:#f8f9ff;border-bottom:2px solid ${C.border};">
                            <th style="padding:7px 8px;font-size:10px;font-weight:700;text-transform:uppercase;
                                       letter-spacing:.5px;color:${C.sub};text-align:left;border-right:1px solid ${C.border};
                                       min-width:190px;max-width:190px;">Görev</th>
                            <th style="padding:7px 8px;font-size:10px;font-weight:700;text-transform:uppercase;
                                       letter-spacing:.5px;color:${C.sub};text-align:left;border-right:1px solid ${C.border};
                                       min-width:120px;">Departman</th>
                            <th style="padding:7px 8px;font-size:10px;font-weight:700;text-transform:uppercase;
                                       letter-spacing:.5px;color:${C.sub};text-align:left;border-right:1px solid ${C.border};
                                       min-width:100px;">Sorumlu</th>
                            <th style="padding:7px 8px;font-size:10px;font-weight:700;text-transform:uppercase;
                                       letter-spacing:.5px;color:${C.sub};text-align:left;border-right:1px solid ${C.border};
                                       white-space:nowrap;">Başlangıç</th>
                            <th style="padding:7px 8px;font-size:10px;font-weight:700;text-transform:uppercase;
                                       letter-spacing:.5px;color:${C.sub};text-align:left;border-right:1px solid ${C.border};
                                       white-space:nowrap;">Bitiş</th>
                            <th style="padding:0;font-size:10px;font-weight:700;text-transform:uppercase;
                                       letter-spacing:.5px;color:${C.sub};border-right:none;min-width:300px;">
                                <!-- Month header -->
                                <div style="position:relative;height:24px;border-bottom:1px solid ${C.border};">
                                    ${monthDivs}
                                </div>
                            </th>
                        </tr>
                    </thead>
                    <tbody id="qpw-gantt-tbody">
                        ${taskRows}
                    </tbody>
                </table>
            </div>

            <div style="padding:12px 20px;font-size:10px;color:${C.muted};">
                💡 Tarih kutularını düzenleyerek Gantt barlarını güncelleyebilirsiniz.
            </div>
        </div>`;
    }

    // ═══════════════════════════════════════════════════════════
    // STEP 1 — Proje Bilgileri
    // ═══════════════════════════════════════════════════════════
    private buildStep1(): string {
        const f = this.form, e = this.errors;
        const inp = (id: string, val: string, ph = "", type = "text") =>
            `<input id="qpw-${id}" type="${type}" value="${this.esc(val)}" placeholder="${ph}"
                    style="${INPB}${e[id]?`border-color:${C.red};`:""}"/>
             ${e[id]?`<div style="${ERRTIP}">${e[id]}</div>`:""}`;
        const sel = (id: string, list: string[], val: string) =>
            `<select id="qpw-${id}" style="${SELD}">${opts(list, val)}</select>`;
        const fg = (label: string, content: string, req = false) =>
            `<div style="${FGRP}"><label style="${LBL}">${label}${req?`<span style="color:${C.red};margin-left:2px;">*</span>`:""}</label>${content}</div>`;

        return `<div style="padding:24px;">
            <div style="${SH}">🗂 Proje Kimliği<span style="${SHL}"></span></div>
            <div style="${GRID2}margin-bottom:16px;">
                ${fg("Proje Adı", inp("name", f.name, "ör. Natural Bodywash 2026"), true)}
                ${fg("Proje Kodu",
                    `<div style="display:flex;gap:8px;">
                        ${inp("code", f.code, "NPD-YYYY-XXXXX")}
                        <button id="qpw-gen-code"
                                style="background:${C.bg};border:1.5px solid ${C.border};border-radius:8px;
                                       padding:0 14px;cursor:pointer;font-size:12px;white-space:nowrap;color:${C.sub};${FF}">
                            🔄 Üret</button></div>`)}
            </div>
            ${fg("Proje Konsept Açıklaması",
                `<textarea id="qpw-concept" placeholder="Hedef pazar, temel faydalar ve stratejik önem…"
                           style="${TAREA}">${this.esc(f.concept)}</textarea>`)}
            <hr style="${HR}">
            <div style="${SH}">🏷 Sınıflandırma<span style="${SHL}"></span></div>
            <div style="${GRID3}">
                ${fg("Öncelik",    sel("priority",     PRIORITIES, f.priority),     true)}
                ${fg("Sınıf",      sel("projectClass", CLASSES,    f.projectClass), true)}
                ${fg("Durum",      sel("status",       STATUSES,   f.status),       true)}
                ${fg("Bölüm",      sel("division",     DIVISIONS,  f.division))}
                ${fg("Kategori",   sel("category",     CATEGORIES, f.category))}
                ${fg("Hedef Pazar",sel("targetMarket", MARKETS,    f.targetMarket))}
            </div>
            <hr style="${HR}">
            <div style="${SH}">👤 Sorumluluk<span style="${SHL}"></span></div>
            <div style="${GRID2}">
                ${fg("Proje Yöneticisi",
                    `<select id="qpw-manager" style="${SELD}">${opts(MANAGERS, f.manager)}</select>`, true)}
                ${fg("Onay Durumu",
                    `<div style="display:flex;align-items:center;gap:10px;padding:10px 12px;
                                border:1.5px solid ${C.border};border-radius:8px;background:#fafafa;">
                        <span style="font-size:16px;">⏳</span>
                        <span style="color:${C.muted};font-size:12px;">Onay gerekmez (Taslak)</span>
                     </div>`)}
            </div>
            <hr style="${HR}">
            <div style="${SH}">📅 Zaman Planı<span style="${SHL}"></span></div>
            <div style="${GRID3}">
                ${fg("Planlanan Başlangıç", inp("startDate", f.startDate, "", "date"), true)}
                ${fg("Planlanan Bitiş",     inp("endDate",   f.endDate,   "", "date"), true)}
                ${fg("Giriş Tarihi (Intro)",inp("introDate", f.introDate, "", "date"))}
            </div>
            <div id="qpw-dur" style="margin-top:8px;min-height:22px;"></div>
        </div>`;
    }

    // ═══════════════════════════════════════════════════════════
    // STEP 2 — KPI & Koşullar  (sade tablo stili)
    // ═══════════════════════════════════════════════════════════
    private buildStep2(): string {
        const TH  = `padding:9px 12px;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:${C.sub};border-bottom:2px solid ${C.border};background:#f8f9ff;text-align:left;`;
        const TD  = `padding:9px 12px;font-size:12px;color:${C.txt};border-bottom:1px solid #f0f0f0;vertical-align:middle;`;
        const TDC = `padding:9px 12px;border-bottom:1px solid #f0f0f0;text-align:center;vertical-align:middle;`;

        // ── KPI table rows ──────────────────────────────────────
        const kpiRows = this.kpis.map(k => {
            const on = k.active;
            const rowBg = on ? `background:#f0f7ff;` : "";
            const dirBadge = k.dir === "up"
                ? `<span style="font-size:9px;background:#e8f5e9;color:#2e7d32;border-radius:10px;padding:2px 7px;white-space:nowrap;">▲ Yüksek iyi</span>`
                : `<span style="font-size:9px;background:#fff3e0;color:#e65100;border-radius:10px;padding:2px 7px;white-space:nowrap;">▼ Düşük iyi</span>`;
            return `<tr style="${rowBg}">
                <td style="${TDC}">
                    <input type="checkbox" class="qpw-kpi-chk" data-id="${k.id}"
                           ${on ? "checked" : ""}
                           style="width:15px;height:15px;accent-color:${C.accent};cursor:pointer;" />
                </td>
                <td style="${TD}font-weight:600;">${k.icon} ${k.label}</td>
                <td style="${TD}color:${C.muted};">${k.desc} &nbsp;${dirBadge}</td>
                <td style="${TD}">
                    <input class="qpw-kpi-target" data-id="${k.id}" type="text"
                           value="${this.esc(k.target)}" placeholder="${k.ph}"
                           ${on ? "" : "disabled"}
                           style="width:110px;padding:5px 8px;border:1.5px solid ${on ? C.border : "#eee"};
                                  border-radius:6px;font-size:12px;color:${C.txt};
                                  background:${on ? C.white : "#f9f9f9"};outline:none;box-sizing:border-box;" />
                </td>
                <td style="${TD}color:${C.muted};font-size:11px;">${k.unit}</td>
            </tr>`;
        }).join("");

        // ── Condition table rows ────────────────────────────────
        const allCondItems = CONDITION_GROUPS.flatMap(g =>
            g.items.map(item => ({ ...item, groupLabel: g.label, groupIcon: g.icon }))
        );
        const condRows = allCondItems.map(item => {
            const checked = this.checkedConditions.has(item.id);
            return `<tr style="${checked ? "background:#f0fff4;" : ""}">
                <td style="${TDC}">
                    <input type="checkbox" class="qpw-cond" data-id="${item.id}"
                           ${checked ? "checked" : ""}
                           style="width:15px;height:15px;accent-color:${C.done};cursor:pointer;" />
                </td>
                <td style="${TD}">${item.text}</td>
                <td style="${TD}color:${C.muted};font-size:11px;">${item.groupIcon} ${item.groupLabel}</td>
                <td style="${TDC}">${checked ? `<span style="color:${C.done};font-weight:700;font-size:12px;">✓</span>` : ""}</td>
            </tr>`;
        }).join("");

        // ── Risk row ────────────────────────────────────────────
        const risks = ["Çok Düşük","Düşük","Orta","Yüksek","Kritik"];
        const riskColors: Record<string,string> = {"Çok Düşük":"#2e7d32","Düşük":"#558b2f","Orta":"#f57f17","Yüksek":"#e65100","Kritik":"#c62828"};
        const riskBtns = risks.map(r => {
            const sel = this.riskLevel === r;
            return `<button class="qpw-risk" data-risk="${r}"
                        style="${FF}border:1.5px solid ${sel ? riskColors[r] : C.border};border-radius:6px;
                               padding:5px 14px;font-size:11px;font-weight:${sel?"700":"500"};cursor:pointer;
                               background:${sel ? riskColors[r] : C.white};color:${sel ? "#fff" : C.sub};">
                        ${r}</button>`;
        }).join("");

        const activeKpis = this.kpis.filter(k => k.active).length;
        const condCount  = this.checkedConditions.size;
        const TABLE = `width:100%;border-collapse:collapse;background:${C.white};`;

        return `<div style="padding:20px 24px;">

            <!-- Özet -->
            <div style="display:flex;gap:8px;margin-bottom:18px;">
                <span style="background:#e3f2fd;color:${C.accent};border-radius:20px;padding:4px 14px;font-size:11px;font-weight:700;">🎯 ${activeKpis} KPI seçildi</span>
                <span style="background:#e8f5e9;color:${C.done};border-radius:20px;padding:4px 14px;font-size:11px;font-weight:700;">✅ ${condCount} koşul işaretlendi</span>
            </div>

            <!-- KPI Tablosu -->
            <div style="${SH}">🎯 Hedef KPI'lar<span style="${SHL}"></span></div>
            <div style="border:1.5px solid ${C.border};border-radius:10px;overflow:hidden;margin-bottom:20px;">
                <table style="${TABLE}">
                    <thead>
                        <tr>
                            <th style="${TH}width:36px;"></th>
                            <th style="${TH}">KPI</th>
                            <th style="${TH}">Açıklama</th>
                            <th style="${TH}">Hedef Değer</th>
                            <th style="${TH}">Birim</th>
                        </tr>
                    </thead>
                    <tbody>${kpiRows}</tbody>
                </table>
            </div>

            <!-- Risk -->
            <div style="${SH}">⚠️ Risk Seviyesi<span style="${SHL}"></span></div>
            <div style="display:flex;gap:8px;margin-bottom:20px;flex-wrap:wrap;">${riskBtns}</div>

            <!-- Koşullar Tablosu -->
            <div style="${SH}">📋 Başarı Koşulları<span style="${SHL}"></span></div>
            <div style="border:1.5px solid ${C.border};border-radius:10px;overflow:hidden;">
                <table style="${TABLE}">
                    <thead>
                        <tr>
                            <th style="${TH}width:36px;"></th>
                            <th style="${TH}">Koşul</th>
                            <th style="${TH}">Kategori</th>
                            <th style="${TH}width:40px;"></th>
                        </tr>
                    </thead>
                    <tbody>${condRows}</tbody>
                </table>
            </div>

        </div>`;
    }

    // ═══════════════════════════════════════════════════════════
    // STEP 4 — Referans Ürün Seçimi (PLM Style API)
    // ═══════════════════════════════════════════════════════════

    private loadPlmStyles(search: string): void {
        this.plmSearch    = search;
        this.isLoadingPlm = true;
        this.plmError     = "";
        this.$o().find("#qpw-mbody").html(this.buildStep4());

        let filter = `IsDeleted eq 0 and Status ne 103 and Status ne 106`;
        if (search.trim()) {
            filter += ` and substringof('${search.replace(/'/g,"''")}',StyleCode) eq true`;
        }
        const url = `/FASHIONPLM/odata2/api/odata2/Style?` +
            `$filter=${filter}` +
            `&$select=StyleId,StyleCode,RetailPrice,SeasonId` +
            `&$expand=MarketField3($select=Name),` +
            `Attachments($filter=Code eq 'E0012' and IsDefault eq 1;$select=CFilename)` +
            `&$orderby=StyleCode&$top=60`;

        (this.ctx as any).executeIonApiAsync({ method: "GET", url, cache: false })
            .subscribe(
                (res: any) => {
                    const all: any[] = res?.data?.value || [];
                    this.plmStyles = all.map(s => ({
                        styleId:   s.StyleId || 0,
                        styleCode: s.StyleCode || String(s.StyleId),
                        psf:       parseFloat(s.MarketField3?.Name) || parseFloat(s.RetailPrice) || 0,
                        seasonId:  s.SeasonId || 0,
                        category:  "",
                        cfilename: s.Attachments?.[0]?.CFilename || "",
                    }));
                    this.isLoadingPlm = false;
                    this.$o().find("#qpw-mbody").html(this.buildStep4());
                    this.attachHandlers();
                    this.fetchPlmImages(this.plmStyles);
                },
                (err: any) => {
                    this.isLoadingPlm = false;
                    this.plmError = "Ürünler yüklenirken hata: " + (err?.message || JSON.stringify(err));
                    this.$o().find("#qpw-mbody").html(this.buildStep4());
                    this.attachHandlers();
                }
            );
    }

    private fetchPlmImages(styles: PlmStyle[]): void {
        const fileMap: Record<string, number> = {};
        for (const s of styles) {
            if (s.cfilename) fileMap[s.cfilename] = s.styleId;
        }
        const filenames = Object.keys(fileMap);
        if (!filenames.length) return;

        for (let i = 0; i < filenames.length; i += 25) {
            const batch = filenames.slice(i, i + 25);
            (this.ctx as any).executeIonApiAsync({
                method: "POST",
                url: "FASHIONPLM/documents/api/document/doclib/items",
                cache: false,
                headers: { "Content-Type": "application/json" },
                data: JSON.stringify({ files: batch }),
            }).subscribe(
                (res: any) => {
                    const raw  = res?.data;
                    const list: any[] = Array.isArray(raw)              ? raw
                        : Array.isArray(raw?.documents) ? raw.documents
                        : Array.isArray(raw?.value)     ? raw.value
                        : Array.isArray(raw?.files)     ? raw.files
                        : Array.isArray(raw?.items)     ? raw.items
                        : [];
                    for (const item of list) {
                        const fname = item.filename || item.fileName || item.name  || item.CFilename || item.FileName || "";
                        const url   = item.url      || item.downloadUrl || item.href || item.fileUrl  || item.Url || "";
                        if (!fname || !url) continue;
                        const sid = fileMap[fname];
                        if (!sid) continue;
                        this.plmImageUrls[sid] = url;
                        // Patch img placeholder in DOM directly (no full re-render)
                        this.$o().find(`.qpw-plm-thumb[data-sid="${sid}"]`)
                            .replaceWith(`<img src="${url}"
                                style="width:100%;height:120px;object-fit:contain;display:block;border-radius:6px;"
                                alt="${sid}" onerror="this.style.display='none'" />`);
                    }
                },
                () => { /* silent */ }
            );
        }
    }

    private buildStep4(): string {
        // Loading state
        if (this.isLoadingPlm) {
            return `<div style="display:flex;flex-direction:column;align-items:center;
                                justify-content:center;min-height:300px;gap:16px;">
                <div style="font-size:36px;">⏳</div>
                <div style="${FF}font-size:13px;color:${C.muted};">PLM'den ürünler yükleniyor…</div>
            </div>`;
        }
        // Error state
        if (this.plmError) {
            return `<div style="display:flex;flex-direction:column;align-items:center;
                                justify-content:center;min-height:300px;gap:12px;padding:24px;">
                <div style="font-size:36px;">⚠️</div>
                <div style="${FF}font-size:13px;color:${C.red};text-align:center;">${this.esc(this.plmError)}</div>
                <button id="qpw-plm-retry" style="${FF}${BTNP}background:${C.accent};color:#fff;">🔄 Tekrar Dene</button>
            </div>`;
        }

        const q        = this.plmSearch.toLowerCase();
        const filtered = q
            ? this.plmStyles.filter(s => s.styleCode.toLowerCase().includes(q))
            : this.plmStyles;

        // Selected bar
        const sel = this.selectedStyle;
        const selBar = sel
            ? `<div style="${FF}background:#e3f2fd;border:1.5px solid #90caf9;border-radius:10px;
                            padding:10px 16px;display:flex;align-items:center;gap:12px;margin-bottom:14px;">
                   <div style="width:40px;height:40px;border-radius:8px;overflow:hidden;flex-shrink:0;
                               background:#f5f5f5;display:flex;align-items:center;justify-content:center;">
                       ${this.plmImageUrls[sel.styleId]
                           ? `<img src="${this.plmImageUrls[sel.styleId]}" style="width:40px;height:40px;object-fit:contain;" />`
                           : `<span style="font-size:20px;">🖼</span>`}
                   </div>
                   <div style="flex:1;">
                       <div style="${FF}font-size:11px;font-weight:700;color:${C.accent};">Seçilen Referans Ürün</div>
                       <div style="${FF}font-size:13px;font-weight:700;color:${C.txt};">${this.esc(sel.styleCode)}</div>
                       <div style="${FF}font-size:10px;color:${C.muted};">
                           ${sel.seasonId ? `Sezon: ${sel.seasonId}` : ""}
                           ${sel.psf > 0 ? ` · PSF: ${sel.psf.toFixed(0)} ₺` : ""}
                       </div>
                   </div>
                   <button id="qpw-clear-style"
                           style="${FF}background:none;border:none;color:${C.muted};font-size:18px;cursor:pointer;line-height:1;">✕</button>
               </div>`
            : "";

        // Product cards
        const cards = filtered.length === 0
            ? `<div style="grid-column:1/-1;text-align:center;padding:40px;color:${C.muted};font-size:13px;">
                   ${this.plmStyles.length === 0 ? "Ürün bulunamadı." : "🔍 Arama sonucu bulunamadı."}
               </div>`
            : filtered.map(s => {
                const isSel  = this.selectedStyle?.styleId === s.styleId;
                const imgUrl = this.plmImageUrls[s.styleId];
                return `<div class="qpw-plm-card" data-sid="${s.styleId}"
                             style="${FF}border:2px solid ${isSel ? C.accent : C.border};
                                    border-radius:12px;overflow:hidden;cursor:pointer;
                                    background:${C.white};position:relative;
                                    ${isSel ? `box-shadow:0 0 0 3px rgba(21,101,192,.22);` : ""}
                                    transition:border-color .15s,box-shadow .15s;">
                    <!-- Image area -->
                    <div style="height:120px;background:#f5f5f5;display:flex;align-items:center;
                                justify-content:center;position:relative;overflow:hidden;">
                        ${imgUrl
                            ? `<img src="${imgUrl}" style="width:100%;height:120px;object-fit:contain;display:block;border-radius:6px;" alt="${s.styleCode}" onerror="this.style.display='none'" />`
                            : `<div class="qpw-plm-thumb" data-sid="${s.styleId}"
                                    style="width:100%;height:120px;display:flex;align-items:center;
                                           justify-content:center;font-size:32px;color:#ccc;">🖼</div>`}
                        ${isSel
                            ? `<div style="position:absolute;top:6px;right:6px;background:${C.accent};
                                           color:#fff;border-radius:50%;width:22px;height:22px;
                                           display:flex;align-items:center;justify-content:center;
                                           font-size:12px;font-weight:700;pointer-events:none;">✓</div>`
                            : ""}
                    </div>
                    <!-- Info -->
                    <div style="padding:8px 10px;">
                        <div style="font-size:12px;font-weight:700;color:${C.txt};margin-bottom:4px;
                                    overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${this.esc(s.styleCode)}">
                            ${this.esc(s.styleCode)}
                        </div>
                        <div style="display:flex;gap:4px;flex-wrap:wrap;">
                            ${s.seasonId ? `<span style="background:#e8eaf6;color:${C.primary};border-radius:4px;
                                                          padding:2px 6px;font-size:9px;font-weight:700;">
                                                S${s.seasonId}</span>` : ""}
                            ${s.psf > 0  ? `<span style="background:#e3f2fd;color:${C.accent};border-radius:4px;
                                                          padding:2px 6px;font-size:9px;font-weight:700;">
                                                ${s.psf.toFixed(0)} ₺</span>` : ""}
                        </div>
                    </div>
                </div>`;
            }).join("");

        return `<div style="padding:16px 20px 8px;display:flex;flex-direction:column;gap:12px;">

            <!-- Search row -->
            <div style="display:flex;gap:10px;align-items:center;">
                <div style="position:relative;flex:1;">
                    <span style="position:absolute;left:10px;top:50%;transform:translateY(-50%);
                                  font-size:14px;pointer-events:none;">🔍</span>
                    <input id="qpw-plm-search" type="text"
                           value="${this.esc(this.plmSearch)}"
                           placeholder="Stil kodu ile ara (Enter veya butona bas)…"
                           style="${INPB}padding-left:32px;" />
                </div>
                <button id="qpw-plm-dosearch"
                        style="${FF}${BTNP}background:${C.accent};color:#fff;padding:9px 16px;font-size:12px;">
                    🔍 Ara
                </button>
                <div style="${FF}font-size:11px;color:${C.muted};white-space:nowrap;">
                    ${filtered.length} / ${this.plmStyles.length}
                </div>
            </div>

            <!-- Selected bar -->
            ${selBar}

            <!-- Grid -->
            <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px;overflow-y:auto;max-height:380px;padding-bottom:4px;">
                ${cards}
            </div>

            ${!this.selectedStyle
                ? `<div style="${FF}text-align:center;font-size:11px;color:${C.muted};">
                       👆 Referans almak istediğiniz ürünü seçin
                   </div>`
                : ""}
        </div>`;
    }

    // ── Placeholder ───────────────────────────────────────────
    private buildPlaceholder(s: StepDef): string {
        const descs: Record<number, string> = {
            3:"Projeye ait görev takvimini Gantt görünümünde oluşturun ve ekip üyelerine atayın.",
            4:"PLM'deki ürün kataloğundan resimli arama ile referans model seçin.",
        };
        return `<div style="display:flex;flex-direction:column;align-items:center;
                            justify-content:center;min-height:260px;padding:48px 24px;text-align:center;">
            <div style="font-size:56px;margin-bottom:16px;">${s.icon}</div>
            <div style="font-size:17px;font-weight:800;color:${C.primary};margin-bottom:8px;">${s.label}</div>
            <div style="font-size:13px;color:${C.muted};max-width:380px;line-height:1.7;">${descs[s.id] ?? "Yakında eklenecek."}</div>
            <div style="margin-top:20px;background:#e8eaf6;border-radius:20px;padding:6px 18px;font-size:11px;color:${C.primary};font-weight:600;">🔧 Geliştirme aşamasında</div>
        </div>`;
    }

    // ── Footer ────────────────────────────────────────────────
    private buildFooter(): string {
        const isFirst  = this.step === 1;
        const isLast   = this.step === STEPS.length;
        const isStep4  = this.step === 4;
        const nextStep = STEPS[this.step];
        const hasStyle = !!this.selectedStyle;
        const disabledStyle = !hasStyle ? "opacity:.4;pointer-events:none;" : "";

        const rightSide = isStep4
            ? `<div style="display:flex;gap:8px;">
                   <button id="qpw-dev-new"
                           style="${FF}${BTNP}background:${C.accent};color:#fff;${disabledStyle}">
                       ✨ Yeni Ürün Geliştir
                   </button>
                   <button id="qpw-dev-exist"
                           style="${FF}${BTNP}background:#2e7d32;color:#fff;${disabledStyle}">
                       🔄 Bu Ürünü Geliştir
                   </button>
               </div>`
            : isLast
                ? `<button id="qpw-finish" style="${BTNP}background:#2e7d32;color:#fff;">✅ Tamamla (POC)</button>`
                : `<button id="qpw-next" style="${BTNP}background:${C.accent};color:#fff;">
                       İleri → ${nextStep.icon} ${nextStep.label}
                   </button>`;

        return `<div style="display:flex;align-items:center;justify-content:space-between;padding:14px 24px;">
            <div>
                ${!isFirst
                    ? `<button id="qpw-back" style="${BTNS}">← Geri</button>`
                    : `<span style="font-size:11px;color:${C.muted};">Adım ${this.step} / ${STEPS.length}</span>`}
            </div>
            <div style="display:flex;align-items:center;gap:12px;">
                ${isFirst ? "" : `<span style="font-size:11px;color:${C.muted};">Adım ${this.step} / ${STEPS.length}</span>`}
                ${rightSide}
            </div>
        </div>`;
    }

    // ── Success ───────────────────────────────────────────────
    private buildSuccess(): string {
        const f = this.form;
        const activeKpis = this.kpis.filter(k => k.active);
        const condCount  = this.checkedConditions.size;

        const kv = (k: string, v: string) =>
            `<div style="background:#f8f9ff;border-radius:8px;padding:10px 12px;border:1px solid #e8eaf6;">
                <div style="font-size:9px;color:${C.muted};text-transform:uppercase;">${k}</div>
                <div style="font-size:13px;font-weight:700;color:${C.txt};margin-top:2px;">${v}</div>
             </div>`;

        const kpiChips = activeKpis.map(k =>
            `<span style="background:${k.color}12;color:${k.color};border:1px solid ${k.color}30;
                          border-radius:8px;padding:4px 10px;font-size:11px;font-weight:600;">
                ${k.icon} ${k.label}${k.target ? ` → ${k.target} ${k.unit}` : ""}
             </span>`
        ).join("");

        return `<div style="display:flex;flex-direction:column;align-items:center;
                            padding:40px 24px;text-align:center;">
            <div style="font-size:60px;margin-bottom:12px;">🎉</div>
            <div style="font-size:20px;font-weight:800;color:${C.primary};margin-bottom:6px;">Proje Oluşturuldu!</div>
            <div style="font-size:13px;color:${C.muted};margin-bottom:4px;">
                <strong style="color:${C.txt};">${this.esc(f.name)}</strong>
            </div>
            <div style="background:#f5f5f5;border-radius:6px;padding:3px 12px;font-size:11px;font-family:monospace;color:${C.sub};margin-bottom:24px;">
                ${this.esc(f.code)}
            </div>
            <div style="${GRID2}max-width:460px;margin-bottom:20px;text-align:left;gap:10px;">
                ${kv("Sınıf",    f.projectClass)}
                ${kv("Öncelik",  f.priority)}
                ${kv("Yönetici", f.manager)}
                ${kv("Başlangıç",f.startDate)}
                ${kv("Bitiş",    f.endDate)}
                ${kv("Risk",     this.riskLevel)}
            </div>
            ${activeKpis.length > 0 ? `
            <div style="max-width:460px;text-align:left;margin-bottom:20px;">
                <div style="font-size:10px;font-weight:700;text-transform:uppercase;color:${C.sub};margin-bottom:8px;">
                    Seçilen KPI'lar (${activeKpis.length})
                </div>
                <div style="display:flex;flex-wrap:wrap;gap:6px;">${kpiChips}</div>
            </div>` : ""}
            ${condCount > 0 ? `
            <div style="background:#e8f5e9;border-radius:10px;padding:10px 20px;margin-bottom:20px;
                         font-size:12px;color:${C.done};font-weight:600;">
                ✅ ${condCount} başarı koşulu işaretlendi
            </div>` : ""}
            ${this.selectedStyle ? (() => {
                const s   = this.selectedStyle!;
                const img = this.plmImageUrls[s.styleId];
                return `<div style="max-width:460px;width:100%;margin-bottom:20px;text-align:left;">
                    <div style="font-size:10px;font-weight:700;text-transform:uppercase;color:${C.sub};margin-bottom:8px;">
                        📦 Referans Ürün
                    </div>
                    <div style="display:flex;align-items:center;gap:14px;background:${C.white};
                                 border:1.5px solid ${C.border};border-radius:12px;padding:12px 16px;">
                        <div style="width:52px;height:52px;border-radius:8px;overflow:hidden;flex-shrink:0;
                                     background:#f5f5f5;display:flex;align-items:center;justify-content:center;">
                            ${img
                                ? `<img src="${img}" style="width:52px;height:52px;object-fit:contain;" alt="${s.styleCode}" />`
                                : `<span style="font-size:24px;">🖼</span>`}
                        </div>
                        <div style="flex:1;">
                            <div style="font-size:9px;color:${C.muted};font-weight:600;margin-bottom:2px;">
                                ${this.esc(s.styleCode)} ${s.seasonId ? `· Sezon: ${s.seasonId}` : ""}
                            </div>
                            <div style="font-size:13px;font-weight:700;color:${C.txt};margin-bottom:4px;">
                                ${s.psf > 0 ? `PSF: ${s.psf.toFixed(0)} ₺` : ""}
                            </div>
                            <div style="display:inline-block;padding:3px 12px;border-radius:20px;font-size:10px;font-weight:700;
                                         background:${this.devMode === "new" ? C.accent+"18" : "#e8f5e9"};
                                         color:${this.devMode === "new" ? C.accent : C.done};
                                         border:1px solid ${this.devMode === "new" ? C.accent+"40" : C.done+"40"};">
                                ${this.devMode === "new" ? "✨ Yeni Ürün Olarak Geliştirilecek" : "🔄 Bu Ürün Geliştirilecek"}
                            </div>
                        </div>
                    </div>
                </div>`;
            })() : ""}
            <div style="display:flex;gap:12px;">
                <button id="qpw-restart" style="${BTNP}background:${C.accent};color:#fff;">➕ Yeni Proje</button>
                <button id="qpw-close-success" style="${BTNS}">✕ Kapat</button>
            </div>
        </div>`;
    }

    // ── Duration badge ────────────────────────────────────────
    private updateDurationBadge(): void {
        const el = this.$o().find("#qpw-dur");
        if (!el.length) return;
        const s = this.form.startDate, e = this.form.endDate;
        if (!s || !e) { el.html(""); return; }
        const diff = Math.round((new Date(e).getTime() - new Date(s).getTime()) / 86400000);
        if (diff <= 0) { el.html(`<span style="font-size:11px;color:${C.red};">⚠️ Bitiş tarihi başlangıçtan önce!</span>`); return; }
        el.html(`<span style="background:#e3f2fd;color:${C.accent};font-size:11px;font-weight:600;border-radius:20px;padding:3px 12px;">
                    📆 ${diff} gün · ~${Math.round(diff/7)} hafta</span>`);
    }

    // ── Validation ────────────────────────────────────────────
    private validateStep1(): boolean {
        this.errors = {};
        const f = this.form;
        if (!f.name.trim()) this.errors["name"] = "Proje adı zorunludur.";
        if (!f.startDate)   this.errors["startDate"] = "Başlangıç tarihi zorunludur.";
        if (!f.endDate)     this.errors["endDate"] = "Bitiş tarihi zorunludur.";
        if (f.startDate && f.endDate && new Date(f.endDate) <= new Date(f.startDate))
            this.errors["endDate"] = "Bitiş başlangıçtan sonra olmalı.";
        return Object.keys(this.errors).length === 0;
    }

    // ── Collect Step 1 ────────────────────────────────────────
    private collectStep1(): void {
        const g = (id: string) => (this.$o().find(`#qpw-${id}`).val() as string) ?? "";
        this.form.name         = g("name");
        this.form.code         = g("code");
        this.form.concept      = g("concept");
        this.form.priority     = g("priority");
        this.form.projectClass = g("projectClass");
        this.form.status       = g("status");
        this.form.division     = g("division");
        this.form.category     = g("category");
        this.form.targetMarket = g("targetMarket");
        this.form.manager      = g("manager");
        this.form.startDate    = g("startDate");
        this.form.endDate      = g("endDate");
        this.form.introDate    = g("introDate");
    }

    // ── Collect Step 3 ────────────────────────────────────────
    private collectStep3(): void {
        this.$o().find(".qpw-gantt-dept").each((_: any, el: any) => {
            const id = jQuery(el).data("id") as string;
            const t  = this.tasks.find(x => x.id === id);
            if (t) t.dept = (jQuery(el).val() as string) ?? t.dept;
        });
        this.$o().find(".qpw-gantt-asgn").each((_: any, el: any) => {
            const id = jQuery(el).data("id") as string;
            const t  = this.tasks.find(x => x.id === id);
            if (t) t.assignee = (jQuery(el).val() as string) ?? t.assignee;
        });
        this.$o().find(".qpw-gantt-sd").each((_: any, el: any) => {
            const id = jQuery(el).data("id") as string;
            const t  = this.tasks.find(x => x.id === id);
            if (t) t.startDate = (jQuery(el).val() as string) ?? t.startDate;
        });
        this.$o().find(".qpw-gantt-ed").each((_: any, el: any) => {
            const id = jQuery(el).data("id") as string;
            const t  = this.tasks.find(x => x.id === id);
            if (t) t.endDate = (jQuery(el).val() as string) ?? t.endDate;
        });
    }

    // ── Collect Step 2 ────────────────────────────────────────
    private collectStep2(): void {
        // KPI targets from inputs
        this.$o().find(".qpw-kpi-target").each((_: any, el: any) => {
            const id  = jQuery(el).data("id") as string;
            const kpi = this.kpis.find(k => k.id === id);
            if (kpi) kpi.target = (jQuery(el).val() as string) ?? "";
        });
        // Conditions from checkboxes
        this.checkedConditions.clear();
        this.$o().find(".qpw-cond:checked").each((_: any, el: any) => {
            this.checkedConditions.add(jQuery(el).data("id") as string);
        });
        // Risk level already updated live
    }

    // ── Handlers ─────────────────────────────────────────────
    private attachHandlers(): void {
        const $o = this.$o();

        // ⚠️ Remove all delegated handlers first to prevent accumulation
        $o.off(".qpw");

        // ── Step 1 ──────────────────────────────────────────────
        $o.find("#qpw-gen-code").on("click", () => {
            const c = this.genCode(); this.form.code = c; $o.find("#qpw-code").val(c);
        });
        $o.find("#qpw-startDate, #qpw-endDate").on("change", () => {
            this.form.startDate = $o.find("#qpw-startDate").val() as string;
            this.form.endDate   = $o.find("#qpw-endDate").val()   as string;
            this.updateDurationBadge();
        });

        // ── Step 2: KPI checkbox ─────────────────────────────────
        $o.on("change.qpw", ".qpw-kpi-chk", (e: any) => {
            const id  = jQuery(e.currentTarget).data("id") as string;
            const kpi = this.kpis.find(k => k.id === id);
            if (!kpi) return;
            kpi.active = (e.currentTarget as HTMLInputElement).checked;
            const inp = $o.find(`.qpw-kpi-target[data-id="${id}"]`);
            if (kpi.active) {
                inp.prop("disabled", false)
                   .css({ border: `1.5px solid ${C.border}`, background: C.white });
                inp.closest("tr").css("background", "#f0f7ff");
            } else {
                inp.prop("disabled", true)
                   .css({ border: "1.5px solid #eee", background: "#f9f9f9" });
                inp.closest("tr").css("background", "");
            }
        });

        // ── Step 2: Condition checkbox ───────────────────────────
        $o.on("change.qpw", ".qpw-cond", (e: any) => {
            const id  = jQuery(e.currentTarget).data("id") as string;
            const row = jQuery(e.currentTarget).closest("tr");
            if ((e.currentTarget as HTMLInputElement).checked) {
                this.checkedConditions.add(id);
                row.css("background", "#f0fff4");
                row.find("td:last-child").html(`<span style="color:${C.done};font-weight:700;font-size:12px;">✓</span>`);
            } else {
                this.checkedConditions.delete(id);
                row.css("background", "");
                row.find("td:last-child").html("");
            }
        });

        // ── Step 2: Risk level ───────────────────────────────────
        $o.on("click.qpw", ".qpw-risk", (e: any) => {
            this.riskLevel = jQuery(e.currentTarget).data("risk") as string;
            this.collectStep2();
            $o.find("#qpw-mbody").html(this.buildStep2());
            this.attachHandlers();
        });

        // ── Step 3: Gantt date change ────────────────────────────
        $o.on("change.qpw", ".qpw-gantt-sd, .qpw-gantt-ed", (e: any) => {
            const id   = jQuery(e.currentTarget).data("id") as string;
            const task = this.tasks.find(x => x.id === id);
            if (!task) return;
            const sd = $o.find(`.qpw-gantt-sd[data-id="${id}"]`).val() as string;
            const ed = $o.find(`.qpw-gantt-ed[data-id="${id}"]`).val() as string;
            if (sd) task.startDate = sd;
            if (ed) task.endDate   = ed;
            const projStart = new Date(this.form.startDate || this.today());
            const projEnd   = new Date(this.form.endDate   || this.addDays(180));
            const totalDays = Math.max(1, Math.round((projEnd.getTime() - projStart.getTime()) / 86400000));
            const tS  = new Date(task.startDate);
            const tE  = new Date(task.endDate);
            const bl  = Math.max(0, Math.round((tS.getTime() - projStart.getTime()) / 86400000) / totalDays * 100);
            const bw  = Math.max(2, Math.round((tE.getTime() - tS.getTime()) / 86400000) / totalDays * 100);
            const dur = Math.round((tE.getTime() - tS.getTime()) / 86400000) + "g";
            const bar = $o.find(`.qpw-gantt-bar[data-id="${id}"]`);
            bar.css({ left: bl.toFixed(1) + "%", width: bw.toFixed(1) + "%" });
            bar.text(dur);
        });

        // ── Step 4: PLM search (Enter key) ───────────────────────
        $o.find("#qpw-plm-search").on("keydown", (e: any) => {
            if (e.key === "Enter") {
                const q = ($o.find("#qpw-plm-search").val() as string) || "";
                this.plmStyles = [];
                this.loadPlmStyles(q);
            }
        });
        $o.find("#qpw-plm-dosearch").on("click", () => {
            const q = ($o.find("#qpw-plm-search").val() as string) || "";
            this.plmStyles = [];
            this.loadPlmStyles(q);
        });

        // ── Step 4: retry on error ───────────────────────────────
        $o.find("#qpw-plm-retry").on("click", () => {
            this.plmError = "";
            this.loadPlmStyles(this.plmSearch);
        });

        // ── Step 4: PLM card select (delegated) ─────────────────
        $o.on("click.qpw", ".qpw-plm-card", (e: any) => {
            const sid = parseInt(jQuery(e.currentTarget).data("sid") as string, 10);
            if (!sid) return;
            if (this.selectedStyle?.styleId === sid) {
                this.selectedStyle = null;
            } else {
                this.selectedStyle = this.plmStyles.find(s => s.styleId === sid) || null;
            }
            $o.find("#qpw-mbody").html(this.buildStep4());
            $o.find("#qpw-footer").html(this.buildFooter());
            this.attachHandlers();
        });

        // ── Step 4: clear selected style ────────────────────────
        $o.find("#qpw-clear-style").on("click", (e: any) => {
            e.stopPropagation();
            this.selectedStyle = null;
            $o.find("#qpw-mbody").html(this.buildStep4());
            $o.find("#qpw-footer").html(this.buildFooter());
            this.attachHandlers();
        });

        // ── Step 4: dev-mode finish ──────────────────────────────
        const doFinish = (mode: "new" | "existing") => {
            if (!this.selectedStyle) return;
            this.devMode = mode;
            $o.find("#qpw-stepper-wrap").hide();
            $o.find("#qpw-mbody").html(this.buildSuccess());
            $o.find("#qpw-footer").html("");
            const restart = () => {
                this.step = 1; this.errors = {};
                this.form = this.blankForm();
                this.kpis = KPI_DEFS.map(d => ({ ...d, active: false, target: "" }));
                this.checkedConditions.clear();
                this.riskLevel = "Orta";
                this.tasks = [];
                this.selectedStyle = null;
                this.plmStyles = [];
                this.plmImageUrls = {};
                this.plmSearch = "";
                this.devMode = null;
                $o.find("#qpw-stepper-wrap").show();
                this.renderModalContent();
            };
            $o.find("#qpw-restart").on("click", restart);
            $o.find("#qpw-close-success").on("click", () => this.closeModal());
        };
        $o.find("#qpw-dev-new").on("click",   () => doFinish("new"));
        $o.find("#qpw-dev-exist").on("click", () => doFinish("existing"));

        // ── Navigation: Next ─────────────────────────────────────
        $o.find("#qpw-next").on("click", () => {
            if (this.step === 1) {
                this.collectStep1();
                if (!this.validateStep1()) {
                    $o.find("#qpw-mbody").html(this.buildStep1());
                    this.updateDurationBadge();
                    this.attachHandlers();
                    return;
                }
            }
            if (this.step === 2) { this.collectStep2(); }
            if (this.step === 3) { this.collectStep3(); }
            this.step++;
            this.renderModalContent();
            // Auto-load PLM styles when reaching step 4
            if (this.step === 4 && !this.isLoadingPlm && !this.plmStyles.length && !this.plmError) {
                this.loadPlmStyles("");
            }
        });

        // ── Navigation: Back ─────────────────────────────────────
        $o.find("#qpw-back").on("click", () => {
            if (this.step === 2) { this.collectStep2(); }
            if (this.step === 3) { this.collectStep3(); }
            if (this.step > 1)  { this.step--; this.renderModalContent(); }
        });

        // ── Finish (non-step-4) ──────────────────────────────────
        $o.find("#qpw-finish").on("click", () => {
            this.collectStep1();
            this.collectStep2();
            $o.find("#qpw-stepper-wrap").hide();
            $o.find("#qpw-mbody").html(this.buildSuccess());
            $o.find("#qpw-footer").html("");
            $o.find("#qpw-restart").on("click", () => {
                this.step = 1; this.errors = {};
                this.form = this.blankForm();
                this.kpis = KPI_DEFS.map(d => ({ ...d, active: false, target: "" }));
                this.checkedConditions.clear();
                this.riskLevel = "Orta";
                this.tasks = [];
                this.selectedStyle = null;
                this.plmStyles = [];
                this.plmImageUrls = {};
                this.plmSearch = "";
                this.devMode = null;
                $o.find("#qpw-stepper-wrap").show();
                this.renderModalContent();
            });
            $o.find("#qpw-close-success").on("click", () => this.closeModal());
        });
    }
}

// ============================================================
export const widgetFactory = (widgetContext: IWidgetContext): IWidgetInstance => {
    return new CreateQuickProjectWidget(widgetContext);
};
