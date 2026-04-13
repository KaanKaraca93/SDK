import { IWidgetContext, IWidgetInstance } from "lime";

// ============================================================
// FLORMAR — HIZLI PROJE OLUŞTUR  v1.1
// 1×1 launcher widget → tam-ekran modal
// ⚠️  Inline stiller, backend kayıt yok (POC)
// ============================================================

interface StepDef { id: number; icon: string; label: string; }
const STEPS: StepDef[] = [
    { id: 1, icon: "📋", label: "Proje Bilgileri" },
    { id: 2, icon: "🎯", label: "KPI & Koşullar"  },
    { id: 3, icon: "📅", label: "Takvim"           },
    { id: 4, icon: "📦", label: "Referans Ürün"    },
];

interface ProjectForm {
    name: string; code: string; concept: string;
    priority: string; projectClass: string; status: string;
    manager: string; division: string; category: string;
    targetMarket: string; startDate: string; endDate: string; introDate: string;
}

// ─── Palette ─────────────────────────────────────────────────
const C = {
    primary: "#1a237e", accent: "#1565c0", done: "#2e7d32",
    border: "#e0e0e0", bg: "#f0f2f8", white: "#fff",
    txt: "#263238", sub: "#546e7a", muted: "#90a4ae",
    red: "#c62828",
};

// ─── Shared style strings ─────────────────────────────────────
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
const SH    = `font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.8px;color:${C.primary};` +
              `display:flex;align-items:center;gap:8px;margin:0 0 14px;`;
const SHL   = `flex:1;height:1px;background:${C.border};`;
const BTNP  = `border:none;border-radius:8px;padding:10px 26px;font-size:13px;font-weight:700;cursor:pointer;` +
              `display:inline-flex;align-items:center;gap:8px;`;
const BTNS  = `background:${C.white};color:${C.sub};border:1.5px solid ${C.border};border-radius:8px;` +
              `padding:10px 20px;font-size:13px;font-weight:600;cursor:pointer;`;

const PRIORITIES = ["Yüksek", "Orta", "Düşük"];
const CLASSES    = ["Yeni Ürün Geliştirme", "Renovasyon", "Ambalaj Değişikliği", "Hat Uzantısı", "Özel Seri"];
const STATUSES   = ["Taslak", "İnceleme Bekliyor", "Onaylandı", "İptal"];
const DIVISIONS  = ["Makyaj", "Cilt Bakımı", "Saç Bakımı", "Parfümeri", "Kişisel Bakım"];
const CATEGORIES = ["Ruj", "Fondöten", "Maskara", "Göz Farı", "Nemlendirici", "Serum", "Temizleyici", "Şampuan", "Parfüm", "Deodorant"];
const MARKETS    = ["Türkiye", "Avrupa", "Orta Doğu", "Afrika", "Global"];
const MANAGERS   = ["Ayşe Kaya", "Mehmet Demir", "Zeynep Yıldız", "Can Öztürk", "Selin Arslan"];

const MODAL_ID   = "qpw-overlay";

// ─── Shared helpers ───────────────────────────────────────────
const opts = (list: string[], val: string) =>
    list.map(o => `<option value="${o}"${val === o ? " selected" : ""}>${o}</option>`).join("");

// ============================================================
class CreateQuickProjectWidget implements IWidgetInstance {

    private step   = 1;
    private errors: Record<string, string> = {};
    private form: ProjectForm = this.blankForm();

    constructor(private ctx: IWidgetContext) {
        this.renderLauncher();
    }

    settingsSaved() {}

    // ── Helpers ──────────────────────────────────────────────
    private getEl() { return this.ctx.getElement(); }
    private $m()    { return jQuery(`#${MODAL_ID}`); }          // modal root
    private $mb()   { return jQuery(`#${MODAL_ID} #qpw-mbody`); } // scrollable body

    private today()        { return new Date().toISOString().split("T")[0]; }
    private addDays(n: number) {
        const d = new Date(); d.setDate(d.getDate() + n);
        return d.toISOString().split("T")[0];
    }
    private esc(s: string) {
        return String(s ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
    }
    private genCode() {
        return "NPD-" + new Date().getFullYear() + "-" +
               String(Math.floor(Math.random() * 90000) + 10000);
    }
    private blankForm(): ProjectForm {
        return {
            name: "", code: this.genCode(), concept: "",
            priority: "Yüksek", projectClass: "Yeni Ürün Geliştirme",
            status: "Taslak", manager: MANAGERS[0],
            division: DIVISIONS[0], category: CATEGORIES[0],
            targetMarket: MARKETS[0],
            startDate: this.today(), endDate: this.addDays(180),
            introDate: this.addDays(210),
        };
    }

    // ── 1×1 Launcher card ────────────────────────────────────
    private renderLauncher(): void {
        const html = `
        <style>
            #qpw-launch-btn { transition: background .18s, box-shadow .18s, transform .12s; }
            #qpw-launch-btn:hover { background:#1a237e !important; box-shadow:0 6px 20px rgba(21,101,192,.45) !important; transform:translateY(-1px); }
            #qpw-launch-btn:active { transform:translateY(0); }
            #${MODAL_ID} input:focus, #${MODAL_ID} textarea:focus, #${MODAL_ID} select:focus {
                border-color:${C.accent} !important;
                box-shadow:0 0 0 3px rgba(21,101,192,.12) !important;
                outline:none !important;
            }
        </style>
        <div style="${FF}box-sizing:border-box;width:100%;min-height:120px;
                    padding:16px;display:flex;align-items:center;justify-content:center;
                    background:linear-gradient(145deg,#e8eaf6 0%,#f0f2f8 100%);
                    border-radius:12px;border:1.5px solid #c5cae9;">
            <div style="text-align:center;">
                <button id="qpw-launch-btn"
                        style="${FF}background:${C.accent};color:#fff;border:none;border-radius:10px;
                               padding:12px 20px;font-size:13px;font-weight:700;cursor:pointer;
                               box-shadow:0 4px 14px rgba(21,101,192,.35);
                               display:inline-flex;align-items:center;gap:8px;">
                    <span style="font-size:18px;line-height:1;">➕</span>
                    <span>Hızlı Proje Oluştur</span>
                </button>
                <div style="${FF}font-size:10px;color:${C.muted};margin-top:8px;letter-spacing:.3px;">
                    Flormar PLM &nbsp;·&nbsp; POC
                </div>
            </div>
        </div>`;

        this.getEl().css({ display: "block", minHeight: "120px" });
        this.getEl().html(html);
        this.getEl().find("#qpw-launch-btn").on("click", () => this.openModal());
    }

    // ── Modal open / close ────────────────────────────────────
    private openModal(): void {
        if (jQuery(`#${MODAL_ID}`).length) return;

        const overlay = `
        <div id="${MODAL_ID}"
             style="position:fixed;top:0;left:0;width:100%;height:100%;
                    background:rgba(10,15,40,.55);backdrop-filter:blur(3px);
                    z-index:99999;display:flex;align-items:center;justify-content:center;
                    ${FF}">
            <div id="qpw-panel"
                 style="background:${C.bg};border-radius:16px;width:92%;max-width:900px;
                        max-height:92vh;display:flex;flex-direction:column;
                        box-shadow:0 24px 80px rgba(0,0,0,.35);overflow:hidden;">

                <!-- Modal header -->
                <div style="background:linear-gradient(135deg,#1a237e 0%,#283593 60%,#3949ab 100%);
                             padding:18px 24px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">
                    <div>
                        <div style="font-size:18px;font-weight:800;color:#fff;letter-spacing:.4px;">
                            ➕ Hızlı Proje Oluştur
                        </div>
                        <div style="font-size:11px;color:rgba(255,255,255,.7);margin-top:2px;">
                            Flormar PLM · POC Arayüzü
                        </div>
                    </div>
                    <button id="qpw-close"
                            style="background:rgba(255,255,255,.15);color:#fff;border:none;
                                   border-radius:8px;width:34px;height:34px;font-size:18px;
                                   cursor:pointer;display:flex;align-items:center;justify-content:center;
                                   ${FF}transition:background .15s;">✕</button>
                </div>

                <!-- Stepper -->
                <div id="qpw-stepper-wrap"
                     style="background:${C.white};padding:14px 24px 10px;
                            border-bottom:1px solid ${C.border};flex-shrink:0;">
                </div>

                <!-- Scrollable body -->
                <div id="qpw-mbody"
                     style="flex:1;overflow-y:auto;padding:0;">
                </div>

                <!-- Footer -->
                <div id="qpw-footer"
                     style="flex-shrink:0;border-top:1px solid ${C.border};background:#fafafa;">
                </div>
            </div>
        </div>`;

        jQuery("body").append(overlay);
        this.renderModalContent();

        // Close on backdrop click
        jQuery(`#${MODAL_ID}`).on("click", (e: any) => {
            if (e.target.id === MODAL_ID) this.closeModal();
        });
        jQuery("#qpw-close").on("click", () => this.closeModal());
    }

    private closeModal(): void {
        jQuery(`#${MODAL_ID}`).remove();
    }

    // ── Render all modal sections ─────────────────────────────
    private renderModalContent(): void {
        jQuery(`#${MODAL_ID} #qpw-stepper-wrap`).html(this.buildStepper());
        jQuery(`#${MODAL_ID} #qpw-mbody`).html(this.buildStepBody());
        jQuery(`#${MODAL_ID} #qpw-footer`).html(this.buildFooter());
        this.updateDurationBadge();
        this.attachModalHandlers();
    }

    // ── Stepper ───────────────────────────────────────────────
    private buildStepper(): string {
        return `<div style="display:flex;align-items:center;">
            ${STEPS.map((s, i) => {
                const done   = this.step > s.id;
                const active = this.step === s.id;
                const dc     = done ? C.done : active ? C.accent : C.border;
                const tc     = done ? C.done : active ? C.accent : C.muted;
                const dot    = `<div style="width:28px;height:28px;border-radius:50%;
                                    border:2px solid ${dc};
                                    background:${done ? C.done : active ? C.accent : C.white};
                                    display:flex;align-items:center;justify-content:center;
                                    font-size:12px;font-weight:700;
                                    color:${done || active ? "#fff" : C.muted};flex-shrink:0;">
                                    ${done ? "✓" : s.id}
                                </div>`;
                const lbl    = `<div style="font-size:10px;font-weight:${active ? "700" : "500"};
                                    color:${tc};margin-top:3px;white-space:nowrap;">
                                    ${s.icon} ${s.label}
                                </div>`;
                const line   = i < STEPS.length - 1
                    ? `<div style="flex:1;height:2px;background:${done ? C.done : C.border};
                                   margin:0 8px;margin-bottom:12px;"></div>`
                    : "";
                return `<div style="display:flex;flex-direction:column;align-items:center;">
                            ${dot}${lbl}
                        </div>${line}`;
            }).join("")}
        </div>`;
    }

    // ── Step body dispatcher ──────────────────────────────────
    private buildStepBody(): string {
        if (this.step === 1) return this.buildStep1();
        return this.buildPlaceholder(STEPS[this.step - 1]);
    }

    // ── STEP 1 ────────────────────────────────────────────────
    private buildStep1(): string {
        const f = this.form;
        const e = this.errors;

        const inp = (id: string, val: string, ph = "", type = "text") =>
            `<input id="qpw-${id}" type="${type}" value="${this.esc(val)}"
                    placeholder="${ph}"
                    style="${INPB}${e[id] ? `border-color:${C.red};` : ""}" />
             ${e[id] ? `<div style="${ERRTIP}">${e[id]}</div>` : ""}`;

        const sel = (id: string, list: string[], val: string) =>
            `<select id="qpw-${id}" style="${SELD}">${opts(list, val)}</select>`;

        const fg = (label: string, content: string, req = false) =>
            `<div style="${FGRP}">
                <label style="${LBL}">${label}${req ? `<span style="color:${C.red};margin-left:2px;">*</span>` : ""}</label>
                ${content}
             </div>`;

        return `<div style="padding:24px;">

            <div style="${SH}">🗂 Proje Kimliği<span style="${SHL}"></span></div>
            <div style="${GRID2}margin-bottom:16px;">
                ${fg("Proje Adı", inp("name", f.name, "ör. Natural Bodywash 2026"), true)}
                ${fg("Proje Kodu",
                    `<div style="display:flex;gap:8px;">
                        ${inp("code", f.code, "NPD-YYYY-XXXXX")}
                        <button id="qpw-gen-code"
                                style="background:${C.bg};border:1.5px solid ${C.border};
                                       border-radius:8px;padding:0 14px;cursor:pointer;
                                       font-size:12px;white-space:nowrap;color:${C.sub};${FF}">
                            🔄 Üret
                        </button>
                     </div>`)}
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

    // ── Placeholder steps ─────────────────────────────────────
    private buildPlaceholder(s: StepDef): string {
        const descriptions: Record<number, string> = {
            2: "Projeniz için hedef KPI'ları (Ciro, Kâr Marjı, Satış Adedi…) ve başarı koşullarını seçin.",
            3: "Projeye ait görev takvimini Gantt görünümünde oluşturun ve ekip üyelerine atayın.",
            4: "PLM'deki ürün kataloğundan resimli arama ile referans model seçin.",
        };
        return `<div style="display:flex;flex-direction:column;align-items:center;
                            justify-content:center;min-height:260px;padding:48px 24px;text-align:center;">
            <div style="font-size:56px;margin-bottom:16px;">${s.icon}</div>
            <div style="font-size:17px;font-weight:800;color:${C.primary};margin-bottom:8px;">${s.label}</div>
            <div style="font-size:13px;color:${C.muted};max-width:380px;line-height:1.7;">
                ${descriptions[s.id] ?? "Bu adım bir sonraki iterasyonda tamamlanacak."}
            </div>
            <div style="margin-top:20px;background:#e8eaf6;border-radius:20px;padding:6px 18px;
                        font-size:11px;color:${C.primary};font-weight:600;">
                🔧 Geliştirme aşamasında
            </div>
        </div>`;
    }

    // ── Footer nav ────────────────────────────────────────────
    private buildFooter(success = false): string {
        if (success) return "";
        const isFirst = this.step === 1;
        const isLast  = this.step === STEPS.length;
        const nextStep = STEPS[this.step];   // undefined on last

        return `<div style="display:flex;align-items:center;justify-content:space-between;padding:14px 24px;">
            <div>
                ${!isFirst
                    ? `<button id="qpw-back" style="${BTNS}">← Geri</button>`
                    : `<span style="font-size:11px;color:${C.muted};">Adım ${this.step} / ${STEPS.length}</span>`}
            </div>
            <div style="display:flex;align-items:center;gap:12px;">
                ${isFirst ? "" : `<span style="font-size:11px;color:${C.muted};">Adım ${this.step} / ${STEPS.length}</span>`}
                ${isLast
                    ? `<button id="qpw-finish"
                              style="${BTNP}background:#2e7d32;color:#fff;">
                           ✅ Tamamla (POC)
                       </button>`
                    : `<button id="qpw-next"
                              style="${BTNP}background:${C.accent};color:#fff;">
                           İleri → ${nextStep.icon} ${nextStep.label}
                       </button>`}
            </div>
        </div>`;
    }

    // ── Success screen (inside modal body) ────────────────────
    private buildSuccess(): string {
        const f = this.form;
        const kv = (k: string, v: string) =>
            `<div style="background:#f8f9ff;border-radius:8px;padding:10px 12px;border:1px solid #e8eaf6;">
                <div style="font-size:9px;color:${C.muted};text-transform:uppercase;letter-spacing:.5px;">${k}</div>
                <div style="font-size:13px;font-weight:700;color:${C.txt};margin-top:2px;">${v}</div>
             </div>`;

        return `<div style="display:flex;flex-direction:column;align-items:center;
                            justify-content:center;padding:40px 24px;text-align:center;">
            <div style="font-size:60px;margin-bottom:12px;">🎉</div>
            <div style="font-size:20px;font-weight:800;color:${C.primary};margin-bottom:6px;">Proje Kaydedildi!</div>
            <div style="font-size:13px;color:${C.muted};margin-bottom:6px;">
                <strong style="color:${C.txt};">${this.esc(f.name)}</strong>
            </div>
            <div style="background:#f5f5f5;border-radius:6px;padding:3px 12px;
                        font-size:11px;font-family:monospace;color:${C.sub};margin-bottom:24px;">
                ${this.esc(f.code)}
            </div>
            <div style="${GRID2}max-width:420px;margin-bottom:24px;text-align:left;gap:10px;">
                ${kv("Sınıf",     f.projectClass)}
                ${kv("Öncelik",   f.priority)}
                ${kv("Yönetici",  f.manager)}
                ${kv("Başlangıç", f.startDate)}
                ${kv("Bitiş",     f.endDate)}
                ${kv("Pazar",     f.targetMarket)}
            </div>
            <div style="display:flex;gap:12px;">
                <button id="qpw-restart"
                        style="${BTNP}background:${C.accent};color:#fff;">
                    ➕ Yeni Proje
                </button>
                <button id="qpw-close-success" style="${BTNS}">
                    ✕ Kapat
                </button>
            </div>
        </div>`;
    }

    // ── Duration badge ────────────────────────────────────────
    private updateDurationBadge(): void {
        const el = jQuery(`#${MODAL_ID} #qpw-dur`);
        if (!el.length) return;
        const s = this.form.startDate, e = this.form.endDate;
        if (!s || !e) { el.html(""); return; }
        const diff = Math.round((new Date(e).getTime() - new Date(s).getTime()) / 86400000);
        if (diff <= 0) {
            el.html(`<span style="font-size:11px;color:${C.red};">⚠️ Bitiş tarihi başlangıçtan önce!</span>`);
            return;
        }
        el.html(`<span style="background:#e3f2fd;color:${C.accent};font-size:11px;font-weight:600;
                              border-radius:20px;padding:3px 12px;">
                    📆 ${diff} gün · ~${Math.round(diff / 7)} hafta
                 </span>`);
    }

    // ── Validation ────────────────────────────────────────────
    private validate(): boolean {
        this.errors = {};
        const f = this.form;
        if (!f.name.trim())  this.errors["name"] = "Proje adı zorunludur.";
        if (!f.startDate)    this.errors["startDate"] = "Başlangıç tarihi zorunludur.";
        if (!f.endDate)      this.errors["endDate"] = "Bitiş tarihi zorunludur.";
        if (f.startDate && f.endDate &&
            new Date(f.endDate) <= new Date(f.startDate))
            this.errors["endDate"] = "Bitiş başlangıçtan sonra olmalı.";
        return Object.keys(this.errors).length === 0;
    }

    // ── Collect from modal DOM ────────────────────────────────
    private collect(): void {
        const g = (id: string) =>
            (jQuery(`#${MODAL_ID} #qpw-${id}`).val() as string) ?? "";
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

    // ── Handlers (all scoped to #qpw-overlay) ────────────────
    private attachModalHandlers(): void {
        const $o = jQuery(`#${MODAL_ID}`);

        // Generate code
        $o.find("#qpw-gen-code").on("click", () => {
            const c = this.genCode();
            this.form.code = c;
            $o.find("#qpw-code").val(c);
        });

        // Live duration
        $o.find("#qpw-startDate, #qpw-endDate").on("change", () => {
            this.form.startDate = $o.find("#qpw-startDate").val() as string;
            this.form.endDate   = $o.find("#qpw-endDate").val()   as string;
            this.updateDurationBadge();
        });

        // Next
        $o.find("#qpw-next").on("click", () => {
            if (this.step === 1) {
                this.collect();
                if (!this.validate()) {
                    $o.find("#qpw-mbody").html(this.buildStepBody());
                    this.updateDurationBadge();
                    this.attachModalHandlers();
                    return;
                }
            }
            this.step++;
            this.renderModalContent();
        });

        // Back
        $o.find("#qpw-back").on("click", () => {
            if (this.step > 1) { this.step--; this.renderModalContent(); }
        });

        // Finish
        $o.find("#qpw-finish").on("click", () => {
            this.collect();
            $o.find("#qpw-stepper-wrap").hide();
            $o.find("#qpw-mbody").html(this.buildSuccess());
            $o.find("#qpw-footer").html("");
            // restart
            $o.find("#qpw-restart").on("click", () => {
                this.step   = 1;
                this.errors = {};
                this.form   = this.blankForm();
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
