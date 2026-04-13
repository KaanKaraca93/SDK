import { IWidgetContext, IWidgetInstance, Log } from "lime";

// ============================================================
// DECISION TABLE - 402 KAYIT (Python'dan dönüştürüldü)
// ============================================================
interface DecisionEntry {
    MarkaId: number;
    AltKategoriId: number;
    SegmentId: number;
    LifeStyleGrupId: number;
    MU: number;
    SegmentPSF: number;
    KumasHedefMaliyet: number;
    HesaplamaKuru: number;
    KDV: number;
    AlimFiyat_TRY: number;
    AlimFiyat_USD: number;
    Sarf: number;
}

const DECISION_TABLE: DecisionEntry[] = [
    { MarkaId: 4, AltKategoriId: 102, SegmentId: 1, LifeStyleGrupId: 8, MU: 4.31, SegmentPSF: 6999, KumasHedefMaliyet: 5.48, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1476, AlimFiyat_USD: 26.84, Sarf: 1.96 },
    { MarkaId: 4, AltKategoriId: 102, SegmentId: 2, LifeStyleGrupId: 8, MU: 5.3, SegmentPSF: 8999, KumasHedefMaliyet: 5.73, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1544, AlimFiyat_USD: 28.07, Sarf: 1.96 },
    { MarkaId: 4, AltKategoriId: 102, SegmentId: 3, LifeStyleGrupId: 8, MU: 4.31, SegmentPSF: 12990, KumasHedefMaliyet: 10.16, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2739, AlimFiyat_USD: 49.8, Sarf: 1.96 },
    { MarkaId: 4, AltKategoriId: 102, SegmentId: 4, LifeStyleGrupId: 8, MU: 4.31, SegmentPSF: 14990, KumasHedefMaliyet: 11.72, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3160, AlimFiyat_USD: 57.45, Sarf: 1.96 },
    { MarkaId: 4, AltKategoriId: 102, SegmentId: 5, LifeStyleGrupId: 8, MU: 4.76, SegmentPSF: 19990, KumasHedefMaliyet: 14.17, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3820, AlimFiyat_USD: 69.45, Sarf: 1.96 },
    { MarkaId: 4, AltKategoriId: 102, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.31, SegmentPSF: 6999, KumasHedefMaliyet: 5.48, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1476, AlimFiyat_USD: 26.84, Sarf: 1.96 },
    { MarkaId: 4, AltKategoriId: 102, SegmentId: 2, LifeStyleGrupId: 1, MU: 5.3, SegmentPSF: 8999, KumasHedefMaliyet: 5.73, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1544, AlimFiyat_USD: 28.07, Sarf: 1.96 },
    { MarkaId: 4, AltKategoriId: 102, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.31, SegmentPSF: 12990, KumasHedefMaliyet: 10.16, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2739, AlimFiyat_USD: 49.8, Sarf: 1.96 },
    { MarkaId: 4, AltKategoriId: 102, SegmentId: 4, LifeStyleGrupId: 1, MU: 4.31, SegmentPSF: 14990, KumasHedefMaliyet: 11.73, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3161, AlimFiyat_USD: 57.47, Sarf: 1.96 },
    { MarkaId: 4, AltKategoriId: 102, SegmentId: 5, LifeStyleGrupId: 1, MU: 4.76, SegmentPSF: 19990, KumasHedefMaliyet: 14.17, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3820, AlimFiyat_USD: 69.45, Sarf: 1.96 },
    { MarkaId: 4, AltKategoriId: 102, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.31, SegmentPSF: 6999, KumasHedefMaliyet: 5.48, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1476, AlimFiyat_USD: 26.84, Sarf: 1.96 },
    { MarkaId: 4, AltKategoriId: 102, SegmentId: 2, LifeStyleGrupId: 3, MU: 5.3, SegmentPSF: 8999, KumasHedefMaliyet: 5.73, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1544, AlimFiyat_USD: 28.07, Sarf: 1.96 },
    { MarkaId: 4, AltKategoriId: 102, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.31, SegmentPSF: 12990, KumasHedefMaliyet: 10.16, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2739, AlimFiyat_USD: 49.8, Sarf: 1.96 },
    { MarkaId: 4, AltKategoriId: 102, SegmentId: 4, LifeStyleGrupId: 3, MU: 4.31, SegmentPSF: 14990, KumasHedefMaliyet: 11.73, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3161, AlimFiyat_USD: 57.47, Sarf: 1.96 },
    { MarkaId: 4, AltKategoriId: 102, SegmentId: 5, LifeStyleGrupId: 3, MU: 4.76, SegmentPSF: 19990, KumasHedefMaliyet: 14.17, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3820, AlimFiyat_USD: 69.45, Sarf: 1.96 },
    { MarkaId: 4, AltKategoriId: 57, SegmentId: 5, LifeStyleGrupId: 8, MU: 5.28, SegmentPSF: 8999, KumasHedefMaliyet: 7.93, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1549, AlimFiyat_USD: 28.16, Sarf: 1.42 },
    { MarkaId: 4, AltKategoriId: 57, SegmentId: 4, LifeStyleGrupId: 8, MU: 5.22, SegmentPSF: 6999, KumasHedefMaliyet: 6.24, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1219, AlimFiyat_USD: 22.16, Sarf: 1.42 },
    { MarkaId: 4, AltKategoriId: 57, SegmentId: 1, LifeStyleGrupId: 8, MU: 4.0, SegmentPSF: 2599, KumasHedefMaliyet: 3.03, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 591, AlimFiyat_USD: 10.75, Sarf: 1.42 },
    { MarkaId: 4, AltKategoriId: 57, SegmentId: 2, LifeStyleGrupId: 8, MU: 4.3, SegmentPSF: 3999, KumasHedefMaliyet: 4.33, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 846, AlimFiyat_USD: 15.38, Sarf: 1.42 },
    { MarkaId: 4, AltKategoriId: 57, SegmentId: 3, LifeStyleGrupId: 8, MU: 4.95, SegmentPSF: 4999, KumasHedefMaliyet: 4.7, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 918, AlimFiyat_USD: 16.69, Sarf: 1.42 },
    { MarkaId: 4, AltKategoriId: 57, SegmentId: 1, LifeStyleGrupId: 2, MU: 2.7, SegmentPSF: 1799, KumasHedefMaliyet: 3.1, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 606, AlimFiyat_USD: 11.02, Sarf: 1.42 },
    { MarkaId: 4, AltKategoriId: 57, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.0, SegmentPSF: 2599, KumasHedefMaliyet: 3.03, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 591, AlimFiyat_USD: 10.75, Sarf: 1.42 },
    { MarkaId: 4, AltKategoriId: 57, SegmentId: 2, LifeStyleGrupId: 1, MU: 5.3, SegmentPSF: 3999, KumasHedefMaliyet: 3.51, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 686, AlimFiyat_USD: 12.47, Sarf: 1.42 },
    { MarkaId: 4, AltKategoriId: 57, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.92, SegmentPSF: 4999, KumasHedefMaliyet: 4.73, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 924, AlimFiyat_USD: 16.8, Sarf: 1.42 },
    { MarkaId: 4, AltKategoriId: 57, SegmentId: 4, LifeStyleGrupId: 1, MU: 5.22, SegmentPSF: 6999, KumasHedefMaliyet: 6.24, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1219, AlimFiyat_USD: 22.16, Sarf: 1.42 },
    { MarkaId: 4, AltKategoriId: 57, SegmentId: 5, LifeStyleGrupId: 1, MU: 5.28, SegmentPSF: 8999, KumasHedefMaliyet: 7.93, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1549, AlimFiyat_USD: 28.16, Sarf: 1.42 },
    { MarkaId: 4, AltKategoriId: 57, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 2599, KumasHedefMaliyet: 3.03, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 591, AlimFiyat_USD: 10.75, Sarf: 1.42 },
    { MarkaId: 4, AltKategoriId: 57, SegmentId: 2, LifeStyleGrupId: 3, MU: 4.57, SegmentPSF: 3999, KumasHedefMaliyet: 4.08, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 796, AlimFiyat_USD: 14.47, Sarf: 1.42 },
    { MarkaId: 4, AltKategoriId: 57, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 4999, KumasHedefMaliyet: 5.82, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1136, AlimFiyat_USD: 20.65, Sarf: 1.42 },
    { MarkaId: 4, AltKategoriId: 57, SegmentId: 4, LifeStyleGrupId: 3, MU: 4.53, SegmentPSF: 6999, KumasHedefMaliyet: 7.2, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1405, AlimFiyat_USD: 25.55, Sarf: 1.42 },
    { MarkaId: 4, AltKategoriId: 57, SegmentId: 5, LifeStyleGrupId: 3, MU: 5.28, SegmentPSF: 8999, KumasHedefMaliyet: 7.93, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1549, AlimFiyat_USD: 28.16, Sarf: 1.42 },
    { MarkaId: 4, AltKategoriId: 54, SegmentId: 2, LifeStyleGrupId: 8, MU: 5.5, SegmentPSF: 8999, KumasHedefMaliyet: 6.89, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1487, AlimFiyat_USD: 27.04, Sarf: 1.57 },
    { MarkaId: 4, AltKategoriId: 54, SegmentId: 5, LifeStyleGrupId: 8, MU: 4.3, SegmentPSF: 17990, KumasHedefMaliyet: 17.62, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3803, AlimFiyat_USD: 69.15, Sarf: 1.57 },
    { MarkaId: 4, AltKategoriId: 54, SegmentId: 1, LifeStyleGrupId: 8, MU: 5.3, SegmentPSF: 6599, KumasHedefMaliyet: 5.24, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1132, AlimFiyat_USD: 20.58, Sarf: 1.57 },
    { MarkaId: 4, AltKategoriId: 54, SegmentId: 3, LifeStyleGrupId: 8, MU: 4.36, SegmentPSF: 10990, KumasHedefMaliyet: 10.61, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2290, AlimFiyat_USD: 41.64, Sarf: 1.57 },
    { MarkaId: 4, AltKategoriId: 54, SegmentId: 4, LifeStyleGrupId: 8, MU: 5.09, SegmentPSF: 14990, KumasHedefMaliyet: 12.41, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2679, AlimFiyat_USD: 48.71, Sarf: 1.57 },
    { MarkaId: 4, AltKategoriId: 54, SegmentId: 1, LifeStyleGrupId: 2, MU: 3.28, SegmentPSF: 4999, KumasHedefMaliyet: 6.42, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1385, AlimFiyat_USD: 25.18, Sarf: 1.57 },
    { MarkaId: 4, AltKategoriId: 54, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.45, SegmentPSF: 6599, KumasHedefMaliyet: 6.24, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1347, AlimFiyat_USD: 24.49, Sarf: 1.57 },
    { MarkaId: 4, AltKategoriId: 54, SegmentId: 2, LifeStyleGrupId: 1, MU: 5.21, SegmentPSF: 8999, KumasHedefMaliyet: 7.28, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1571, AlimFiyat_USD: 28.56, Sarf: 1.57 },
    { MarkaId: 4, AltKategoriId: 54, SegmentId: 3, LifeStyleGrupId: 1, MU: 5.5, SegmentPSF: 10990, KumasHedefMaliyet: 8.42, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1817, AlimFiyat_USD: 33.04, Sarf: 1.57 },
    { MarkaId: 4, AltKategoriId: 54, SegmentId: 4, LifeStyleGrupId: 1, MU: 4.0, SegmentPSF: 14990, KumasHedefMaliyet: 15.78, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3407, AlimFiyat_USD: 61.95, Sarf: 1.57 },
    { MarkaId: 4, AltKategoriId: 54, SegmentId: 5, LifeStyleGrupId: 1, MU: 4.3, SegmentPSF: 17990, KumasHedefMaliyet: 17.62, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3803, AlimFiyat_USD: 69.15, Sarf: 1.57 },
    { MarkaId: 4, AltKategoriId: 54, SegmentId: 1, LifeStyleGrupId: 3, MU: 5.5, SegmentPSF: 6599, KumasHedefMaliyet: 5.05, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1091, AlimFiyat_USD: 19.84, Sarf: 1.57 },
    { MarkaId: 4, AltKategoriId: 54, SegmentId: 2, LifeStyleGrupId: 3, MU: 5.5, SegmentPSF: 8999, KumasHedefMaliyet: 6.89, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1487, AlimFiyat_USD: 27.04, Sarf: 1.57 },
    { MarkaId: 4, AltKategoriId: 54, SegmentId: 3, LifeStyleGrupId: 3, MU: 5.5, SegmentPSF: 10990, KumasHedefMaliyet: 8.42, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1817, AlimFiyat_USD: 33.04, Sarf: 1.57 },
    { MarkaId: 4, AltKategoriId: 54, SegmentId: 4, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 14990, KumasHedefMaliyet: 15.78, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3407, AlimFiyat_USD: 61.95, Sarf: 1.57 },
    { MarkaId: 4, AltKategoriId: 54, SegmentId: 5, LifeStyleGrupId: 3, MU: 4.3, SegmentPSF: 17990, KumasHedefMaliyet: 17.62, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3803, AlimFiyat_USD: 69.15, Sarf: 1.57 },
    { MarkaId: 4, AltKategoriId: 56, SegmentId: 1, LifeStyleGrupId: 8, MU: 4.78, SegmentPSF: 5599, KumasHedefMaliyet: 4.78, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1064, AlimFiyat_USD: 19.35, Sarf: 1.62 },
    { MarkaId: 4, AltKategoriId: 56, SegmentId: 3, LifeStyleGrupId: 8, MU: 4.62, SegmentPSF: 8999, KumasHedefMaliyet: 7.96, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1772, AlimFiyat_USD: 32.22, Sarf: 1.62 },
    { MarkaId: 4, AltKategoriId: 56, SegmentId: 5, LifeStyleGrupId: 8, MU: 5.8, SegmentPSF: 14990, KumasHedefMaliyet: 10.55, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2350, AlimFiyat_USD: 42.73, Sarf: 1.62 },
    { MarkaId: 4, AltKategoriId: 56, SegmentId: 2, LifeStyleGrupId: 8, MU: 4.54, SegmentPSF: 7599, KumasHedefMaliyet: 6.84, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1523, AlimFiyat_USD: 27.69, Sarf: 1.62 },
    { MarkaId: 4, AltKategoriId: 56, SegmentId: 4, LifeStyleGrupId: 8, MU: 4.24, SegmentPSF: 10990, KumasHedefMaliyet: 10.59, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2358, AlimFiyat_USD: 42.87, Sarf: 1.62 },
    { MarkaId: 4, AltKategoriId: 56, SegmentId: 1, LifeStyleGrupId: 2, MU: 2.7, SegmentPSF: 4599, KumasHedefMaliyet: 6.95, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1548, AlimFiyat_USD: 28.15, Sarf: 1.62 },
    { MarkaId: 4, AltKategoriId: 56, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.16, SegmentPSF: 5599, KumasHedefMaliyet: 5.49, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1222, AlimFiyat_USD: 22.22, Sarf: 1.62 },
    { MarkaId: 4, AltKategoriId: 56, SegmentId: 2, LifeStyleGrupId: 1, MU: 5.04, SegmentPSF: 6599, KumasHedefMaliyet: 5.34, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1190, AlimFiyat_USD: 21.64, Sarf: 1.62 },
    { MarkaId: 4, AltKategoriId: 56, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.62, SegmentPSF: 8999, KumasHedefMaliyet: 7.96, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1772, AlimFiyat_USD: 32.22, Sarf: 1.62 },
    { MarkaId: 4, AltKategoriId: 56, SegmentId: 4, LifeStyleGrupId: 1, MU: 5.3, SegmentPSF: 10990, KumasHedefMaliyet: 8.46, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1885, AlimFiyat_USD: 34.27, Sarf: 1.62 },
    { MarkaId: 4, AltKategoriId: 56, SegmentId: 5, LifeStyleGrupId: 1, MU: 5.8, SegmentPSF: 14990, KumasHedefMaliyet: 10.55, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2350, AlimFiyat_USD: 42.73, Sarf: 1.62 },
    { MarkaId: 4, AltKategoriId: 56, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.78, SegmentPSF: 5599, KumasHedefMaliyet: 4.78, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1064, AlimFiyat_USD: 19.35, Sarf: 1.62 },
    { MarkaId: 4, AltKategoriId: 56, SegmentId: 2, LifeStyleGrupId: 3, MU: 5.3, SegmentPSF: 7599, KumasHedefMaliyet: 5.85, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1303, AlimFiyat_USD: 23.69, Sarf: 1.62 },
    { MarkaId: 4, AltKategoriId: 56, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.62, SegmentPSF: 8999, KumasHedefMaliyet: 7.96, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1772, AlimFiyat_USD: 32.22, Sarf: 1.62 },
    { MarkaId: 4, AltKategoriId: 56, SegmentId: 4, LifeStyleGrupId: 3, MU: 5.2, SegmentPSF: 10990, KumasHedefMaliyet: 8.62, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1920, AlimFiyat_USD: 34.91, Sarf: 1.62 },
    { MarkaId: 4, AltKategoriId: 56, SegmentId: 5, LifeStyleGrupId: 3, MU: 5.8, SegmentPSF: 14990, KumasHedefMaliyet: 10.55, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2350, AlimFiyat_USD: 42.73, Sarf: 1.62 },
    { MarkaId: 4, AltKategoriId: 43, SegmentId: 1, LifeStyleGrupId: 8, MU: 4.41, SegmentPSF: 4599, KumasHedefMaliyet: 6.33, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 949, AlimFiyat_USD: 17.25, Sarf: 1.09 },
    { MarkaId: 4, AltKategoriId: 43, SegmentId: 2, LifeStyleGrupId: 8, MU: 4.3, SegmentPSF: 4999, KumasHedefMaliyet: 7.05, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1057, AlimFiyat_USD: 19.22, Sarf: 1.09 },
    { MarkaId: 4, AltKategoriId: 43, SegmentId: 3, LifeStyleGrupId: 8, MU: 4.95, SegmentPSF: 6599, KumasHedefMaliyet: 8.08, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1211, AlimFiyat_USD: 22.02, Sarf: 1.09 },
    { MarkaId: 4, AltKategoriId: 43, SegmentId: 4, LifeStyleGrupId: 8, MU: 4.77, SegmentPSF: 7599, KumasHedefMaliyet: 9.67, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1450, AlimFiyat_USD: 26.36, Sarf: 1.09 },
    { MarkaId: 4, AltKategoriId: 43, SegmentId: 5, LifeStyleGrupId: 8, MU: 4.8, SegmentPSF: 9999, KumasHedefMaliyet: 12.63, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1893, AlimFiyat_USD: 34.42, Sarf: 1.09 },
    { MarkaId: 4, AltKategoriId: 43, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.53, SegmentPSF: 4599, KumasHedefMaliyet: 6.16, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 923, AlimFiyat_USD: 16.78, Sarf: 1.09 },
    { MarkaId: 4, AltKategoriId: 43, SegmentId: 2, LifeStyleGrupId: 1, MU: 5.17, SegmentPSF: 4999, KumasHedefMaliyet: 5.86, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 879, AlimFiyat_USD: 15.98, Sarf: 1.09 },
    { MarkaId: 4, AltKategoriId: 43, SegmentId: 3, LifeStyleGrupId: 1, MU: 5.8, SegmentPSF: 6599, KumasHedefMaliyet: 6.9, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1034, AlimFiyat_USD: 18.8, Sarf: 1.09 },
    { MarkaId: 4, AltKategoriId: 43, SegmentId: 4, LifeStyleGrupId: 1, MU: 5.02, SegmentPSF: 7599, KumasHedefMaliyet: 9.18, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1376, AlimFiyat_USD: 25.02, Sarf: 1.09 },
    { MarkaId: 4, AltKategoriId: 43, SegmentId: 5, LifeStyleGrupId: 1, MU: 4.8, SegmentPSF: 9999, KumasHedefMaliyet: 12.63, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1893, AlimFiyat_USD: 34.42, Sarf: 1.09 },
    { MarkaId: 4, AltKategoriId: 43, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.94, SegmentPSF: 3999, KumasHedefMaliyet: 4.91, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 736, AlimFiyat_USD: 13.38, Sarf: 1.09 },
    { MarkaId: 4, AltKategoriId: 43, SegmentId: 2, LifeStyleGrupId: 3, MU: 5.12, SegmentPSF: 5599, KumasHedefMaliyet: 6.63, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 994, AlimFiyat_USD: 18.07, Sarf: 1.09 },
    { MarkaId: 4, AltKategoriId: 43, SegmentId: 3, LifeStyleGrupId: 3, MU: 5.8, SegmentPSF: 6599, KumasHedefMaliyet: 6.9, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1034, AlimFiyat_USD: 18.8, Sarf: 1.09 },
    { MarkaId: 4, AltKategoriId: 43, SegmentId: 4, LifeStyleGrupId: 3, MU: 5.02, SegmentPSF: 7599, KumasHedefMaliyet: 9.18, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1376, AlimFiyat_USD: 25.02, Sarf: 1.09 },
    { MarkaId: 4, AltKategoriId: 43, SegmentId: 5, LifeStyleGrupId: 3, MU: 4.8, SegmentPSF: 9999, KumasHedefMaliyet: 12.63, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1893, AlimFiyat_USD: 34.42, Sarf: 1.09 },
    { MarkaId: 4, AltKategoriId: 58, SegmentId: 1, LifeStyleGrupId: 8, MU: 4.0, SegmentPSF: 2599, KumasHedefMaliyet: 2.89, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 591, AlimFiyat_USD: 10.75, Sarf: 1.49 },
    { MarkaId: 4, AltKategoriId: 58, SegmentId: 2, LifeStyleGrupId: 8, MU: 4.0, SegmentPSF: 4599, KumasHedefMaliyet: 5.1, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1045, AlimFiyat_USD: 19.0, Sarf: 1.49 },
    { MarkaId: 4, AltKategoriId: 58, SegmentId: 3, LifeStyleGrupId: 8, MU: 4.42, SegmentPSF: 5599, KumasHedefMaliyet: 5.63, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1153, AlimFiyat_USD: 20.96, Sarf: 1.49 },
    { MarkaId: 4, AltKategoriId: 58, SegmentId: 4, LifeStyleGrupId: 8, MU: 4.04, SegmentPSF: 7599, KumasHedefMaliyet: 8.34, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1709, AlimFiyat_USD: 31.07, Sarf: 1.49 },
    { MarkaId: 4, AltKategoriId: 58, SegmentId: 5, LifeStyleGrupId: 8, MU: 4.22, SegmentPSF: 13999, KumasHedefMaliyet: 14.71, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3013, AlimFiyat_USD: 54.78, Sarf: 1.49 },
    { MarkaId: 4, AltKategoriId: 58, SegmentId: 1, LifeStyleGrupId: 2, MU: 2.7, SegmentPSF: 2299, KumasHedefMaliyet: 3.78, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 774, AlimFiyat_USD: 14.07, Sarf: 1.49 },
    { MarkaId: 4, AltKategoriId: 58, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.0, SegmentPSF: 2599, KumasHedefMaliyet: 2.89, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 591, AlimFiyat_USD: 10.75, Sarf: 1.49 },
    { MarkaId: 4, AltKategoriId: 58, SegmentId: 2, LifeStyleGrupId: 1, MU: 4.0, SegmentPSF: 3999, KumasHedefMaliyet: 4.44, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 909, AlimFiyat_USD: 16.53, Sarf: 1.49 },
    { MarkaId: 4, AltKategoriId: 58, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.86, SegmentPSF: 5599, KumasHedefMaliyet: 5.11, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1046, AlimFiyat_USD: 19.02, Sarf: 1.49 },
    { MarkaId: 4, AltKategoriId: 58, SegmentId: 4, LifeStyleGrupId: 1, MU: 5.3, SegmentPSF: 7599, KumasHedefMaliyet: 6.36, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1303, AlimFiyat_USD: 23.69, Sarf: 1.49 },
    { MarkaId: 4, AltKategoriId: 58, SegmentId: 5, LifeStyleGrupId: 1, MU: 5.8, SegmentPSF: 8999, KumasHedefMaliyet: 6.89, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1411, AlimFiyat_USD: 25.65, Sarf: 1.49 },
    { MarkaId: 4, AltKategoriId: 58, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 2599, KumasHedefMaliyet: 2.89, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 591, AlimFiyat_USD: 10.75, Sarf: 1.49 },
    { MarkaId: 4, AltKategoriId: 58, SegmentId: 2, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 4599, KumasHedefMaliyet: 5.1, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1045, AlimFiyat_USD: 19.0, Sarf: 1.49 },
    { MarkaId: 4, AltKategoriId: 58, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.42, SegmentPSF: 5599, KumasHedefMaliyet: 5.63, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1153, AlimFiyat_USD: 20.96, Sarf: 1.49 },
    { MarkaId: 4, AltKategoriId: 58, SegmentId: 4, LifeStyleGrupId: 3, MU: 4.17, SegmentPSF: 7599, KumasHedefMaliyet: 8.09, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1657, AlimFiyat_USD: 30.13, Sarf: 1.49 },
    { MarkaId: 4, AltKategoriId: 58, SegmentId: 5, LifeStyleGrupId: 3, MU: 5.8, SegmentPSF: 8999, KumasHedefMaliyet: 6.89, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1411, AlimFiyat_USD: 25.65, Sarf: 1.49 },
    { MarkaId: 4, AltKategoriId: 44, SegmentId: 1, LifeStyleGrupId: 2, MU: 3.0, SegmentPSF: 1999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 606, AlimFiyat_USD: 11.02, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 44, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.0, SegmentPSF: 2299, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 523, AlimFiyat_USD: 9.51, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 44, SegmentId: 2, LifeStyleGrupId: 1, MU: 4.0, SegmentPSF: 4999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1136, AlimFiyat_USD: 20.65, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 44, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.47, SegmentPSF: 6599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1341, AlimFiyat_USD: 24.38, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 44, SegmentId: 4, LifeStyleGrupId: 1, MU: 4.53, SegmentPSF: 7599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1524, AlimFiyat_USD: 27.71, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 44, SegmentId: 5, LifeStyleGrupId: 1, MU: 4.53, SegmentPSF: 8999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1805, AlimFiyat_USD: 32.82, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 44, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 2299, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 523, AlimFiyat_USD: 9.51, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 44, SegmentId: 2, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 4999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1136, AlimFiyat_USD: 20.65, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 44, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.8, SegmentPSF: 6599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1250, AlimFiyat_USD: 22.73, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 44, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.44, SegmentPSF: 7599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1557, AlimFiyat_USD: 28.31, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 44, SegmentId: 5, LifeStyleGrupId: 3, MU: 4.44, SegmentPSF: 8999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1844, AlimFiyat_USD: 33.53, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 49, SegmentId: 4, LifeStyleGrupId: 8, MU: 5.3, SegmentPSF: 24990, KumasHedefMaliyet: 14.91, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 4286, AlimFiyat_USD: 77.93, Sarf: 2.09 },
    { MarkaId: 4, AltKategoriId: 49, SegmentId: 1, LifeStyleGrupId: 8, MU: 3.27, SegmentPSF: 8999, KumasHedefMaliyet: 8.72, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2505, AlimFiyat_USD: 45.55, Sarf: 2.09 },
    { MarkaId: 4, AltKategoriId: 49, SegmentId: 2, LifeStyleGrupId: 8, MU: 5.5, SegmentPSF: 14990, KumasHedefMaliyet: 8.62, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2478, AlimFiyat_USD: 45.05, Sarf: 2.09 },
    { MarkaId: 4, AltKategoriId: 49, SegmentId: 3, LifeStyleGrupId: 8, MU: 4.7, SegmentPSF: 15990, KumasHedefMaliyet: 10.76, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3092, AlimFiyat_USD: 56.22, Sarf: 2.09 },
    { MarkaId: 4, AltKategoriId: 49, SegmentId: 5, LifeStyleGrupId: 8, MU: 4.7, SegmentPSF: 27990, KumasHedefMaliyet: 18.84, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 5413, AlimFiyat_USD: 98.42, Sarf: 2.09 },
    { MarkaId: 4, AltKategoriId: 49, SegmentId: 1, LifeStyleGrupId: 2, MU: 3.27, SegmentPSF: 8999, KumasHedefMaliyet: 8.72, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2505, AlimFiyat_USD: 45.55, Sarf: 2.09 },
    { MarkaId: 4, AltKategoriId: 49, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.0, SegmentPSF: 9999, KumasHedefMaliyet: 7.91, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2273, AlimFiyat_USD: 41.33, Sarf: 2.09 },
    { MarkaId: 4, AltKategoriId: 49, SegmentId: 2, LifeStyleGrupId: 1, MU: 5.5, SegmentPSF: 14990, KumasHedefMaliyet: 8.62, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2478, AlimFiyat_USD: 45.05, Sarf: 2.09 },
    { MarkaId: 4, AltKategoriId: 49, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.7, SegmentPSF: 15990, KumasHedefMaliyet: 10.76, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3092, AlimFiyat_USD: 56.22, Sarf: 2.09 },
    { MarkaId: 4, AltKategoriId: 49, SegmentId: 4, LifeStyleGrupId: 1, MU: 5.8, SegmentPSF: 24990, KumasHedefMaliyet: 13.63, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3917, AlimFiyat_USD: 71.22, Sarf: 2.09 },
    { MarkaId: 4, AltKategoriId: 49, SegmentId: 5, LifeStyleGrupId: 1, MU: 4.7, SegmentPSF: 27990, KumasHedefMaliyet: 18.84, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 5413, AlimFiyat_USD: 98.42, Sarf: 2.09 },
    { MarkaId: 4, AltKategoriId: 49, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 9999, KumasHedefMaliyet: 7.91, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2273, AlimFiyat_USD: 41.33, Sarf: 2.09 },
    { MarkaId: 4, AltKategoriId: 49, SegmentId: 2, LifeStyleGrupId: 3, MU: 5.26, SegmentPSF: 13999, KumasHedefMaliyet: 8.42, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2420, AlimFiyat_USD: 44.0, Sarf: 2.09 },
    { MarkaId: 4, AltKategoriId: 49, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 15990, KumasHedefMaliyet: 12.64, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3634, AlimFiyat_USD: 66.07, Sarf: 2.09 },
    { MarkaId: 4, AltKategoriId: 49, SegmentId: 4, LifeStyleGrupId: 3, MU: 4.71, SegmentPSF: 24990, KumasHedefMaliyet: 16.78, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 4822, AlimFiyat_USD: 87.67, Sarf: 2.09 },
    { MarkaId: 4, AltKategoriId: 49, SegmentId: 5, LifeStyleGrupId: 3, MU: 4.7, SegmentPSF: 27990, KumasHedefMaliyet: 18.84, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 5413, AlimFiyat_USD: 98.42, Sarf: 2.09 },
    { MarkaId: 4, AltKategoriId: 51, SegmentId: 1, LifeStyleGrupId: 8, MU: 4.67, SegmentPSF: 7599, KumasHedefMaliyet: 4.62, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1480, AlimFiyat_USD: 26.91, Sarf: 2.33 },
    { MarkaId: 4, AltKategoriId: 51, SegmentId: 2, LifeStyleGrupId: 8, MU: 5.18, SegmentPSF: 9999, KumasHedefMaliyet: 5.48, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1755, AlimFiyat_USD: 31.91, Sarf: 2.33 },
    { MarkaId: 4, AltKategoriId: 51, SegmentId: 3, LifeStyleGrupId: 8, MU: 5.5, SegmentPSF: 13999, KumasHedefMaliyet: 7.22, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2314, AlimFiyat_USD: 42.07, Sarf: 2.33 },
    { MarkaId: 4, AltKategoriId: 51, SegmentId: 4, LifeStyleGrupId: 8, MU: 5.8, SegmentPSF: 16990, KumasHedefMaliyet: 8.31, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2663, AlimFiyat_USD: 48.42, Sarf: 2.33 },
    { MarkaId: 4, AltKategoriId: 51, SegmentId: 5, LifeStyleGrupId: 8, MU: 5.8, SegmentPSF: 24990, KumasHedefMaliyet: 12.23, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3917, AlimFiyat_USD: 71.22, Sarf: 2.33 },
    { MarkaId: 4, AltKategoriId: 51, SegmentId: 1, LifeStyleGrupId: 2, MU: 3.53, SegmentPSF: 6599, KumasHedefMaliyet: 5.3, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1698, AlimFiyat_USD: 30.87, Sarf: 2.33 },
    { MarkaId: 4, AltKategoriId: 51, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.67, SegmentPSF: 7599, KumasHedefMaliyet: 4.62, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1480, AlimFiyat_USD: 26.91, Sarf: 2.33 },
    { MarkaId: 4, AltKategoriId: 51, SegmentId: 2, LifeStyleGrupId: 1, MU: 4.85, SegmentPSF: 9999, KumasHedefMaliyet: 5.85, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1875, AlimFiyat_USD: 34.09, Sarf: 2.33 },
    { MarkaId: 4, AltKategoriId: 51, SegmentId: 3, LifeStyleGrupId: 1, MU: 5.5, SegmentPSF: 13999, KumasHedefMaliyet: 7.22, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2314, AlimFiyat_USD: 42.07, Sarf: 2.33 },
    { MarkaId: 4, AltKategoriId: 51, SegmentId: 4, LifeStyleGrupId: 1, MU: 5.5, SegmentPSF: 16990, KumasHedefMaliyet: 8.76, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2808, AlimFiyat_USD: 51.05, Sarf: 2.33 },
    { MarkaId: 4, AltKategoriId: 51, SegmentId: 5, LifeStyleGrupId: 1, MU: 5.8, SegmentPSF: 24990, KumasHedefMaliyet: 12.23, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3917, AlimFiyat_USD: 71.22, Sarf: 2.33 },
    { MarkaId: 4, AltKategoriId: 51, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.67, SegmentPSF: 7599, KumasHedefMaliyet: 4.62, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1480, AlimFiyat_USD: 26.91, Sarf: 2.33 },
    { MarkaId: 4, AltKategoriId: 51, SegmentId: 2, LifeStyleGrupId: 3, MU: 5.18, SegmentPSF: 9999, KumasHedefMaliyet: 5.48, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1755, AlimFiyat_USD: 31.91, Sarf: 2.33 },
    { MarkaId: 4, AltKategoriId: 51, SegmentId: 3, LifeStyleGrupId: 3, MU: 5.8, SegmentPSF: 13999, KumasHedefMaliyet: 6.85, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2194, AlimFiyat_USD: 39.89, Sarf: 2.33 },
    { MarkaId: 4, AltKategoriId: 51, SegmentId: 4, LifeStyleGrupId: 3, MU: 5.5, SegmentPSF: 16990, KumasHedefMaliyet: 8.76, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2808, AlimFiyat_USD: 51.05, Sarf: 2.33 },
    { MarkaId: 4, AltKategoriId: 51, SegmentId: 5, LifeStyleGrupId: 3, MU: 5.8, SegmentPSF: 24990, KumasHedefMaliyet: 12.23, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3917, AlimFiyat_USD: 71.22, Sarf: 2.33 },
    { MarkaId: 4, AltKategoriId: 47, SegmentId: 1, LifeStyleGrupId: 8, MU: 4.51, SegmentPSF: 2999, KumasHedefMaliyet: 3.23, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 604, AlimFiyat_USD: 10.98, Sarf: 1.36 },
    { MarkaId: 4, AltKategoriId: 47, SegmentId: 2, LifeStyleGrupId: 8, MU: 4.51, SegmentPSF: 4599, KumasHedefMaliyet: 4.96, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 927, AlimFiyat_USD: 16.85, Sarf: 1.36 },
    { MarkaId: 4, AltKategoriId: 47, SegmentId: 3, LifeStyleGrupId: 8, MU: 4.0, SegmentPSF: 6599, KumasHedefMaliyet: 8.02, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1500, AlimFiyat_USD: 27.27, Sarf: 1.36 },
    { MarkaId: 4, AltKategoriId: 47, SegmentId: 4, LifeStyleGrupId: 8, MU: 4.22, SegmentPSF: 7599, KumasHedefMaliyet: 8.75, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1637, AlimFiyat_USD: 29.76, Sarf: 1.36 },
    { MarkaId: 4, AltKategoriId: 47, SegmentId: 5, LifeStyleGrupId: 8, MU: 4.22, SegmentPSF: 8999, KumasHedefMaliyet: 10.37, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1940, AlimFiyat_USD: 35.27, Sarf: 1.36 },
    { MarkaId: 4, AltKategoriId: 47, SegmentId: 1, LifeStyleGrupId: 2, MU: 2.7, SegmentPSF: 2299, KumasHedefMaliyet: 4.14, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 774, AlimFiyat_USD: 14.07, Sarf: 1.36 },
    { MarkaId: 4, AltKategoriId: 47, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.51, SegmentPSF: 2999, KumasHedefMaliyet: 3.23, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 604, AlimFiyat_USD: 10.98, Sarf: 1.36 },
    { MarkaId: 4, AltKategoriId: 47, SegmentId: 2, LifeStyleGrupId: 1, MU: 4.22, SegmentPSF: 3999, KumasHedefMaliyet: 4.6, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 861, AlimFiyat_USD: 15.65, Sarf: 1.36 },
    { MarkaId: 4, AltKategoriId: 47, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.63, SegmentPSF: 5599, KumasHedefMaliyet: 5.88, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1099, AlimFiyat_USD: 19.98, Sarf: 1.36 },
    { MarkaId: 4, AltKategoriId: 47, SegmentId: 4, LifeStyleGrupId: 1, MU: 4.5, SegmentPSF: 7599, KumasHedefMaliyet: 8.21, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1536, AlimFiyat_USD: 27.93, Sarf: 1.36 },
    { MarkaId: 4, AltKategoriId: 47, SegmentId: 5, LifeStyleGrupId: 1, MU: 5.03, SegmentPSF: 8999, KumasHedefMaliyet: 8.71, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1628, AlimFiyat_USD: 29.6, Sarf: 1.36 },
    { MarkaId: 4, AltKategoriId: 47, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.51, SegmentPSF: 2999, KumasHedefMaliyet: 3.23, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 604, AlimFiyat_USD: 10.98, Sarf: 1.36 },
    { MarkaId: 4, AltKategoriId: 47, SegmentId: 2, LifeStyleGrupId: 3, MU: 4.51, SegmentPSF: 4599, KumasHedefMaliyet: 4.96, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 927, AlimFiyat_USD: 16.85, Sarf: 1.36 },
    { MarkaId: 4, AltKategoriId: 47, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.67, SegmentPSF: 5599, KumasHedefMaliyet: 5.84, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1091, AlimFiyat_USD: 19.84, Sarf: 1.36 },
    { MarkaId: 4, AltKategoriId: 47, SegmentId: 4, LifeStyleGrupId: 3, MU: 4.19, SegmentPSF: 7599, KumasHedefMaliyet: 8.82, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1650, AlimFiyat_USD: 30.0, Sarf: 1.36 },
    { MarkaId: 4, AltKategoriId: 47, SegmentId: 5, LifeStyleGrupId: 3, MU: 5.03, SegmentPSF: 8999, KumasHedefMaliyet: 8.71, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1628, AlimFiyat_USD: 29.6, Sarf: 1.36 },
    { MarkaId: 4, AltKategoriId: 53, SegmentId: 1, LifeStyleGrupId: 8, MU: 4.0, SegmentPSF: 8999, KumasHedefMaliyet: 6.22, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2045, AlimFiyat_USD: 37.18, Sarf: 2.39 },
    { MarkaId: 4, AltKategoriId: 53, SegmentId: 2, LifeStyleGrupId: 8, MU: 4.0, SegmentPSF: 9999, KumasHedefMaliyet: 6.92, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2273, AlimFiyat_USD: 41.33, Sarf: 2.39 },
    { MarkaId: 4, AltKategoriId: 53, SegmentId: 3, LifeStyleGrupId: 8, MU: 4.85, SegmentPSF: 10990, KumasHedefMaliyet: 6.27, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2061, AlimFiyat_USD: 37.47, Sarf: 2.39 },
    { MarkaId: 4, AltKategoriId: 53, SegmentId: 4, LifeStyleGrupId: 8, MU: 5.22, SegmentPSF: 13999, KumasHedefMaliyet: 7.42, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2439, AlimFiyat_USD: 44.35, Sarf: 2.39 },
    { MarkaId: 4, AltKategoriId: 53, SegmentId: 5, LifeStyleGrupId: 8, MU: 5.22, SegmentPSF: 15990, KumasHedefMaliyet: 8.48, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2786, AlimFiyat_USD: 50.65, Sarf: 2.39 },
    { MarkaId: 4, AltKategoriId: 53, SegmentId: 1, LifeStyleGrupId: 2, MU: 3.16, SegmentPSF: 7599, KumasHedefMaliyet: 6.65, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2187, AlimFiyat_USD: 39.76, Sarf: 2.39 },
    { MarkaId: 4, AltKategoriId: 53, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.0, SegmentPSF: 8999, KumasHedefMaliyet: 6.22, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2045, AlimFiyat_USD: 37.18, Sarf: 2.39 },
    { MarkaId: 4, AltKategoriId: 53, SegmentId: 2, LifeStyleGrupId: 1, MU: 4.0, SegmentPSF: 9999, KumasHedefMaliyet: 6.92, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2273, AlimFiyat_USD: 41.33, Sarf: 2.39 },
    { MarkaId: 4, AltKategoriId: 53, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.85, SegmentPSF: 10990, KumasHedefMaliyet: 6.27, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2061, AlimFiyat_USD: 37.47, Sarf: 2.39 },
    { MarkaId: 4, AltKategoriId: 53, SegmentId: 4, LifeStyleGrupId: 1, MU: 5.22, SegmentPSF: 13999, KumasHedefMaliyet: 7.42, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2439, AlimFiyat_USD: 44.35, Sarf: 2.39 },
    { MarkaId: 4, AltKategoriId: 53, SegmentId: 5, LifeStyleGrupId: 1, MU: 5.22, SegmentPSF: 15990, KumasHedefMaliyet: 8.48, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2786, AlimFiyat_USD: 50.65, Sarf: 2.39 },
    { MarkaId: 4, AltKategoriId: 53, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 8999, KumasHedefMaliyet: 6.22, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2045, AlimFiyat_USD: 37.18, Sarf: 2.39 },
    { MarkaId: 4, AltKategoriId: 53, SegmentId: 2, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 9999, KumasHedefMaliyet: 6.92, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2273, AlimFiyat_USD: 41.33, Sarf: 2.39 },
    { MarkaId: 4, AltKategoriId: 53, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.85, SegmentPSF: 10990, KumasHedefMaliyet: 6.27, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2061, AlimFiyat_USD: 37.47, Sarf: 2.39 },
    { MarkaId: 4, AltKategoriId: 53, SegmentId: 4, LifeStyleGrupId: 3, MU: 5.8, SegmentPSF: 13999, KumasHedefMaliyet: 6.68, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2194, AlimFiyat_USD: 39.89, Sarf: 2.39 },
    { MarkaId: 4, AltKategoriId: 53, SegmentId: 5, LifeStyleGrupId: 3, MU: 5.22, SegmentPSF: 15990, KumasHedefMaliyet: 8.48, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2786, AlimFiyat_USD: 50.65, Sarf: 2.39 },
    { MarkaId: 4, AltKategoriId: 84, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.0, SegmentPSF: 3999, KumasHedefMaliyet: 4.27, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 909, AlimFiyat_USD: 16.53, Sarf: 1.55 },
    { MarkaId: 4, AltKategoriId: 84, SegmentId: 2, LifeStyleGrupId: 1, MU: 4.87, SegmentPSF: 4999, KumasHedefMaliyet: 4.37, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 932, AlimFiyat_USD: 16.95, Sarf: 1.55 },
    { MarkaId: 4, AltKategoriId: 84, SegmentId: 3, LifeStyleGrupId: 1, MU: 5.28, SegmentPSF: 6599, KumasHedefMaliyet: 5.33, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1135, AlimFiyat_USD: 20.64, Sarf: 1.55 },
    { MarkaId: 4, AltKategoriId: 84, SegmentId: 4, LifeStyleGrupId: 1, MU: 4.38, SegmentPSF: 7599, KumasHedefMaliyet: 7.39, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1576, AlimFiyat_USD: 28.65, Sarf: 1.55 },
    { MarkaId: 4, AltKategoriId: 84, SegmentId: 5, LifeStyleGrupId: 1, MU: 4.36, SegmentPSF: 8999, KumasHedefMaliyet: 8.8, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1875, AlimFiyat_USD: 34.09, Sarf: 1.55 },
    { MarkaId: 4, AltKategoriId: 84, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 3999, KumasHedefMaliyet: 4.27, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 909, AlimFiyat_USD: 16.53, Sarf: 1.55 },
    { MarkaId: 4, AltKategoriId: 84, SegmentId: 2, LifeStyleGrupId: 3, MU: 4.87, SegmentPSF: 4999, KumasHedefMaliyet: 4.37, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 932, AlimFiyat_USD: 16.95, Sarf: 1.55 },
    { MarkaId: 4, AltKategoriId: 84, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.36, SegmentPSF: 6599, KumasHedefMaliyet: 6.46, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1377, AlimFiyat_USD: 25.04, Sarf: 1.55 },
    { MarkaId: 4, AltKategoriId: 84, SegmentId: 4, LifeStyleGrupId: 3, MU: 4.38, SegmentPSF: 7599, KumasHedefMaliyet: 7.39, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1576, AlimFiyat_USD: 28.65, Sarf: 1.55 },
    { MarkaId: 4, AltKategoriId: 84, SegmentId: 5, LifeStyleGrupId: 3, MU: 4.36, SegmentPSF: 8999, KumasHedefMaliyet: 8.8, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1875, AlimFiyat_USD: 34.09, Sarf: 1.55 },
    { MarkaId: 4, AltKategoriId: 60, SegmentId: 1, LifeStyleGrupId: 8, MU: 4.0, SegmentPSF: 1399, KumasHedefMaliyet: 2.96, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 318, AlimFiyat_USD: 5.78, Sarf: 0.78 },
    { MarkaId: 4, AltKategoriId: 60, SegmentId: 2, LifeStyleGrupId: 8, MU: 4.15, SegmentPSF: 2299, KumasHedefMaliyet: 4.7, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 504, AlimFiyat_USD: 9.16, Sarf: 0.78 },
    { MarkaId: 4, AltKategoriId: 60, SegmentId: 3, LifeStyleGrupId: 8, MU: 4.0, SegmentPSF: 2599, KumasHedefMaliyet: 5.51, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 591, AlimFiyat_USD: 10.75, Sarf: 0.78 },
    { MarkaId: 4, AltKategoriId: 60, SegmentId: 4, LifeStyleGrupId: 8, MU: 4.59, SegmentPSF: 3599, KumasHedefMaliyet: 6.65, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 713, AlimFiyat_USD: 12.96, Sarf: 0.78 },
    { MarkaId: 4, AltKategoriId: 60, SegmentId: 5, LifeStyleGrupId: 8, MU: 4.16, SegmentPSF: 4599, KumasHedefMaliyet: 9.36, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1004, AlimFiyat_USD: 18.25, Sarf: 0.78 },
    { MarkaId: 4, AltKategoriId: 60, SegmentId: 1, LifeStyleGrupId: 2, MU: 2.7, SegmentPSF: 999, KumasHedefMaliyet: 3.13, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 336, AlimFiyat_USD: 6.11, Sarf: 0.78 },
    { MarkaId: 4, AltKategoriId: 60, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.0, SegmentPSF: 1399, KumasHedefMaliyet: 2.96, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 318, AlimFiyat_USD: 5.78, Sarf: 0.78 },
    { MarkaId: 4, AltKategoriId: 60, SegmentId: 2, LifeStyleGrupId: 1, MU: 4.51, SegmentPSF: 1999, KumasHedefMaliyet: 3.76, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 403, AlimFiyat_USD: 7.33, Sarf: 0.78 },
    { MarkaId: 4, AltKategoriId: 60, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.0, SegmentPSF: 2599, KumasHedefMaliyet: 5.51, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 591, AlimFiyat_USD: 10.75, Sarf: 0.78 },
    { MarkaId: 4, AltKategoriId: 60, SegmentId: 4, LifeStyleGrupId: 1, MU: 4.0, SegmentPSF: 3599, KumasHedefMaliyet: 7.63, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 818, AlimFiyat_USD: 14.87, Sarf: 0.78 },
    { MarkaId: 4, AltKategoriId: 60, SegmentId: 5, LifeStyleGrupId: 1, MU: 4.86, SegmentPSF: 4999, KumasHedefMaliyet: 8.72, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 935, AlimFiyat_USD: 17.0, Sarf: 0.78 },
    { MarkaId: 4, AltKategoriId: 60, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 1399, KumasHedefMaliyet: 2.96, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 318, AlimFiyat_USD: 5.78, Sarf: 0.78 },
    { MarkaId: 4, AltKategoriId: 60, SegmentId: 2, LifeStyleGrupId: 3, MU: 4.15, SegmentPSF: 2299, KumasHedefMaliyet: 4.7, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 504, AlimFiyat_USD: 9.16, Sarf: 0.78 },
    { MarkaId: 4, AltKategoriId: 60, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 2599, KumasHedefMaliyet: 5.51, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 591, AlimFiyat_USD: 10.75, Sarf: 0.78 },
    { MarkaId: 4, AltKategoriId: 60, SegmentId: 4, LifeStyleGrupId: 3, MU: 4.94, SegmentPSF: 3599, KumasHedefMaliyet: 6.17, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 662, AlimFiyat_USD: 12.04, Sarf: 0.78 },
    { MarkaId: 4, AltKategoriId: 60, SegmentId: 5, LifeStyleGrupId: 3, MU: 4.16, SegmentPSF: 4599, KumasHedefMaliyet: 9.36, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1004, AlimFiyat_USD: 18.25, Sarf: 0.78 },
    { MarkaId: 4, AltKategoriId: 61, SegmentId: 1, LifeStyleGrupId: 8, MU: 4.63, SegmentPSF: 2599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 510, AlimFiyat_USD: 9.27, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 61, SegmentId: 2, LifeStyleGrupId: 8, MU: 4.92, SegmentPSF: 3999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 739, AlimFiyat_USD: 13.44, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 61, SegmentId: 3, LifeStyleGrupId: 8, MU: 5.0, SegmentPSF: 4999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 910, AlimFiyat_USD: 16.55, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 61, SegmentId: 4, LifeStyleGrupId: 8, MU: 4.84, SegmentPSF: 6599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1240, AlimFiyat_USD: 22.55, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 61, SegmentId: 5, LifeStyleGrupId: 8, MU: 4.7, SegmentPSF: 9999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1934, AlimFiyat_USD: 35.16, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 61, SegmentId: 1, LifeStyleGrupId: 2, MU: 3.36, SegmentPSF: 2299, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 622, AlimFiyat_USD: 11.31, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 61, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.63, SegmentPSF: 2599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 510, AlimFiyat_USD: 9.27, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 61, SegmentId: 2, LifeStyleGrupId: 1, MU: 4.67, SegmentPSF: 3999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 778, AlimFiyat_USD: 14.15, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 61, SegmentId: 3, LifeStyleGrupId: 1, MU: 5.0, SegmentPSF: 4999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 909, AlimFiyat_USD: 16.53, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 61, SegmentId: 4, LifeStyleGrupId: 1, MU: 5.2, SegmentPSF: 6599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1154, AlimFiyat_USD: 20.98, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 61, SegmentId: 5, LifeStyleGrupId: 1, MU: 4.76, SegmentPSF: 10990, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2097, AlimFiyat_USD: 38.13, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 61, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.04, SegmentPSF: 2599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 585, AlimFiyat_USD: 10.64, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 61, SegmentId: 2, LifeStyleGrupId: 3, MU: 5.06, SegmentPSF: 4599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 826, AlimFiyat_USD: 15.02, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 61, SegmentId: 3, LifeStyleGrupId: 3, MU: 5.09, SegmentPSF: 4999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 892, AlimFiyat_USD: 16.22, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 61, SegmentId: 4, LifeStyleGrupId: 3, MU: 5.28, SegmentPSF: 6599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1135, AlimFiyat_USD: 20.64, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 61, SegmentId: 5, LifeStyleGrupId: 3, MU: 4.7, SegmentPSF: 9999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1934, AlimFiyat_USD: 35.16, Sarf: 0.0 },
    { MarkaId: 4, AltKategoriId: 82, SegmentId: 1, LifeStyleGrupId: 1, MU: 5.8, SegmentPSF: 8999, KumasHedefMaliyet: 5.67, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1411, AlimFiyat_USD: 25.65, Sarf: 1.81 },
    { MarkaId: 4, AltKategoriId: 82, SegmentId: 2, LifeStyleGrupId: 1, MU: 5.13, SegmentPSF: 10990, KumasHedefMaliyet: 7.82, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1947, AlimFiyat_USD: 35.4, Sarf: 1.81 },
    { MarkaId: 4, AltKategoriId: 82, SegmentId: 3, LifeStyleGrupId: 1, MU: 5.13, SegmentPSF: 13999, KumasHedefMaliyet: 9.96, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2480, AlimFiyat_USD: 45.09, Sarf: 1.81 },
    { MarkaId: 4, AltKategoriId: 82, SegmentId: 4, LifeStyleGrupId: 1, MU: 5.13, SegmentPSF: 15990, KumasHedefMaliyet: 11.38, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2832, AlimFiyat_USD: 51.49, Sarf: 1.81 },
    { MarkaId: 4, AltKategoriId: 82, SegmentId: 5, LifeStyleGrupId: 1, MU: 5.13, SegmentPSF: 17990, KumasHedefMaliyet: 12.81, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3187, AlimFiyat_USD: 57.95, Sarf: 1.81 },
    { MarkaId: 4, AltKategoriId: 82, SegmentId: 1, LifeStyleGrupId: 3, MU: 5.8, SegmentPSF: 8999, KumasHedefMaliyet: 5.67, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1411, AlimFiyat_USD: 25.65, Sarf: 1.81 },
    { MarkaId: 4, AltKategoriId: 82, SegmentId: 2, LifeStyleGrupId: 3, MU: 5.13, SegmentPSF: 10990, KumasHedefMaliyet: 7.82, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1947, AlimFiyat_USD: 35.4, Sarf: 1.81 },
    { MarkaId: 4, AltKategoriId: 82, SegmentId: 3, LifeStyleGrupId: 3, MU: 5.13, SegmentPSF: 13999, KumasHedefMaliyet: 9.96, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2480, AlimFiyat_USD: 45.09, Sarf: 1.81 },
    { MarkaId: 4, AltKategoriId: 82, SegmentId: 4, LifeStyleGrupId: 3, MU: 5.13, SegmentPSF: 15990, KumasHedefMaliyet: 11.38, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2832, AlimFiyat_USD: 51.49, Sarf: 1.81 },
    { MarkaId: 4, AltKategoriId: 82, SegmentId: 5, LifeStyleGrupId: 3, MU: 5.13, SegmentPSF: 17990, KumasHedefMaliyet: 12.81, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3187, AlimFiyat_USD: 57.95, Sarf: 1.81 },
    { MarkaId: 4, AltKategoriId: 55, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.21, SegmentPSF: 7999, KumasHedefMaliyet: 19.95, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1728, AlimFiyat_USD: 31.42, Sarf: 0.63 },
    { MarkaId: 4, AltKategoriId: 55, SegmentId: 2, LifeStyleGrupId: 1, MU: 4.12, SegmentPSF: 8999, KumasHedefMaliyet: 22.9, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1984, AlimFiyat_USD: 36.07, Sarf: 0.63 },
    { MarkaId: 4, AltKategoriId: 55, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.21, SegmentPSF: 9999, KumasHedefMaliyet: 24.93, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2160, AlimFiyat_USD: 39.27, Sarf: 0.63 },
    { MarkaId: 4, AltKategoriId: 55, SegmentId: 4, LifeStyleGrupId: 1, MU: 4.12, SegmentPSF: 10990, KumasHedefMaliyet: 27.97, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2423, AlimFiyat_USD: 44.05, Sarf: 0.63 },
    { MarkaId: 4, AltKategoriId: 55, SegmentId: 5, LifeStyleGrupId: 1, MU: 4.21, SegmentPSF: 12990, KumasHedefMaliyet: 32.39, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2806, AlimFiyat_USD: 51.02, Sarf: 0.63 },
    { MarkaId: 4, AltKategoriId: 55, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.21, SegmentPSF: 7999, KumasHedefMaliyet: 19.95, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1728, AlimFiyat_USD: 31.42, Sarf: 0.63 },
    { MarkaId: 4, AltKategoriId: 55, SegmentId: 2, LifeStyleGrupId: 3, MU: 4.12, SegmentPSF: 8999, KumasHedefMaliyet: 22.9, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1984, AlimFiyat_USD: 36.07, Sarf: 0.63 },
    { MarkaId: 4, AltKategoriId: 55, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.21, SegmentPSF: 9999, KumasHedefMaliyet: 24.93, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2160, AlimFiyat_USD: 39.27, Sarf: 0.63 },
    { MarkaId: 4, AltKategoriId: 55, SegmentId: 4, LifeStyleGrupId: 3, MU: 4.12, SegmentPSF: 10990, KumasHedefMaliyet: 27.97, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2423, AlimFiyat_USD: 44.05, Sarf: 0.63 },
    { MarkaId: 4, AltKategoriId: 55, SegmentId: 5, LifeStyleGrupId: 3, MU: 4.21, SegmentPSF: 12990, KumasHedefMaliyet: 32.39, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2806, AlimFiyat_USD: 51.02, Sarf: 0.63 },
    // MarkaId 8
    { MarkaId: 8, AltKategoriId: 102, SegmentId: 1, LifeStyleGrupId: 1, MU: 5.1, SegmentPSF: 6599, KumasHedefMaliyet: 4.36, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1176, AlimFiyat_USD: 21.38, Sarf: 1.96 },
    { MarkaId: 8, AltKategoriId: 102, SegmentId: 2, LifeStyleGrupId: 1, MU: 5.1, SegmentPSF: 7599, KumasHedefMaliyet: 5.02, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1354, AlimFiyat_USD: 24.62, Sarf: 1.96 },
    { MarkaId: 8, AltKategoriId: 102, SegmentId: 3, LifeStyleGrupId: 1, MU: 5.3, SegmentPSF: 8999, KumasHedefMaliyet: 5.73, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1544, AlimFiyat_USD: 28.07, Sarf: 1.96 },
    { MarkaId: 8, AltKategoriId: 102, SegmentId: 4, LifeStyleGrupId: 1, MU: 5.07, SegmentPSF: 9999, KumasHedefMaliyet: 6.64, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1791, AlimFiyat_USD: 32.56, Sarf: 1.96 },
    { MarkaId: 8, AltKategoriId: 102, SegmentId: 5, LifeStyleGrupId: 1, MU: 4.9, SegmentPSF: 13999, KumasHedefMaliyet: 9.63, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2595, AlimFiyat_USD: 47.18, Sarf: 1.96 },
    { MarkaId: 8, AltKategoriId: 102, SegmentId: 1, LifeStyleGrupId: 3, MU: 5.1, SegmentPSF: 6599, KumasHedefMaliyet: 4.36, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1176, AlimFiyat_USD: 21.38, Sarf: 1.96 },
    { MarkaId: 8, AltKategoriId: 102, SegmentId: 2, LifeStyleGrupId: 3, MU: 5.1, SegmentPSF: 7599, KumasHedefMaliyet: 5.02, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1354, AlimFiyat_USD: 24.62, Sarf: 1.96 },
    { MarkaId: 8, AltKategoriId: 102, SegmentId: 3, LifeStyleGrupId: 3, MU: 5.3, SegmentPSF: 8999, KumasHedefMaliyet: 5.73, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1544, AlimFiyat_USD: 28.07, Sarf: 1.96 },
    { MarkaId: 8, AltKategoriId: 102, SegmentId: 4, LifeStyleGrupId: 3, MU: 5.07, SegmentPSF: 9999, KumasHedefMaliyet: 6.64, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1791, AlimFiyat_USD: 32.56, Sarf: 1.96 },
    { MarkaId: 8, AltKategoriId: 102, SegmentId: 5, LifeStyleGrupId: 3, MU: 4.9, SegmentPSF: 13999, KumasHedefMaliyet: 9.63, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2595, AlimFiyat_USD: 47.18, Sarf: 1.96 },
    { MarkaId: 8, AltKategoriId: 57, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.0, SegmentPSF: 2599, KumasHedefMaliyet: 3.03, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 591, AlimFiyat_USD: 10.75, Sarf: 1.42 },
    { MarkaId: 8, AltKategoriId: 57, SegmentId: 2, LifeStyleGrupId: 1, MU: 4.0, SegmentPSF: 3599, KumasHedefMaliyet: 4.19, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 819, AlimFiyat_USD: 14.89, Sarf: 1.42 },
    { MarkaId: 8, AltKategoriId: 57, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.56, SegmentPSF: 4999, KumasHedefMaliyet: 5.11, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 997, AlimFiyat_USD: 18.13, Sarf: 1.42 },
    { MarkaId: 8, AltKategoriId: 57, SegmentId: 4, LifeStyleGrupId: 1, MU: 4.0, SegmentPSF: 6599, KumasHedefMaliyet: 7.68, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1500, AlimFiyat_USD: 27.27, Sarf: 1.42 },
    { MarkaId: 8, AltKategoriId: 57, SegmentId: 5, LifeStyleGrupId: 1, MU: 4.3, SegmentPSF: 7999, KumasHedefMaliyet: 8.66, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1691, AlimFiyat_USD: 30.75, Sarf: 1.42 },
    { MarkaId: 8, AltKategoriId: 57, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 2599, KumasHedefMaliyet: 3.03, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 591, AlimFiyat_USD: 10.75, Sarf: 1.42 },
    { MarkaId: 8, AltKategoriId: 57, SegmentId: 2, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 3599, KumasHedefMaliyet: 4.19, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 819, AlimFiyat_USD: 14.89, Sarf: 1.42 },
    { MarkaId: 8, AltKategoriId: 57, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.56, SegmentPSF: 4999, KumasHedefMaliyet: 5.11, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 997, AlimFiyat_USD: 18.13, Sarf: 1.42 },
    { MarkaId: 8, AltKategoriId: 57, SegmentId: 4, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 6599, KumasHedefMaliyet: 7.68, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1500, AlimFiyat_USD: 27.27, Sarf: 1.42 },
    { MarkaId: 8, AltKategoriId: 57, SegmentId: 5, LifeStyleGrupId: 3, MU: 4.3, SegmentPSF: 7999, KumasHedefMaliyet: 8.66, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1691, AlimFiyat_USD: 30.75, Sarf: 1.42 },
    { MarkaId: 8, AltKategoriId: 54, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.39, SegmentPSF: 5599, KumasHedefMaliyet: 5.37, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1159, AlimFiyat_USD: 21.07, Sarf: 1.57 },
    { MarkaId: 8, AltKategoriId: 54, SegmentId: 2, LifeStyleGrupId: 3, MU: 4.78, SegmentPSF: 7599, KumasHedefMaliyet: 6.7, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1446, AlimFiyat_USD: 26.29, Sarf: 1.57 },
    { MarkaId: 8, AltKategoriId: 54, SegmentId: 3, LifeStyleGrupId: 3, MU: 5.07, SegmentPSF: 8999, KumasHedefMaliyet: 7.48, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1615, AlimFiyat_USD: 29.36, Sarf: 1.57 },
    { MarkaId: 8, AltKategoriId: 54, SegmentId: 4, LifeStyleGrupId: 3, MU: 4.63, SegmentPSF: 10990, KumasHedefMaliyet: 10.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2158, AlimFiyat_USD: 39.24, Sarf: 1.57 },
    { MarkaId: 8, AltKategoriId: 54, SegmentId: 5, LifeStyleGrupId: 3, MU: 4.86, SegmentPSF: 14990, KumasHedefMaliyet: 12.98, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2803, AlimFiyat_USD: 50.96, Sarf: 1.57 },
    { MarkaId: 8, AltKategoriId: 56, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.58, SegmentPSF: 3999, KumasHedefMaliyet: 3.56, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 793, AlimFiyat_USD: 14.42, Sarf: 1.62 },
    { MarkaId: 8, AltKategoriId: 56, SegmentId: 2, LifeStyleGrupId: 1, MU: 4.47, SegmentPSF: 5599, KumasHedefMaliyet: 5.11, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1138, AlimFiyat_USD: 20.69, Sarf: 1.62 },
    { MarkaId: 8, AltKategoriId: 56, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.96, SegmentPSF: 7599, KumasHedefMaliyet: 6.25, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1392, AlimFiyat_USD: 25.31, Sarf: 1.62 },
    { MarkaId: 8, AltKategoriId: 56, SegmentId: 4, LifeStyleGrupId: 1, MU: 5.3, SegmentPSF: 8999, KumasHedefMaliyet: 6.93, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1544, AlimFiyat_USD: 28.07, Sarf: 1.62 },
    { MarkaId: 8, AltKategoriId: 56, SegmentId: 5, LifeStyleGrupId: 1, MU: 5.3, SegmentPSF: 10990, KumasHedefMaliyet: 8.46, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1885, AlimFiyat_USD: 34.27, Sarf: 1.62 },
    { MarkaId: 8, AltKategoriId: 56, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.94, SegmentPSF: 3999, KumasHedefMaliyet: 3.3, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 735, AlimFiyat_USD: 13.36, Sarf: 1.62 },
    { MarkaId: 8, AltKategoriId: 56, SegmentId: 2, LifeStyleGrupId: 3, MU: 4.67, SegmentPSF: 5599, KumasHedefMaliyet: 4.9, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1091, AlimFiyat_USD: 19.84, Sarf: 1.62 },
    { MarkaId: 8, AltKategoriId: 56, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.96, SegmentPSF: 7599, KumasHedefMaliyet: 6.25, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1392, AlimFiyat_USD: 25.31, Sarf: 1.62 },
    { MarkaId: 8, AltKategoriId: 56, SegmentId: 4, LifeStyleGrupId: 3, MU: 5.3, SegmentPSF: 8999, KumasHedefMaliyet: 6.93, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1544, AlimFiyat_USD: 28.07, Sarf: 1.62 },
    { MarkaId: 8, AltKategoriId: 56, SegmentId: 5, LifeStyleGrupId: 3, MU: 5.3, SegmentPSF: 10990, KumasHedefMaliyet: 8.46, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1885, AlimFiyat_USD: 34.27, Sarf: 1.62 },
    { MarkaId: 8, AltKategoriId: 43, SegmentId: 2, LifeStyleGrupId: 1, MU: 5.5, SegmentPSF: 4599, KumasHedefMaliyet: 5.07, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 760, AlimFiyat_USD: 13.82, Sarf: 1.09 },
    { MarkaId: 8, AltKategoriId: 43, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.74, SegmentPSF: 4999, KumasHedefMaliyet: 6.4, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 959, AlimFiyat_USD: 17.44, Sarf: 1.09 },
    { MarkaId: 8, AltKategoriId: 43, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.94, SegmentPSF: 4999, KumasHedefMaliyet: 6.14, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 920, AlimFiyat_USD: 16.73, Sarf: 1.09 },
    { MarkaId: 8, AltKategoriId: 43, SegmentId: 4, LifeStyleGrupId: 1, MU: 5.17, SegmentPSF: 6599, KumasHedefMaliyet: 7.75, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1161, AlimFiyat_USD: 21.11, Sarf: 1.09 },
    { MarkaId: 8, AltKategoriId: 43, SegmentId: 5, LifeStyleGrupId: 1, MU: 4.89, SegmentPSF: 7599, KumasHedefMaliyet: 9.43, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1413, AlimFiyat_USD: 25.69, Sarf: 1.09 },
    { MarkaId: 8, AltKategoriId: 43, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.33, SegmentPSF: 3999, KumasHedefMaliyet: 5.6, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 840, AlimFiyat_USD: 15.27, Sarf: 1.09 },
    { MarkaId: 8, AltKategoriId: 43, SegmentId: 2, LifeStyleGrupId: 3, MU: 4.41, SegmentPSF: 4599, KumasHedefMaliyet: 6.33, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 949, AlimFiyat_USD: 17.25, Sarf: 1.09 },
    { MarkaId: 8, AltKategoriId: 43, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.94, SegmentPSF: 4999, KumasHedefMaliyet: 6.14, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 920, AlimFiyat_USD: 16.73, Sarf: 1.09 },
    { MarkaId: 8, AltKategoriId: 43, SegmentId: 4, LifeStyleGrupId: 3, MU: 5.17, SegmentPSF: 6599, KumasHedefMaliyet: 7.75, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1161, AlimFiyat_USD: 21.11, Sarf: 1.09 },
    { MarkaId: 8, AltKategoriId: 43, SegmentId: 5, LifeStyleGrupId: 3, MU: 4.89, SegmentPSF: 7599, KumasHedefMaliyet: 9.43, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1413, AlimFiyat_USD: 25.69, Sarf: 1.09 },
    { MarkaId: 8, AltKategoriId: 58, SegmentId: 1, LifeStyleGrupId: 2, MU: 2.7, SegmentPSF: 1799, KumasHedefMaliyet: 2.96, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 606, AlimFiyat_USD: 11.02, Sarf: 1.49 },
    { MarkaId: 8, AltKategoriId: 58, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.0, SegmentPSF: 2299, KumasHedefMaliyet: 2.55, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 523, AlimFiyat_USD: 9.51, Sarf: 1.49 },
    { MarkaId: 8, AltKategoriId: 58, SegmentId: 2, LifeStyleGrupId: 1, MU: 4.22, SegmentPSF: 3999, KumasHedefMaliyet: 4.21, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 862, AlimFiyat_USD: 15.67, Sarf: 1.49 },
    { MarkaId: 8, AltKategoriId: 58, SegmentId: 3, LifeStyleGrupId: 1, MU: 5.09, SegmentPSF: 4999, KumasHedefMaliyet: 4.36, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 893, AlimFiyat_USD: 16.24, Sarf: 1.49 },
    { MarkaId: 8, AltKategoriId: 58, SegmentId: 4, LifeStyleGrupId: 1, MU: 4.92, SegmentPSF: 5599, KumasHedefMaliyet: 5.05, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1034, AlimFiyat_USD: 18.8, Sarf: 1.49 },
    { MarkaId: 8, AltKategoriId: 58, SegmentId: 5, LifeStyleGrupId: 1, MU: 5.3, SegmentPSF: 7599, KumasHedefMaliyet: 6.36, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1303, AlimFiyat_USD: 23.69, Sarf: 1.49 },
    { MarkaId: 8, AltKategoriId: 58, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 2299, KumasHedefMaliyet: 2.55, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 523, AlimFiyat_USD: 9.51, Sarf: 1.49 },
    { MarkaId: 8, AltKategoriId: 58, SegmentId: 2, LifeStyleGrupId: 3, MU: 4.4, SegmentPSF: 3999, KumasHedefMaliyet: 4.04, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 827, AlimFiyat_USD: 15.04, Sarf: 1.49 },
    { MarkaId: 8, AltKategoriId: 58, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.52, SegmentPSF: 4999, KumasHedefMaliyet: 4.91, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1006, AlimFiyat_USD: 18.29, Sarf: 1.49 },
    { MarkaId: 8, AltKategoriId: 58, SegmentId: 4, LifeStyleGrupId: 3, MU: 4.81, SegmentPSF: 6599, KumasHedefMaliyet: 6.09, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1247, AlimFiyat_USD: 22.67, Sarf: 1.49 },
    { MarkaId: 8, AltKategoriId: 58, SegmentId: 5, LifeStyleGrupId: 3, MU: 4.81, SegmentPSF: 7999, KumasHedefMaliyet: 7.37, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1511, AlimFiyat_USD: 27.47, Sarf: 1.49 },
    { MarkaId: 8, AltKategoriId: 44, SegmentId: 1, LifeStyleGrupId: 2, MU: 3.0, SegmentPSF: 1999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 606, AlimFiyat_USD: 11.02, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 44, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.0, SegmentPSF: 1999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 454, AlimFiyat_USD: 8.25, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 44, SegmentId: 2, LifeStyleGrupId: 1, MU: 4.0, SegmentPSF: 3999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 909, AlimFiyat_USD: 16.53, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 44, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.14, SegmentPSF: 4999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1097, AlimFiyat_USD: 19.95, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 44, SegmentId: 4, LifeStyleGrupId: 1, MU: 4.0, SegmentPSF: 6599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1500, AlimFiyat_USD: 27.27, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 44, SegmentId: 5, LifeStyleGrupId: 1, MU: 4.15, SegmentPSF: 7599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1667, AlimFiyat_USD: 30.31, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 44, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 1999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 454, AlimFiyat_USD: 8.25, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 44, SegmentId: 2, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 3999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 909, AlimFiyat_USD: 16.53, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 44, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 4599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1045, AlimFiyat_USD: 19.0, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 44, SegmentId: 4, LifeStyleGrupId: 3, MU: 4.93, SegmentPSF: 6599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1217, AlimFiyat_USD: 22.13, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 44, SegmentId: 5, LifeStyleGrupId: 3, MU: 4.15, SegmentPSF: 7599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1667, AlimFiyat_USD: 30.31, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 49, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.57, SegmentPSF: 9999, KumasHedefMaliyet: 6.92, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1990, AlimFiyat_USD: 36.18, Sarf: 2.09 },
    { MarkaId: 8, AltKategoriId: 49, SegmentId: 2, LifeStyleGrupId: 1, MU: 4.52, SegmentPSF: 10990, KumasHedefMaliyet: 7.69, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2209, AlimFiyat_USD: 40.16, Sarf: 2.09 },
    { MarkaId: 8, AltKategoriId: 49, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.51, SegmentPSF: 13999, KumasHedefMaliyet: 9.83, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2824, AlimFiyat_USD: 51.35, Sarf: 2.09 },
    { MarkaId: 8, AltKategoriId: 49, SegmentId: 4, LifeStyleGrupId: 1, MU: 5.15, SegmentPSF: 14990, KumasHedefMaliyet: 9.22, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2648, AlimFiyat_USD: 48.15, Sarf: 2.09 },
    { MarkaId: 8, AltKategoriId: 49, SegmentId: 5, LifeStyleGrupId: 1, MU: 5.15, SegmentPSF: 17990, KumasHedefMaliyet: 11.06, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3178, AlimFiyat_USD: 57.78, Sarf: 2.09 },
    { MarkaId: 8, AltKategoriId: 49, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.57, SegmentPSF: 9999, KumasHedefMaliyet: 6.92, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1990, AlimFiyat_USD: 36.18, Sarf: 2.09 },
    { MarkaId: 8, AltKategoriId: 49, SegmentId: 2, LifeStyleGrupId: 3, MU: 4.52, SegmentPSF: 10990, KumasHedefMaliyet: 7.69, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2209, AlimFiyat_USD: 40.16, Sarf: 2.09 },
    { MarkaId: 8, AltKategoriId: 49, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.87, SegmentPSF: 13999, KumasHedefMaliyet: 9.1, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2615, AlimFiyat_USD: 47.55, Sarf: 2.09 },
    { MarkaId: 8, AltKategoriId: 49, SegmentId: 4, LifeStyleGrupId: 3, MU: 5.16, SegmentPSF: 15990, KumasHedefMaliyet: 9.8, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2815, AlimFiyat_USD: 51.18, Sarf: 2.09 },
    { MarkaId: 8, AltKategoriId: 49, SegmentId: 5, LifeStyleGrupId: 3, MU: 5.15, SegmentPSF: 17990, KumasHedefMaliyet: 11.06, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3178, AlimFiyat_USD: 57.78, Sarf: 2.09 },
    { MarkaId: 8, AltKategoriId: 51, SegmentId: 1, LifeStyleGrupId: 2, MU: 3.2, SegmentPSF: 5599, KumasHedefMaliyet: 4.97, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1593, AlimFiyat_USD: 28.96, Sarf: 2.33 },
    { MarkaId: 8, AltKategoriId: 51, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.07, SegmentPSF: 7599, KumasHedefMaliyet: 5.3, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1697, AlimFiyat_USD: 30.85, Sarf: 2.33 },
    { MarkaId: 8, AltKategoriId: 51, SegmentId: 2, LifeStyleGrupId: 1, MU: 4.41, SegmentPSF: 9999, KumasHedefMaliyet: 6.43, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2061, AlimFiyat_USD: 37.47, Sarf: 2.33 },
    { MarkaId: 8, AltKategoriId: 51, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.73, SegmentPSF: 10990, KumasHedefMaliyet: 6.6, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2114, AlimFiyat_USD: 38.44, Sarf: 2.33 },
    { MarkaId: 8, AltKategoriId: 51, SegmentId: 4, LifeStyleGrupId: 1, MU: 4.9, SegmentPSF: 15990, KumasHedefMaliyet: 9.27, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2969, AlimFiyat_USD: 53.98, Sarf: 2.33 },
    { MarkaId: 8, AltKategoriId: 51, SegmentId: 5, LifeStyleGrupId: 1, MU: 4.77, SegmentPSF: 16990, KumasHedefMaliyet: 10.11, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3238, AlimFiyat_USD: 58.87, Sarf: 2.33 },
    { MarkaId: 8, AltKategoriId: 51, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.07, SegmentPSF: 7599, KumasHedefMaliyet: 5.3, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1697, AlimFiyat_USD: 30.85, Sarf: 2.33 },
    { MarkaId: 8, AltKategoriId: 51, SegmentId: 2, LifeStyleGrupId: 3, MU: 4.68, SegmentPSF: 9999, KumasHedefMaliyet: 6.07, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1944, AlimFiyat_USD: 35.35, Sarf: 2.33 },
    { MarkaId: 8, AltKategoriId: 51, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.87, SegmentPSF: 13999, KumasHedefMaliyet: 8.15, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2611, AlimFiyat_USD: 47.47, Sarf: 2.33 },
    { MarkaId: 8, AltKategoriId: 51, SegmentId: 4, LifeStyleGrupId: 3, MU: 4.88, SegmentPSF: 14990, KumasHedefMaliyet: 8.72, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2795, AlimFiyat_USD: 50.82, Sarf: 2.33 },
    { MarkaId: 8, AltKategoriId: 51, SegmentId: 5, LifeStyleGrupId: 3, MU: 5.09, SegmentPSF: 16990, KumasHedefMaliyet: 9.46, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3032, AlimFiyat_USD: 55.13, Sarf: 2.33 },
    { MarkaId: 8, AltKategoriId: 47, SegmentId: 1, LifeStyleGrupId: 2, MU: 2.7, SegmentPSF: 2299, KumasHedefMaliyet: 4.14, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 774, AlimFiyat_USD: 14.07, Sarf: 1.36 },
    { MarkaId: 8, AltKategoriId: 47, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.05, SegmentPSF: 2599, KumasHedefMaliyet: 3.12, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 583, AlimFiyat_USD: 10.6, Sarf: 1.36 },
    { MarkaId: 8, AltKategoriId: 47, SegmentId: 2, LifeStyleGrupId: 1, MU: 4.13, SegmentPSF: 3999, KumasHedefMaliyet: 4.7, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 879, AlimFiyat_USD: 15.98, Sarf: 1.36 },
    { MarkaId: 8, AltKategoriId: 47, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.18, SegmentPSF: 4999, KumasHedefMaliyet: 5.81, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1086, AlimFiyat_USD: 19.75, Sarf: 1.36 },
    { MarkaId: 8, AltKategoriId: 47, SegmentId: 4, LifeStyleGrupId: 1, MU: 4.3, SegmentPSF: 6599, KumasHedefMaliyet: 7.46, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1394, AlimFiyat_USD: 25.35, Sarf: 1.36 },
    { MarkaId: 8, AltKategoriId: 47, SegmentId: 5, LifeStyleGrupId: 1, MU: 4.48, SegmentPSF: 7599, KumasHedefMaliyet: 8.24, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1541, AlimFiyat_USD: 28.02, Sarf: 1.36 },
    { MarkaId: 8, AltKategoriId: 47, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.05, SegmentPSF: 2599, KumasHedefMaliyet: 3.12, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 583, AlimFiyat_USD: 10.6, Sarf: 1.36 },
    { MarkaId: 8, AltKategoriId: 47, SegmentId: 2, LifeStyleGrupId: 3, MU: 4.06, SegmentPSF: 4599, KumasHedefMaliyet: 5.51, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1031, AlimFiyat_USD: 18.75, Sarf: 1.36 },
    { MarkaId: 8, AltKategoriId: 47, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.18, SegmentPSF: 4999, KumasHedefMaliyet: 5.81, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1087, AlimFiyat_USD: 19.76, Sarf: 1.36 },
    { MarkaId: 8, AltKategoriId: 47, SegmentId: 4, LifeStyleGrupId: 3, MU: 4.79, SegmentPSF: 6599, KumasHedefMaliyet: 6.69, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1252, AlimFiyat_USD: 22.76, Sarf: 1.36 },
    { MarkaId: 8, AltKategoriId: 47, SegmentId: 5, LifeStyleGrupId: 3, MU: 4.48, SegmentPSF: 7599, KumasHedefMaliyet: 8.24, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1541, AlimFiyat_USD: 28.02, Sarf: 1.36 },
    { MarkaId: 8, AltKategoriId: 53, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.6, SegmentPSF: 8999, KumasHedefMaliyet: 5.41, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1778, AlimFiyat_USD: 32.33, Sarf: 2.39 },
    { MarkaId: 8, AltKategoriId: 53, SegmentId: 2, LifeStyleGrupId: 1, MU: 4.31, SegmentPSF: 9999, KumasHedefMaliyet: 6.41, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2107, AlimFiyat_USD: 38.31, Sarf: 2.39 },
    { MarkaId: 8, AltKategoriId: 53, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.27, SegmentPSF: 13999, KumasHedefMaliyet: 9.07, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2982, AlimFiyat_USD: 54.22, Sarf: 2.39 },
    { MarkaId: 8, AltKategoriId: 53, SegmentId: 4, LifeStyleGrupId: 1, MU: 4.27, SegmentPSF: 15999, KumasHedefMaliyet: 10.37, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3408, AlimFiyat_USD: 61.96, Sarf: 2.39 },
    { MarkaId: 8, AltKategoriId: 53, SegmentId: 5, LifeStyleGrupId: 1, MU: 4.27, SegmentPSF: 17999, KumasHedefMaliyet: 11.67, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3834, AlimFiyat_USD: 69.71, Sarf: 2.39 },
    { MarkaId: 8, AltKategoriId: 53, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.6, SegmentPSF: 8999, KumasHedefMaliyet: 5.41, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1778, AlimFiyat_USD: 32.33, Sarf: 2.39 },
    { MarkaId: 8, AltKategoriId: 53, SegmentId: 2, LifeStyleGrupId: 3, MU: 4.31, SegmentPSF: 9999, KumasHedefMaliyet: 6.41, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2107, AlimFiyat_USD: 38.31, Sarf: 2.39 },
    { MarkaId: 8, AltKategoriId: 53, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.27, SegmentPSF: 13999, KumasHedefMaliyet: 9.07, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2982, AlimFiyat_USD: 54.22, Sarf: 2.39 },
    { MarkaId: 8, AltKategoriId: 53, SegmentId: 4, LifeStyleGrupId: 3, MU: 4.27, SegmentPSF: 15999, KumasHedefMaliyet: 10.37, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3408, AlimFiyat_USD: 61.96, Sarf: 2.39 },
    { MarkaId: 8, AltKategoriId: 53, SegmentId: 5, LifeStyleGrupId: 3, MU: 4.27, SegmentPSF: 17999, KumasHedefMaliyet: 11.67, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 3834, AlimFiyat_USD: 69.71, Sarf: 2.39 },
    { MarkaId: 8, AltKategoriId: 83, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.29, SegmentPSF: 2999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 635, AlimFiyat_USD: 11.55, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 83, SegmentId: 2, LifeStyleGrupId: 1, MU: 4.29, SegmentPSF: 3999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 847, AlimFiyat_USD: 15.4, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 83, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.41, SegmentPSF: 5999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1238, AlimFiyat_USD: 22.51, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 83, SegmentId: 4, LifeStyleGrupId: 1, MU: 4.41, SegmentPSF: 6599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1362, AlimFiyat_USD: 24.76, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 83, SegmentId: 5, LifeStyleGrupId: 1, MU: 4.41, SegmentPSF: 7999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1650, AlimFiyat_USD: 30.0, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 83, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.29, SegmentPSF: 2999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 635, AlimFiyat_USD: 11.55, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 83, SegmentId: 2, LifeStyleGrupId: 3, MU: 4.29, SegmentPSF: 3999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 847, AlimFiyat_USD: 15.4, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 83, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.41, SegmentPSF: 5999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1238, AlimFiyat_USD: 22.51, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 83, SegmentId: 4, LifeStyleGrupId: 3, MU: 4.41, SegmentPSF: 6599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1362, AlimFiyat_USD: 24.76, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 83, SegmentId: 5, LifeStyleGrupId: 3, MU: 4.41, SegmentPSF: 7999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1650, AlimFiyat_USD: 30.0, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 84, SegmentId: 1, LifeStyleGrupId: 1, MU: 5.8, SegmentPSF: 3599, KumasHedefMaliyet: 2.65, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 564, AlimFiyat_USD: 10.25, Sarf: 1.55 },
    { MarkaId: 8, AltKategoriId: 84, SegmentId: 2, LifeStyleGrupId: 1, MU: 4.66, SegmentPSF: 4599, KumasHedefMaliyet: 4.2, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 896, AlimFiyat_USD: 16.29, Sarf: 1.55 },
    { MarkaId: 8, AltKategoriId: 84, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.23, SegmentPSF: 4999, KumasHedefMaliyet: 5.05, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1075, AlimFiyat_USD: 19.55, Sarf: 1.55 },
    { MarkaId: 8, AltKategoriId: 84, SegmentId: 4, LifeStyleGrupId: 1, MU: 4.13, SegmentPSF: 6599, KumasHedefMaliyet: 6.82, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1453, AlimFiyat_USD: 26.42, Sarf: 1.55 },
    { MarkaId: 8, AltKategoriId: 84, SegmentId: 5, LifeStyleGrupId: 1, MU: 4.39, SegmentPSF: 7599, KumasHedefMaliyet: 7.39, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1574, AlimFiyat_USD: 28.62, Sarf: 1.55 },
    { MarkaId: 8, AltKategoriId: 84, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 3999, KumasHedefMaliyet: 4.27, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 909, AlimFiyat_USD: 16.53, Sarf: 1.55 },
    { MarkaId: 8, AltKategoriId: 84, SegmentId: 2, LifeStyleGrupId: 3, MU: 5.8, SegmentPSF: 4599, KumasHedefMaliyet: 3.38, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 721, AlimFiyat_USD: 13.11, Sarf: 1.55 },
    { MarkaId: 8, AltKategoriId: 84, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.38, SegmentPSF: 4999, KumasHedefMaliyet: 4.86, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1037, AlimFiyat_USD: 18.85, Sarf: 1.55 },
    { MarkaId: 8, AltKategoriId: 84, SegmentId: 4, LifeStyleGrupId: 3, MU: 4.17, SegmentPSF: 6599, KumasHedefMaliyet: 6.74, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1437, AlimFiyat_USD: 26.13, Sarf: 1.55 },
    { MarkaId: 8, AltKategoriId: 84, SegmentId: 5, LifeStyleGrupId: 3, MU: 4.39, SegmentPSF: 7599, KumasHedefMaliyet: 7.39, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1574, AlimFiyat_USD: 28.62, Sarf: 1.55 },
    { MarkaId: 8, AltKategoriId: 60, SegmentId: 1, LifeStyleGrupId: 2, MU: 2.7, SegmentPSF: 899, KumasHedefMaliyet: 2.83, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 303, AlimFiyat_USD: 5.51, Sarf: 0.78 },
    { MarkaId: 8, AltKategoriId: 60, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.0, SegmentPSF: 999, KumasHedefMaliyet: 2.12, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 227, AlimFiyat_USD: 4.13, Sarf: 0.78 },
    { MarkaId: 8, AltKategoriId: 60, SegmentId: 2, LifeStyleGrupId: 1, MU: 4.19, SegmentPSF: 1299, KumasHedefMaliyet: 2.63, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 282, AlimFiyat_USD: 5.13, Sarf: 0.78 },
    { MarkaId: 8, AltKategoriId: 60, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.17, SegmentPSF: 2299, KumasHedefMaliyet: 4.67, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 501, AlimFiyat_USD: 9.11, Sarf: 0.78 },
    { MarkaId: 8, AltKategoriId: 60, SegmentId: 4, LifeStyleGrupId: 1, MU: 4.32, SegmentPSF: 2999, KumasHedefMaliyet: 5.88, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 631, AlimFiyat_USD: 11.47, Sarf: 0.78 },
    { MarkaId: 8, AltKategoriId: 60, SegmentId: 5, LifeStyleGrupId: 1, MU: 4.85, SegmentPSF: 3999, KumasHedefMaliyet: 6.99, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 750, AlimFiyat_USD: 13.64, Sarf: 0.78 },
    { MarkaId: 8, AltKategoriId: 60, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 999, KumasHedefMaliyet: 2.12, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 227, AlimFiyat_USD: 4.13, Sarf: 0.78 },
    { MarkaId: 8, AltKategoriId: 60, SegmentId: 2, LifeStyleGrupId: 3, MU: 4.03, SegmentPSF: 1599, KumasHedefMaliyet: 3.36, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 361, AlimFiyat_USD: 6.56, Sarf: 0.78 },
    { MarkaId: 8, AltKategoriId: 60, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.07, SegmentPSF: 2299, KumasHedefMaliyet: 4.78, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 513, AlimFiyat_USD: 9.33, Sarf: 0.78 },
    { MarkaId: 8, AltKategoriId: 60, SegmentId: 4, LifeStyleGrupId: 3, MU: 4.14, SegmentPSF: 3599, KumasHedefMaliyet: 7.36, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 790, AlimFiyat_USD: 14.36, Sarf: 0.78 },
    { MarkaId: 8, AltKategoriId: 60, SegmentId: 5, LifeStyleGrupId: 3, MU: 4.51, SegmentPSF: 4599, KumasHedefMaliyet: 8.64, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 927, AlimFiyat_USD: 16.85, Sarf: 0.78 },
    { MarkaId: 8, AltKategoriId: 61, SegmentId: 1, LifeStyleGrupId: 2, MU: 3.15, SegmentPSF: 1999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 578, AlimFiyat_USD: 10.51, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 61, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.0, SegmentPSF: 1999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 454, AlimFiyat_USD: 8.25, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 61, SegmentId: 2, LifeStyleGrupId: 1, MU: 4.33, SegmentPSF: 3999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 839, AlimFiyat_USD: 15.25, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 61, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.85, SegmentPSF: 4599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 861, AlimFiyat_USD: 15.65, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 61, SegmentId: 4, LifeStyleGrupId: 1, MU: 5.09, SegmentPSF: 6599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1177, AlimFiyat_USD: 21.4, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 61, SegmentId: 5, LifeStyleGrupId: 1, MU: 5.14, SegmentPSF: 7599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1343, AlimFiyat_USD: 24.42, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 61, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.0, SegmentPSF: 2599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 591, AlimFiyat_USD: 10.75, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 61, SegmentId: 2, LifeStyleGrupId: 3, MU: 4.84, SegmentPSF: 3999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 751, AlimFiyat_USD: 13.65, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 61, SegmentId: 3, LifeStyleGrupId: 3, MU: 5.12, SegmentPSF: 4999, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 888, AlimFiyat_USD: 16.15, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 61, SegmentId: 4, LifeStyleGrupId: 3, MU: 5.3, SegmentPSF: 6599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1132, AlimFiyat_USD: 20.58, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 61, SegmentId: 5, LifeStyleGrupId: 3, MU: 5.14, SegmentPSF: 7599, KumasHedefMaliyet: 0.0, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1343, AlimFiyat_USD: 24.42, Sarf: 0.0 },
    { MarkaId: 8, AltKategoriId: 82, SegmentId: 1, LifeStyleGrupId: 1, MU: 4.47, SegmentPSF: 4599, KumasHedefMaliyet: 3.75, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 934, AlimFiyat_USD: 16.98, Sarf: 1.81 },
    { MarkaId: 8, AltKategoriId: 82, SegmentId: 2, LifeStyleGrupId: 1, MU: 4.47, SegmentPSF: 5599, KumasHedefMaliyet: 4.57, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1137, AlimFiyat_USD: 20.67, Sarf: 1.81 },
    { MarkaId: 8, AltKategoriId: 82, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.29, SegmentPSF: 7599, KumasHedefMaliyet: 6.47, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1610, AlimFiyat_USD: 29.27, Sarf: 1.81 },
    { MarkaId: 8, AltKategoriId: 82, SegmentId: 4, LifeStyleGrupId: 1, MU: 4.47, SegmentPSF: 8999, KumasHedefMaliyet: 7.35, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1828, AlimFiyat_USD: 33.24, Sarf: 1.81 },
    { MarkaId: 8, AltKategoriId: 82, SegmentId: 5, LifeStyleGrupId: 1, MU: 4.29, SegmentPSF: 9999, KumasHedefMaliyet: 8.51, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2118, AlimFiyat_USD: 38.51, Sarf: 1.81 },
    { MarkaId: 8, AltKategoriId: 82, SegmentId: 1, LifeStyleGrupId: 3, MU: 4.47, SegmentPSF: 4599, KumasHedefMaliyet: 3.75, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 934, AlimFiyat_USD: 16.98, Sarf: 1.81 },
    { MarkaId: 8, AltKategoriId: 82, SegmentId: 2, LifeStyleGrupId: 3, MU: 4.47, SegmentPSF: 5599, KumasHedefMaliyet: 4.57, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1137, AlimFiyat_USD: 20.67, Sarf: 1.81 },
    { MarkaId: 8, AltKategoriId: 82, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.29, SegmentPSF: 7599, KumasHedefMaliyet: 6.47, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1610, AlimFiyat_USD: 29.27, Sarf: 1.81 },
    { MarkaId: 8, AltKategoriId: 82, SegmentId: 4, LifeStyleGrupId: 3, MU: 4.47, SegmentPSF: 8999, KumasHedefMaliyet: 7.35, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1828, AlimFiyat_USD: 33.24, Sarf: 1.81 },
    { MarkaId: 8, AltKategoriId: 82, SegmentId: 5, LifeStyleGrupId: 3, MU: 4.29, SegmentPSF: 9999, KumasHedefMaliyet: 8.51, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2118, AlimFiyat_USD: 38.51, Sarf: 1.81 },
    { MarkaId: 8, AltKategoriId: 55, SegmentId: 1, LifeStyleGrupId: 1, MU: 5.04, SegmentPSF: 5599, KumasHedefMaliyet: 11.66, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1010, AlimFiyat_USD: 18.36, Sarf: 0.63 },
    { MarkaId: 8, AltKategoriId: 55, SegmentId: 2, LifeStyleGrupId: 1, MU: 5.17, SegmentPSF: 7599, KumasHedefMaliyet: 15.42, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1336, AlimFiyat_USD: 24.29, Sarf: 0.63 },
    { MarkaId: 8, AltKategoriId: 55, SegmentId: 3, LifeStyleGrupId: 1, MU: 4.89, SegmentPSF: 8999, KumasHedefMaliyet: 19.3, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1672, AlimFiyat_USD: 30.4, Sarf: 0.63 },
    { MarkaId: 8, AltKategoriId: 55, SegmentId: 4, LifeStyleGrupId: 1, MU: 5.17, SegmentPSF: 9999, KumasHedefMaliyet: 20.3, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1759, AlimFiyat_USD: 31.98, Sarf: 0.63 },
    { MarkaId: 8, AltKategoriId: 55, SegmentId: 5, LifeStyleGrupId: 1, MU: 4.89, SegmentPSF: 11990, KumasHedefMaliyet: 25.72, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2228, AlimFiyat_USD: 40.51, Sarf: 0.63 },
    { MarkaId: 8, AltKategoriId: 55, SegmentId: 1, LifeStyleGrupId: 3, MU: 5.04, SegmentPSF: 5599, KumasHedefMaliyet: 11.66, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1010, AlimFiyat_USD: 18.36, Sarf: 0.63 },
    { MarkaId: 8, AltKategoriId: 55, SegmentId: 2, LifeStyleGrupId: 3, MU: 5.17, SegmentPSF: 7599, KumasHedefMaliyet: 15.42, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1336, AlimFiyat_USD: 24.29, Sarf: 0.63 },
    { MarkaId: 8, AltKategoriId: 55, SegmentId: 3, LifeStyleGrupId: 3, MU: 4.89, SegmentPSF: 8999, KumasHedefMaliyet: 19.3, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1672, AlimFiyat_USD: 30.4, Sarf: 0.63 },
    { MarkaId: 8, AltKategoriId: 55, SegmentId: 4, LifeStyleGrupId: 3, MU: 5.17, SegmentPSF: 9999, KumasHedefMaliyet: 20.3, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 1759, AlimFiyat_USD: 31.98, Sarf: 0.63 },
    { MarkaId: 8, AltKategoriId: 55, SegmentId: 5, LifeStyleGrupId: 3, MU: 4.89, SegmentPSF: 11990, KumasHedefMaliyet: 25.72, HesaplamaKuru: 55, KDV: 0.1, AlimFiyat_TRY: 2228, AlimFiyat_USD: 40.51, Sarf: 0.63 }
];

// Build lookup map
const DECISION_MAP: { [key: string]: DecisionEntry } = {};
DECISION_TABLE.forEach(entry => {
    const key = `${entry.MarkaId}-${entry.AltKategoriId}-${entry.SegmentId}-${entry.LifeStyleGrupId}`;
    // Son eklenen kazanır (duplicate varsa)
    DECISION_MAP[key] = entry;
});

// ============================================================
// VRG / NAVL MAPPING
// ============================================================
const VRG_NAVL_MAPPING = [
    { CountryId: 77, BrandId: 4, VRG: 1.38, NAVL: 1.1 },
    { CountryId: 96, BrandId: 4, VRG: 1, NAVL: 1.02 },
    { CountryId: 83, BrandId: 4, VRG: 1.34, NAVL: 1.1 },
    { CountryId: 69, BrandId: 4, VRG: 1, NAVL: 1 },
    { CountryId: 77, BrandId: 8, VRG: 1.51, NAVL: 1.1 },
    { CountryId: 96, BrandId: 8, VRG: 1, NAVL: 1.02 },
    { CountryId: 83, BrandId: 8, VRG: 1.34, NAVL: 1.1 },
    { CountryId: 69, BrandId: 8, VRG: 1, NAVL: 1 }
];

function getVrgNavl(markaId: number): { VRG: number; NAVL: number } {
    // Default: Türkiye (CountryId=77)
    const entry = VRG_NAVL_MAPPING.find(m => m.CountryId === 77 && m.BrandId === markaId);
    return entry ? { VRG: entry.VRG, NAVL: entry.NAVL } : { VRG: 1, NAVL: 1 };
}

// ============================================================
// HESAPLAMA FONKSİYONLARI - ÇİFT YÖNLÜ
// ============================================================
function r2(n: number): number {
    return Math.round(n * 100) / 100;
}

// Temel: AlimFiyat_TRY → Cost2_USD → AlimFiyat_USD
function calcFromAlimFiyatTRY(try_: number, kur: number, vrg: number, navl: number, sarf: number) {
    const cost2USD = kur > 0 ? r2(try_ / kur) : 0;
    const alimUSD = (vrg > 0 && navl > 0) ? r2(cost2USD / navl / vrg) : 0;
    const kumas = (cost2USD > 0 && sarf > 0) ? r2((cost2USD * 0.4) / sarf) : 0;
    return { cost2USD, alimUSD, kumasHedef: kumas };
}

// Cost2 USD girildi → diğerleri
function calcFromCost2USD(cost2USD: number, kur: number, vrg: number, navl: number, sarf: number) {
    const alimTRY = r2(cost2USD * kur);
    const alimUSD = (vrg > 0 && navl > 0) ? r2(cost2USD / navl / vrg) : 0;
    const kumas = (cost2USD > 0 && sarf > 0) ? r2((cost2USD * 0.4) / sarf) : 0;
    return { alimTRY, alimUSD, kumasHedef: kumas };
}

// Cost2 TRY girildi → Cost2_TRY = AlimFiyat_TRY = Cost1
function calcFromCost2TRY(cost2TRY: number, kur: number, vrg: number, navl: number, sarf: number) {
    const cost2USD = kur > 0 ? r2(cost2TRY / kur) : 0;
    const alimUSD = (vrg > 0 && navl > 0) ? r2(cost2USD / navl / vrg) : 0;
    const kumas = (cost2USD > 0 && sarf > 0) ? r2((cost2USD * 0.4) / sarf) : 0;
    return { cost2USD, alimUSD, kumasHedef: kumas };
}

// AlimFiyat_USD girildi → Cost2_USD → AlimFiyat_TRY
function calcFromAlimFiyatUSD(alimUSD: number, kur: number, vrg: number, navl: number, sarf: number) {
    const cost2USD = r2(alimUSD * navl * vrg);
    const alimTRY = r2(cost2USD * kur);
    const kumas = (cost2USD > 0 && sarf > 0) ? r2((cost2USD * 0.4) / sarf) : 0;
    return { cost2USD, alimTRY, kumasHedef: kumas };
}

// ============================================================
// HESAP DURUMU
// ============================================================
// ============================================================
// FORMULA EVALUATOR — PLM cost element formülünü değişkenlerle çözer
//
// PLM format:  if([KHDF]=0 ,[KPRC]*[KKUR]*[KSARF] ,[KHDF]*[KKUR]*[KSARF] )
//   Adım 1: [VARNAME] → sayısal değerle değiştir
//   Adım 2: PLM '=' operatörü → JS '==='
//   Adım 3: PLM if(cond, trueVal, falseVal) → JS ternary
//   Adım 4: Function() ile hesapla
// ============================================================
function evaluateCostFormula(formula: string, vars: Record<string, number>): number {
    if (!formula) return 0;
    let expr = formula.trim();

    // Adım 1: [VARNAME] köşeli parantez formatını değişkenlerle değiştir
    expr = expr.replace(/\[([A-Za-z0-9_]+)\]/g, (_m: string, name: string) => {
        const val = vars[name.toUpperCase()];
        return val !== undefined ? String(val) : '0';
    });

    // Adım 2: PLM eşitlik operatörü '=' → JS strict equality '==='
    // Zaten var olan '==', '!=', '<=', '>=' gibi çift karakterlere dokunmaz
    expr = expr.replace(/([^!<>=])=([^=])/g, '$1===$2');

    // Adım 3: PLM if(koşul, doğru, yanlış) → JS ternary (( ? : ))
    // Tek seviye — iç içe if olmayan formüller için yeterli
    expr = expr.replace(/\bif\s*\(([^,]+),([^,]+),([^)]+)\)/gi, '(($1)?($2):($3))');

    Log.debug(`[CostingCalc] Formula eval → expr: ${expr}`);

    // Adım 4: JS olarak çalıştır
    try {
        // eslint-disable-next-line no-new-func
        const result = (Function('"use strict"; return (' + expr + ')'))() as number;
        return (typeof result === 'number' && isFinite(result)) ? result : 0;
    } catch (e) {
        Log.debug(`[CostingCalc] Formula eval hatası: ${e} | ifade: ${expr}`);
        return 0;
    }
}

interface CalcState {
    // Sistem önerisi (decision table'dan)
    sysAlimTRY: number;
    sysCost2USD: number;
    sysAlimUSD: number;
    sysKumas: number;

    // Kullanıcı düzenlemesiyle güncel değerler
    alimTRY: number;
    cost2USD: number;
    alimUSD: number;
    kumasHedef: number;
    calcMU: number;         // Anlık MarkUp = PSF / (1+KDV) / alimTRY

    hesaplamaKuru: number;
    mu: number;
    kdv: number;
    sarf: number;
    segmentPSF: number;
    vrg: number;
    navl: number;
}

// ============================================================
// PLM ID'LERİ
// ============================================================
// ============================================================
// ÜRETİM MOD VERİSİ
// ============================================================
interface ProductionData {
    // StyleCostingSupplierVals'dan gelen mevcut değerler (Supplier Code='2')
    mcost:       number;  // MCOST  – Toplam Malzeme Maliyeti (güncel hesaplanmış)
    akms:        number;  // AKMS   – Mevcut kumaş maliyeti (hesaplanmış)
    akmsFormula: string;  // AKMS için cost model formülü (API'den gelir, örn: "KPRC * KSARF * KKUR")
    kprc:        number;  // KPRC   – Kumaşçının verdiği birim fiyat
    kkur:        number;  // KKUR   – Kumaşçının verdiği kur (0 ise 0 kullan)
    ksarf:       number;  // KSARF  – Sarfiyat
    // Diğer maliyet kalemleri
    aast:        number;  // AAST   – Astar Maliyeti
    agarn:       number;  // AGARN  – Garni Maliyeti
    aisl:        number;  // AISL   – İşleme Maliyeti
    akem:        number;  // AKEM   – Kemer Maliyeti
    atrm:        number;  // ATRM   – Trim Maliyeti
    adgr:        number;  // ADGR   – Diğer Maliyetler
    aisc:        number;  // AISC   – İşçilik Maliyeti
}

interface PlmIds {
    cost10Id: string;           // HesaplamaKuru
    extFiyatUsdId: string;      // AlimFiyat_USD
    extKumasId: string;         // KumasHedefMaliyet
    cost2Id: string;            // Cost2
    cur4Id: string;             // Currency 4
    cur1Id: string;             // Currency 1
    extFiyatTrId: string;       // AlimFiyat_TRY
    cost1Id: string;            // Cost1
    cost1Value: number;         // Mevcut Cost1 değeri
    cost3Id: string;            // Cost3 — kumaş birim fiyatı
    // Merch önerileri (yalnızca görüntüleme + input doldurma)
    cost4Id: string;  cost4Value: number;  cost4Currency: string;     // AlimFiyat_USD önerisi + para birimi
    cost5Id: string;  cost5Value: number;                              // Cost1 önerisi (TRY sabit)
    cost6Id: string;  cost6Value: number;  cost6Currency: string;     // Cost2 önerisi + para birimi
    cost12Id: string; cost12Value: number; cost12Currency: string;    // Cost3 önerisi + para birimi
    // Mevcut PLM değerleri (widget açılışındaki orijinal)
    currentAlimTRY: number;
    currentCost2: number;
    currentAlimUSD: number;
    currentHesaplamaKuru: number;
    currentKumas: number;
    styleCostingId: number;
    bomId: number;
    supplierId: number;
    styleSupplierId: number;
    styleCostSuppliers: any[];
}

// ============================================================
// BENCHMARK / KARŞILAŞTIRMA VERİSİ
// ============================================================
interface BenchmarkGroup {
    count: number;          // Mevcut ürün HARİÇ diğer ürün sayısı
    avgPSF: number;         // Diğerlerinin PSF ortalaması
    avgCost1: number;       // Diğerlerinin Cost1 ortalaması
    avgMU: number;          // Diğerlerinin MU ortalaması
    sumOtherPSF: number;    // Diğerlerinin PSF toplamı (Yeni Ort. hesabı için)
    sumOtherCost1: number;  // Diğerlerinin Cost1 toplamı
    sumOtherMU: number;     // Diğerlerinin MU toplamı
}
interface BenchmarkResult {
    byKey: BenchmarkGroup;       // Aynı DT key (Marka+AltKat+Segment+Lifestyle)
    bySeason: BenchmarkGroup;    // Aynı Sezon+Marka+FreeFieldOne
    byTheme: BenchmarkGroup;     // Aynı ThemeId
}

// ============================================================
// WIDGET SINIFI
// ============================================================
class CostingCalculatorWidget implements IWidgetInstance {
    private currentStyleId: number | null = null;
    private markaId: number = 0;
    private altKategoriId: number = 0;
    private segmentId: number = 0;
    private lifestyleGrupId: number = 0;
    private seasonId: number = 0;
    private themeId: number = 0;
    private freeFieldOne: string = '';
    private psfStr: string = '';
    private styleCode: string = '';
    private calcState: CalcState | null = null;
    private plmIds: PlmIds | null = null;
    private currencyMode: 'USD' | 'TRY' = 'USD';
    private isSaving: boolean = false;
    private lastInputField: string = '';
    private dtDebugKey: string = '';
    private quantity: number = 0;
    // Üretim / Cost3 verisi
    private productionData: ProductionData | null = null;
    private cost3USD: number = 0;
    private plmCost3: number = 0;           // PLM'de kayıtlı Cost3 değeri (kullanıcı dokunmamışsa bu kullanılır)
    private cost3UserEntered: boolean = false; // Kullanıcı widget üzerinde Cost3 alanına giriş yaptı mı?
    // Karşılaştırma (benchmark) verisi
    private benchmarkData: BenchmarkResult | null = null;
    private isBenchmarkLoading: boolean = false;
    // Style-level düzenlenebilir alanlar (Segment, PSF, Tedarik Kanalı)
    private deliveryIdList: string = '';
    private marketField3Id: number = 0;
    private glMarketFld3List: { Id: number; Name: string }[] = [];
    private styleFieldsChanged: boolean = false;
    private originalSegmentId: number = 0;
    private originalMarketField3Id: number = 0;
    private originalDeliveryIdList: string = '';

    constructor(private widgetContext: IWidgetContext) {
        this.renderLoading('Widget yükleniyor...');

        this.widgetContext.receive('inforBusinessContext').subscribe(
            (ctxData: any) => {
                const ctx = ctxData?.entities?.find((e: any) => e.entityType === 'CSPLMF_ContextMessage');
                if (ctx?.moduleId) {
                    const styleId = parseInt(ctx.moduleId, 10);
                    if (!isNaN(styleId) && styleId !== this.currentStyleId) {
                        this.currentStyleId = styleId;
                        this.loadStyle();
                    }
                } else {
                    this.renderEmpty();
                }
            },
            (err: any) => {
                Log.error('[CostingCalc] Context hata: ' + JSON.stringify(err));
                this.renderEmpty();
            }
        );
    }

    settingsSaved(): void { /* noop */ }

    // ----------------------------------------------------------
    // DATA LOAD
    // ----------------------------------------------------------
    private loadStyle(): void {
        this.renderLoading('Style verisi yükleniyor...');
        const sid = this.currentStyleId;

        const extFldFilter = [
            // Mevcut 8 alan (AlimFiyat, Cost1/2/10, Kur, Kumaş)
            'daa197bf-717f-4374-9b0c-5a19b8cb2f3a',
            '79cb5b20-3028-44d4-a85e-ed18c00af3c8',
            '45247062-689a-48ca-a4e3-79324c8cbab3',
            '7409ed42-9c49-4665-b6fe-fe59b19813c5',
            '82b0ad4a-0ecc-46c9-8b77-480047602832',
            'fe0a5d4a-7a34-475a-a777-7a700c1576e4',
            'f7728226-132d-4f1d-97ac-a4d2ec9841b2',
            '34d5d024-517c-4428-8714-8332124df4a8',
            // ION flow alanları (Cost3, CostLock, SelectLocal/YD/Uretim)
            '628cb54b-059e-474c-8cf2-4843e06e20f8',
            '06512d15-2d10-4882-8f22-8d7f4a2e6e4e',
            'af170e3b-5647-4507-84d4-f932fa56669f',
            '87a09361-310b-47ea-b87f-375ef843a5ee',
            'adfb153b-9d05-499f-ae0c-581933050f04'
            // Merch önerileri (Cost4/5/6/12) ayrı istekle çekiliyor — loadMerchSuggestions()
        ].map(id => `ExtFldId eq ${id}`).join(' or ');

        const url = `/FASHIONPLM/odata2/api/odata2/Style?` +
            `$filter=StyleId eq ${sid} and (Status ne 103 or Status ne 106)` +
            `&$expand=MarketField3($select=Id,Name),` +
            `STYLECOSTING($expand=STYLECOSTELEMENTS($expand=STYLECOSTINGSUPPLIERVALS),` +
            `STYLECOSTSUPPLIERS($select=Id,StyleCostingId,StyleSupplierId;$expand=STYLESUPPLIER($select=Id,SupplierId,Code,SupplierName));$select=Id,CostModelId,CurrencyId),` +
            `STYLECOLORWAYS($select=Code,Name,FreeFieldOne,ThemeId,ColorwayUserField4;$expand=StyleColorrngUDF12;$top=1;$filter=ThemeId ne 1172 or ColorwayStatus ne 4),` +
            `STYLEEXTENDEDFIELDVALUES($select=StyleId,Id,ExtFldId,NumberValue,CheckBoxValue;$filter=${extFldFilter};$orderby=ExtFldId;$expand=STYLEEXTENDEDFIELDS($select=Name)),` +
            `StyleSuppliers($select=Id,SupplierId,Code;$filter=Code eq '2'),` +
            `StyleBom($select=Id;$filter=IsMain eq 1;$expand=BOMLine($select=Id,Quantity,CurrencyId,PurchasePrice,Placement2))` +
            `&$select=StyleId,StyleCode,BrandId,SeasonId,ProductSubSubCategoryId,UserDefinedField5Id,RetailPrice,NumericValue2,DeliveryIdList`;

        this.widgetContext.executeIonApiAsync({
            method: 'GET',
            url,
            cache: false
        } as any).subscribe(
            (res: any) => {
                const data = res?.data?.value?.[0];
                if (data) {
                    this.processStyleData(data);
                    if (sid) this.loadMerchSuggestions(sid); // 2. çağrı: Cost4/5/6/12
                } else {
                    this.renderError('Style verisi bulunamadı (ID: ' + sid + ')');
                }
            },
            (err: any) => {
                Log.error('[CostingCalc] OData hata: ' + JSON.stringify(err));
                this.renderError('Veri yüklenirken hata oluştu');
            }
        );
    }

    // Merch öneri alanlarını ayrı, hafif bir OData çağrısıyla çeker (Cost4/5/6/12)
    private loadMerchSuggestions(sid: number): void {
        const G_COST4      = 'c760e274-5a0e-4a2e-b522-0f7379576048';
        const G_COST4_CUR  = 'e9868bcf-9ecc-47b7-b62f-0bcb81de2a1e'; // Cost4 para birimi / AlımFiyat_USD önerisi (894=USD, 895=TRY)
        const G_COST5      = '20e5afcf-9c45-4fff-a59c-ae4445995ee9';
        const G_COST6      = 'c1ef82d0-b6b7-4c37-933a-cee70fd78974';
        const G_COST6_CUR  = '3195afda-4a8d-4a41-90a4-00bd72b65e14'; // Cost6 para birimi (896=USD, 897=TRY)
        const G_COST12     = 'fecb3018-180f-4b18-9858-95bc91d49dbc';
        const G_COST12_CUR = 'd8e8a07d-e001-48df-b0e1-a0f63c9b22d7'; // Cost12 para birimi (927=USD, 928=TRY, 929=EUR)

        const filter = [G_COST4, G_COST4_CUR, G_COST5, G_COST6, G_COST6_CUR, G_COST12, G_COST12_CUR]
            .map(id => `ExtFldId eq ${id}`).join(' or ');

        const url = `/FASHIONPLM/odata2/api/odata2/Style?` +
            `$filter=StyleId eq ${sid}` +
            `&$select=StyleId` +
            `&$expand=STYLEEXTENDEDFIELDVALUES($select=Id,ExtFldId,NumberValue,Dropdownvalues;$filter=${filter})`;

        this.widgetContext.executeIonApiAsync({
            method: 'GET',
            url,
            cache: false
        } as any).subscribe(
            (res: any) => {
                const raw = res?.data?.value?.[0];
                const ext: any[] = raw?.StyleExtendedFieldValues || raw?.STYLEEXTENDEDFIELDVALUES || [];
                if (!this.plmIds) return;

                const byGuid = (g: string) => ext.find((f: any) => f.ExtFldId?.toLowerCase() === g.toLowerCase());
                const ids = this.plmIds;

                ids.cost4Id    = byGuid(G_COST4)?.Id  || '';
                ids.cost4Value = parseFloat(byGuid(G_COST4)?.NumberValue)  || 0;
                ids.cost5Id    = byGuid(G_COST5)?.Id  || '';
                ids.cost5Value = parseFloat(byGuid(G_COST5)?.NumberValue)  || 0;
                ids.cost6Id    = byGuid(G_COST6)?.Id  || '';
                ids.cost6Value = parseFloat(byGuid(G_COST6)?.NumberValue)  || 0;
                ids.cost12Id   = byGuid(G_COST12)?.Id || '';
                ids.cost12Value= parseFloat(byGuid(G_COST12)?.NumberValue) || 0;

                // Para birimi yardımcı fonksiyonu — Dropdownvalues alanından okur
                const parseCur = (g: string, map: Record<number, string>): string => {
                    const raw = byGuid(g);
                    const dv  = raw?.Dropdownvalues ?? raw?.DropdownValues ?? raw?.NumberValue;
                    const num = parseInt(Array.isArray(dv) ? String(dv[0]) : String(dv || '0'), 10);
                    return map[num] || '';
                };

                // Cost4 (AlımFiyat_USD önerisi): 894=USD, 895=TRY
                ids.cost4Currency = parseCur(G_COST4_CUR, { 894: 'USD', 895: 'TRY' });

                // Cost6: 896=USD, 897=TRY
                ids.cost6Currency = parseCur(G_COST6_CUR, { 896: 'USD', 897: 'TRY' });

                // Cost12: 927=USD, 928=TRY, 929=EUR
                ids.cost12Currency = parseCur(G_COST12_CUR, { 927: 'USD', 928: 'TRY', 929: 'EUR' });

                // Değerler 0 da olsa render yap — debug chip her zaman görünsün
                this.render();
                Log.debug(`[CostingCalc] Merch önerileri: Cost4=${ids.cost4Value}(${ids.cost4Currency}) Cost5=${ids.cost5Value} Cost6=${ids.cost6Value}(${ids.cost6Currency}) Cost12=${ids.cost12Value}(${ids.cost12Currency})`);
            },
            (err: any) => {
                // Öneri alanları yüklenemedi — sessizce geç, ana işlev etkilenmez
                Log.error('[CostingCalc] Merch önerileri yüklenemedi: ' + JSON.stringify(err));
            }
        );
    }

    // ----------------------------------------------------------
    // GlMarketFld3 (PSF kütüphanesi) listesini yükle
    // ----------------------------------------------------------
    private loadGlMarketFld3(): void {
        this.widgetContext.executeIonApiAsync({
            method: 'GET',
            url: '/FASHIONPLM/odata2/api/odata2/GlMarketFld3?$select=Id,Name&$orderby=Name',
            cache: false
        } as any).subscribe(
            (res: any) => {
                this.glMarketFld3List = (res?.data?.value || []).map((v: any) => ({
                    Id: parseInt(v.Id, 10),
                    Name: String(v.Name)
                }));
                Log.debug(`[CostingCalc] GlMarketFld3 yüklendi: ${this.glMarketFld3List.length} kayıt`);
                this.render(); // PSF datalist'i güncelle
            },
            (err: any) => {
                Log.error('[CostingCalc] GlMarketFld3 yüklenemedi: ' + JSON.stringify(err));
            }
        );
    }

    // ----------------------------------------------------------
    // Segment veya PSF değişince Decision Table'ı yeniden hesapla
    // ----------------------------------------------------------
    private recalcDecisionTable(): void {
        if (!this.calcState) return;
        const cs = this.calcState;

        const keyFull     = `${this.markaId}-${this.altKategoriId}-${this.segmentId}-${this.lifestyleGrupId}`;
        const keyFallback = `${this.markaId}-${this.altKategoriId}-${this.segmentId}-0`;
        const dtEntry = DECISION_MAP[keyFull] || DECISION_MAP[keyFallback] || null;
        this.dtDebugKey = dtEntry ? (DECISION_MAP[keyFull] ? keyFull : keyFallback) : keyFull;

        const psf = parseFloat(this.psfStr) || 0;

        let mu = 0, kdv = 0.1, kur = 55, sarf = 1.5, segPSF = 0;
        if (dtEntry) {
            mu     = dtEntry.MU;
            kdv    = dtEntry.KDV;
            kur    = dtEntry.HesaplamaKuru;
            sarf   = dtEntry.Sarf;
            segPSF = dtEntry.SegmentPSF;
        }

        const { VRG, NAVL } = getVrgNavl(this.markaId);

        let alimTRY = 0;
        if (psf > 0 && mu > 0) {
            alimTRY = r2((psf / (1 + kdv)) / mu);
        } else if (dtEntry) {
            alimTRY = dtEntry.AlimFiyat_TRY;
        }

        const { cost2USD, alimUSD, kumasHedef } = calcFromAlimFiyatTRY(alimTRY, kur, VRG, NAVL, sarf);
        const calcMU = (psf > 0 && alimTRY > 0) ? r2(psf / (1 + kdv) / alimTRY) : mu;

        // Sistem önerisi alanlarını güncelle
        cs.sysAlimTRY  = alimTRY;
        cs.sysCost2USD = cost2USD;
        cs.sysAlimUSD  = alimUSD;
        cs.sysKumas    = kumasHedef;
        cs.mu          = mu;
        cs.kdv         = kdv;
        cs.hesaplamaKuru = kur;
        cs.sarf        = sarf;
        cs.segmentPSF  = segPSF;
        cs.vrg         = VRG;
        cs.navl        = NAVL;
        // Kullanıcı aktif giriş yapmamışsa canlı değerleri de güncelle
        if (!this.lastInputField && !this.cost3UserEntered) {
            cs.alimTRY    = alimTRY;
            cs.cost2USD   = cost2USD;
            cs.alimUSD    = alimUSD;
            cs.kumasHedef = kumasHedef;
            cs.calcMU     = calcMU;
        }

        this.render();
    }

    // ----------------------------------------------------------
    // BENCHMARK — Segment / Sezon / Tema karşılaştırması
    // Geniş sorgu: BrandId + SeasonId filtresi → tek API çağrısı
    // Sonuçlar istemci tarafında 3 gruba dönüştürülür:
    //   byKey    → Marka+AltKat+Seg+Lifestyle eşleşimi
    //   bySeason → Marka+Sezon+FreeFieldOne eşleşimi (zaten sorgu kapsıyor, FF1 filtrele)
    //   byTheme  → ThemeId eşleşimi (AltKat/Seg kısıtı yok)
    // ----------------------------------------------------------
    private loadBenchmarkData(): void {
        if (this.isBenchmarkLoading) return;
        if (!this.markaId || !this.seasonId) {
            this.showMsg('⚠ Marka veya Sezon bilgisi eksik, karşılaştırma yapılamaz', 'error');
            return;
        }

        this.isBenchmarkLoading = true;
        this.render(); // Buton "yükleniyor" görünsün

        const G_COST1 = '7409ed42-9c49-4665-b6fe-fe59b19813c5';
        const extFlt  = `ExtFldId eq ${G_COST1}`;

        // Geniş filtre: aynı Marka + Sezon, iptal olmayanlar
        const url = `/FASHIONPLM/odata2/api/odata2/Style?` +
            `$filter=BrandId eq ${this.markaId} and SeasonId eq ${this.seasonId} and (Status ne 103 and Status ne 106)` +
            `&$select=StyleId,RetailPrice,SeasonId,BrandId,ProductSubSubCategoryId,UserDefinedField5Id` +
            `&$expand=MarketField3($select=Name),` +
            `STYLECOLORWAYS($select=FreeFieldOne,ThemeId,ColorwayUserField4;$top=1;$filter=ThemeId ne 1172 or ColorwayStatus ne 4),` +
            `STYLEEXTENDEDFIELDVALUES($select=ExtFldId,NumberValue;$filter=${extFlt})`;

        this.widgetContext.executeIonApiAsync({
            method: 'GET',
            url,
            cache: false
        } as any).subscribe(
            (res: any) => {
                this.isBenchmarkLoading = false;
                const styles: any[] = res?.data?.value || [];
                Log.debug(`[CostingCalc] Benchmark: ${styles.length} ürün geldi (BrandId=${this.markaId} SeasonId=${this.seasonId})`);

                const KDV = 0.1;

                // Her style'ı ortak bir veri yapısına dönüştür
                type BItem = { styleId: number; cost1: number; psf: number; mu: number; themeId: number; lgId: number; ff1: string; altKat: number; seg: number; };
                const items: BItem[] = styles.map((s: any) => {
                    const extArr: any[] = s.StyleExtendedFieldValues || s.STYLEEXTENDEDFIELDVALUES || [];
                    const byGuid = (g: string) => extArr.find((f: any) => f.ExtFldId?.toLowerCase() === g.toLowerCase());

                    const cost1    = parseFloat(byGuid(G_COST1)?.NumberValue) || 0;
                    const psf      = parseFloat(s.MarketField3?.Name) || parseFloat(s.RetailPrice) || 0;
                    const mu       = (psf > 0 && cost1 > 0) ? psf / (1 + KDV) / cost1 : 0;
                    const colorway = (s.StyleColorways || s.STYLECOLORWAYS || [])[0] || {};

                    return {
                        styleId: s.StyleId || 0,
                        cost1,
                        psf,
                        mu,
                        themeId: colorway.ThemeId           || 0,
                        lgId:    colorway.ColorwayUserField4 || 0,
                        ff1:     colorway.FreeFieldOne       || '',
                        altKat:  s.ProductSubSubCategoryId   || 0,
                        seg:     s.UserDefinedField5Id        || 0,
                    };
                }).filter(i => i.cost1 > 0); // Cost1=0 olanları hariç tut

                // Ortalama hesaplama: mevcut ürünü HARIÇ tut, böylece
                // "Yeni Ort." = (sumOther + kullanıcının yeni değeri) / (count + 1)
                const avg = (arr: BItem[]): BenchmarkGroup => {
                    // Mevcut ürünü dışarıda bırak
                    const others = arr.filter(i => i.styleId !== this.currentStyleId);
                    const n = others.length;
                    if (n === 0) return { count: 0, avgPSF: 0, avgCost1: 0, avgMU: 0,
                                         sumOtherPSF: 0, sumOtherCost1: 0, sumOtherMU: 0 };
                    const sumPSF   = others.reduce((a, i) => a + i.psf,   0);
                    const sumCost1 = others.reduce((a, i) => a + i.cost1, 0);
                    const sumMU    = others.reduce((a, i) => a + i.mu,    0);
                    return {
                        count:         n,
                        avgPSF:        sumPSF   / n,
                        avgCost1:      sumCost1  / n,
                        avgMU:         sumMU     / n,
                        sumOtherPSF:   sumPSF,
                        sumOtherCost1: sumCost1,
                        sumOtherMU:    sumMU,
                    };
                };

                // Avg 1 — Aynı DT key: Marka+AltKat+Seg+Lifestyle
                const byKeyItems = items.filter(i =>
                    i.altKat === this.altKategoriId &&
                    i.seg    === this.segmentId     &&
                    i.lgId   === this.lifestyleGrupId
                );

                // Avg 2 — Aynı FreeFieldOne (koleksiyon): Marka+Sezon zaten filtreli, sadece FF1 eşleştir
                const bySeasonItems = this.freeFieldOne
                    ? items.filter(i => i.ff1 === this.freeFieldOne)
                    : [];

                // Avg 3 — Aynı ThemeId: Marka+Sezon içindeki tüm temalar, AltKat/Seg kısıtı yok
                const byThemeItems = this.themeId > 0
                    ? items.filter(i => i.themeId === this.themeId)
                    : [];

                this.benchmarkData = {
                    byKey:    avg(byKeyItems),
                    bySeason: avg(bySeasonItems),
                    byTheme:  avg(byThemeItems),
                };

                this.render();
            },
            (err: any) => {
                this.isBenchmarkLoading = false;
                Log.error('[CostingCalc] Benchmark hata: ' + JSON.stringify(err));
                this.showMsg('⚠ Karşılaştırma verisi yüklenemedi', 'error');
                this.render();
            }
        );
    }

    private processStyleData(data: any): void {
        this.styleCode = data.StyleCode || '';
        this.markaId = data.BrandId || 0;
        this.altKategoriId = data.ProductSubSubCategoryId || 0;
        this.segmentId = data.UserDefinedField5Id || 0;
        this.seasonId = data.SeasonId || 0;
        const firstColorway = (data.StyleColorways || data.STYLECOLORWAYS || [])[0] || {};
        this.lifestyleGrupId = firstColorway.ColorwayUserField4 || 0;
        this.themeId = firstColorway.ThemeId || 0;
        this.freeFieldOne = firstColorway.FreeFieldOne || '';
        this.psfStr = data.MarketField3?.Name || '';
        this.marketField3Id = data.MarketField3?.Id || 0;
        this.deliveryIdList = data.DeliveryIdList || '';
        this.quantity = parseFloat(data.NumericValue2) || 0;
        // Benchmark sıfırla — yeni style yüklenince eski karşılaştırma verisi geçersiz
        this.benchmarkData = null;
        // Orijinal değerleri kaydet (dirty tracking)
        this.originalSegmentId     = this.segmentId;
        this.originalMarketField3Id = this.marketField3Id;
        this.originalDeliveryIdList = this.deliveryIdList;
        this.styleFieldsChanged = false;
        // PSF listesi henüz yüklenmediyse çek
        if (this.glMarketFld3List.length === 0) this.loadGlMarketFld3();

        const extFields: any[] = data.StyleExtendedFieldValues || [];

        // GUID-based lookup — sıra bağımsız, eklenen yeni GUID sayısından etkilenmez
        const extByGuid = (guid: string) =>
            extFields.find((f: any) =>
                (f.ExtFldId || '').toLowerCase() === guid.toLowerCase()
            );

        // Name-based lookup — gerektiğinde ek alanlar için
        // const extByName = (name: string) => extFields.find((f: any) =>
        //     (f.STYLEEXTENDEDFIELDS?.Name || f.StyleExtendedFields?.Name) === name);

        const costing = (data.StyleCosting || [])[0] || {};
        const bom = (data.StyleBom || data.StyleBOM || [])[0] || {};
        const supplier = (data.StyleSuppliers || [])[0] || {};

        // ---------------------------------------------------------------
        // Doğrulanmış GUID → Alan eşleştirmesi (PLM şemasından alındı)
        // ---------------------------------------------------------------
        const G_COST3    = '87a09361-310b-47ea-b87f-375ef843a5ee'; // Cost3 — Kumaş Birim Fiyatı
        const G_COST10   = '82b0ad4a-0ecc-46c9-8b77-480047602832'; // Cost10 — HesaplamaKuru
        const G_ALIM_USD = 'daa197bf-717f-4374-9b0c-5a19b8cb2f3a'; // AlımFiyatı_USD
        const G_KUMAS    = '45247062-689a-48ca-a4e3-79324c8cbab3'; // KumasHedefMaliyet
        const G_COST2    = 'fe0a5d4a-7a34-475a-a777-7a700c1576e4'; // Cost2
        const G_CUR4     = '34d5d024-517c-4428-8714-8332124df4a8'; // Cur4 (Id only)
        const G_CUR1     = 'f7728226-132d-4f1d-97ac-a4d2ec9841b2'; // Cur1 (Id only)
        const G_ALIM_TRY = '79cb5b20-3028-44d4-a85e-ed18c00af3c8'; // AlımFiyatı_TRY
        const G_COST1    = '7409ed42-9c49-4665-b6fe-fe59b19813c5'; // Cost1
        // Merch önerileri (Cost4/5/6/12) → loadMerchSuggestions() ile ayrı çekiliyor

        // Debug — her alanın GUID → Name → Value üçlüsünü logla
        Log.debug('[CostingCalc] ExtFields: ' + extFields.map((f: any) =>
            `${f.ExtFldId}=${f.STYLEEXTENDEDFIELDS?.Name || f.StyleExtendedFields?.Name}:${f.NumberValue ?? f.CheckBoxValue}`
        ).join(' | '));

        const cost3Val = parseFloat(extByGuid(G_COST3)?.NumberValue) || 0;
        Log.debug(`[CostingCalc] Cost3 GUID bulundu: ${extByGuid(G_COST3)?.Id || 'YOK'} | Mevcut değer: ${cost3Val}`);

        this.plmIds = {
            cost10Id:      extByGuid(G_COST10)?.Id   || '',  // HesaplamaKuru
            extFiyatUsdId: extByGuid(G_ALIM_USD)?.Id || '',  // AlımFiyatı_USD
            extKumasId:    extByGuid(G_KUMAS)?.Id    || '',  // KumasHedefMaliyet
            cost2Id:       extByGuid(G_COST2)?.Id    || '',  // Cost2
            cur4Id:        extByGuid(G_CUR4)?.Id     || '',  // Cur4 (Id only)
            cur1Id:        extByGuid(G_CUR1)?.Id     || '',  // Cur1 (Id only)
            extFiyatTrId:  extByGuid(G_ALIM_TRY)?.Id || '',  // AlımFiyatı_TRY
            cost1Id:       extByGuid(G_COST1)?.Id    || '',  // Cost1
            cost1Value:    parseFloat(extByGuid(G_COST1)?.NumberValue)    || 0,
            cost3Id:       extByGuid(G_COST3)?.Id    || '',  // Cost3 (kumaş birim fiyatı)
            // Merch önerileri — loadMerchSuggestions() tarafından doldurulacak (sıfır başlangıç)
            cost4Id: '', cost4Value: 0,
            cost4Currency: '',
            cost5Id: '', cost5Value: 0,
            cost6Id: '', cost6Value: 0, cost6Currency: '',
            cost12Id: '', cost12Value: 0, cost12Currency: '',
            // Mevcut PLM değerleri (widget açıldığındaki orijinal değerler)
            currentAlimTRY:       parseFloat(extByGuid(G_ALIM_TRY)?.NumberValue) || 0,
            currentCost2:         parseFloat(extByGuid(G_COST2)?.NumberValue)    || 0,
            currentAlimUSD:       parseFloat(extByGuid(G_ALIM_USD)?.NumberValue) || 0,
            currentHesaplamaKuru: parseFloat(extByGuid(G_COST10)?.NumberValue)   || 0,
            currentKumas:         parseFloat(extByGuid(G_KUMAS)?.NumberValue)    || 0,
            styleCostingId: costing.Id || 0,
            bomId: bom.Id || 0,
            supplierId: supplier.SupplierId || 0,
            styleSupplierId: supplier.Id || 0,
            styleCostSuppliers: costing.StyleCostSuppliers || []
        };

        // Decision table lookup – tam key, sonra lifestyleGrupId olmadan fallback
        const keyFull = `${this.markaId}-${this.altKategoriId}-${this.segmentId}-${this.lifestyleGrupId}`;
        const keyFallback = `${this.markaId}-${this.altKategoriId}-${this.segmentId}-0`;
        const dtEntry = DECISION_MAP[keyFull] || DECISION_MAP[keyFallback] || null;
        this.dtDebugKey = dtEntry ? (DECISION_MAP[keyFull] ? keyFull : keyFallback) : keyFull;

        const psf = parseFloat(this.psfStr) || 0;
        const cost1 = this.plmIds.cost1Value;

        let mu = 0, kdv = 0.1, kur = 55, sarf = 1.5, segPSF = 0;
        if (dtEntry) {
            mu = dtEntry.MU;
            kdv = dtEntry.KDV;
            kur = dtEntry.HesaplamaKuru;
            sarf = dtEntry.Sarf;
            segPSF = dtEntry.SegmentPSF;
        }

        const { VRG, NAVL } = getVrgNavl(this.markaId);

        // AlimFiyat_TRY sistem önerisi HER ZAMAN Decision Table / PSF'den gelir
        // (PLM'deki Cost1 değerine bakılmaz – o sadece referans için tutulur)
        let alimTRY = 0;
        if (psf > 0 && mu > 0) {
            alimTRY = r2((psf / (1 + kdv)) / mu);
        } else if (dtEntry) {
            alimTRY = dtEntry.AlimFiyat_TRY;
        }

        const { cost2USD, alimUSD, kumasHedef } = calcFromAlimFiyatTRY(alimTRY, kur, VRG, NAVL, sarf);

        // Markup = PSF / (1+KDV) / AlimFiyat_TRY
        const calcMU = (psf > 0 && alimTRY > 0) ? r2(psf / (1 + kdv) / alimTRY) : mu;

        this.calcState = {
            sysAlimTRY: alimTRY,
            sysCost2USD: cost2USD,
            sysAlimUSD: alimUSD,
            sysKumas: kumasHedef,
            alimTRY,
            cost2USD,
            alimUSD,
            kumasHedef,
            calcMU,
            hesaplamaKuru: kur,
            mu,
            kdv,
            sarf,
            segmentPSF: segPSF,
            vrg: VRG,
            navl: NAVL
        };

        // -------------------------------------------------------
        // PLM'de kayıtlı değer varsa çalışma state'ini onunla
        // başlat — kullanıcı tekrar girmek zorunda kalmasın.
        // sys* alanları hep Decision Table'dan kalır (öneri kutusu).
        // -------------------------------------------------------
        const existingAlimTRY = this.plmIds.currentAlimTRY;
        if (existingAlimTRY > 0) {
            const { cost2USD: exC2, alimUSD: exUSD, kumasHedef: exKumas } =
                calcFromAlimFiyatTRY(existingAlimTRY, kur, VRG, NAVL, sarf);
            this.calcState.alimTRY    = existingAlimTRY;
            this.calcState.cost2USD   = exC2;
            this.calcState.alimUSD    = exUSD;
            this.calcState.kumasHedef = exKumas;
            this.calcState.calcMU     = (psf > 0 && existingAlimTRY > 0)
                ? r2(psf / (1 + kdv) / existingAlimTRY) : calcMU;
            Log.debug(`[CostingCalc] Mevcut PLM değerleri yüklendi → AlimTRY:${existingAlimTRY} Cost2:${exC2} AlimUSD:${exUSD}`);
        }

        // ----------------------------------------------------------------
        // ÜRETİM VERİSİ — StyleCostElements + BOM fabric line (Placement2='99')
        // ----------------------------------------------------------------
        const costingRecord = (data.StyleCosting || [])[0] || {};
        const costElements: any[] = costingRecord.StyleCostElements || [];
        const costSuppliers: any[] = costingRecord.StyleCostSuppliers || [];

        // Birden fazla supplier olabilir; Code='2' = Hedef Maliyet'i bul, yoksa ilkini al
        const targetCostSupplier = costSuppliers.find(
            (s: any) => (s.STYLESUPPLIER?.Code === '2') || (s.StyleSupplier?.Code === '2')
        ) || costSuppliers[0];
        const targetCostSupplierId: number = targetCostSupplier?.Id || 0;

        // Code'a göre elementi bul, doğru supplier'ın değerini oku
        const getElVal = (code: string): number => {
            const el = costElements.find((e: any) => e.Code === code);
            if (!el) return 0;
            const supplierVals: any[] = el.StyleCostingSupplierVals || [];
            const val = targetCostSupplierId > 0
                ? supplierVals.find((v: any) => v.StyleCostingSupplierId === targetCostSupplierId)
                : supplierVals[0];
            return parseFloat(val?.Value) || 0;
        };

        // AKMS cost elementini bul (formülünü ve değerini al)
        const akmsEl = costElements.find((e: any) => e.Code === 'AKMS');
        const akmsFormula: string = akmsEl?.Formula || '';

        const akms  = getElVal('AKMS');
        const kprc  = getElVal('KPRC');
        const kkur  = getElVal('KKUR');   // kumaşçının kuru — 0 ise 0 kullan
        const ksarf = getElVal('KSARF');  // sarfiyat

        Log.debug(`[CostingCalc] AKMS=${akms} | Formula="${akmsFormula}" | KPRC=${kprc} | KKUR=${kkur} | KSARF=${ksarf}`);

        this.productionData = {
            mcost: getElVal('MCOST'),
            akms,
            akmsFormula,
            kprc,
            kkur,
            ksarf,
            aast:  getElVal('AAST'),
            agarn: getElVal('AGARN'),
            aisl:  getElVal('AISL'),
            akem:  getElVal('AKEM'),
            atrm:  getElVal('ATRM'),
            adgr:  getElVal('ADGR'),
            aisc:  getElVal('AISC')
        };

        this.cost3USD = 0;
        this.cost3UserEntered = false;
        // PLM'deki mevcut Cost3 değerini sakla — kullanıcı dokunmamışsa KHDF için bu kullanılır
        this.plmCost3 = parseFloat(extByGuid(G_COST3)?.NumberValue) || 0;
        this.currencyMode = 'USD';
        this.lastInputField = '';
        this.render();
    }

    // ----------------------------------------------------------
    // RENDER
    // ----------------------------------------------------------
    private render(): void {
        if (!this.calcState || !this.plmIds) return;
        const cs = this.calcState;
        const ids = this.plmIds;

        const cost2Display = this.currencyMode === 'USD' ? cs.cost2USD : cs.alimTRY;
        const cost2Placeholder = this.currencyMode === 'USD'
            ? `Örn: ${cs.sysCost2USD.toFixed(2)}`
            : `Örn: ${cs.sysAlimTRY.toFixed(0)}`;

        const valid = this.markaId > 0 && this.altKategoriId > 0
            && this.segmentId > 0 && this.lifestyleGrupId > 0;

        // Mevcut PLM değerleri satırı (sıfırsa '—' göster)
        const fmtV = (v: number, dec: number = 2) => v > 0 ? v.toFixed(dec) : '—';
        const plmChip = (label: string, value: string, unit: string) =>
            `<div style="font-size:11px;color:#555;">
               <span style="display:block;font-size:10px;opacity:0.7;">${label}</span>
               <strong>${value} <span style="font-size:10px;font-weight:400;color:#888;">${unit}</span></strong>
             </div>`;

        // Header: PLM'de kayıtlı (işlenmiş) değerler
        const psf = parseFloat(this.psfStr) || 0;
        const storedAlimTRY = ids.currentAlimTRY;
        // Kayıtlı MU = PSF / (1+KDV) / kayıtlı AlimFiyat_TRY
        const storedMU = (psf > 0 && storedAlimTRY > 0)
            ? psf / (1 + cs.kdv) / storedAlimTRY
            : 0;

        // ── Tedarik Kanalı modu ────────────────────────────────────────
        // deliveryIdList = "1"→Local, "2"→Production, "4"→Overseas, "" veya çoklu→hepsini göster
        const _deliveryIds = (this.deliveryIdList || '').split(',').map((s: string) => s.trim()).filter(Boolean);
        const isLocalOnly      = _deliveryIds.length === 1 && _deliveryIds[0] === '1';
        const isOverseasOnly   = _deliveryIds.length === 1 && _deliveryIds[0] === '4';
        const isProductionOnly = _deliveryIds.length === 1 && _deliveryIds[0] === '2';

        // Görünürlük kuralları (kayıt mantığı değişmez)
        const showCost1    = !isProductionOnly;                       // Local / Overseas / Çoklu
        const showCost2    = !isOverseasOnly && !isProductionOnly;    // Local / Çoklu
        const showAlimUSD  = !isLocalOnly    && !isProductionOnly;    // Overseas / Çoklu
        // Cost3: Yalnızca Production modunda VEYA mod seçilmemiş/çoklu ise pd varsa göster
        // Local ve Overseas modunda Cost3 gizlenir
        const showCost3Section = isProductionOnly || (!isLocalOnly && !isOverseasOnly && this.productionData !== null);

        // Mod etiketi
        const modeLabel = isLocalOnly ? '🏠 Local' : isOverseasOnly ? '🌍 Overseas' : isProductionOnly ? '🏭 Production' : '';

        // Cost3 / Üretim hesaplama (render anında)
        // Yöntem: AKMS formülünde KPRC → KHDF (Cost3) ile hesapla, delta = newAKMS - currentAKMS
        const pd = this.productionData;
        const cost3Active = this.cost3USD > 0 && pd !== null;
        let prodDelta = 0, estimatedMCOST = 0;
        if (cost3Active && pd) {
            const newAKMS = evaluateCostFormula(pd.akmsFormula, {
                KPRC:  this.cost3USD,   // KPRC → kullanıcının girdiği yeni kumaş fiyatı (KHDF)
                KHDF:  this.cost3USD,   // bazı formüller doğrudan KHDF kullanabilir
                KKUR:  pd.kkur,         // kur değişmez
                KSARF: pd.ksarf         // sarfiyat değişmez
            });
            prodDelta     = newAKMS - pd.akms;
            estimatedMCOST = pd.mcost + prodDelta;
            Log.debug(`[CostingCalc] KHDF=${this.cost3USD} → newAKMS=${newAKMS.toFixed(2)} | delta=${prodDelta.toFixed(2)} | estMCOST=${estimatedMCOST.toFixed(2)}`);
        }

        // ── Eski mavi tema renkleri ─────────────────────────────────
        // Merch öneri chip'i — label satırının sağına eklenir, kompakt
        const suggestChip = (id: string, label: string, val: number, unit = 'USD') =>
            val > 0
            ? `<button id="${id}" title="Tıkla: ${val.toFixed(2)} ${unit} değerini uygula"
                 style="white-space:nowrap;font-size:10px;padding:3px 9px;border-radius:10px;cursor:pointer;
                        background:#e8f5e9;border:1px solid #a5d6a7;color:#2e7d32;font-weight:600;margin-left:6px;">
                 💡 ${label}: ${val.toFixed(2)} ${unit}
               </button>`
            : '';

        const html = `
<div style="font-family:'Source Sans Pro',Arial,sans-serif;padding:10px;background:#f5f6fa;min-height:200px;box-sizing:border-box;">

  <!-- HEADER -->
  <div style="background:linear-gradient(135deg,#1565c0,#1976d2);color:white;padding:10px 12px;border-radius:8px;margin-bottom:10px;">
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <div style="font-size:14px;font-weight:700;letter-spacing:0.3px;">${this.styleCode || 'Style Yükleniyor...'}</div>
      <div style="display:flex;gap:6px;align-items:center;">
        <button id="btn-refresh" title="Yenile" style="background:rgba(255,255,255,0.2);border:1px solid rgba(255,255,255,0.4);color:white;border-radius:5px;padding:5px 10px;cursor:pointer;font-size:12px;">🔄</button>
        <button id="btn-save"
          style="background:${valid ? 'rgba(46,125,50,0.9)' : 'rgba(120,120,120,0.6)'};border:1px solid rgba(255,255,255,0.3);
                 color:white;border-radius:5px;padding:5px 12px;cursor:${valid ? 'pointer' : 'not-allowed'};
                 font-size:12px;font-weight:700;">
          💾 Kaydet
        </button>
      </div>
    </div>
    <div style="display:flex;gap:18px;margin-top:6px;flex-wrap:wrap;">
      ${this.kpi('PSF', this.psfStr || '—', '')}
      ${this.kpi('Hedef ÜY Maliyeti', storedAlimTRY > 0 ? storedAlimTRY.toFixed(2) : '—', 'TRY')}
      ${this.kpi('MarkUp', storedMU > 0 ? storedMU.toFixed(2) + '×' : '—', '')}
      ${this.kpi('Miktar', this.quantity > 0 ? String(this.quantity) : '—', '')}
    </div>
    ${!valid ? '<div style="margin-top:5px;background:rgba(239,83,80,0.85);padding:2px 8px;border-radius:8px;font-size:10px;display:inline-block;">⚠ Zorunlu alan eksik</div>' : ''}
  </div>

  <!-- STYLE BİLGİLERİ — Düzenlenebilir -->
  <div style="background:white;border:1px solid #e0e0e0;border-radius:8px;padding:10px 12px;margin-bottom:10px;">
    <div style="font-size:10px;font-weight:700;color:#555;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.5px;">
      ✏ Style Bilgileri${this.styleFieldsChanged ? ' <span style="color:#e65100;font-weight:400;text-transform:none;">● değişiklik var</span>' : ''}
    </div>
    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:8px;align-items:flex-end;">
      <!-- Segment -->
      <div style="min-width:110px;">
        <label style="font-size:10px;color:#888;display:block;margin-bottom:3px;">Segment</label>
        <select id="sel-segment" style="width:100%;padding:5px 7px;border:1px solid #bdbdbd;border-radius:5px;font-size:12px;background:white;cursor:pointer;">
          <option value="0" ${this.segmentId === 0 ? 'selected' : ''}>— Seçin —</option>
          ${[1,2,3,4,5].map(s => `<option value="${s}" ${this.segmentId === s ? 'selected' : ''}>Segment ${s}</option>`).join('')}
        </select>
      </div>
      <!-- PSF — Custom autocomplete (datalist Ming.le'da çalışmaz) -->
      <div style="flex:1;min-width:160px;position:relative;">
        <label style="font-size:10px;color:#888;display:block;margin-bottom:3px;">
          PSF${this.glMarketFld3List.length === 0 ? ' <span style="color:#bbb;">(yükleniyor...)</span>' : ` <span style="color:#bbb;">(${this.glMarketFld3List.length} seçenek)</span>`}
        </label>
        <div style="display:flex;gap:4px;">
          <input type="text" id="inp-psf-search" value="${this.psfStr}"
            placeholder="${this.glMarketFld3List.length === 0 ? 'Yükleniyor...' : 'Ara veya değer yaz...'}"
            autocomplete="off"
            style="flex:1;padding:5px 7px;border:1px solid #bdbdbd;border-radius:5px;font-size:12px;box-sizing:border-box;" />
        </div>
        <!-- Dropdown listesi (JS ile gösterilir/gizlenir) -->
        <div id="psf-dropdown"
          style="display:none;position:absolute;top:100%;left:0;right:0;z-index:9999;
                 background:white;border:1px solid #90caf9;border-radius:4px;
                 max-height:180px;overflow-y:auto;box-shadow:0 4px 12px rgba(0,0,0,0.15);margin-top:2px;">
        </div>
      </div>
    </div>
    <!-- Tedarik Kanalı — Custom toggle butonları (native checkbox Ming.le'da tıklanamaz) -->
    <div>
      <label style="font-size:10px;color:#888;display:block;margin-bottom:5px;">Tedarik Kanalı</label>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${[{v:'1',l:'Local'},{v:'2',l:'Production'},{v:'4',l:'Overseas'}].map(opt => {
            const checked = (this.deliveryIdList || '').split(',').map((s: string) => s.trim()).includes(opt.v);
            return `<div class="del-toggle" data-value="${opt.v}" data-checked="${checked}"
              style="display:flex;align-items:center;gap:5px;cursor:pointer;padding:4px 10px;
                     border-radius:5px;border:1px solid ${checked ? '#1565c0' : '#bdbdbd'};
                     background:${checked ? '#e3f2fd' : '#fafafa'};user-select:none;">
              <span style="width:14px;height:14px;border:2px solid ${checked ? '#1565c0' : '#9e9e9e'};
                           border-radius:3px;display:inline-flex;align-items:center;justify-content:center;
                           background:${checked ? '#1565c0' : 'white'};flex-shrink:0;">
                ${checked ? '<span style="color:white;font-size:9px;font-weight:700;line-height:1;">✓</span>' : ''}
              </span>
              <span style="font-size:12px;color:${checked ? '#1565c0' : '#555'};font-weight:${checked ? '600' : '400'};">${opt.l}</span>
            </div>`;
        }).join('')}
      </div>
    </div>
  </div>

  <!-- SİSTEM ÖNERİSİ -->
  <div style="background:#e8f5e9;border:1px solid #a5d6a7;border-radius:6px;padding:8px 10px;margin-bottom:10px;">
    <div style="font-size:10px;font-weight:700;color:#2e7d32;margin-bottom:5px;text-transform:uppercase;letter-spacing:0.5px;">
      📊 Sistem Önerisi (PSF / Decision Table)
      <span style="font-weight:400;color:#888;margin-left:8px;text-transform:none;">key: ${this.dtDebugKey || '—'}</span>
    </div>
    ${cs.sysAlimTRY === 0 ? `<div style="font-size:10px;color:#c62828;margin-bottom:5px;">⚠ Eşleşen kayıt bulunamadı (Brand:${this.markaId} / AltKat:${this.altKategoriId} / Seg:${this.segmentId} / LG:${this.lifestyleGrupId})</div>` : ''}
    <div style="display:flex;gap:16px;flex-wrap:wrap;">
      ${this.sysChip('Hedef ÜY Maliyeti', cs.sysAlimTRY, 'TRY')}
      ${this.sysChip('Yurtiçi FOB', cs.sysCost2USD, 'USD')}
      ${this.sysChip('Yurtdışı FOB', cs.sysAlimUSD, 'USD')}
      ${this.sysChip('Kumaş Hedef Maliyet', cs.sysKumas, 'USD')}
      ${this.sysChipMU('MarkUp (öneri)', cs.mu)}
    </div>
  </div>

  <!-- INPUT ALANLARI -->
  <div style="background:white;border:1px solid #e0e0e0;border-radius:8px;padding:12px;margin-bottom:10px;">

    ${modeLabel ? `<div style="font-size:10px;font-weight:700;color:#1565c0;margin-bottom:10px;letter-spacing:0.3px;">${modeLabel} modu</div>` : ''}

    ${showCost1 ? `
    <!-- Cost1 / AlimFiyat TRY -->
    <div style="margin-bottom:10px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">
        <label id="lbl-alimtry" style="font-size:11px;font-weight:600;color:#555;">
          Hedef ÜY Maliyeti${cost3Active ? ' <span style="font-size:10px;color:#e65100;font-weight:400;">(Kumaş fiyatından hesaplandı)</span>' : ''}
        </label>
        ${suggestChip('btn-suggest-cost1', 'Hedef Merch Maliyet', ids.cost5Value, 'TRY')}
      </div>
      <input type="number" id="inp-alimtry"
        placeholder="${cs.sysAlimTRY.toFixed(0)}"
        ${cost3Active ? `value="${cs.alimTRY.toFixed(2)}" readonly` : (cs.alimTRY > 0 ? `value="${cs.alimTRY.toFixed(2)}"` : '')}
        style="width:100%;padding:7px 10px;border:1px solid ${cost3Active ? '#ffcc80' : '#bdbdbd'};border-radius:5px;font-size:13px;outline:none;background:${cost3Active ? '#fff8f0' : 'white'};box-sizing:border-box;" />
    </div>
    ` : ''}

    ${showCost2 ? `
    <!-- Cost2 + Para Birimi -->
    <div style="margin-bottom:10px;">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">
        <label style="font-size:11px;font-weight:600;color:#555;">Yurtiçi FOB</label>
        ${suggestChip('btn-suggest-cost2', 'Merch Yurtiçi FOB', ids.cost6Value, ids.cost6Currency || 'USD')}
      </div>
      <div style="display:flex;gap:6px;align-items:center;">
        <input type="number" id="inp-cost2"
          placeholder="${cost2Placeholder}"
          ${cost3Active ? `value="${cs.cost2USD.toFixed(2)}" readonly` : (cs.cost2USD > 0 ? `value="${(this.currencyMode === 'USD' ? cs.cost2USD : cs.alimTRY).toFixed(2)}"` : '')}
          style="flex:1;padding:7px 10px;border:1px solid ${cost3Active ? '#ffcc80' : '#bdbdbd'};border-radius:5px;font-size:13px;outline:none;background:${cost3Active ? '#fff8f0' : 'white'};" />
        <div style="display:flex;border:1px solid #bdbdbd;border-radius:5px;overflow:hidden;font-size:12px;font-weight:700;">
          <button id="btn-usd" style="padding:7px 10px;border:none;cursor:pointer;background:${this.currencyMode === 'USD' ? '#1565c0' : '#f5f5f5'};color:${this.currencyMode === 'USD' ? 'white' : '#555'};">USD</button>
          <button id="btn-try" style="padding:7px 10px;border:none;cursor:pointer;background:${this.currencyMode === 'TRY' ? '#1565c0' : '#f5f5f5'};color:${this.currencyMode === 'TRY' ? 'white' : '#555'};">TRY</button>
        </div>
      </div>
      <div style="font-size:10px;color:#888;margin-top:3px;">
        ${this.currencyMode === 'USD'
            ? `TRY karşılığı: <strong>${cs.alimTRY > 0 ? cs.alimTRY.toFixed(2) : '—'}</strong>`
            : `USD karşılığı: <strong>${cs.cost2USD > 0 ? cs.cost2USD.toFixed(2) : '—'}</strong>`}
      </div>
    </div>
    ` : ''}

    ${showAlimUSD ? `
    <!-- AlimFiyat USD -->
    <div style="margin-bottom:${showCost3Section ? '10px' : '0'};">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">
        <label style="font-size:11px;font-weight:600;color:#555;">Yurtdışı FOB</label>
        ${suggestChip('btn-suggest-alimusd', 'Merch Yurtdışı FOB', ids.cost4Value, ids.cost4Currency || 'USD')}
      </div>
      <input type="number" id="inp-alimusd"
        placeholder="${cs.sysAlimUSD.toFixed(2)}"
        ${cost3Active ? `value="${cs.alimUSD.toFixed(2)}" readonly` : (cs.alimUSD > 0 ? `value="${cs.alimUSD.toFixed(2)}"` : '')}
        style="width:100%;padding:7px 10px;border:1px solid ${cost3Active ? '#ffcc80' : '#bdbdbd'};border-radius:5px;font-size:13px;outline:none;background:${cost3Active ? '#fff8f0' : 'white'};box-sizing:border-box;" />
    </div>
    ` : ''}

    ${showCost3Section ? `
    <!-- COST3 — Üretim Kumaş Birim Fiyatı -->
    <div style="border-top:${isProductionOnly ? 'none' : '1px dashed #ffe0b2'};${isProductionOnly ? '' : 'margin-top:10px;padding-top:10px;'}">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:4px;">
        <label style="font-size:11px;font-weight:600;color:#e65100;">
          🧵 Kumaş Hedef Fiyatı${ids.cost12Currency ? ` (${ids.cost12Currency})` : ''}
          ${pd ? `<span style="font-size:10px;font-weight:400;color:#888;margin-left:6px;">MCOST: ${pd.mcost.toFixed(0)} TRY</span>` : ''}
        </label>
        ${suggestChip('btn-suggest-cost3', 'Merch Kumaş Fiyatı', ids.cost12Value, ids.cost12Currency || 'USD')}
      </div>
      <input type="number" id="inp-cost3" value="${cost3Active ? this.cost3USD : ''}"
        placeholder="Üretim kumaş birim fiyatı${ids.cost12Currency ? ` (${ids.cost12Currency})` : ''}..."
        style="width:100%;padding:7px 10px;border:2px solid ${cost3Active ? '#e65100' : '#ffcc80'};border-radius:5px;font-size:13px;outline:none;background:${cost3Active ? '#fff8f0' : 'white'};box-sizing:border-box;" />
      <div id="cost3-delta-info">
      ${cost3Active && pd ? `
      <div style="margin-top:6px;display:flex;align-items:center;gap:8px;font-size:11px;flex-wrap:wrap;">
        <span style="color:#888;">MCOST: ${pd.mcost.toFixed(0)} →</span>
        <strong style="color:${prodDelta <= 0 ? '#2e7d32' : '#c62828'};">${estimatedMCOST.toFixed(0)} TRY</strong>
        <span style="background:${prodDelta <= 0 ? '#2e7d32' : '#c62828'};color:white;padding:1px 8px;border-radius:8px;">${prodDelta >= 0 ? '+' : ''}${prodDelta.toFixed(0)} TRY</span>
      </div>` : `<div style="font-size:10px;color:#888;margin-top:3px;">Yeni kumaş fiyatı girildiğinde AlımFiyat TRY otomatik hesaplanır</div>`}
      </div>

      ${isProductionOnly && pd ? `
      <!-- Üretim Maliyet Kalemleri — Salt Okunur -->
      <div style="margin-top:12px;border-top:1px solid #ffe0b2;padding-top:10px;">
        <div style="font-size:10px;font-weight:700;color:#e65100;margin-bottom:7px;text-transform:uppercase;letter-spacing:0.4px;">
          📋 Maliyet Kalemleri (Costing'den)
        </div>

        <!-- Kumaş parametreleri -->
        <div style="font-size:9px;color:#999;margin-bottom:4px;font-weight:600;text-transform:uppercase;letter-spacing:0.3px;">Kumaş</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:8px;">
          ${[
            {code:'KPRC', label:'Kumaşçı Birim Fiyatı', val:pd.kprc, dec:2},
            {code:'KKUR', label:'Kumaşçı Kuru',         val:pd.kkur, dec:2, zeroLabel:'0 (girilmemiş)'},
            {code:'KSARF',label:'Sarfiyat',              val:pd.ksarf,dec:3},
            {code:'AKMS', label:'Kumaş Maliyeti (TRY)',  val:pd.akms, dec:2}
          ].map(r => `
          <div style="background:#fff8f0;border:1px solid #ffe0b2;border-radius:5px;padding:5px 8px;">
            <div style="font-size:9px;color:#888;margin-bottom:1px;">${r.code} — ${r.label}</div>
            <div style="font-size:12px;font-weight:700;color:#333;">
              ${r.val > 0 ? r.val.toFixed(r.dec) : ((r as any).zeroLabel || '—')}
            </div>
          </div>`).join('')}
        </div>

        <!-- Diğer maliyet kalemleri -->
        <div style="font-size:9px;color:#999;margin-bottom:4px;font-weight:600;text-transform:uppercase;letter-spacing:0.3px;">Diğer Kalemler</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:5px;margin-bottom:8px;">
          ${[
            {code:'AAST', label:'Astar Maliyeti',    val:pd.aast},
            {code:'AGARN',label:'Garni Maliyeti',    val:pd.agarn},
            {code:'AISL', label:'İşleme Maliyeti',   val:pd.aisl},
            {code:'AKEM', label:'Kemer Maliyeti',    val:pd.akem},
            {code:'ATRM', label:'Trim Maliyeti',     val:pd.atrm},
            {code:'ADGR', label:'Diğer Maliyetler',  val:pd.adgr},
            {code:'AISC', label:'İşçilik Maliyeti',  val:pd.aisc}
          ].map(r => `
          <div style="background:#fafafa;border:1px solid #e0e0e0;border-radius:5px;padding:5px 8px;">
            <div style="font-size:9px;color:#888;margin-bottom:1px;">${r.code} — ${r.label}</div>
            <div style="font-size:12px;font-weight:700;color:#333;">${r.val > 0 ? r.val.toFixed(2) : '—'}</div>
          </div>`).join('')}
        </div>

        <!-- Toplam -->
        <div style="background:#fff3e0;border:1px solid #ffcc80;border-radius:5px;padding:7px 10px;">
          <div style="font-size:9px;color:#888;margin-bottom:2px;">MCOST — Toplam Malzeme Maliyeti</div>
          <div style="font-size:15px;font-weight:700;color:#e65100;">${pd.mcost > 0 ? pd.mcost.toFixed(2) + ' TRY' : '—'}</div>
        </div>
      </div>
      ` : ''}
    </div>
    ` : ''}

    <!-- CANLI HESAPLANAN DEĞERLER -->
    <div style="background:#f3f4f8;border-radius:6px;padding:8px 10px;border-left:3px solid #1565c0;margin-top:10px;">
      <div style="font-size:10px;font-weight:700;color:#1565c0;margin-bottom:6px;text-transform:uppercase;letter-spacing:0.5px;">📐 Hesaplanan Değerler</div>
      <div style="display:flex;flex-wrap:wrap;gap:0;border:1px solid #e0e0e0;border-radius:5px;overflow:hidden;">
        ${this.resCard('Hedef ÜY Maliyeti', cs.alimTRY, 'result-alimtry', 'TRY', '#1565c0')}
        ${this.resCard('Yurtiçi FOB', cs.cost2USD, 'result-cost2usd', 'USD', '#1565c0')}
        ${this.resCard('Yurtdışı FOB', cs.alimUSD, 'result-alimusd', 'USD', '#1565c0')}
        ${this.resCard('Kumaş Hedef Maliyet', cs.kumasHedef, 'result-kumas', 'USD', '#1565c0')}
        ${this.resCard('MarkUp', cs.calcMU, 'result-markup', '×', '#e65100')}
      </div>
    </div>
  </div>

  <!-- KARŞILAŞTIRMA PANELİ -->
  <div style="margin-top:8px;">
    <button id="btn-benchmark"
      style="width:100%;padding:7px;background:${this.isBenchmarkLoading ? '#ccc' : '#e3f2fd'};border:1px solid #90caf9;
             border-radius:6px;color:${this.isBenchmarkLoading ? '#888' : '#1565c0'};font-size:12px;font-weight:600;
             cursor:${this.isBenchmarkLoading ? 'not-allowed' : 'pointer'};">
      ${this.isBenchmarkLoading ? '⏳ Yükleniyor...' : '📊 Segment / Sezon / Tema Karşılaştırması'}
    </button>
    ${this.benchmarkData ? this.renderBenchmark() : ''}
  </div>

  <!-- MESAJ ALANI -->
  <div id="msg-area" style="font-size:12px;"></div>

</div>`;

        this.widgetContext.getElement().html(html);
        this.attachHandlers();
    }

    // KPI kutucuğu — header bar'da kullanılır
    private kpi(label: string, val: string, unit: string): string {
        return `<div>
      <div style="font-size:9px;opacity:0.7;text-transform:uppercase;letter-spacing:0.3px;">${label}</div>
      <div style="font-size:12px;font-weight:700;">${val}${unit ? ` <span style="font-size:9px;font-weight:400;opacity:0.85;">${unit}</span>` : ''}</div>
    </div>`;
    }

    private sysChip(label: string, val: number, unit: string): string {
        return `<div style="font-size:11px;color:#388e3c;">
      <span style="display:block;font-size:10px;opacity:0.8;">${label}</span>
      <strong>${val > 0 ? val.toFixed(2) : '—'} ${unit}</strong>
    </div>`;
    }

    private sysChipMU(label: string, val: number): string {
        return `<div style="font-size:11px;color:#1b5e20;background:#c8e6c9;border-radius:4px;padding:3px 8px;">
      <span style="display:block;font-size:10px;opacity:0.8;">${label}</span>
      <strong>${val > 0 ? val.toFixed(2) + '×' : '—'}</strong>
    </div>`;
    }

    private resCard(label: string, val: number, id: string, unit: string, color = '#1565c0'): string {
        const txt = unit === '×'
            ? (val > 0 ? val.toFixed(2) + '<span style="font-size:9px;font-weight:400;margin-left:1px;">×</span>' : '—')
            : (val > 0 ? val.toFixed(2) + `<span style="font-size:9px;font-weight:400;margin-left:2px;">${unit}</span>` : '—');
        return `<div style="flex:1;min-width:72px;padding:7px 10px;border-right:1px solid #e0e0e0;background:white;">
      <div style="font-size:9px;color:#888;text-transform:uppercase;letter-spacing:0.3px;margin-bottom:2px;">${label}</div>
      <strong id="${id}" style="font-size:13px;color:${color};">${txt}</strong>
    </div>`;
    }

    private renderBenchmark(): string {
        const b = this.benchmarkData;
        if (!b || !this.calcState) return '';

        const cs  = this.calcState;
        const ids = this.plmIds;
        const psf = parseFloat(this.psfStr) || 0;
        const KDV = 0.1;

        // "Bu ürün" değerleri:
        // - Kullanıcı bir alana giriş yaptıysa (lastInputField !== '') → hesaplanan calcState değeri
        // - Henüz giriş yoksa → PLM'de kayıtlı mevcut değerler (Decision Table değil, gerçek PLM)
        const userHasInput = !!this.lastInputField;
        const curCost1 = userHasInput ? cs.alimTRY : (ids?.currentAlimTRY || cs.alimTRY);
        const curMU    = (psf > 0 && curCost1 > 0) ? psf / (1 + KDV) / curCost1 : 0;

        const f0  = (n: number) => n > 0 ? n.toFixed(0) : '—';
        const f2  = (n: number) => n > 0 ? n.toFixed(2) : '—';
        const cnt = (n: number) => `<span style="font-size:10px;color:#888;margin-left:4px;">(${n} diğer)</span>`;

        // Delta badge: "Bu ürün" vs ortalama → yeşil=iyi, kırmızı=kötü
        const badge = (cur: number, ref: number, invert: boolean, label = '') => {
            if (!cur || !ref) return '';
            const d    = cur - ref;
            const pct  = (d / ref * 100);
            const good = invert ? d > 0 : d < 0;
            const sign = d > 0 ? '+' : '';
            return `<span style="font-size:9px;padding:1px 5px;border-radius:8px;margin-left:4px;
                                 background:${good ? '#c8e6c9' : '#ffcdd2'};color:${good ? '#1b5e20' : '#b71c1c'};"
                         title="${label}">${sign}${pct.toFixed(1)}%</span>`;
        };

        // "Yeni Ort." = (sumOther + curValue) / (count + 1)
        // Ortalama değişim badge: nötr renk (sadece bilgi), artış/azalış göster
        const avgChangeBadge = (newAvg: number, oldAvg: number) => {
            if (!newAvg || !oldAvg) return '';
            const d    = newAvg - oldAvg;
            const pct  = (d / oldAvg * 100);
            const sign = d > 0 ? '+' : '';
            const clr  = Math.abs(pct) < 0.5 ? '#888' : (d > 0 ? '#e65100' : '#1b5e20');
            const bg   = Math.abs(pct) < 0.5 ? '#f5f5f5' : (d > 0 ? '#fff3e0' : '#e8f5e9');
            return `<span style="font-size:9px;padding:1px 5px;border-radius:8px;margin-left:4px;
                                 background:${bg};color:${clr};"
                         title="Eski ortalama: ${oldAvg.toFixed(2)}">${sign}${pct.toFixed(1)}%</span>`;
        };

        const row = (id: string, label: string, g: BenchmarkGroup, bg: string, bdr: string) => {
            if (g.count === 0) {
                return `<div style="background:${bg};border:1px solid ${bdr};border-radius:5px;
                                    padding:6px 10px;margin-bottom:6px;font-size:10px;color:#888;">
                          ${label} — eşleşen ürün bulunamadı
                        </div>`;
            }

            // Başlangıç değerleri (render anındaki calcState'ten)
            const newAvgCost1 = curCost1 > 0 ? (g.sumOtherCost1 + curCost1) / (g.count + 1) : g.avgCost1;
            const newAvgMU    = curMU    > 0 ? (g.sumOtherMU    + curMU)    / (g.count + 1) : g.avgMU;
            const newAvgPSF   = psf      > 0 ? (g.sumOtherPSF   + psf)      / (g.count + 1) : g.avgPSF;

            return `
<div style="background:${bg};border:1px solid ${bdr};border-radius:5px;padding:8px 10px;margin-bottom:6px;">
  <div style="font-size:10px;font-weight:700;color:#1565c0;margin-bottom:6px;">${label}${cnt(g.count)}</div>
  <div style="display:grid;grid-template-columns:72px 1fr 1fr 1fr;gap:3px 6px;font-size:10px;align-items:center;">

    <!-- başlık -->
    <div></div>
    <div style="color:#888;font-weight:600;font-size:9px;text-transform:uppercase;">PSF</div>
    <div style="color:#888;font-weight:600;font-size:9px;text-transform:uppercase;">Cost1 / AlımFiyat</div>
    <div style="color:#888;font-weight:600;font-size:9px;text-transform:uppercase;">MU</div>

    <!-- Diğerleri ort. (sabit) -->
    <div style="color:#757575;font-size:9px;">Diğer ort.</div>
    <div style="color:#616161;font-weight:600;">${f0(g.avgPSF)} TRY</div>
    <div style="color:#616161;font-weight:600;">${f2(g.avgCost1)} TRY</div>
    <div style="color:#616161;font-weight:600;">${f2(g.avgMU)}×</div>

    <!-- Bu ürün (dinamik değer + badge vs diğer ort.) -->
    <div style="color:#1565c0;font-size:9px;font-weight:600;">Bu ürün</div>
    <div>${f0(psf)} TRY${badge(psf, g.avgPSF, false, 'vs diğer ort.')}</div>
    <div><span id="${id}-val-cost1" style="color:#1565c0;font-weight:600;">${f2(curCost1)} TRY</span>${badge(curCost1, g.avgCost1, false, 'vs diğer ort.')}</div>
    <div><span id="${id}-val-mu" style="color:#1565c0;font-weight:600;">${f2(curMU)}×</span>${badge(curMU, g.avgMU, true, 'vs diğer ort.')}</div>

    <!-- Yeni ort. = (sumOther + Bu ürün) / (n+1) — dinamik, değişim badge'i vs eski ort. -->
    <div style="color:#e65100;font-size:9px;font-weight:600;">Yeni ort.</div>
    <div><span id="${id}-navg-psf" style="color:#e65100;font-weight:600;">${f0(newAvgPSF)} TRY</span>${avgChangeBadge(newAvgPSF, g.avgPSF)}</div>
    <div><span id="${id}-navg-cost1" style="color:#e65100;font-weight:600;">${f2(newAvgCost1)} TRY</span><span id="${id}-navg-cost1-badge">${avgChangeBadge(newAvgCost1, g.avgCost1)}</span></div>
    <div><span id="${id}-navg-mu" style="color:#e65100;font-weight:600;">${f2(newAvgMU)}×</span><span id="${id}-navg-mu-badge">${avgChangeBadge(newAvgMU, g.avgMU)}</span></div>

  </div>
</div>`;
        };

        return `
<div style="margin-top:6px;border:1px solid #90caf9;border-radius:6px;padding:8px 10px;background:#e3f2fd;">
  <div style="font-size:10px;font-weight:700;color:#1565c0;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.4px;">
    📊 Segment / Sezon / Tema Ortalamaları
    <span style="font-weight:400;text-transform:none;color:#888;margin-left:6px;font-size:9px;">Cost1=0 ürünler hariç • "Yeni ort." bu ürünü dahil ederek hesaplanır</span>
  </div>
  ${row('bm-key',    '🔑 Aynı Segment (Marka+AltKat+Seg+Lifestyle)', b.byKey,    '#f3f4f8', '#90caf9')}
  ${row('bm-season', '📅 Aynı Sezon + Koleksiyon (FreeFieldOne)',    b.bySeason, '#fafffe', '#80cbc4')}
  ${row('bm-theme',  '🎨 Aynı Tema',                                  b.byTheme,  '#fff8f0', '#ffcc80')}
</div>`;
    }

    // ----------------------------------------------------------
    // EVENT HANDLERS
    // ----------------------------------------------------------
    private attachHandlers(): void {
        const el = this.widgetContext.getElement();

        // Yenile butonu
        el.find('#btn-refresh').on('click', () => {
            if (this.currentStyleId) {
                this.cost3USD = 0;
                this.cost3UserEntered = false;
                this.benchmarkData = null;
                this.loadStyle();
            }
        });

        // ----------------------------------------------------------------
        // Style Bilgileri — Segment / PSF / Tedarik Kanalı
        // ----------------------------------------------------------------

        // Segment seçimi
        el.find('#sel-segment').on('change', () => {
            const val = parseInt(el.find('#sel-segment').val() as string, 10);
            if (val > 0 && val !== this.segmentId) {
                this.segmentId = val;
                this.styleFieldsChanged = true;
                this.recalcDecisionTable(); // Decision Table + render
            }
        });

        // PSF — Custom autocomplete
        const psfInput  = el.find('#inp-psf-search');
        const psfDropdown = el.find('#psf-dropdown');

        const applyPsfSelection = (name: string, id: number) => {
            psfInput.val(name);
            psfDropdown.hide();
            this.marketField3Id = id;
            this.psfStr = name;
            this.styleFieldsChanged = true;
            this.lastInputField = '';
            this.recalcDecisionTable();
        };

        psfInput.on('input', () => {
            const text = (psfInput.val() as string).toLowerCase().trim();
            if (!text || this.glMarketFld3List.length === 0) { psfDropdown.hide(); return; }
            const filtered = this.glMarketFld3List
                .filter(m => m.Name.toLowerCase().includes(text))
                .slice(0, 25);
            if (filtered.length === 0) { psfDropdown.hide(); return; }
            psfDropdown.html(
                filtered.map(m =>
                    `<div class="psf-opt" data-id="${m.Id}" data-name="${m.Name}"
                       style="padding:6px 10px;cursor:pointer;font-size:12px;
                              border-bottom:1px solid #f5f5f5;color:#333;">
                       ${m.Name}
                     </div>`
                ).join('')
            );
            psfDropdown.show();
        });

        // Dropdown seçim
        psfDropdown.on('click', '.psf-opt', (e: any) => {
            const opt  = $(e.currentTarget);
            const name = opt.attr('data-name') || '';
            const id   = parseInt(opt.attr('data-id') || '0', 10);
            applyPsfSelection(name, id);
        });

        // Hover efekti
        psfDropdown.on('mouseenter', '.psf-opt', (e: any) => {
            $(e.currentTarget).css({ background: '#e3f2fd' });
        }).on('mouseleave', '.psf-opt', (e: any) => {
            $(e.currentTarget).css({ background: 'white' });
        });

        // Dışarı tıklayınca kapat
        psfInput.on('blur', () => {
            // Küçük gecikme: dropdown tıklaması önce işlensin
            setTimeout(() => {
                psfDropdown.hide();
                // Serbest sayısal giriş
                const txt = (psfInput.val() as string).trim();
                const num = parseFloat(txt);
                if (txt && !isNaN(num) && txt !== this.psfStr) {
                    this.psfStr = txt;
                    this.marketField3Id = 0;
                    this.styleFieldsChanged = true;
                    this.lastInputField = '';
                    this.recalcDecisionTable();
                }
            }, 200);
        });

        // Tedarik Kanalı — custom toggle div'leri
        el.find('.del-toggle').on('click', (e: any) => {
            const btn     = $(e.currentTarget);
            const val     = btn.attr('data-value') || '';
            const current = btn.attr('data-checked') === 'true';
            const next    = !current;

            // State güncelle
            btn.attr('data-checked', String(next));

            // Görsel güncelle
            btn.css({
                border: `1px solid ${next ? '#1565c0' : '#bdbdbd'}`,
                background: next ? '#e3f2fd' : '#fafafa'
            });
            const box = btn.find('span').first();
            box.css({
                border: `2px solid ${next ? '#1565c0' : '#9e9e9e'}`,
                background: next ? '#1565c0' : 'white'
            });
            box.html(next ? '<span style="color:white;font-size:9px;font-weight:700;line-height:1;">✓</span>' : '');
            btn.find('span').last().css({
                color: next ? '#1565c0' : '#555',
                fontWeight: next ? '600' : '400'
            });

            // deliveryIdList güncelle
            const parts = (this.deliveryIdList || '').split(',').map((s: string) => s.trim()).filter(Boolean);
            if (next && !parts.includes(val)) parts.push(val);
            else if (!next) { const i = parts.indexOf(val); if (i > -1) parts.splice(i, 1); }
            parts.sort((a, b) => parseInt(a) - parseInt(b));
            this.deliveryIdList = parts.join(',');
            this.styleFieldsChanged = true;
        });

        // Benchmark / Karşılaştırma butonu
        el.find('#btn-benchmark').on('click', () => {
            if (!this.isBenchmarkLoading) {
                if (this.benchmarkData) {
                    // İkinci tıklama: paneli kapat
                    this.benchmarkData = null;
                    this.render();
                } else {
                    this.loadBenchmarkData();
                }
            }
        });

        // ----------------------------------------------------------------
        // Merch öneri chip'leri — tıklanınca ilgili input'a değeri yaz + hesapla
        // ----------------------------------------------------------------
        const applyToInput = (inputId: string, val: number) => {
            const inp = el.find(`#${inputId}`);
            if (inp.length && !inp.prop('readonly')) {
                inp.val(val);
                inp.trigger('input');
            }
        };

        el.find('#btn-suggest-cost1').on('click', () => {
            if (this.plmIds) applyToInput('inp-alimtry', this.plmIds.cost5Value);
        });
        el.find('#btn-suggest-cost2').on('click', () => {
            if (!this.plmIds) return;
            const ids = this.plmIds;
            const targetMode: 'USD' | 'TRY' = ids.cost6Currency === 'TRY' ? 'TRY' : 'USD';
            if (this.currencyMode !== targetMode) {
                // Mode değişmesi gerekiyor → render yap, sonra fresh el'den değeri uygula
                this.currencyMode = targetMode;
                this.render();
                const freshEl = this.widgetContext.getElement();
                const inp = freshEl.find('#inp-cost2');
                if (inp.length && !inp.prop('readonly')) { inp.val(ids.cost6Value); inp.trigger('input'); }
            } else {
                applyToInput('inp-cost2', ids.cost6Value);
            }
        });
        el.find('#btn-suggest-alimusd').on('click', () => {
            if (!this.plmIds || !this.calcState) return;
            const ids = this.plmIds;
            // inp-alimusd her zaman USD değer bekler.
            // Cost4 TRY ise hesaplama kuruyla USD'ye çevir, USD ise direkt uygula.
            const val = ids.cost4Currency === 'TRY' && this.calcState.hesaplamaKuru > 0
                ? r2(ids.cost4Value / this.calcState.hesaplamaKuru)
                : ids.cost4Value;
            applyToInput('inp-alimusd', val);
        });
        el.find('#btn-suggest-cost3').on('click', () => {
            if (this.plmIds) applyToInput('inp-cost3', this.plmIds.cost12Value);
        });

        // Helper: MarkUp yeniden hesapla
        const recalcMU = (cs: CalcState) => {
            const psf = parseFloat(this.psfStr) || 0;
            cs.calcMU = (psf > 0 && cs.alimTRY > 0) ? r2(psf / (1 + cs.kdv) / cs.alimTRY) : 0;
        };

        // Cost3 girişi — estimatedMCOST → yeni AlimFiyat_TRY olarak calcState'e uygula
        el.find('#inp-cost3').on('input', () => {
            const val = parseFloat(el.find('#inp-cost3').val() as string);
            this.cost3USD = (isNaN(val) || val <= 0) ? 0 : val;
            this.cost3UserEntered = true;  // Kullanıcı Cost3'e dokundu → PLM değerini koruma
            if (this.calcState) {
                const cs = this.calcState;
                const pd = this.productionData;
                const cost3Active = this.cost3USD > 0 && pd !== null;

                if (cost3Active && pd) {
                    // Formula-based delta: KPRC → KHDF (Cost3 girişi), KKUR ve KSARF sabit
                    const newAKMS = evaluateCostFormula(pd.akmsFormula, {
                        KPRC:  this.cost3USD,
                        KHDF:  this.cost3USD,
                        KKUR:  pd.kkur,
                        KSARF: pd.ksarf
                    });
                    const delta = newAKMS - pd.akms;
                    const estimatedMCOST = pd.mcost + delta;
                    const { cost2USD, alimUSD, kumasHedef } = calcFromAlimFiyatTRY(estimatedMCOST, cs.hesaplamaKuru, cs.vrg, cs.navl, cs.sarf);
                    cs.alimTRY   = r2(estimatedMCOST);
                    cs.cost2USD  = cost2USD;
                    cs.alimUSD   = alimUSD;
                    cs.kumasHedef = kumasHedef;
                    recalcMU(cs);

                    // MCOST delta bilgisi
                    const prodDelta = newAKMS - pd.akms;
                    const deltaColor = prodDelta <= 0 ? '#2e7d32' : '#c62828';
                    el.find('#cost3-delta-info').html(`
                        <div style="margin-top:6px;display:flex;align-items:center;gap:8px;font-size:11px;flex-wrap:wrap;">
                          <span style="color:#888;">MCOST: ${pd.mcost.toFixed(0)} →</span>
                          <strong style="color:${deltaColor};">${estimatedMCOST.toFixed(0)} TRY</strong>
                          <span style="background:${deltaColor};color:white;padding:1px 8px;border-radius:8px;">${prodDelta >= 0 ? '+' : ''}${prodDelta.toFixed(0)} TRY</span>
                        </div>`);
                } else {
                    // Cost3 temizlendi → sistem önerisine dön
                    const { cost2USD, alimUSD, kumasHedef } = calcFromAlimFiyatTRY(cs.sysAlimTRY, cs.hesaplamaKuru, cs.vrg, cs.navl, cs.sarf);
                    cs.alimTRY   = cs.sysAlimTRY;
                    cs.cost2USD  = cost2USD;
                    cs.alimUSD   = alimUSD;
                    cs.kumasHedef = kumasHedef;
                    recalcMU(cs);

                    el.find('#cost3-delta-info').html(
                        `<div style="font-size:10px;color:#888;margin-top:3px;">Yeni kumaş fiyatı girildiğinde AlımFiyat TRY otomatik hesaplanır</div>`);
                }

                // inp-cost3 kendisi — sadece border rengini güncelle (değer/cursor korunur)
                el.find('#inp-cost3').css({
                    'border': `2px solid ${cost3Active ? '#e65100' : '#ffcc80'}`,
                    'background': cost3Active ? '#fff8f0' : 'white'
                });

                // Bağımlı readonly inputları güncelle
                const depBorder = `1px solid ${cost3Active ? '#ffcc80' : '#bdbdbd'}`;
                const depBg = cost3Active ? '#fff8f0' : 'white';

                const alimTryEl = el.find('#inp-alimtry');
                alimTryEl.val(cs.alimTRY > 0 ? cs.alimTRY.toFixed(2) : '');
                alimTryEl.prop('readonly', cost3Active);
                alimTryEl.css({ 'border': depBorder, 'background': depBg });

                const cost2El = el.find('#inp-cost2');
                cost2El.val(cost3Active
                    ? cs.cost2USD.toFixed(2)
                    : (cs.cost2USD > 0 ? (this.currencyMode === 'USD' ? cs.cost2USD : cs.alimTRY).toFixed(2) : ''));
                cost2El.prop('readonly', cost3Active);
                cost2El.css({ 'border': depBorder, 'background': depBg });

                const alimUsdEl = el.find('#inp-alimusd');
                alimUsdEl.val(cs.alimUSD > 0 ? cs.alimUSD.toFixed(2) : '');
                alimUsdEl.prop('readonly', cost3Active);
                alimUsdEl.css({ 'border': depBorder, 'background': depBg });

                // Label güncelle
                el.find('#lbl-alimtry').html(
                    `Hedef ÜY Maliyeti${cost3Active
                        ? ' <span style="font-size:10px;color:#e65100;font-weight:400;">(Kumaş fiyatından hesaplandı)</span>'
                        : ''}`);

                // Sonuç kartlarını güncelle (cursor bozulmaz çünkü render() çağrılmıyor)
                this.updateResults();
            }
        });

        // Currency toggle
        el.find('#btn-usd').on('click', () => {
            if (this.currencyMode !== 'USD') {
                this.currencyMode = 'USD';
                el.find('#inp-cost2').val('');
                this.render();
            }
        });
        el.find('#btn-try').on('click', () => {
            if (this.currencyMode !== 'TRY') {
                this.currencyMode = 'TRY';
                el.find('#inp-cost2').val('');
                this.render();
            }
        });

        // Input: AlimFiyat TRY
        el.find('#inp-alimtry').on('input', () => {
            const val = parseFloat(el.find('#inp-alimtry').val() as string);
            if (isNaN(val) || val <= 0) {
                // Boş → sistem önerisine dön
                if (this.calcState) {
                    const cs = this.calcState;
                    const { cost2USD, alimUSD, kumasHedef } = calcFromAlimFiyatTRY(cs.sysAlimTRY, cs.hesaplamaKuru, cs.vrg, cs.navl, cs.sarf);
                    cs.alimTRY = cs.sysAlimTRY;
                    cs.cost2USD = cost2USD;
                    cs.alimUSD = alimUSD;
                    cs.kumasHedef = kumasHedef;
                    recalcMU(cs);
                    this.updateResults();
                }
                return;
            }
            if (this.calcState) {
                const cs = this.calcState;
                const { cost2USD, alimUSD, kumasHedef } = calcFromAlimFiyatTRY(val, cs.hesaplamaKuru, cs.vrg, cs.navl, cs.sarf);
                cs.alimTRY = val;
                cs.cost2USD = cost2USD;
                cs.alimUSD = alimUSD;
                cs.kumasHedef = kumasHedef;
                recalcMU(cs);
                this.lastInputField = 'alimtry';
                this.updateResults();
            }
        });

        // Input: Cost2
        el.find('#inp-cost2').on('input', () => {
            const val = parseFloat(el.find('#inp-cost2').val() as string);
            if (isNaN(val) || val <= 0) return;
            if (this.calcState) {
                const cs = this.calcState;
                if (this.currencyMode === 'USD') {
                    const { alimTRY, alimUSD, kumasHedef } = calcFromCost2USD(val, cs.hesaplamaKuru, cs.vrg, cs.navl, cs.sarf);
                    cs.alimTRY = alimTRY;
                    cs.cost2USD = val;
                    cs.alimUSD = alimUSD;
                    cs.kumasHedef = kumasHedef;
                } else {
                    // TRY mode: val = AlimFiyat_TRY = Cost1
                    const { cost2USD, alimUSD, kumasHedef } = calcFromCost2TRY(val, cs.hesaplamaKuru, cs.vrg, cs.navl, cs.sarf);
                    cs.alimTRY = val;
                    cs.cost2USD = cost2USD;
                    cs.alimUSD = alimUSD;
                    cs.kumasHedef = kumasHedef;
                }
                recalcMU(cs);
                this.lastInputField = 'cost2';
                this.updateResults();
            }
        });

        // Input: AlimFiyat USD
        el.find('#inp-alimusd').on('input', () => {
            const val = parseFloat(el.find('#inp-alimusd').val() as string);
            if (isNaN(val) || val <= 0) return;
            if (this.calcState) {
                const cs = this.calcState;
                const { cost2USD, alimTRY, kumasHedef } = calcFromAlimFiyatUSD(val, cs.hesaplamaKuru, cs.vrg, cs.navl, cs.sarf);
                cs.alimTRY = alimTRY;
                cs.cost2USD = cost2USD;
                cs.alimUSD = val;
                cs.kumasHedef = kumasHedef;
                recalcMU(cs);
                this.lastInputField = 'alimusd';
                this.updateResults();
            }
        });

        // Kaydet
        el.find('#btn-save').on('click', () => {
            if (!this.isSaving) this.save();
        });
    }

    private updateResults(): void {
        if (!this.calcState) return;
        const cs = this.calcState;
        const el = this.widgetContext.getElement();

        const fmt = (n: number, unit: string) => n > 0 ? `${n.toFixed(2)} <span style="font-size:10px;font-weight:400;color:#888;">${unit}</span>` : '—';

        el.find('#result-alimtry').html(fmt(cs.alimTRY, 'TRY'));
        el.find('#result-cost2usd').html(fmt(cs.cost2USD, 'USD'));
        el.find('#result-alimusd').html(fmt(cs.alimUSD, 'USD'));
        el.find('#result-kumas').html(fmt(cs.kumasHedef, 'USD'));
        el.find('#result-markup').html(cs.calcMU > 0
            ? `${cs.calcMU.toFixed(2)} <span style="font-size:10px;font-weight:400;color:#888;">×</span>`
            : '—');

        // TRY/USD karşılığı güncelle
        const infoEl = el.find('#btn-try').parent().next();
        if (infoEl.length) {
            if (this.currencyMode === 'USD') {
                infoEl.html(`TRY karşılığı: <strong>${cs.alimTRY > 0 ? cs.alimTRY.toFixed(2) : '—'}</strong>`);
            } else {
                infoEl.html(`USD karşılığı: <strong>${cs.cost2USD > 0 ? cs.cost2USD.toFixed(2) : '—'}</strong>`);
            }
        }

        // Benchmark paneli açıksa "Bu ürün" + "Yeni ort." satırlarını dinamik güncelle
        if (this.benchmarkData) {
            const b   = this.benchmarkData;
            const f2  = (n: number) => n > 0 ? n.toFixed(2) : '—';

            const bmBadge = (cur: number, ref: number, invert: boolean) => {
                if (!cur || !ref) return '';
                const d    = cur - ref;
                const pct  = (d / ref * 100);
                const good = invert ? d > 0 : d < 0;
                const sign = d > 0 ? '+' : '';
                return `<span style="font-size:9px;padding:1px 5px;border-radius:8px;margin-left:4px;
                                     background:${good ? '#c8e6c9' : '#ffcdd2'};color:${good ? '#1b5e20' : '#b71c1c'};">
                          ${sign}${pct.toFixed(1)}%
                        </span>`;
            };

            const avgChangeBadge = (newAvg: number, oldAvg: number) => {
                if (!newAvg || !oldAvg) return '';
                const d    = newAvg - oldAvg;
                const pct  = (d / oldAvg * 100);
                const sign = d > 0 ? '+' : '';
                const clr  = Math.abs(pct) < 0.5 ? '#888' : (d > 0 ? '#e65100' : '#1b5e20');
                const bg   = Math.abs(pct) < 0.5 ? '#f5f5f5' : (d > 0 ? '#fff3e0' : '#e8f5e9');
                return `<span style="font-size:9px;padding:1px 5px;border-radius:8px;margin-left:4px;
                                     background:${bg};color:${clr};">
                          ${sign}${pct.toFixed(1)}%
                        </span>`;
            };

            const updateGroup = (id: string, g: BenchmarkGroup) => {
                if (!el.find(`#${id}-val-cost1`).length) return;

                // "Bu ürün" için doğru değer kaynağını seç:
                //   giriş yoksa → PLM'deki gerçek değer (currentAlimTRY)
                //   giriş varsa → kullanıcının hesaplatılan calcState değeri
                const userHasInput = !!this.lastInputField;
                const psf = parseFloat(this.psfStr) || 0;
                const dispCost1 = userHasInput ? cs.alimTRY : (this.plmIds?.currentAlimTRY || cs.alimTRY);
                const dispMU    = (psf > 0 && dispCost1 > 0) ? psf / (1 + 0.1) / dispCost1 : 0;

                // "Bu ürün" değerleri + badge vs diğer ort.
                el.find(`#${id}-val-cost1`).text(dispCost1 > 0 ? dispCost1.toFixed(2) + ' TRY' : '—');
                el.find(`#${id}-val-cost1`).next('span').replaceWith(bmBadge(dispCost1, g.avgCost1, false));
                el.find(`#${id}-val-mu`).text(dispMU > 0 ? dispMU.toFixed(2) + '×' : '—');
                el.find(`#${id}-val-mu`).next('span').replaceWith(bmBadge(dispMU, g.avgMU, true));

                // "Yeni ort." = (sumOther + bu ürün) / (n + 1)
                const newAvgCost1 = dispCost1 > 0 ? (g.sumOtherCost1 + dispCost1) / (g.count + 1) : g.avgCost1;
                const newAvgMU    = dispMU    > 0 ? (g.sumOtherMU    + dispMU)    / (g.count + 1) : g.avgMU;

                el.find(`#${id}-navg-cost1`).text(f2(newAvgCost1) + ' TRY');
                el.find(`#${id}-navg-cost1-badge`).html(avgChangeBadge(newAvgCost1, g.avgCost1));
                el.find(`#${id}-navg-mu`).text(f2(newAvgMU) + '×');
                el.find(`#${id}-navg-mu-badge`).html(avgChangeBadge(newAvgMU, g.avgMU));
            };

            updateGroup('bm-key',    b.byKey);
            updateGroup('bm-season', b.bySeason);
            updateGroup('bm-theme',  b.byTheme);
        }
    }

    // ----------------------------------------------------------
    // SAVE  Adım 1 → Tedarikçi kontrol / ekle
    //        Adım 2 → Extended fields PATCH
    //        Adım 3 → Costing API workflow
    // ----------------------------------------------------------
    private save(): void {
        if (!this.calcState || !this.plmIds) {
            this.showMsg('Veri yüklenmedi, lütfen bekleyin', 'error');
            return;
        }
        const valid = this.markaId > 0 && this.altKategoriId > 0
            && this.segmentId > 0 && this.lifestyleGrupId > 0;
        if (!valid) {
            this.showMsg('⚠ Zorunlu alanlar eksik, kayıt yapılamaz', 'error');
            return;
        }

        this.isSaving = true;

        // ----------------------------------------------------------
        // ADIM 1a — Style bilgileri değiştiyse önce Style PATCH yap
        // ----------------------------------------------------------
        if (this.styleFieldsChanged) {
            this.patchStyleFields(() => this.doSaveStep1());
        } else {
            this.doSaveStep1();
        }
    }

    // Asıl save zinciri: Tedarikçi kontrolü → Extended PATCH → Workflow
    private doSaveStep1(): void {
        const ids = this.plmIds!;

        // ----------------------------------------------------------
        // ADIM 1 — Hedef tedarikçi (StyleSupplierId) costing'de var mı?
        // ----------------------------------------------------------
        const supplierAlreadyInCosting = ids.styleSupplierId > 0 &&
            ids.styleCostSuppliers.some((s: any) =>
                s.StyleSupplierId === ids.styleSupplierId ||
                s.STYLESUPPLIER?.Id === ids.styleSupplierId
            );

        if (!supplierAlreadyInCosting && ids.styleSupplierId > 0 && ids.styleCostingId > 0) {
            // Costing'e tedarikçi yoksa ekle
            this.showMsg('⏳ Tedarikçi costing\'e ekleniyor...', 'info');
            Log.debug(`[CostingCalc] Tedarikçi ekleniyor: StyleCostingId=${ids.styleCostingId}, StyleSupplierId=${ids.styleSupplierId}`);

            const addSupplierPayload = {
                key: this.currentStyleId,
                fieldValues: [
                    { fieldName: 'CurrencyId', value: 3 }
                ],
                subEntities: [
                    {
                        key: '-1',
                        subEntity: 'StyleCostSuppliers',
                        fieldValues: [
                            { fieldName: 'BOMVersionId',    value: ids.bomId },
                            { fieldName: 'CurrencyId',      value: 3 },
                            { fieldName: 'IsActive',        value: true },
                            { fieldName: 'IsMainVersion',   value: true },
                            { fieldName: 'StyleCostingId',  value: ids.styleCostingId },
                            { fieldName: 'StyleSupplierId', value: ids.styleSupplierId },
                            { fieldName: 'SupplierId',      value: ids.supplierId }
                        ]
                    }
                ],
                modifyId: 4,
                userId: 4,
                notificationMessageKey: 'UPDATED_STYLE_COSTING',
                rowVersionText: '',
                settings: { key: 'bomdetails', value: '{}' },
                Schema: 'FSH4'
            };

            Log.debug('[CostingCalc] Tedarikçi ekle payload: ' + JSON.stringify(addSupplierPayload));

            this.widgetContext.executeIonApiAsync({
                method: 'POST',
                url: '/FASHIONPLM/pdm/api/pdm/style/costing/supplier/add',
                data: addSupplierPayload
            } as any).subscribe(
                () => {
                    Log.debug('[CostingCalc] Tedarikçi başarıyla eklendi');
                    this.showMsg('✅ Tedarikçi eklendi, alanlar güncelleniyor...', 'info');
                    this.patchExtendedFields();
                },
                (err: any) => {
                    const msg: string = (err?.message || err?.error?.message || '');
                    // POST da parsing hatası verebilir (201 body JSON değilse) — devam et
                    if (msg.toLowerCase().includes('parsing')) {
                        Log.debug('[CostingCalc] Tedarikçi POST parsing uyarısı (görmezden gelindi)');
                        this.showMsg('✅ Tedarikçi eklendi, alanlar güncelleniyor...', 'info');
                        this.patchExtendedFields();
                    } else {
                        Log.error('[CostingCalc] Tedarikçi eklenirken hata: ' + JSON.stringify(err));
                        this.isSaving = false;
                        this.showMsg('❌ Tedarikçi eklenemedi: ' + msg, 'error');
                    }
                }
            );
        } else {
            // Tedarikçi zaten var (veya styleSupplierId bilinmiyor) — direkt PATCH
            if (supplierAlreadyInCosting) {
                Log.debug('[CostingCalc] Tedarikçi zaten costing\'de mevcut, PATCH\'e geçiliyor');
            } else {
                Log.debug('[CostingCalc] StyleSupplierId bilinmiyor, tedarikçi adımı atlanıyor');
            }
            this.showMsg('⏳ PLM alanları güncelleniyor...', 'info');
            this.patchExtendedFields();
        }
    }

    // ----------------------------------------------------------
    // ADIM 1b — Style PATCH (Segment / PSF / Tedarik Kanalı)
    // Yalnızca styleFieldsChanged === true ise çağrılır.
    // Başarılı olunca callback → patchExtendedFields() zinciri devam eder.
    // ----------------------------------------------------------
    private patchStyleFields(onSuccess: () => void): void {
        const payload: Record<string, any> = {};

        // Yalnızca orijinalden farklı olan alanları ekle
        if (this.marketField3Id !== this.originalMarketField3Id && this.marketField3Id > 0) {
            payload.MarketField3Id = this.marketField3Id;
        }
        if (this.segmentId !== this.originalSegmentId && this.segmentId > 0) {
            payload.UserDefinedField5Id = this.segmentId;
        }
        if (this.deliveryIdList !== this.originalDeliveryIdList) {
            // Boş seçim → boş string gönder (null PLM'de 400 verir)
            payload.DeliveryIdList = this.deliveryIdList || '';
        }

        // Gerçekten değişen alan yoksa PATCH atla
        if (Object.keys(payload).length === 0) {
            Log.debug('[CostingCalc] Style PATCH atlandı — değişen alan yok');
            this.styleFieldsChanged = false;
            onSuccess();
            return;
        }

        Log.debug('[CostingCalc] Style PATCH payload: ' + JSON.stringify(payload));
        this.showMsg('⏳ Style bilgileri güncelleniyor...', 'info');

        this.widgetContext.executeIonApiAsync({
            method: 'PATCH',
            url: `/FASHIONPLM/odata2/api/odata2/Style(${this.currentStyleId})`,
            data: payload
        } as any).subscribe(
            () => {
                Log.debug('[CostingCalc] Style PATCH başarılı');
                this.styleFieldsChanged     = false;
                this.originalSegmentId      = this.segmentId;
                this.originalMarketField3Id = this.marketField3Id;
                this.originalDeliveryIdList = this.deliveryIdList;
                onSuccess();
            },
            (err: any) => {
                const msg: string = (err?.message || err?.error?.message || '');
                if (msg.toLowerCase().includes('parsing')) {
                    Log.debug('[CostingCalc] Style PATCH parsing uyarısı (görmezden gelindi)');
                    this.styleFieldsChanged = false;
                    onSuccess();
                } else {
                    Log.error('[CostingCalc] Style PATCH hata: ' + JSON.stringify(err));
                    this.isSaving = false;
                    this.showMsg('❌ Style güncelleme hatası: ' + msg, 'error');
                }
            }
        );
    }

    // ----------------------------------------------------------
    // ADIM 2 — Extended fields PATCH
    // ----------------------------------------------------------
    private patchExtendedFields(): void {
        const cs = this.calcState!;
        const ids = this.plmIds!;

        // KumasHedefMaliyet: kullanıcı Cost3'e giriş yaptıysa Cost3 kazanır; yoksa hesaplanan kumasHedef
        const kumasToSend = (this.cost3UserEntered && this.cost3USD > 0)
            ? this.cost3USD
            : cs.kumasHedef;

        const patchPayload: any[] = [
            { Id: ids.extFiyatTrId,  NumberValue: cs.alimTRY },
            { Id: ids.cost1Id,       NumberValue: cs.alimTRY },   // Cost1 = AlimFiyat_TRY
            { Id: ids.extFiyatUsdId, NumberValue: cs.alimUSD },
            { Id: ids.extKumasId,    NumberValue: kumasToSend },
            { Id: ids.cost2Id,       NumberValue: cs.cost2USD },
            { Id: ids.cost10Id,      NumberValue: cs.hesaplamaKuru },
            { Id: ids.cur1Id,        DropdownValues: '841' },
            { Id: ids.cur4Id,        DropdownValues: '847' }
        ];

        // Cost3 alanını YALNIZCA kullanıcı widget'tan giriş yaptıysa güncelle
        // (yoksa PLM'deki mevcut değeri sıfırlamamak için PATCH'e dahil etme)
        if (ids.cost3Id && this.cost3UserEntered) {
            patchPayload.push({ Id: ids.cost3Id, NumberValue: this.cost3USD });
        }

        Log.debug('[CostingCalc] PATCH başlatıldı: ' + JSON.stringify(patchPayload));

        this.widgetContext.executeIonApiAsync({
            method: 'PATCH',
            url: '/FASHIONPLM/odata2/api/odata2/STYLEEXTENDEDFIELDVALUES',
            data: patchPayload
        } as any).subscribe(
            () => {
                Log.debug('[CostingCalc] PATCH başarılı');
                this.showMsg('✅ PLM güncellendi, workflow tetikleniyor...', 'info');
                this.triggerWorkflow();
            },
            (err: any) => {
                const msg: string = (err?.message || err?.error?.message || '');
                if (msg.toLowerCase().includes('parsing')) {
                    Log.debug('[CostingCalc] PATCH parsing uyarısı (görmezden gelindi), workflow tetikleniyor');
                    this.showMsg('✅ PLM güncellendi, workflow tetikleniyor...', 'info');
                    this.triggerWorkflow();
                } else {
                    Log.error('[CostingCalc] PATCH hata: ' + JSON.stringify(err));
                    this.isSaving = false;
                    this.showMsg('❌ PLM PATCH hatası: ' + msg, 'error');
                }
            }
        );
    }

    private triggerWorkflow(): void {
        const cs = this.calcState!;

        // KHDF: kullanıcı Cost3'e giriş yaptıysa yeni değer, yoksa PLM'deki mevcut Cost3 değeri.
        // 0 göndermek PLM değerini silmez; ION flow zaten 0 KHDF → kumaşçı öneri fiyatı mantığını kullanır.
        const khdf = this.cost3UserEntered ? this.cost3USD : this.plmCost3;

        // Local ve Production modunda VRG=1, NAVL=1 gönder
        // (KDV/navlun çarpanı bu modlarda hesaba katılmaz — Cost2 değeri direkt gider)
        const _dIds = (this.deliveryIdList || '').split(',').map((s: string) => s.trim()).filter(Boolean);
        const _isLocalOnly      = _dIds.length === 1 && _dIds[0] === '1';
        const _isProductionOnly = _dIds.length === 1 && _dIds[0] === '2';
        const useUnitFactors    = _isLocalOnly || _isProductionOnly;

        // FOB: Local(1) ve Production(2) → Cost2 değeri, Overseas(4) ve çoklu → AlımFiyat_USD
        const fob = useUnitFactors ? cs.cost2USD : cs.alimUSD;

        const workflowPayload = {
            workflowdefination: 'UPDATED_STYLE_OVERVIEW',
            moduleId: String(this.currentStyleId),
            decisionTableValues: {
                MU:   cs.mu,
                KDV:  cs.kdv,
                GKUR: cs.hesaplamaKuru,
                FOB:  fob,
                KHDF: khdf,
                VRG:  useUnitFactors ? 1 : cs.vrg,
                NAVL: useUnitFactors ? 1 : cs.navl
            }
        };

        Log.debug(`[CostingCalc] Workflow VRG/NAVL: useUnitFactors=${useUnitFactors} VRG=${workflowPayload.decisionTableValues.VRG} NAVL=${workflowPayload.decisionTableValues.NAVL}`);

        Log.debug('[CostingCalc] Workflow POST: ' + JSON.stringify(workflowPayload));

        this.widgetContext.executeIonApiAsync({
            method: 'POST',
            url: '/CustomerApi/CostingCalculations/api/workflow/process',
            data: workflowPayload,
            headers: { 'Content-Type': 'application/json' }
        } as any).subscribe(
            (res: any) => {
                Log.debug('[CostingCalc] Workflow başarılı: ' + JSON.stringify(res?.data));
                this.showMsg('✅ Workflow tetiklendi, maliyet elementleri alınıyor...', 'info');
                this.getCostElementValues();
            },
            (err: any) => {
                const msg: string = (err?.message || err?.error?.message || '');
                if (msg.toLowerCase().includes('parsing')) {
                    Log.debug('[CostingCalc] Workflow parsing uyarısı (görmezden gelindi)');
                    this.showMsg('✅ Workflow tetiklendi, maliyet elementleri alınıyor...', 'info');
                    this.getCostElementValues();
                } else {
                    Log.error('[CostingCalc] Costing API hata: ' + JSON.stringify(err));
                    this.isSaving = false;
                    this.showMsg('❌ Costing API hatası: ' + msg, 'error');
                }
            }
        );
    }

    // ----------------------------------------------------------
    // ADIM 3 — get-cost-element-values → PATCH costing fields
    // ----------------------------------------------------------
    private getCostElementValues(): void {
        const payload = { filter: `StyleId eq ${this.currentStyleId}` };
        Log.debug('[CostingCalc] get-cost-element-values POST: ' + JSON.stringify(payload));

        this.widgetContext.executeIonApiAsync({
            method: 'POST',
            url: '/CustomerApi/CostingCalculations/api/workflow/get-cost-element-values',
            data: payload,
            headers: { 'Content-Type': 'application/json' }
        } as any).subscribe(
            (res: any) => {
                const body = res?.data || res || {};
                Log.debug('[CostingCalc] get-cost-element-values yanıtı: ' + JSON.stringify(body));
                this.showMsg('✅ Maliyet elementleri alındı, extended alanlar güncelleniyor...', 'info');
                this.patchCostElementValues(body);
            },
            (err: any) => {
                const msg: string = (err?.message || err?.error?.message || '');
                if (msg.toLowerCase().includes('parsing')) {
                    Log.debug('[CostingCalc] get-cost-element-values parsing uyarısı, devam ediliyor');
                    this.patchCostElementValues({});
                } else {
                    Log.error('[CostingCalc] get-cost-element-values hata: ' + JSON.stringify(err));
                    this.isSaving = false;
                    this.showMsg('❌ Cost element values hatası: ' + msg, 'error');
                }
            }
        );
    }

    // ----------------------------------------------------------
    // ADIM 4 — PATCH extended fields with cost element values
    // ----------------------------------------------------------
    private patchCostElementValues(body: any): void {
        const vals    = body?.values            || body?.S?.values            || {};
        const extIds  = body?.extendedFieldIds  || body?.S?.extendedFieldIds  || {};

        // Mapping: extendedFieldId key → value key (from the response table)
        const mappings: Array<{ idKey: string; valKey: string }> = [
            { idKey: 'MarkUp',       valKey: 'RMU'   },
            { idKey: 'TCOST',        valKey: 'TCOST'  },
            { idKey: 'KumasTutar',   valKey: 'TKMS'  },
            { idKey: 'KemerveTrim',  valKey: 'TTRM'  },
            { idKey: 'AstarGarni',   valKey: 'TAST'  },
            { idKey: 'Diger',        valKey: 'TDGR'  },
            { idKey: 'Iscilik',      valKey: 'TISC'  },
            { idKey: 'Isleme',       valKey: 'TISL'  },
            { idKey: 'Cost11',       valKey: 'RMU'   },
            { idKey: 'Cost7',        valKey: 'MCOST' }
        ];

        const patchItems: Array<{ Id: string; NumberValue: number }> = [];
        for (const m of mappings) {
            const fieldId = extIds[m.idKey];
            const numVal  = vals[m.valKey];
            if (fieldId && numVal != null) {
                patchItems.push({ Id: fieldId, NumberValue: parseFloat(numVal) || 0 });
            }
        }

        if (patchItems.length === 0) {
            Log.debug('[CostingCalc] Cost element patch: eşlenecek alan bulunamadı, calculate-cost-fields\'e geçiliyor');
            this.calculateCostFields();
            return;
        }

        Log.debug('[CostingCalc] Cost element PATCH: ' + JSON.stringify(patchItems));

        this.widgetContext.executeIonApiAsync({
            method: 'PATCH',
            url: '/FASHIONPLM/odata2/api/odata2/STYLEEXTENDEDFIELDVALUES',
            data: patchItems
        } as any).subscribe(
            () => {
                Log.debug('[CostingCalc] Cost element PATCH başarılı');
                this.showMsg('✅ Maliyet alanları güncellendi, hesaplamalar yenileniyor...', 'info');
                this.calculateCostFields();
            },
            (err: any) => {
                const msg: string = (err?.message || err?.error?.message || '');
                if (msg.toLowerCase().includes('parsing')) {
                    Log.debug('[CostingCalc] Cost element PATCH parsing uyarısı (görmezden gelindi)');
                    this.showMsg('✅ Maliyet alanları güncellendi, hesaplamalar yenileniyor...', 'info');
                    this.calculateCostFields();
                } else {
                    Log.error('[CostingCalc] Cost element PATCH hata: ' + JSON.stringify(err));
                    this.isSaving = false;
                    this.showMsg('❌ Cost element PATCH hatası: ' + msg, 'error');
                }
            }
        );
    }

    // ----------------------------------------------------------
    // ADIM 5 — calculate-cost-fields
    // ----------------------------------------------------------
    private calculateCostFields(): void {
        const payload = { styleId: String(this.currentStyleId) };
        Log.debug('[CostingCalc] calculate-cost-fields POST: ' + JSON.stringify(payload));

        this.widgetContext.executeIonApiAsync({
            method: 'POST',
            url: '/CustomerApi/CostingCalculations/api/workflow/calculate-cost-fields',
            data: payload,
            headers: { 'Content-Type': 'application/json' }
        } as any).subscribe(
            (res: any) => {
                Log.debug('[CostingCalc] calculate-cost-fields başarılı: ' + JSON.stringify(res?.data));
                this.showMsg('✅ Maliyet hesaplaması tamamlandı, arama verisi senkronize ediliyor...', 'info');
                this.syncSearchData();
            },
            (err: any) => {
                const msg: string = (err?.message || err?.error?.message || '');
                if (msg.toLowerCase().includes('parsing')) {
                    Log.debug('[CostingCalc] calculate-cost-fields parsing uyarısı (görmezden gelindi)');
                    this.syncSearchData();
                } else {
                    Log.error('[CostingCalc] calculate-cost-fields hata: ' + JSON.stringify(err));
                    this.isSaving = false;
                    this.showMsg('❌ calculate-cost-fields hatası: ' + msg, 'error');
                }
            }
        );
    }

    // ----------------------------------------------------------
    // ADIM 6 — syncSearchData
    // ----------------------------------------------------------
    private syncSearchData(): void {
        const payload = {
            TaskId: 'syncSearchData',
            IsSystem: true,
            CustomData: [
                { key: 'cluster',             value: 'styleoverview' },
                { key: 'moduleId',            value: this.currentStyleId },
                { key: 'schema',              value: 'FSH4' },
                { key: 'updateOrgLevelPath',  value: 'true' }
            ],
            Sequence: 1
        };

        Log.debug('[CostingCalc] syncSearchData POST: ' + JSON.stringify(payload));

        this.widgetContext.executeIonApiAsync({
            method: 'POST',
            url: '/FASHIONPLM/job/api/job/tasks',
            data: payload,
            headers: { 'Content-Type': 'application/json' }
        } as any).subscribe(
            (res: any) => {
                Log.debug('[CostingCalc] syncSearchData başarılı: ' + JSON.stringify(res?.data));
                this.isSaving = false;
                this.showMsg('✅ Tüm adımlar tamamlandı! Veriler kaydedildi ve senkronize edildi.', 'success');
                // Yalnızca mavi header'daki "mevcut PLM değerleri"ni güncelle
                // Sistem Önerisi (yeşil alan) her zaman DT değerlerini gösterir — güncellenmez
                if (this.plmIds && this.calcState) {
                    this.plmIds.currentAlimTRY       = this.calcState.alimTRY;
                    this.plmIds.currentCost2         = this.calcState.cost2USD;
                    this.plmIds.currentAlimUSD       = this.calcState.alimUSD;
                    this.plmIds.currentKumas         = this.calcState.kumasHedef;
                    this.plmIds.currentHesaplamaKuru = this.calcState.hesaplamaKuru;
                }
                setTimeout(() => this.render(), 2000);
            },
            (err: any) => {
                const msg: string = (err?.message || err?.error?.message || '');
                if (msg.toLowerCase().includes('parsing')) {
                    Log.debug('[CostingCalc] syncSearchData parsing uyarısı (görmezden gelindi)');
                    this.isSaving = false;
                    this.showMsg('✅ Tüm adımlar tamamlandı! Veriler kaydedildi ve senkronize edildi.', 'success');
                    if (this.plmIds && this.calcState) {
                        this.plmIds.currentAlimTRY       = this.calcState.alimTRY;
                        this.plmIds.currentCost2         = this.calcState.cost2USD;
                        this.plmIds.currentAlimUSD       = this.calcState.alimUSD;
                        this.plmIds.currentKumas         = this.calcState.kumasHedef;
                        this.plmIds.currentHesaplamaKuru = this.calcState.hesaplamaKuru;
                    }
                    setTimeout(() => this.render(), 2000);
                } else {
                    Log.error('[CostingCalc] syncSearchData hata: ' + JSON.stringify(err));
                    this.isSaving = false;
                    this.showMsg('⚠ Kaydedildi fakat senkronizasyon hatası: ' + msg, 'warn');
                    setTimeout(() => this.render(), 2000);
                }
            }
        );
    }

    // ----------------------------------------------------------
    // YARDIMCI RENDER METODLARI
    // ----------------------------------------------------------
    private renderLoading(msg: string = 'Yükleniyor...'): void {
        this.widgetContext.getElement().html(`
<div style="font-family:'Source Sans Pro',Arial,sans-serif;padding:20px;text-align:center;color:#666;">
  <div style="font-size:24px;margin-bottom:8px;">⏳</div>
  <div style="font-size:13px;">${msg}</div>
</div>`);
    }

    private renderEmpty(): void {
        this.widgetContext.getElement().html(`
<div style="font-family:'Source Sans Pro',Arial,sans-serif;padding:20px;text-align:center;color:#aaa;">
  <div style="font-size:24px;margin-bottom:8px;">📋</div>
  <div style="font-size:13px;">Maliyet hesaplayıcı için bir style açın</div>
</div>`);
    }

    private renderError(msg: string): void {
        this.widgetContext.getElement().html(`
<div style="font-family:'Source Sans Pro',Arial,sans-serif;padding:20px;text-align:center;color:#c62828;">
  <div style="font-size:24px;margin-bottom:8px;">❌</div>
  <div style="font-size:13px;">${msg}</div>
</div>`);
    }

    private showMsg(msg: string, type: 'success' | 'error' | 'info' | 'warn'): void {
        const colors: Record<string, string> = {
            success: '#e8f5e9',
            error: '#ffebee',
            info: '#e3f2fd',
            warn: '#fff8e1'
        };
        const borders: Record<string, string> = {
            success: '#81c784',
            error: '#e57373',
            info: '#64b5f6',
            warn: '#ffd54f'
        };
        const textColors: Record<string, string> = {
            success: '#2e7d32',
            error: '#c62828',
            info: '#1565c0',
            warn: '#e65100'
        };
        this.widgetContext.getElement().find('#msg-area').html(`
<div style="padding:7px 10px;background:${colors[type]};border:1px solid ${borders[type]};border-radius:5px;color:${textColors[type]};font-size:12px;">
  ${msg}
</div>`);
    }
}

// ============================================================
// WIDGET EXPORT
// ============================================================
export const widgetFactory = (widgetContext: IWidgetContext): IWidgetInstance => {
    return new CostingCalculatorWidget(widgetContext);
};
