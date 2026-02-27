(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/lib/services/base-api-service.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Tüm API servisleri için temel sınıf.
 * fetch ile /api/* endpoint'lerine istek atar.
 *
 * Bildirim: success: false dönen cevaplar için kullanıcıya toast göstermek
 * istiyorsanız, çağrıyı yapan yerde (örn. modal, sayfa) response kontrolü yapıp
 * notify (src/lib/notifications) ile notify.error() kullanın.
 * Bu katmanda otomatik notify eklenmez; servis UI'dan bağımsız kalır ve
 * her çağrı yerinin kendi bildirim stratejisini seçmesi sağlanır.
 */ __turbopack_context__.s([
    "BaseApiService",
    ()=>BaseApiService
]);
class BaseApiService {
    baseUrl = "";
    async request(path, options = {}) {
        const url = path.startsWith("http") ? path : `${this.baseUrl}${path}`;
        const config = {
            ...options,
            headers: {
                "Content-Type": "application/json",
                ...options.headers
            },
            credentials: "same-origin"
        };
        try {
            const res = await fetch(url, config);
            const text = await res.text();
            const data = text ? JSON.parse(text) : undefined;
            if (!res.ok) {
                return {
                    data: undefined,
                    success: false,
                    error: data?.error ?? res.statusText
                };
            }
            return {
                data,
                success: true
            };
        } catch (err) {
            const message = err instanceof Error ? err.message : "İstek başarısız";
            return {
                data: undefined,
                success: false,
                error: message
            };
        }
    }
    async get(path) {
        return this.request(path, {
            method: "GET"
        });
    }
    async post(path, body, _options) {
        return this.request(path, {
            method: "POST",
            body: JSON.stringify(body)
        });
    }
    async put(path, body, _options) {
        return this.request(path, {
            method: "PUT",
            body: JSON.stringify(body)
        });
    }
    async delete(path) {
        return this.request(path, {
            method: "DELETE"
        });
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/services/sevkiyat-client.service.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SevkiyatClientService",
    ()=>SevkiyatClientService,
    "sevkiyatClientService",
    ()=>sevkiyatClientService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$base$2d$api$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/services/base-api-service.ts [app-client] (ecmascript)");
;
class SevkiyatClientService extends __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$base$2d$api$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    basePath = "/api/sevkiyatlar";
    async getSevkiyatlar(params) {
        const searchParams = new URLSearchParams();
        if (params?.page != null) searchParams.set("page", String(params.page));
        if (params?.pageSize != null) searchParams.set("pageSize", String(params.pageSize));
        if (params?.firmaId != null) searchParams.set("firmaId", String(params.firmaId));
        if (params?.sozlesmeId != null) searchParams.set("sozlesmeId", String(params.sozlesmeId));
        const path = searchParams.toString() ? `${this.basePath}?${searchParams.toString()}` : this.basePath;
        return this.get(path);
    }
    async createSevkiyat(data) {
        return this.post(this.basePath, data);
    }
    async addUrun(data) {
        return this.post("/api/sevkiyat-urun", data);
    }
    async updateUrun(data) {
        return this.request("/api/sevkiyat-urun", {
            method: "PATCH",
            body: JSON.stringify(data),
            headers: {
                "Content-Type": "application/json"
            }
        });
    }
    async deleteUrun(id) {
        return this.request(`/api/sevkiyat-urun?id=${id}`, {
            method: "DELETE"
        });
    }
    /**
   * Belirli bir sözleşme altındaki sevkiyat ürün satırının miktarını günceller.
   * Frontend için SSOT: SevkiyatUrun miktar PATCH istekleri buradan geçer.
   */ async updateSevkiyatUrunMiktarForSozlesme(params) {
        const path = `/api/sozlesmeler/${encodeURIComponent(params.sozlesmeId)}/sevkiyatlar/${encodeURIComponent(params.sevkiyatId)}/urunler/${params.urunId}`;
        return this.request(path, {
            method: "PATCH",
            body: JSON.stringify({
                miktar: params.miktar
            }),
            headers: {
                "Content-Type": "application/json"
            }
        });
    }
}
const sevkiyatClientService = new SevkiyatClientService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/services/sozlesme-service.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SozlesmeService",
    ()=>SozlesmeService,
    "sozlesmeService",
    ()=>sozlesmeService
]);
/**
 * Sözleşme API servisi.
 * BaseApiService'i miras alır; sözleşmeler listesi, detay, oluşturma, güncelleme ve silme işlemleri.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$base$2d$api$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/services/base-api-service.ts [app-client] (ecmascript)");
;
class SozlesmeService extends __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$base$2d$api$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    basePath = "/api/sozlesmeler";
    async getSozlesmeler(params) {
        const searchParams = new URLSearchParams();
        if (params?.page != null) searchParams.set("page", String(params.page));
        if (params?.pageSize != null) searchParams.set("pageSize", String(params.pageSize));
        if (params?.search != null && params.search.trim() !== "") searchParams.set("search", params.search.trim());
        if (params?.firmaId != null) searchParams.set("firmaId", String(params.firmaId));
        if (params?.tur != null) searchParams.set("tur", params.tur);
        if (params?.durum != null) searchParams.set("durum", params.durum);
        const path = searchParams.toString() > "" ? `${this.basePath}?${searchParams.toString()}` : this.basePath;
        return this.get(path);
    }
    async getSozlesmeById(id) {
        return this.get(`${this.basePath}/${encodeURIComponent(id)}`);
    }
    async createSozlesme(data) {
        return this.post(this.basePath, data);
    }
    async updateSozlesme(id, data) {
        return this.put(`${this.basePath}/${encodeURIComponent(id)}`, data);
    }
    async deleteSozlesme(id) {
        return this.delete(`${this.basePath}/${encodeURIComponent(id)}`);
    }
}
const sozlesmeService = new SozlesmeService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/config/calculation.config.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Hesaplama konfigürasyonu (SSOT)
 *
 * Bu dosya; KDV oranı, ay gün sayısı ve para/locale ayarları için
 * tek kaynak olarak kullanılmalıdır.
 */ /**
 * Varsayılan KDV oranı
 * Örn: %20 -> 0.20
 */ __turbopack_context__.s([
    "getCurrencyCode",
    ()=>getCurrencyCode,
    "getCurrencySymbol",
    ()=>getCurrencySymbol,
    "getGunPerAy",
    ()=>getGunPerAy,
    "getKdvOrani",
    ()=>getKdvOrani,
    "getLocale",
    ()=>getLocale
]);
function getKdvOrani() {
    return 0.2;
}
function getGunPerAy() {
    return 30;
}
function getLocale() {
    return "tr-TR";
}
function getCurrencyCode() {
    return "TRY";
}
function getCurrencySymbol() {
    try {
        const formatter = new Intl.NumberFormat(getLocale(), {
            style: "currency",
            currency: getCurrencyCode()
        });
        const parts = formatter.formatToParts(1);
        const currencyPart = parts.find((p)=>p.type === "currency");
        return currencyPart?.value ?? "₺";
    } catch  {
        return "₺";
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/utils/sozlesme-calculation.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * SSOT: Sözleşme / Sevkiyat hesaplama yardımcıları
 * Bu dosya teklif hesaplama modülündeki yaklaşıma benzer şekilde,
 * Sevkiyat ve SevkiyatUrun verilerinden özet değerler üretir.
 */ __turbopack_context__.s([
    "adaptPrismaSevkiyatForCalculation",
    ()=>adaptPrismaSevkiyatForCalculation,
    "adaptPrismaSozlesmeForCalculation",
    ()=>adaptPrismaSozlesmeForCalculation,
    "calculateHesapDurumu",
    ()=>calculateHesapDurumu,
    "calculateIadeUrunTutar",
    ()=>calculateIadeUrunTutar,
    "calculateSevkiyatIscilik",
    ()=>calculateSevkiyatIscilik,
    "calculateSevkiyatTotals",
    ()=>calculateSevkiyatTotals,
    "calculateSevkiyatTutar",
    ()=>calculateSevkiyatTutar,
    "calculateSozlesmeUrunTutar",
    ()=>calculateSozlesmeUrunTutar,
    "calculateToplamIadeEdilen",
    ()=>calculateToplamIadeEdilen,
    "calculateToplamSevkEdilen",
    ()=>calculateToplamSevkEdilen,
    "calculateUzatmaTutar",
    ()=>calculateUzatmaTutar,
    "formatCurrency",
    ()=>formatCurrency,
    "formatNumber",
    ()=>formatNumber,
    "getSevkiyatDurumuDisplay",
    ()=>getSevkiyatDurumuDisplay,
    "getSozlesmeDurumuDisplay",
    ()=>getSozlesmeDurumuDisplay,
    "getSozlesmeTuruDisplay",
    ()=>getSozlesmeTuruDisplay
]);
/**
 * ============================================================================
 * MERKEZI SÖZLEŞME HESAPLAMA MODÜLÜ
 * ============================================================================
 * 
 * Bu modül tüm sözleşme hesaplamaları için tek kaynak (single source of truth) olarak
 * kullanılmalıdır. Tüm hesaplamalar bu modülden yapılmalı, başka yerde tekrar edilmemelidir.
 * 
 * AMAÇ:
 * - Kod tekrarını önlemek (DRY prensibi)
 * - Hesaplama mantığını tek noktadan yönetmek
 * - Tutarlılık ve bakım kolaylığı sağlamak
 * - Type-safe hesaplamalar yapmak
 * 
 * KULLANIM YERLERİ:
 * - API route'ları (GET /api/sozlesmeler, GET /api/sozlesmeler/[id])
 * - Raporlar (firma-sirali-sozlesme, urun-ihtiyac-listesi)
 * - Dashboard istatistikleri
 * - PDF oluşturma (sozlesme.ts)
 * - Ekstre oluşturma (transformer.ts)
 * - Frontend görünümleri
 * 
 * @module calculation
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/config/calculation.config.ts [app-client] (ecmascript)");
function safeNumber(v) {
    if (v === null || v === undefined) return 0;
    return typeof v === "number" ? v : 0;
}
function adaptPrismaSevkiyatForCalculation(prismaSevkiyat) {
    return {
        id: prismaSevkiyat.id,
        tur: prismaSevkiyat.tur,
        urunleri: (prismaSevkiyat.urunleri || []).map((u)=>({
                id: u.id,
                urunId: u.urunId,
                miktar: Number(u.miktar || 0),
                iscilikUygula: !!u.iscilikUygula
            }))
    };
}
function calculateSevkiyatTotals(sevkiyat) {
    const toplamMiktar = sevkiyat.urunleri.reduce((s, u)=>s + safeNumber(u.miktar), 0);
    const urunAdedi = sevkiyat.urunleri.length;
    const tutar = 0;
    return {
        toplamMiktar,
        urunAdedi,
        tutar
    };
}
;
// ============================================================================
// HELPER FUNCTIONS
// ============================================================================
/**
 * Tarihi normalize et (Date veya string'den Date'e)
 * Null check ile güvenli dönüşüm
 */ function normalizeDate(date) {
    if (!date) return null;
    try {
        const normalized = date instanceof Date ? date : new Date(date);
        // Geçersiz tarih kontrolü
        if (isNaN(normalized.getTime())) {
            return null;
        }
        return normalized;
    } catch  {
        return null;
    }
}
/**
 * Güvenli bölme işlemi (division by zero kontrolü)
 * @param numerator - Pay
 * @param denominator - Payda
 * @param defaultValue - Payda 0 ise döndürülecek varsayılan değer
 * @returns Bölme sonucu veya varsayılan değer
 */ function safeDivide(numerator, denominator, defaultValue = 0) {
    if (denominator === 0 || isNaN(denominator) || !isFinite(denominator)) {
        return defaultValue;
    }
    if (isNaN(numerator) || !isFinite(numerator)) {
        return defaultValue;
    }
    return numerator / denominator;
}
/**
 * Güvenli çarpma işlemi (null/undefined kontrolü)
 * @param values - Çarpılacak değerler
 * @returns Çarpım sonucu
 */ function safeMultiply(...values) {
    return values.reduce((acc, val)=>{
        const num = val ?? 0;
        if (isNaN(num) || !isFinite(num)) {
            return 0;
        }
        if (isNaN(acc) || !isFinite(acc)) {
            return 0;
        }
        return acc * num;
    }, 1);
}
function adaptPrismaSozlesmeForCalculation(prismaSozlesme) {
    return {
        id: prismaSozlesme.id,
        tur: prismaSozlesme.tur,
        durum: prismaSozlesme.durum,
        kiraSuresi: prismaSozlesme.kiraSuresi,
        aylikKiraUcreti: prismaSozlesme.aylikKiraUcreti,
        iscilikUcreti: prismaSozlesme.iscilikUcreti,
        hasarliUrunBedeli: prismaSozlesme.hasarliUrunBedeli,
        teminatBedeli: prismaSozlesme.teminatBedeli,
        geriAlisBedeli: prismaSozlesme.geriAlisBedeli,
        satisBedeli: prismaSozlesme.satisBedeli,
        bitisTarihi: prismaSozlesme.bitisTarihi,
        urunleri: (prismaSozlesme.urunleri || []).map((su)=>({
                id: su.id,
                miktar: su.miktar,
                iscilikUygula: su.iscilikUygula || false
            })),
        sevkiyatlari: (prismaSozlesme.sevkiyatlari || []).map((s)=>({
                id: s.id,
                tur: s.tur,
                tarihi: s.tarihi,
                urunleri: (s.urunleri || []).map((su)=>({
                        id: su.id,
                        miktar: su.miktar,
                        durum: su.durum,
                        iscilikUygula: su.iscilikUygula || false
                    }))
            })),
        uzatmalari: (prismaSozlesme.uzatmalari || []).map((u)=>({
                id: u.id,
                baslagicTarihi: u.baslagicTarihi,
                bitisTarihi: u.bitisTarihi,
                miktar: u.miktar,
                zamliAylikKiraUcreti: u.zamliAylikKiraUcreti
            }))
    };
}
function calculateSozlesmeUrunTutar(urun, sozlesme) {
    // Null/undefined kontrolü
    if (!urun || !sozlesme || !urun.miktar || urun.miktar <= 0) {
        return 0;
    }
    const miktar = urun.miktar;
    const gunPerAy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getGunPerAy"])();
    if (sozlesme.tur === 'KIRALAMA' || sozlesme.tur === 'GERI_ALISLI_SATIS') {
        const kiraSuresi = sozlesme.kiraSuresi ?? 0;
        const aylikKiraUcreti = sozlesme.aylikKiraUcreti ?? 0;
        if (kiraSuresi <= 0 || aylikKiraUcreti <= 0) {
            return 0;
        }
        // Güvenli bölme: kiraSuresi / gunPerAy
        const gunOrani = safeDivide(kiraSuresi, gunPerAy, 0);
        return safeMultiply(miktar, aylikKiraUcreti, gunOrani);
    } else if (sozlesme.tur === 'SATIS') {
        const satisBedeli = sozlesme.satisBedeli ?? 0;
        if (satisBedeli <= 0) {
            return 0;
        }
        return safeMultiply(miktar, satisBedeli);
    }
    return 0;
}
function calculateSevkiyatTutar(sevkiyat, sozlesme) {
    // Null/undefined kontrolü
    if (!sevkiyat || !sozlesme || !sevkiyat.urunleri || sevkiyat.urunleri.length === 0) {
        return 0;
    }
    const sevkTarihi = normalizeDate(sevkiyat.tarihi);
    if (!sevkTarihi) return 0;
    const bitisTarihi = normalizeDate(sozlesme.bitisTarihi) || new Date();
    const gunFarki = Math.ceil((bitisTarihi.getTime() - sevkTarihi.getTime()) / (1000 * 60 * 60 * 24));
    // Negatif gün farkı kontrolü
    if (gunFarki < 0) {
        return 0;
    }
    const gunPerAy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getGunPerAy"])();
    let tutar = 0;
    sevkiyat.urunleri.forEach((urun)=>{
        if (!urun || !urun.miktar || urun.miktar <= 0) {
            return;
        }
        if (sozlesme.tur === 'KIRALAMA' || sozlesme.tur === 'GERI_ALISLI_SATIS') {
            const aylikKiraUcreti = sozlesme.aylikKiraUcreti ?? 0;
            if (aylikKiraUcreti <= 0) {
                return;
            }
            // Güvenli bölme: gunFarki / gunPerAy
            const gunOrani = safeDivide(gunFarki, gunPerAy, 0);
            tutar += safeMultiply(urun.miktar, aylikKiraUcreti, gunOrani);
        } else if (sozlesme.tur === 'SATIS') {
            const satisBedeli = sozlesme.satisBedeli ?? 0;
            if (satisBedeli <= 0) {
                return;
            }
            tutar += safeMultiply(urun.miktar, satisBedeli);
        }
    });
    return tutar;
}
function calculateSevkiyatIscilik(sevkiyat, sozlesme) {
    // Null/undefined kontrolü
    if (!sevkiyat || !sozlesme || sozlesme.tur !== 'KIRALAMA') {
        return 0;
    }
    if (!sevkiyat.urunleri || sevkiyat.urunleri.length === 0) {
        return 0;
    }
    const iscilikUcreti = sozlesme.iscilikUcreti ?? 0;
    if (iscilikUcreti <= 0) {
        return 0;
    }
    return sevkiyat.urunleri.reduce((total, urun)=>{
        if (!urun || !urun.miktar || urun.miktar <= 0 || !urun.iscilikUygula) {
            return total;
        }
        return total + safeMultiply(urun.miktar, iscilikUcreti);
    }, 0);
}
function calculateUzatmaTutar(uzatma) {
    // Null/undefined kontrolü
    if (!uzatma || !uzatma.miktar || uzatma.miktar <= 0) {
        return 0;
    }
    const baslangic = normalizeDate(uzatma.baslagicTarihi);
    const bitis = normalizeDate(uzatma.bitisTarihi);
    if (!baslangic || !bitis) {
        return 0;
    }
    const gunFarki = Math.ceil((bitis.getTime() - baslangic.getTime()) / (1000 * 60 * 60 * 24));
    // Negatif gün farkı kontrolü
    if (gunFarki < 0) {
        return 0;
    }
    const zamliAylikKiraUcreti = uzatma.zamliAylikKiraUcreti ?? 0;
    if (zamliAylikKiraUcreti <= 0) {
        return 0;
    }
    const gunPerAy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getGunPerAy"])();
    // Güvenli bölme: gunFarki / gunPerAy
    const gunOrani = safeDivide(gunFarki, gunPerAy, 0);
    return safeMultiply(uzatma.miktar, zamliAylikKiraUcreti, gunOrani);
}
function calculateIadeUrunTutar(urun, sozlesme) {
    // Null/undefined kontrolü
    if (!urun || !sozlesme || !urun.miktar || urun.miktar <= 0) {
        return 0;
    }
    const miktar = urun.miktar;
    if (sozlesme.tur === 'KIRALAMA') {
        // Kiralama: Hasarlı ise hasar bedeli, sıfır ise 0
        if (urun.durum === 'HASARLI') {
            const hasarliUrunBedeli = sozlesme.hasarliUrunBedeli ?? 0;
            if (hasarliUrunBedeli <= 0) {
                return 0;
            }
            return safeMultiply(miktar, hasarliUrunBedeli);
        }
        return 0;
    } else if (sozlesme.tur === 'GERI_ALISLI_SATIS') {
        // Geri Alışlı Satış: Geri alış bedeli
        const geriAlisBedeli = sozlesme.geriAlisBedeli ?? 0;
        if (geriAlisBedeli <= 0) {
            return 0;
        }
        return safeMultiply(miktar, geriAlisBedeli);
    } else if (sozlesme.tur === 'SATIS') {
        // Satış: Satış bedeli (iade kabul ediliyorsa)
        const satisBedeli = sozlesme.satisBedeli ?? 0;
        if (satisBedeli <= 0) {
            return 0;
        }
        return safeMultiply(miktar, satisBedeli);
    }
    return 0;
}
function calculateToplamSevkEdilen(sevkiyatlari) {
    if (!sevkiyatlari || sevkiyatlari.length === 0) {
        return 0;
    }
    return sevkiyatlari.filter((s)=>s && s.tur === 'SEVK' && s.urunleri && s.urunleri.length > 0).reduce((total, sevk)=>{
        const sevkMiktari = sevk.urunleri.reduce((sum, u)=>{
            const miktar = u?.miktar ?? 0;
            return sum + (miktar > 0 ? miktar : 0);
        }, 0);
        return total + sevkMiktari;
    }, 0);
}
function calculateToplamIadeEdilen(sevkiyatlari) {
    if (!sevkiyatlari || sevkiyatlari.length === 0) {
        return 0;
    }
    return sevkiyatlari.filter((s)=>s && s.tur === 'IADE' && s.urunleri && s.urunleri.length > 0).reduce((total, iade)=>{
        const iadeMiktari = iade.urunleri.reduce((sum, u)=>{
            const miktar = u?.miktar ?? 0;
            return sum + (miktar > 0 ? miktar : 0);
        }, 0);
        return total + iadeMiktari;
    }, 0);
}
function calculateHesapDurumu(sozlesme, options = {}) {
    // Null/undefined kontrolü
    if (!sozlesme) {
        throw new Error('Sözleşme verisi gerekli');
    }
    // Varsayılan değerler ve config'den KDV oranı
    const { toplamOdeme = 0, toplamIskonto = 0, kdvOrani = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getKdvOrani"])() } = options;
    // KDV oranı validasyonu
    if (kdvOrani < 0 || kdvOrani > 1 || isNaN(kdvOrani) || !isFinite(kdvOrani)) {
        throw new Error(`Geçersiz KDV oranı: ${kdvOrani}. 0 ile 1 arasında olmalıdır.`);
    }
    // ========== 1. SÖZLEŞME BEDELİ HESAPLAMALARI ==========
    const toplamSozlesmeUrunTutar = sozlesme.urunleri.reduce((total, urun)=>total + calculateSozlesmeUrunTutar(urun, sozlesme), 0);
    const toplamIscilikTutar = sozlesme.tur === 'KIRALAMA' ? sozlesme.urunleri.filter((item)=>item && item.iscilikUygula && item.miktar && item.miktar > 0).reduce((sum, item)=>{
        const miktar = item.miktar ?? 0;
        const iscilikUcreti = sozlesme.iscilikUcreti ?? 0;
        return sum + safeMultiply(miktar, iscilikUcreti);
    }, 0) : 0;
    const sozlesmeUrunKDV = (toplamSozlesmeUrunTutar + toplamIscilikTutar) * kdvOrani;
    const sozlesmeBedeli = toplamSozlesmeUrunTutar + toplamIscilikTutar + sozlesmeUrunKDV;
    // ========== 2. CARİ KİRA BEDELİ HESAPLAMALARI (SEVKİYAT BAZLI) ==========
    const sevkSevkiyatlari = sozlesme.sevkiyatlari.filter((s)=>s.tur === 'SEVK');
    const totalSevkTutar = sevkSevkiyatlari.reduce((total, sevk)=>total + calculateSevkiyatTutar(sevk, sozlesme), 0);
    const totalSevkiyatIscilik = sevkSevkiyatlari.reduce((total, sevk)=>total + calculateSevkiyatIscilik(sevk, sozlesme), 0);
    const sevkiyatKDV = (totalSevkTutar + totalSevkiyatIscilik) * kdvOrani;
    const cariKiraBedeli = totalSevkTutar + totalSevkiyatIscilik + sevkiyatKDV;
    // ========== 3. UZATMA KİRA BEDELİ HESAPLAMALARI ==========
    const totalUzatmaTutar = sozlesme.uzatmalari.reduce((total, uzatma)=>total + calculateUzatmaTutar(uzatma), 0);
    const uzatmaKDV = totalUzatmaTutar * kdvOrani;
    const uzatmaKiraBedeli = totalUzatmaTutar + uzatmaKDV;
    // ========== 4. HASARLI BEDELİ HESAPLAMALARI ==========
    const iadeSevkiyatlari = sozlesme.sevkiyatlari.filter((s)=>s.tur === 'IADE');
    const totalIadeTutar = iadeSevkiyatlari.reduce((total, iade)=>{
        return total + iade.urunleri.reduce((sum, u)=>sum + calculateIadeUrunTutar(u, sozlesme), 0);
    }, 0);
    const iadeKDV = totalIadeTutar * kdvOrani;
    const hasarliBedeli = totalIadeTutar + iadeKDV;
    // ========== 5. EKSİK BEDELİ HESAPLAMALARI ==========
    const toplamSevkEdilen = calculateToplamSevkEdilen(sozlesme.sevkiyatlari);
    const toplamIadeEdilen = calculateToplamIadeEdilen(sozlesme.sevkiyatlari);
    const eksikMiktar = toplamSevkEdilen - toplamIadeEdilen;
    const teminatBedeli = sozlesme.teminatBedeli ?? 0;
    const eksikTutar = eksikMiktar > 0 && teminatBedeli > 0 ? safeMultiply(eksikMiktar, teminatBedeli) : 0;
    const eksikKDV = safeMultiply(eksikTutar, kdvOrani);
    const eksikBedeli = eksikTutar + eksikKDV;
    // ========== 6. GENEL TOPLAM HESAPLAMA ==========
    let genelToplam = 0;
    // Uzatma Kira Bedeli + Hasarlı Bedeli (her zaman dahil)
    genelToplam += uzatmaKiraBedeli + hasarliBedeli;
    // Sözleşme Bedeli ile Cari Kira Bedeli'nden büyük olanı
    genelToplam += Math.max(sozlesmeBedeli, cariKiraBedeli);
    // Eksik Bedeli sadece sözleşme durumu "BITMIS" ise
    if (sozlesme.durum === 'BITMIS') {
        genelToplam += eksikBedeli;
    }
    // ========== 7. KALAN BORÇ HESAPLAMA ==========
    const kalanBorc = genelToplam - toplamOdeme - toplamIskonto;
    // ========== RETURN ==========
    return {
        sozlesmeBedeli,
        cariKiraBedeli,
        uzatmaKiraBedeli,
        hasarliBedeli,
        eksikBedeli,
        genelToplam,
        kalanBorc,
        araHesaplamalar: {
            toplamSozlesmeUrunTutar,
            toplamIscilikTutar,
            sozlesmeUrunKDV,
            totalSevkTutar,
            totalSevkiyatIscilik,
            sevkiyatKDV,
            totalUzatmaTutar,
            uzatmaKDV,
            totalIadeTutar,
            iadeKDV,
            eksikMiktar,
            eksikTutar,
            eksikKDV,
            toplamSevkEdilen,
            toplamIadeEdilen
        }
    };
}
function getSozlesmeTuruDisplay(tur) {
    const displayMap = {
        'KIRALAMA': 'Kiralama',
        'SATIS': 'Satış',
        'GERI_ALISLI_SATIS': 'Geri Alışlı Satış'
    };
    return displayMap[tur] || tur;
}
function getSozlesmeDurumuDisplay(durum) {
    const displayMap = {
        'TASLAK': 'Taslak',
        'AKTIF': 'Aktif',
        'BITMIS': 'Bitmiş'
    };
    return displayMap[durum] || durum;
}
function getSevkiyatDurumuDisplay(durum) {
    const displayMap = {
        'TASLAK': 'Taslak',
        'ONAY_BEKLIYOR': 'Onay Bekliyor',
        'REDDEDILDI': 'Reddedildi',
        'ONAYLANDI': 'Onaylandı',
        'IRSALIYE_OLUSTURULDU': 'İrsaliye Oluşturuldu',
        'SEVK_TAMAMLANDI': 'Sevk Tamamlandı',
        'IPTAL': 'İptal'
    };
    return displayMap[durum] || durum;
}
function formatCurrency(amount) {
    const safeAmount = amount ?? 0;
    if (isNaN(safeAmount) || !isFinite(safeAmount)) {
        return new Intl.NumberFormat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLocale"])(), {
            style: 'currency',
            currency: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCurrencyCode"])(),
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(0);
    }
    return new Intl.NumberFormat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLocale"])(), {
        style: 'currency',
        currency: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCurrencyCode"])(),
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(safeAmount);
}
function formatNumber(value) {
    const safeValue = value ?? 0;
    if (isNaN(safeValue) || !isFinite(safeValue)) {
        return new Intl.NumberFormat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLocale"])(), {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(0);
    }
    return new Intl.NumberFormat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLocale"])(), {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(safeValue);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/utils/format.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Format Utility Fonksiyonları
 * PDF ve UI için formatlama işlemleri
 */ /**
 * Para birimi formatlaması (Türk Lirası)
 */ __turbopack_context__.s([
    "formatCurrency",
    ()=>formatCurrency,
    "formatCurrencyNumber",
    ()=>formatCurrencyNumber,
    "formatDate",
    ()=>formatDate,
    "formatFirmaAdres",
    ()=>formatFirmaAdres,
    "formatFirmaIletisim",
    ()=>formatFirmaIletisim,
    "formatPhoneInput",
    ()=>formatPhoneInput,
    "formatYetkilileri",
    ()=>formatYetkilileri,
    "getTeklifTuruDisplay",
    ()=>getTeklifTuruDisplay,
    "safeParseFloat",
    ()=>safeParseFloat,
    "safeString",
    ()=>safeString
]);
function formatCurrency(amount) {
    return new Intl.NumberFormat('tr-TR', {
        style: 'currency',
        currency: 'TRY',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount);
}
function formatCurrencyNumber(amount) {
    return new Intl.NumberFormat('tr-TR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount);
}
function formatDate(date) {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return new Intl.DateTimeFormat('tr-TR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    }).format(dateObj);
}
function getTeklifTuruDisplay(tur) {
    const displayNames = {
        'KIRALAMA': 'Kiralama',
        'SATIS': 'Satış',
        'GERI_ALISLI_SATIS': 'Geri Alışlı Satış'
    };
    return displayNames[tur] || tur;
}
function formatYetkilileri(yetkilileri) {
    if (!yetkilileri || yetkilileri.length === 0) {
        return '';
    }
    return yetkilileri.map((y)=>{
        let result = y.adSoyad;
        if (y.gorev) {
            result += ` (${y.gorev})`;
        }
        if (y.telefon) {
            result += ` - ${y.telefon}`;
        }
        return result;
    }).join(', ');
}
function formatFirmaAdres(firma) {
    let adres = `${firma.adres}, ${firma.ilce}/${firma.sehir}`;
    if (firma.postaKodu) {
        adres += ` ${firma.postaKodu}`;
    }
    return adres;
}
function formatFirmaIletisim(firma) {
    const iletisim = [];
    if (firma.telefon) {
        iletisim.push(`Tel: ${firma.telefon}`);
    }
    if (firma.email) {
        iletisim.push(`E-posta: ${firma.email}`);
    }
    return iletisim.join(' | ');
}
function safeParseFloat(value, defaultValue = 0) {
    if (typeof value === 'number') return value;
    if (typeof value === 'string') {
        const parsed = parseFloat(value);
        return isNaN(parsed) ? defaultValue : parsed;
    }
    return defaultValue;
}
function safeString(value) {
    if (value === null || value === undefined) return '';
    return String(value);
}
function formatPhoneInput(value) {
    const digits = (value ?? '').replace(/\D/g, '');
    if (digits.length === 0) return '';
    const withLeadingZero = digits.startsWith('0') ? digits : `0${digits}`;
    const limited = withLeadingZero.slice(0, 11);
    if (limited.length <= 1) return limited;
    const parts = [
        limited.slice(0, 1)
    ];
    if (limited.length > 1) parts.push(limited.slice(1, 4));
    if (limited.length > 4) parts.push(limited.slice(4, 7));
    if (limited.length > 7) parts.push(limited.slice(7, 9));
    if (limited.length > 9) parts.push(limited.slice(9, 11));
    return parts.filter(Boolean).join(' ');
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/card.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Card",
    ()=>Card,
    "CardAction",
    ()=>CardAction,
    "CardContent",
    ()=>CardContent,
    "CardDescription",
    ()=>CardDescription,
    "CardFooter",
    ()=>CardFooter,
    "CardHeader",
    ()=>CardHeader,
    "CardTitle",
    ()=>CardTitle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
;
;
function Card({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6 shadow-sm", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.tsx",
        lineNumber: 7,
        columnNumber: 5
    }, this);
}
_c = Card;
function CardHeader({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-header",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
_c1 = CardHeader;
function CardTitle({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-title",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("leading-none font-semibold", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
_c2 = CardTitle;
function CardDescription({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-description",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-muted-foreground text-sm", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.tsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
_c3 = CardDescription;
function CardAction({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-action",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.tsx",
        lineNumber: 53,
        columnNumber: 5
    }, this);
}
_c4 = CardAction;
function CardContent({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-content",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("px-6", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.tsx",
        lineNumber: 66,
        columnNumber: 5
    }, this);
}
_c5 = CardContent;
function CardFooter({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "card-footer",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex items-center px-6 [.border-t]:pt-6", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/card.tsx",
        lineNumber: 76,
        columnNumber: 5
    }, this);
}
_c6 = CardFooter;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6;
__turbopack_context__.k.register(_c, "Card");
__turbopack_context__.k.register(_c1, "CardHeader");
__turbopack_context__.k.register(_c2, "CardTitle");
__turbopack_context__.k.register(_c3, "CardDescription");
__turbopack_context__.k.register(_c4, "CardAction");
__turbopack_context__.k.register(_c5, "CardContent");
__turbopack_context__.k.register(_c6, "CardFooter");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/ui/table.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Table",
    ()=>Table,
    "TableBody",
    ()=>TableBody,
    "TableCaption",
    ()=>TableCaption,
    "TableCell",
    ()=>TableCell,
    "TableFooter",
    ()=>TableFooter,
    "TableHead",
    ()=>TableHead,
    "TableHeader",
    ()=>TableHeader,
    "TableRow",
    ()=>TableRow
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-client] (ecmascript)");
"use client";
;
;
function Table({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "data-slot": "table-container",
        className: "relative w-full overflow-x-auto",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
            "data-slot": "table",
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("w-full caption-bottom text-sm", className),
            ...props
        }, void 0, false, {
            fileName: "[project]/src/components/ui/table.tsx",
            lineNumber: 13,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/ui/table.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
_c = Table;
function TableHeader({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
        "data-slot": "table-header",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("[&_tr]:border-b", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/table.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
_c1 = TableHeader;
function TableBody({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
        "data-slot": "table-body",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("[&_tr:last-child]:border-0", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/table.tsx",
        lineNumber: 34,
        columnNumber: 5
    }, this);
}
_c2 = TableBody;
function TableFooter({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tfoot", {
        "data-slot": "table-footer",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("bg-muted/50 border-t font-medium [&>tr]:last:border-b-0", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/table.tsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
_c3 = TableFooter;
function TableRow({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
        "data-slot": "table-row",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/table.tsx",
        lineNumber: 57,
        columnNumber: 5
    }, this);
}
_c4 = TableRow;
function TableHead({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
        "data-slot": "table-head",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/table.tsx",
        lineNumber: 70,
        columnNumber: 5
    }, this);
}
_c5 = TableHead;
function TableCell({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
        "data-slot": "table-cell",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/table.tsx",
        lineNumber: 83,
        columnNumber: 5
    }, this);
}
_c6 = TableCell;
function TableCaption({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("caption", {
        "data-slot": "table-caption",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("text-muted-foreground mt-4 text-sm", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/src/components/ui/table.tsx",
        lineNumber: 99,
        columnNumber: 5
    }, this);
}
_c7 = TableCaption;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7;
__turbopack_context__.k.register(_c, "Table");
__turbopack_context__.k.register(_c1, "TableHeader");
__turbopack_context__.k.register(_c2, "TableBody");
__turbopack_context__.k.register(_c3, "TableFooter");
__turbopack_context__.k.register(_c4, "TableRow");
__turbopack_context__.k.register(_c5, "TableHead");
__turbopack_context__.k.register(_c6, "TableCell");
__turbopack_context__.k.register(_c7, "TableCaption");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SevkiyatHareketleriTable",
    ()=>SevkiyatHareketleriTable
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$table$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-table/build/lib/index.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/table-core/build/lib/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/sonner/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$sevkiyat$2d$client$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/services/sevkiyat-client.service.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$sozlesme$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/services/sozlesme-service.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$sozlesme$2d$calculation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils/sozlesme-calculation.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils/format.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/table.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/input.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
function buildSozlesmeSummary(sozlesme) {
    return {
        tur: sozlesme.tur,
        bitisTarihi: sozlesme.bitisTarihi,
        aylikKiraUcreti: sozlesme.aylikKiraUcreti,
        // API tarafında satis bedeli "satisBirimUcreti" olarak geliyor, hesaplama modülüne burada eşliyoruz
        satisBedeli: sozlesme.satisBirimUcreti
    };
}
function computeCariSureDays(sevkiyatTarihi, bitis) {
    if (!sevkiyatTarihi || !bitis) return null;
    const start = new Date(sevkiyatTarihi);
    const end = new Date(bitis);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return null;
    const diffMs = end.getTime() - start.getTime();
    const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    return days < 0 ? 0 : days;
}
function computeRowTutar(row, sozlesmeSummary) {
    if (!sozlesmeSummary) return 0;
    const sevkiyat = {
        id: row.sevkiyatId,
        tur: "SEVK",
        tarihi: row.sevkiyatTarihi,
        urunleri: [
            {
                id: row.sevkiyatUrunId,
                miktar: row.tamMiktar,
                durum: "SIFIR",
                iscilikUygula: false
            }
        ]
    };
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$sozlesme$2d$calculation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculateSevkiyatTutar"])(sevkiyat, sozlesmeSummary);
}
function flattenSevkiyatlar(sevkiyatlar, sozlesmeSummary) {
    const rows = [];
    for (const sevkiyat of sevkiyatlar){
        if (!sevkiyat.urunleri || sevkiyat.urunleri.length === 0) continue;
        for (const urun of sevkiyat.urunleri){
            const tamMiktar = urun.miktar ?? 0;
            const yarimMiktar = 0 // Şimdilik sabit, ileride alan eklenirse buradan güncellenir
            ;
            const toplamMiktar = tamMiktar + yarimMiktar;
            const cariSure = computeCariSureDays(sevkiyat.tarihi, sozlesmeSummary?.bitisTarihi ?? null);
            const rowTutar = computeRowTutar({
                id: "",
                sevkiyatId: sevkiyat.id,
                sevkiyatUrunId: urun.id,
                urunId: urun.urunId,
                sevkiyatNo: sevkiyat.id,
                sevkiyatTarihi: sevkiyat.tarihi,
                urunAdi: urun.urun?.ad ?? "",
                tamMiktar,
                yarimMiktar,
                toplamMiktar,
                baslangic: sevkiyat.tarihi,
                bitis: sozlesmeSummary?.bitisTarihi ?? null,
                cariSure,
                tutar: 0
            }, sozlesmeSummary);
            rows.push({
                id: `${sevkiyat.id}-${urun.id}`,
                sevkiyatId: sevkiyat.id,
                sevkiyatUrunId: urun.id,
                urunId: urun.urunId,
                sevkiyatNo: sevkiyat.id,
                sevkiyatTarihi: sevkiyat.tarihi,
                urunAdi: urun.urun?.ad ?? "",
                tamMiktar,
                yarimMiktar,
                toplamMiktar,
                baslangic: sevkiyat.tarihi,
                bitis: sozlesmeSummary?.bitisTarihi ?? null,
                cariSure,
                tutar: rowTutar
            });
        }
    }
    return rows;
}
function EditableCell({ getValue, row, column, table }) {
    _s();
    const initialValue = getValue();
    const [value, setValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialValue ?? "");
    const [isEditing, setIsEditing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EditableCell.useEffect": ()=>{
            if (!isEditing) {
                setValue(initialValue ?? "");
            }
        }
    }["EditableCell.useEffect"], [
        initialValue,
        isEditing
    ]);
    const commitChange = ()=>{
        setIsEditing(false);
        const numericValue = typeof value === "string" ? Number(value) : value;
        if (!Number.isFinite(numericValue)) {
            setValue(initialValue ?? "");
            return;
        }
        table.options.meta?.updateData(row.index, column.id, numericValue);
    };
    const cancelChange = ()=>{
        setIsEditing(false);
        setValue(initialValue ?? "");
    };
    if (!isEditing) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
            className: "block cursor-pointer text-right",
            onClick: ()=>{
                setIsEditing(true);
            },
            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$sozlesme$2d$calculation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatNumber"])(initialValue ?? 0)
        }, void 0, false, {
            fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
            lineNumber: 194,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
        type: "number",
        autoFocus: true,
        className: "h-8 w-20 text-right",
        value: value,
        onChange: (event)=>{
            const next = event.target.value;
            setValue(next === "" ? "" : Number(next));
        },
        onBlur: commitChange,
        onKeyDown: (event)=>{
            if (event.key === "Enter") {
                event.preventDefault();
                commitChange();
            }
            if (event.key === "Escape") {
                event.preventDefault();
                cancelChange();
            }
        }
    }, void 0, false, {
        fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
        lineNumber: 206,
        columnNumber: 5
    }, this);
}
_s(EditableCell, "lJBcGxVIAl0LlPmIwP4g9L6wn78=");
_c = EditableCell;
function SevkiyatHareketleriTable({ sozlesmeId }) {
    _s1();
    const [rows, setRows] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [sozlesmeSummary, setSozlesmeSummary] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SevkiyatHareketleriTable.useEffect": ()=>{
            let isMounted = true;
            async function loadData() {
                try {
                    const [sozlesmeRes, sevkiyatRes] = await Promise.all([
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$sozlesme$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sozlesmeService"].getSozlesmeById(sozlesmeId),
                        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$sevkiyat$2d$client$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sevkiyatClientService"].getSevkiyatlar({
                            sozlesmeId,
                            page: 1,
                            pageSize: 500
                        })
                    ]);
                    if (!isMounted) return;
                    const sozlesmeData = sozlesmeRes.data;
                    const sevkiyatData = sevkiyatRes.data?.data ?? [];
                    const summary = sozlesmeData ? buildSozlesmeSummary(sozlesmeData) : null;
                    setSozlesmeSummary(summary);
                    const flattened = flattenSevkiyatlar(sevkiyatData, summary);
                    setRows(flattened);
                } catch (error) {
                    if (!isMounted) return;
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].error("Sevkiyat hareketleri yüklenirken bir hata oluştu.");
                }
            }
            void loadData();
            return ({
                "SevkiyatHareketleriTable.useEffect": ()=>{
                    isMounted = false;
                }
            })["SevkiyatHareketleriTable.useEffect"];
        }
    }["SevkiyatHareketleriTable.useEffect"], [
        sozlesmeId
    ]);
    const columns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SevkiyatHareketleriTable.useMemo[columns]": ()=>[
                {
                    accessorKey: "sevkiyatNo",
                    header: "Sevkiyat No",
                    cell: {
                        "SevkiyatHareketleriTable.useMemo[columns]": ({ row })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-medium",
                                children: row.original.sevkiyatNo
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                lineNumber: 276,
                                columnNumber: 28
                            }, this)
                    }["SevkiyatHareketleriTable.useMemo[columns]"]
                },
                {
                    accessorKey: "sevkiyatTarihi",
                    header: "Sevkiyat Tarihi",
                    cell: {
                        "SevkiyatHareketleriTable.useMemo[columns]": ({ row })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDate"])(row.original.sevkiyatTarihi)
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                lineNumber: 281,
                                columnNumber: 28
                            }, this)
                    }["SevkiyatHareketleriTable.useMemo[columns]"]
                },
                {
                    accessorKey: "urunAdi",
                    header: "Ürün",
                    cell: {
                        "SevkiyatHareketleriTable.useMemo[columns]": ({ row })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "truncate max-w-[180px] inline-block align-middle",
                                children: row.original.urunAdi
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                lineNumber: 286,
                                columnNumber: 28
                            }, this)
                    }["SevkiyatHareketleriTable.useMemo[columns]"]
                },
                {
                    accessorKey: "tamMiktar",
                    header: {
                        "SevkiyatHareketleriTable.useMemo[columns]": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-right",
                                children: "Tam Miktar"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                lineNumber: 290,
                                columnNumber: 23
                            }, this)
                    }["SevkiyatHareketleriTable.useMemo[columns]"],
                    cell: {
                        "SevkiyatHareketleriTable.useMemo[columns]": (ctx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-end",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(EditableCell, {
                                    ...ctx
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                    lineNumber: 293,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                lineNumber: 292,
                                columnNumber: 11
                            }, this)
                    }["SevkiyatHareketleriTable.useMemo[columns]"]
                },
                {
                    accessorKey: "yarimMiktar",
                    header: {
                        "SevkiyatHareketleriTable.useMemo[columns]": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-right",
                                children: "Yarım Miktar"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                lineNumber: 299,
                                columnNumber: 23
                            }, this)
                    }["SevkiyatHareketleriTable.useMemo[columns]"],
                    cell: {
                        "SevkiyatHareketleriTable.useMemo[columns]": ({ row })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "block text-right text-muted-foreground",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$sozlesme$2d$calculation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatNumber"])(row.original.yarimMiktar)
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                lineNumber: 301,
                                columnNumber: 11
                            }, this)
                    }["SevkiyatHareketleriTable.useMemo[columns]"]
                },
                {
                    accessorKey: "toplamMiktar",
                    header: {
                        "SevkiyatHareketleriTable.useMemo[columns]": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-right",
                                children: "Toplam Miktar"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                lineNumber: 308,
                                columnNumber: 23
                            }, this)
                    }["SevkiyatHareketleriTable.useMemo[columns]"],
                    cell: {
                        "SevkiyatHareketleriTable.useMemo[columns]": ({ row })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "block text-right",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$sozlesme$2d$calculation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatNumber"])(row.original.toplamMiktar)
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                lineNumber: 310,
                                columnNumber: 11
                            }, this)
                    }["SevkiyatHareketleriTable.useMemo[columns]"]
                },
                {
                    accessorKey: "baslangic",
                    header: "Başlangıç",
                    cell: {
                        "SevkiyatHareketleriTable.useMemo[columns]": ({ row })=>row.original.baslangic ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDate"])(row.original.baslangic)
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                lineNumber: 317,
                                columnNumber: 36
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "-"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                lineNumber: 317,
                                columnNumber: 88
                            }, this)
                    }["SevkiyatHareketleriTable.useMemo[columns]"]
                },
                {
                    accessorKey: "bitis",
                    header: "Bitiş",
                    cell: {
                        "SevkiyatHareketleriTable.useMemo[columns]": ({ row })=>row.original.bitis ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatDate"])(row.original.bitis)
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                lineNumber: 323,
                                columnNumber: 32
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "-"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                lineNumber: 323,
                                columnNumber: 80
                            }, this)
                    }["SevkiyatHareketleriTable.useMemo[columns]"]
                },
                {
                    accessorKey: "cariSure",
                    header: {
                        "SevkiyatHareketleriTable.useMemo[columns]": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-right",
                                children: "Cari Süre (gün)"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                lineNumber: 327,
                                columnNumber: 23
                            }, this)
                    }["SevkiyatHareketleriTable.useMemo[columns]"],
                    cell: {
                        "SevkiyatHareketleriTable.useMemo[columns]": ({ row })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "block text-right",
                                children: row.original.cariSure != null ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$sozlesme$2d$calculation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatNumber"])(row.original.cariSure) : "-"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                lineNumber: 329,
                                columnNumber: 11
                            }, this)
                    }["SevkiyatHareketleriTable.useMemo[columns]"]
                },
                {
                    accessorKey: "tutar",
                    header: {
                        "SevkiyatHareketleriTable.useMemo[columns]": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-right",
                                children: "Tutar"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                lineNumber: 336,
                                columnNumber: 23
                            }, this)
                    }["SevkiyatHareketleriTable.useMemo[columns]"],
                    cell: {
                        "SevkiyatHareketleriTable.useMemo[columns]": ({ row })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "block text-right",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$sozlesme$2d$calculation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatCurrency"])(row.original.tutar)
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                lineNumber: 338,
                                columnNumber: 11
                            }, this)
                    }["SevkiyatHareketleriTable.useMemo[columns]"]
                }
            ]
    }["SevkiyatHareketleriTable.useMemo[columns]"], []);
    const table = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$table$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useReactTable"])({
        data: rows,
        columns,
        getCoreRowModel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCoreRowModel"])(),
        meta: {
            updateData: {
                "SevkiyatHareketleriTable.useReactTable[table]": (rowIndex, columnId, value)=>{
                    if (columnId !== "tamMiktar") return;
                    setRows({
                        "SevkiyatHareketleriTable.useReactTable[table]": (oldRows)=>{
                            const currentRow = oldRows[rowIndex];
                            if (!currentRow) return oldRows;
                            const prevRow = {
                                ...currentRow
                            };
                            const nextTamMiktar = Number(value);
                            if (!Number.isFinite(nextTamMiktar) || nextTamMiktar < 0) {
                                return oldRows;
                            }
                            const nextRows = [
                                ...oldRows
                            ];
                            const updatedRow = {
                                ...currentRow,
                                tamMiktar: nextTamMiktar,
                                toplamMiktar: nextTamMiktar + currentRow.yarimMiktar
                            };
                            updatedRow.tutar = computeRowTutar(updatedRow, sozlesmeSummary);
                            nextRows[rowIndex] = updatedRow;
                            void ({
                                "SevkiyatHareketleriTable.useReactTable[table]": async ()=>{
                                    try {
                                        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$sevkiyat$2d$client$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sevkiyatClientService"].updateSevkiyatUrunMiktarForSozlesme({
                                            sozlesmeId,
                                            sevkiyatId: updatedRow.sevkiyatId,
                                            urunId: updatedRow.urunId,
                                            miktar: nextTamMiktar
                                        });
                                        if (!response.success) {
                                            throw new Error(response.error || "Sevkiyat ürünü güncellenemedi");
                                        }
                                    } catch (error) {
                                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].error("Miktar güncellenemedi, eski değer geri yüklendi.");
                                        setRows({
                                            "SevkiyatHareketleriTable.useReactTable[table]": (current)=>current.map({
                                                    "SevkiyatHareketleriTable.useReactTable[table]": (row, index)=>index === rowIndex ? prevRow : row
                                                }["SevkiyatHareketleriTable.useReactTable[table]"])
                                        }["SevkiyatHareketleriTable.useReactTable[table]"]);
                                    }
                                }
                            })["SevkiyatHareketleriTable.useReactTable[table]"]();
                            return nextRows;
                        }
                    }["SevkiyatHareketleriTable.useReactTable[table]"]);
                }
            }["SevkiyatHareketleriTable.useReactTable[table]"]
        }
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
        className: "cursor-pointer",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                className: "flex flex-row items-center justify-between space-y-0 pb-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                            children: "Sevkiyat Hareketleri"
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                            lineNumber: 407,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardDescription"], {
                            children: "Sözleşmeye bağlı sevkiyat satırları"
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                            lineNumber: 408,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                    lineNumber: 406,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                lineNumber: 405,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CardContent"], {
                className: "space-y-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Table"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableHeader"], {
                            children: table.getHeaderGroups().map((headerGroup)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableRow"], {
                                    children: headerGroup.headers.map((header)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableHead"], {
                                            children: header.isPlaceholder ? null : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$table$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["flexRender"])(header.column.columnDef.header, header.getContext())
                                        }, header.id, false, {
                                            fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                            lineNumber: 417,
                                            columnNumber: 19
                                        }, this))
                                }, headerGroup.id, false, {
                                    fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                    lineNumber: 415,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                            lineNumber: 413,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableBody"], {
                            children: table.getRowModel().rows.length ? table.getRowModel().rows.map((row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableRow"], {
                                    children: row.getVisibleCells().map((cell)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableCell"], {
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$table$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["flexRender"])(cell.column.columnDef.cell, cell.getContext())
                                        }, cell.id, false, {
                                            fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                            lineNumber: 431,
                                            columnNumber: 21
                                        }, this))
                                }, row.id, false, {
                                    fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                    lineNumber: 429,
                                    columnNumber: 17
                                }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableRow"], {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableCell"], {
                                    colSpan: columns.length,
                                    className: "h-24 text-center",
                                    children: "Henüz sevkiyat hareketi bulunmuyor."
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                    lineNumber: 439,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                                lineNumber: 438,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                            lineNumber: 426,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                    lineNumber: 412,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
                lineNumber: 411,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-hareketleri-table.tsx",
        lineNumber: 404,
        columnNumber: 5
    }, this);
}
_s1(SevkiyatHareketleriTable, "H+9qxXffS40uh2J3YxaHkonneNg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$table$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useReactTable"]
    ];
});
_c1 = SevkiyatHareketleriTable;
var _c, _c1;
__turbopack_context__.k.register(_c, "EditableCell");
__turbopack_context__.k.register(_c1, "SevkiyatHareketleriTable");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_d4247f22._.js.map