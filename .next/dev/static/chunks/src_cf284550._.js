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
    /** Sözleşmeye ait sevkiyatları getirir (sayfalama yok, tümü) */ async getSevkiyatlarBySozlesme(sozlesmeId) {
        const res = await this.get(`${this.basePath}?sozlesmeId=${encodeURIComponent(sozlesmeId)}&pageSize=9999`);
        if (res.data) {
            return {
                data: res.data.data,
                success: true
            };
        }
        return {
            data: undefined,
            success: false,
            error: res.error
        };
    }
    async createSevkiyat(data) {
        return this.post(this.basePath, data);
    }
    /** Inline güncelleme: tarih ve/veya urunleri (tek satırlık sevkiyat için) */ async updateSevkiyat(id, data) {
        return this.put(`${this.basePath}/${encodeURIComponent(id)}`, data);
    }
    async deleteSevkiyat(id) {
        return this.delete(`${this.basePath}/${encodeURIComponent(id)}`);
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
}
const sevkiyatClientService = new SevkiyatClientService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SevkiyatTable",
    ()=>SevkiyatTable
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$dnd$2d$kit$2f$core$2f$dist$2f$core$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@dnd-kit/core/dist/core.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$dnd$2d$kit$2f$modifiers$2f$dist$2f$modifiers$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@dnd-kit/modifiers/dist/modifiers.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$dnd$2d$kit$2f$sortable$2f$dist$2f$sortable$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@dnd-kit/sortable/dist/sortable.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$dnd$2d$kit$2f$utilities$2f$dist$2f$utilities$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@dnd-kit/utilities/dist/utilities.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$table$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-table/build/lib/index.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/table-core/build/lib/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ellipsis$2d$vertical$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__EllipsisVertical$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/ellipsis-vertical.js [app-client] (ecmascript) <export default as EllipsisVertical>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$grip$2d$vertical$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GripVertical$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/grip-vertical.js [app-client] (ecmascript) <export default as GripVertical>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/plus.js [app-client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/sonner/dist/index.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/dropdown-menu.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/input.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/select.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/table.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/config/calculation.config.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$sozlesme$2d$calculation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils/sozlesme-calculation.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$sevkiyat$2d$client$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/services/sevkiyat-client.service.ts [app-client] (ecmascript)");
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
;
;
;
;
;
;
function DragHandle({ id }) {
    _s();
    const { attributes, listeners } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$dnd$2d$kit$2f$sortable$2f$dist$2f$sortable$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSortable"])({
        id
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
        ...attributes,
        ...listeners,
        variant: "ghost",
        size: "icon",
        className: "text-muted-foreground size-7 hover:bg-transparent cursor-move",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$grip$2d$vertical$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GripVertical$3e$__["GripVertical"], {
                className: "text-muted-foreground size-3"
            }, void 0, false, {
                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                lineNumber: 82,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "sr-only",
                children: "Sırala"
            }, void 0, false, {
                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                lineNumber: 83,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
        lineNumber: 75,
        columnNumber: 5
    }, this);
}
_s(DragHandle, "BTXv81LpX0oD8Onvhjl5Hz/xyys=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$dnd$2d$kit$2f$sortable$2f$dist$2f$sortable$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSortable"]
    ];
});
_c = DragHandle;
function SevkiyatTable({ sozlesmeId, firmaId, sevkiyatlar: initialSevkiyatlar, sozlesme, urunler, onRefresh }) {
    _s1();
    var _s = __turbopack_context__.k.signature();
    const [sevkiyatlar, setSevkiyatlar] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"](initialSevkiyatlar);
    const [adding, setAdding] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"](false);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "SevkiyatTable.useEffect": ()=>{
            setSevkiyatlar(initialSevkiyatlar);
        }
    }["SevkiyatTable.useEffect"], [
        initialSevkiyatlar
    ]);
    const sortableId = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]();
    const sensors = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$dnd$2d$kit$2f$core$2f$dist$2f$core$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSensors"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$dnd$2d$kit$2f$core$2f$dist$2f$core$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSensor"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$dnd$2d$kit$2f$core$2f$dist$2f$core$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MouseSensor"], {}), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$dnd$2d$kit$2f$core$2f$dist$2f$core$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSensor"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$dnd$2d$kit$2f$core$2f$dist$2f$core$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TouchSensor"], {}), (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$dnd$2d$kit$2f$core$2f$dist$2f$core$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSensor"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$dnd$2d$kit$2f$core$2f$dist$2f$core$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KeyboardSensor"], {}));
    const sevkiyatClientService = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"]({
        "SevkiyatTable.useMemo[sevkiyatClientService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$sevkiyat$2d$client$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SevkiyatClientService"]()
    }["SevkiyatTable.useMemo[sevkiyatClientService]"], []);
    const sozlesmeForCalc = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"]({
        "SevkiyatTable.useMemo[sozlesmeForCalc]": ()=>({
                tur: sozlesme.tur,
                bitisTarihi: sozlesme.bitisTarihi,
                aylikKiraUcreti: sozlesme.aylikKiraUcreti ?? null,
                satisBedeli: sozlesme.satisBirimUcreti ?? null,
                iscilikUcreti: sozlesme.iscilikBirimUcreti ?? null
            })
    }["SevkiyatTable.useMemo[sozlesmeForCalc]"], [
        sozlesme
    ]);
    const baslangicStr = sozlesme.baslagicTarihi && new Date(sozlesme.baslagicTarihi).toISOString().slice(0, 10);
    const bitisStr = sozlesme.bitisTarihi && new Date(sozlesme.bitisTarihi).toISOString().slice(0, 10);
    const gunPerAy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getGunPerAy"])();
    const cariSureAy = sozlesme.baslagicTarihi && sozlesme.bitisTarihi ? Math.round((new Date(sozlesme.bitisTarihi).getTime() - new Date(sozlesme.baslagicTarihi).getTime()) / (1000 * 60 * 60 * 24) / gunPerAy) : 0;
    const handleAdd = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "SevkiyatTable.useCallback[handleAdd]": async ()=>{
            setAdding(true);
            const res = await sevkiyatClientService.createSevkiyat({
                sozlesmeId,
                firmaId,
                tur: "SEVK",
                durum: "TASLAK",
                tarihi: new Date().toISOString()
            });
            setAdding(false);
            if (res.success && res.data) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].success("Sevkiyat eklendi");
                onRefresh();
            } else {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].error(res.error ?? "Sevkiyat eklenemedi");
            }
        }
    }["SevkiyatTable.useCallback[handleAdd]"], [
        sozlesmeId,
        firmaId,
        sevkiyatClientService,
        onRefresh
    ]);
    const handleUpdate = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "SevkiyatTable.useCallback[handleUpdate]": async (id, payload)=>{
            const res = await sevkiyatClientService.updateSevkiyat(id, payload);
            if (res.success) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].success("Güncellendi");
                onRefresh();
            } else {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].error(res.error ?? "Güncellenemedi");
            }
        }
    }["SevkiyatTable.useCallback[handleUpdate]"], [
        sevkiyatClientService,
        onRefresh
    ]);
    const handleDelete = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "SevkiyatTable.useCallback[handleDelete]": async (id)=>{
            const res = await sevkiyatClientService.deleteSevkiyat(id);
            if (res.success) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].success("Sevkiyat silindi");
                onRefresh();
            } else {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toast"].error(res.error ?? "Silinemedi");
            }
        }
    }["SevkiyatTable.useCallback[handleDelete]"], [
        sevkiyatClientService,
        onRefresh
    ]);
    const columns = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"]({
        "SevkiyatTable.useMemo[columns]": ()=>[
                {
                    id: "drag",
                    header: {
                        "SevkiyatTable.useMemo[columns]": ()=>null
                    }["SevkiyatTable.useMemo[columns]"],
                    cell: {
                        "SevkiyatTable.useMemo[columns]": ({ row })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DragHandle, {
                                id: row.original.id
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                lineNumber: 221,
                                columnNumber: 28
                            }, this)
                    }["SevkiyatTable.useMemo[columns]"]
                },
                {
                    accessorKey: "id",
                    header: "Sevkiyat No",
                    cell: {
                        "SevkiyatTable.useMemo[columns]": ({ row })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-mono text-muted-foreground",
                                children: row.original.id
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                lineNumber: 227,
                                columnNumber: 11
                            }, this)
                    }["SevkiyatTable.useMemo[columns]"]
                },
                {
                    id: "tarihi",
                    header: "Sevkiyat Tarihi",
                    cell: {
                        "SevkiyatTable.useMemo[columns]": ({ row })=>{
                            const s = row.original;
                            const value = typeof s.tarihi === "string" ? s.tarihi.slice(0, 10) : new Date(s.tarihi).toISOString().slice(0, 10);
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                                type: "date",
                                className: "h-8 w-36 border-transparent bg-transparent shadow-none focus-visible:border focus-visible:bg-background",
                                defaultValue: value,
                                onBlur: {
                                    "SevkiyatTable.useMemo[columns]": (e)=>{
                                        const v = e.target.value;
                                        if (v) handleUpdate(s.id, {
                                            tarihi: v
                                        });
                                    }
                                }["SevkiyatTable.useMemo[columns]"],
                                onKeyDown: {
                                    "SevkiyatTable.useMemo[columns]": (e)=>{
                                        if (e.key === "Enter") {
                                            const v = e.target.value;
                                            if (v) handleUpdate(s.id, {
                                                tarihi: v
                                            });
                                        }
                                    }
                                }["SevkiyatTable.useMemo[columns]"]
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                lineNumber: 242,
                                columnNumber: 13
                            }, this);
                        }
                    }["SevkiyatTable.useMemo[columns]"]
                },
                {
                    id: "urun",
                    header: "Ürün",
                    cell: {
                        "SevkiyatTable.useMemo[columns]": ({ row })=>{
                            const s = row.original;
                            const first = s.urunleri?.[0];
                            const urunId = first?.urunId ?? 0;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Select"], {
                                value: urunId ? String(urunId) : "",
                                onValueChange: {
                                    "SevkiyatTable.useMemo[columns]": (val)=>{
                                        const num = Number(val);
                                        if (!num) return;
                                        const current = s.urunleri ?? [];
                                        const miktar = first?.miktar ?? 1;
                                        const iscilikUygula = first?.iscilikUygula ?? false;
                                        const durum = first?.durum ?? "SIFIR";
                                        handleUpdate(s.id, {
                                            urunleri: [
                                                {
                                                    urunId: num,
                                                    miktar,
                                                    durum,
                                                    iscilikUygula
                                                }
                                            ]
                                        });
                                    }
                                }["SevkiyatTable.useMemo[columns]"],
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                        className: "h-8 w-40 border-transparent bg-transparent shadow-none focus:border focus:bg-background cursor-pointer",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectValue"], {
                                            placeholder: "Ürün seçin"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                            lineNumber: 283,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                        lineNumber: 282,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectContent"], {
                                        children: urunler.map({
                                            "SevkiyatTable.useMemo[columns]": (u)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                    value: String(u.id),
                                                    className: "cursor-pointer",
                                                    children: u.ad
                                                }, u.id, false, {
                                                    fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                                    lineNumber: 287,
                                                    columnNumber: 19
                                                }, this)
                                        }["SevkiyatTable.useMemo[columns]"])
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                        lineNumber: 285,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                lineNumber: 268,
                                columnNumber: 13
                            }, this);
                        }
                    }["SevkiyatTable.useMemo[columns]"]
                },
                {
                    id: "miktar",
                    header: "Miktar",
                    cell: {
                        "SevkiyatTable.useMemo[columns]": ({ row })=>{
                            const s = row.original;
                            const first = s.urunleri?.[0];
                            const miktar = first?.miktar ?? 0;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                                type: "number",
                                min: 0,
                                className: "h-8 w-20 border-transparent bg-transparent shadow-none focus-visible:border focus-visible:bg-background",
                                defaultValue: miktar,
                                onBlur: {
                                    "SevkiyatTable.useMemo[columns]": (e)=>{
                                        const v = Number(e.target.value) || 0;
                                        const urunId = first?.urunId;
                                        if (urunId == null) return;
                                        const iscilikUygula = first?.iscilikUygula ?? false;
                                        const durum = first?.durum ?? "SIFIR";
                                        handleUpdate(s.id, {
                                            urunleri: [
                                                {
                                                    urunId,
                                                    miktar: v,
                                                    durum,
                                                    iscilikUygula
                                                }
                                            ]
                                        });
                                    }
                                }["SevkiyatTable.useMemo[columns]"],
                                onKeyDown: {
                                    "SevkiyatTable.useMemo[columns]": (e)=>{
                                        if (e.key === "Enter") {
                                            const v = Number(e.target.value) || 0;
                                            const urunId = first?.urunId;
                                            if (urunId == null) return;
                                            const iscilikUygula = first?.iscilikUygula ?? false;
                                            const durum = first?.durum ?? "SIFIR";
                                            handleUpdate(s.id, {
                                                urunleri: [
                                                    {
                                                        urunId,
                                                        miktar: v,
                                                        durum,
                                                        iscilikUygula
                                                    }
                                                ]
                                            });
                                        }
                                    }
                                }["SevkiyatTable.useMemo[columns]"]
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                lineNumber: 304,
                                columnNumber: 13
                            }, this);
                        }
                    }["SevkiyatTable.useMemo[columns]"]
                },
                {
                    id: "baslangicBitis",
                    header: {
                        "SevkiyatTable.useMemo[columns]": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "whitespace-nowrap",
                                children: "Başlangıç & Bitiş & Cari Süre"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                lineNumber: 338,
                                columnNumber: 11
                            }, this)
                    }["SevkiyatTable.useMemo[columns]"],
                    cell: {
                        "SevkiyatTable.useMemo[columns]": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-muted-foreground text-sm whitespace-nowrap",
                                children: [
                                    baslangicStr ?? "—",
                                    " / ",
                                    bitisStr ?? "—",
                                    " / ",
                                    cariSureAy,
                                    " ay"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                lineNumber: 341,
                                columnNumber: 11
                            }, this)
                    }["SevkiyatTable.useMemo[columns]"]
                },
                {
                    id: "tutar",
                    header: "Tutar",
                    cell: {
                        "SevkiyatTable.useMemo[columns]": ({ row })=>{
                            const s = row.original;
                            const sevkiyatForCalc = {
                                id: s.id,
                                tur: s.tur,
                                tarihi: s.tarihi,
                                urunleri: (s.urunleri ?? []).map({
                                    "SevkiyatTable.useMemo[columns]": (u)=>({
                                            id: u.id,
                                            miktar: u.miktar,
                                            durum: u.durum ?? "SIFIR",
                                            iscilikUygula: u.iscilikUygula ?? false
                                        })
                                }["SevkiyatTable.useMemo[columns]"])
                            };
                            const tutar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$sozlesme$2d$calculation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculateSevkiyatTutar"])(sevkiyatForCalc, sozlesmeForCalc);
                            const iscilik = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$sozlesme$2d$calculation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["calculateSevkiyatIscilik"])(sevkiyatForCalc, sozlesmeForCalc);
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-medium",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$sozlesme$2d$calculation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatCurrency"])(tutar + iscilik)
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                lineNumber: 368,
                                columnNumber: 13
                            }, this);
                        }
                    }["SevkiyatTable.useMemo[columns]"]
                },
                {
                    id: "actions",
                    cell: {
                        "SevkiyatTable.useMemo[columns]": ({ row })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenu"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuTrigger"], {
                                        asChild: true,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: "ghost",
                                            className: "data-[state=open]:bg-muted text-muted-foreground flex size-8 cursor-pointer",
                                            size: "icon",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$ellipsis$2d$vertical$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__EllipsisVertical$3e$__["EllipsisVertical"], {}, void 0, false, {
                                                    fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                                    lineNumber: 384,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "sr-only",
                                                    children: "Menü"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                                    lineNumber: 385,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                            lineNumber: 379,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                        lineNumber: 378,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuContent"], {
                                        align: "end",
                                        className: "w-32",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DropdownMenuItem"], {
                                            variant: "destructive",
                                            className: "cursor-pointer",
                                            onClick: {
                                                "SevkiyatTable.useMemo[columns]": ()=>handleDelete(row.original.id)
                                            }["SevkiyatTable.useMemo[columns]"],
                                            children: "Sil"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                            lineNumber: 389,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                        lineNumber: 388,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                lineNumber: 377,
                                columnNumber: 11
                            }, this)
                    }["SevkiyatTable.useMemo[columns]"]
                }
            ]
    }["SevkiyatTable.useMemo[columns]"], [
        handleUpdate,
        handleDelete,
        urunler,
        baslangicStr,
        bitisStr,
        cariSureAy,
        sozlesmeForCalc
    ]);
    const table = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$table$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useReactTable"])({
        data: sevkiyatlar,
        columns,
        getRowId: {
            "SevkiyatTable.useReactTable[table]": (row)=>row.id
        }["SevkiyatTable.useReactTable[table]"],
        getCoreRowModel: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$table$2d$core$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getCoreRowModel"])()
    });
    const dataIds = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"]({
        "SevkiyatTable.useMemo[dataIds]": ()=>sevkiyatlar.map({
                "SevkiyatTable.useMemo[dataIds]": (s)=>s.id
            }["SevkiyatTable.useMemo[dataIds]"])
    }["SevkiyatTable.useMemo[dataIds]"], [
        sevkiyatlar
    ]);
    function handleDragEnd(event) {
        const { active, over } = event;
        if (active && over && active.id !== over.id) {
            setSevkiyatlar((prev)=>{
                const oldIndex = dataIds.indexOf(active.id);
                const newIndex = dataIds.indexOf(over.id);
                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$dnd$2d$kit$2f$sortable$2f$dist$2f$sortable$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["arrayMove"])(prev, oldIndex, newIndex);
            });
        }
    }
    function DraggableRow({ row }) {
        _s();
        const { transform, transition, setNodeRef, isDragging } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$dnd$2d$kit$2f$sortable$2f$dist$2f$sortable$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSortable"])({
            id: row.original.id
        });
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableRow"], {
            ref: setNodeRef,
            "data-dragging": isDragging,
            className: "relative z-0 data-[dragging=true]:z-10 data-[dragging=true]:opacity-80",
            style: {
                transform: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$dnd$2d$kit$2f$utilities$2f$dist$2f$utilities$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CSS"].Transform.toString(transform),
                transition
            },
            children: row.getVisibleCells().map((cell)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableCell"], {
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$table$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["flexRender"])(cell.column.columnDef.cell, cell.getContext())
                }, cell.id, false, {
                    fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                    lineNumber: 451,
                    columnNumber: 11
                }, this))
        }, void 0, false, {
            fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
            lineNumber: 441,
            columnNumber: 7
        }, this);
    }
    _s(DraggableRow, "hN9zxCnthDxeRs6IfaketRA6pxI=", false, function() {
        return [
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$dnd$2d$kit$2f$sortable$2f$dist$2f$sortable$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSortable"]
        ];
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-lg font-semibold",
                        children: "Sevkiyat Hareketleri"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                        lineNumber: 462,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                        size: "sm",
                        className: "cursor-pointer",
                        onClick: handleAdd,
                        disabled: adding,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                className: "mr-2 size-4"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                lineNumber: 469,
                                columnNumber: 11
                            }, this),
                            "Yeni Sevkiyat Ekle"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                        lineNumber: 463,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                lineNumber: 461,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "overflow-hidden rounded-lg border",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$dnd$2d$kit$2f$core$2f$dist$2f$core$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DndContext"], {
                    collisionDetection: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$dnd$2d$kit$2f$core$2f$dist$2f$core$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["closestCenter"],
                    modifiers: [
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$dnd$2d$kit$2f$modifiers$2f$dist$2f$modifiers$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["restrictToVerticalAxis"]
                    ],
                    onDragEnd: handleDragEnd,
                    sensors: sensors,
                    id: sortableId,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Table"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableHeader"], {
                                className: "bg-muted",
                                children: table.getHeaderGroups().map((headerGroup)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableRow"], {
                                        children: headerGroup.headers.map((header)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableHead"], {
                                                colSpan: header.colSpan,
                                                children: header.isPlaceholder ? null : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$table$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["flexRender"])(header.column.columnDef.header, header.getContext())
                                            }, header.id, false, {
                                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                                lineNumber: 486,
                                                columnNumber: 21
                                            }, this))
                                    }, headerGroup.id, false, {
                                        fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                        lineNumber: 484,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                lineNumber: 482,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableBody"], {
                                children: table.getRowModel().rows?.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$dnd$2d$kit$2f$sortable$2f$dist$2f$sortable$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SortableContext"], {
                                    items: dataIds,
                                    strategy: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$dnd$2d$kit$2f$sortable$2f$dist$2f$sortable$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["verticalListSortingStrategy"],
                                    children: table.getRowModel().rows.map((row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DraggableRow, {
                                            row: row
                                        }, row.id, false, {
                                            fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                            lineNumber: 505,
                                            columnNumber: 21
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                    lineNumber: 500,
                                    columnNumber: 17
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableRow"], {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TableCell"], {
                                        colSpan: columns.length,
                                        className: "h-24 text-center text-muted-foreground",
                                        children: 'Henüz sevkiyat yok. "Yeni Sevkiyat Ekle" ile ekleyin.'
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                        lineNumber: 510,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                    lineNumber: 509,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                                lineNumber: 498,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                        lineNumber: 481,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                    lineNumber: 474,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
                lineNumber: 473,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx",
        lineNumber: 460,
        columnNumber: 5
    }, this);
}
_s1(SevkiyatTable, "tyGvC1wK/tEDQrNXW46lLTWgneU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$dnd$2d$kit$2f$core$2f$dist$2f$core$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSensors"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$table$2f$build$2f$lib$2f$index$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useReactTable"]
    ];
});
_c1 = SevkiyatTable;
var _c, _c1;
__turbopack_context__.k.register(_c, "DragHandle");
__turbopack_context__.k.register(_c1, "SevkiyatTable");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/(dashboard)/sozlesmeler/[id]/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SozlesmeDetayPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$sozlesme$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/services/sozlesme-service.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$sozlesmeler$2f5b$id$5d2f$components$2f$sevkiyat$2d$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/(dashboard)/sozlesmeler/[id]/components/sevkiyat-table.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function SozlesmeDetayPage() {
    _s();
    const params = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"])();
    const id = typeof params?.id === "string" ? params.id : "";
    const [sozlesme, setSozlesme] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"](null);
    const [loading, setLoading] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"](true);
    const [error, setError] = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"](null);
    const fetchSozlesme = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"]({
        "SozlesmeDetayPage.useCallback[fetchSozlesme]": async ()=>{
            if (!id) return;
            setLoading(true);
            setError(null);
            const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$services$2f$sozlesme$2d$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["sozlesmeService"].getSozlesmeById(id);
            setLoading(false);
            if (res.success && res.data) {
                setSozlesme(res.data);
            } else {
                setError(res.error ?? "Sözleşme yüklenemedi");
            }
        }
    }["SozlesmeDetayPage.useCallback[fetchSozlesme]"], [
        id
    ]);
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "SozlesmeDetayPage.useEffect": ()=>{
            fetchSozlesme();
        }
    }["SozlesmeDetayPage.useEffect"], [
        fetchSozlesme
    ]);
    const urunler = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"]({
        "SozlesmeDetayPage.useMemo[urunler]": ()=>{
            if (!sozlesme?.urunleri?.length) return [];
            const seen = new Set();
            return sozlesme.urunleri.map({
                "SozlesmeDetayPage.useMemo[urunler]": (u)=>u.urun
            }["SozlesmeDetayPage.useMemo[urunler]"]).filter({
                "SozlesmeDetayPage.useMemo[urunler]": (u)=>!!u && !seen.has(u.id) && (seen.add(u.id), true)
            }["SozlesmeDetayPage.useMemo[urunler]"]);
        }
    }["SozlesmeDetayPage.useMemo[urunler]"], [
        sozlesme?.urunleri
    ]);
    if (loading && !sozlesme) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex-1 space-y-6 px-6 pt-0",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-center py-12 text-muted-foreground",
                children: "Yükleniyor…"
            }, void 0, false, {
                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/page.tsx",
                lineNumber: 43,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/page.tsx",
            lineNumber: 42,
            columnNumber: 7
        }, this);
    }
    if (error || !sozlesme) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex-1 space-y-6 px-6 pt-0",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-destructive",
                children: error ?? "Sözleşme bulunamadı."
            }, void 0, false, {
                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/page.tsx",
                lineNumber: 53,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/page.tsx",
            lineNumber: 52,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex-1 space-y-6 px-6 pt-0",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-2xl font-bold tracking-tight",
                        children: [
                            "Sözleşme ",
                            sozlesme.id
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/page.tsx",
                        lineNumber: 63,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-muted-foreground",
                        children: [
                            sozlesme.firma?.unvan ?? `Firma #${sozlesme.firmaId}`,
                            " ·",
                            " ",
                            sozlesme.tur
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/page.tsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/page.tsx",
                lineNumber: 62,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f28$dashboard$292f$sozlesmeler$2f5b$id$5d2f$components$2f$sevkiyat$2d$table$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SevkiyatTable"], {
                sozlesmeId: sozlesme.id,
                firmaId: sozlesme.firmaId,
                sevkiyatlar: sozlesme.sevkiyatlari ?? [],
                sozlesme: {
                    tur: sozlesme.tur,
                    baslagicTarihi: sozlesme.baslagicTarihi,
                    bitisTarihi: sozlesme.bitisTarihi,
                    aylikKiraUcreti: sozlesme.aylikKiraUcreti ?? null,
                    satisBirimUcreti: sozlesme.satisBirimUcreti ?? null,
                    iscilikBirimUcreti: sozlesme.iscilikBirimUcreti ?? null
                },
                urunler: urunler,
                onRefresh: fetchSozlesme
            }, void 0, false, {
                fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/page.tsx",
                lineNumber: 72,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/(dashboard)/sozlesmeler/[id]/page.tsx",
        lineNumber: 61,
        columnNumber: 5
    }, this);
}
_s(SozlesmeDetayPage, "3m7nrj0sbeWbELiY2zjTJM/jI10=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"]
    ];
});
_c = SozlesmeDetayPage;
var _c;
__turbopack_context__.k.register(_c, "SozlesmeDetayPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_cf284550._.js.map