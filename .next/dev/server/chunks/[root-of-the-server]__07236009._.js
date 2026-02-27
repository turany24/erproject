module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/node:path [external] (node:path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:path", () => require("node:path"));

module.exports = mod;
}),
"[project]/src/lib/database/prisma.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "prisma",
    ()=>prisma
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:path [external] (node:path, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs, [project]/node_modules/@prisma/client)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$adapter$2d$libsql$2f$dist$2f$index$2d$node$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@prisma/adapter-libsql/dist/index-node.mjs [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$adapter$2d$libsql$2f$dist$2f$index$2d$node$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$adapter$2d$libsql$2f$dist$2f$index$2d$node$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
const globalForPrisma = globalThis;
function createPrismaClient() {
    const envUrl = process.env.DATABASE_URL ?? "file:./dev.db";
    const url = envUrl.startsWith("file:./") || envUrl.startsWith("file:.") ? `file:${__TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$path__$5b$external$5d$__$28$node$3a$path$2c$__cjs$29$__["default"].join(process.cwd(), envUrl.replace(/^file:\.?\/*/, ""))}` : envUrl;
    const adapter = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$prisma$2f$adapter$2d$libsql$2f$dist$2f$index$2d$node$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PrismaLibSql"]({
        url
    });
    return new __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__["PrismaClient"]({
        adapter,
        log: ("TURBOPACK compile-time truthy", 1) ? [
            "query",
            "error",
            "warn"
        ] : "TURBOPACK unreachable"
    });
}
const prisma = globalForPrisma.prisma ?? createPrismaClient();
if ("TURBOPACK compile-time truthy", 1) globalForPrisma.prisma = prisma;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/validation/schemas/sevkiyat-schema.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "sevkiyatCreateSchema",
    ()=>sevkiyatCreateSchema,
    "sevkiyatDurumEnum",
    ()=>sevkiyatDurumEnum,
    "sevkiyatFilterSchema",
    ()=>sevkiyatFilterSchema,
    "sevkiyatTurEnum",
    ()=>sevkiyatTurEnum,
    "sevkiyatUpdateSchema",
    ()=>sevkiyatUpdateSchema,
    "sevkiyatUrunItemSchema",
    ()=>sevkiyatUrunItemSchema
]);
/**
 * Sevkiyat Validation Schema
 * Zod ile sevkiyat form ve API validasyonu.
 * Prisma Sevkiyat ve SevkiyatUrun modellerine uyumludur.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z>");
;
const optionalString = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].preprocess((val)=>val === null || val === undefined ? "" : String(val), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional());
const optionalNumber = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].preprocess((val)=>{
    if (val === null || val === undefined || val === "") return undefined;
    const n = Number(val);
    return Number.isNaN(n) ? undefined : n;
}, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().optional().nullable());
const sevkiyatTurEnum = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
    "SEVK",
    "IADE"
]);
const sevkiyatDurumEnum = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
    "TASLAK",
    "ONAY_BEKLIYOR",
    "REDDEDILDI",
    "ONAYLANDI",
    "IRSALIYE_OLUSTURULDU",
    "SEVK_TAMAMLANDI",
    "IPTAL"
]);
const sevkiyatUrunItemSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    urunId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().int().refine((v)=>v > 0, {
        message: ""
    }),
    miktar: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().int().min(0, ""),
    durum: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    iscilikUygula: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].boolean().optional()
});
const sevkiyatCreateSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    firmaId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().int().refine((v)=>v > 0, {
        message: ""
    }),
    sozlesmeId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional().nullable(),
    tur: sevkiyatTurEnum,
    durum: sevkiyatDurumEnum.optional(),
    tarihi: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.date(),
    notu: optionalString,
    soforAdi: optionalString,
    soforSoyadi: optionalString,
    soforTelefon: optionalString,
    soforTCKN: optionalString,
    plaka: optionalString,
    sehir: optionalString,
    ilce: optionalString,
    adres: optionalString,
    postaKodu: optionalString,
    urunleri: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(sevkiyatUrunItemSchema).optional().default([])
});
const sevkiyatUpdateSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    tur: sevkiyatTurEnum.optional(),
    durum: sevkiyatDurumEnum.optional(),
    tarihi: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.date().optional(),
    notu: optionalString,
    soforAdi: optionalString,
    soforSoyadi: optionalString,
    soforTelefon: optionalString,
    soforTCKN: optionalString,
    plaka: optionalString,
    sehir: optionalString,
    ilce: optionalString,
    adres: optionalString,
    postaKodu: optionalString,
    urunleri: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(sevkiyatUrunItemSchema).optional()
});
const sevkiyatFilterSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    page: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.number().int().min(1).optional().default(1),
    pageSize: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.number().int().min(1).max(100).optional().default(10),
    search: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    firmaId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.number().int().optional(),
    sozlesmeId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    tur: sevkiyatTurEnum.optional(),
    durum: sevkiyatDurumEnum.optional()
});
}),
"[project]/src/lib/config/calculation.config.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
}),
"[project]/src/lib/utils/sozlesme-calculation.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/config/calculation.config.ts [app-route] (ecmascript)");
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
    const gunPerAy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getGunPerAy"])();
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
    const gunPerAy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getGunPerAy"])();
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
    const gunPerAy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getGunPerAy"])();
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
    const { toplamOdeme = 0, toplamIskonto = 0, kdvOrani = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getKdvOrani"])() } = options;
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
        return new Intl.NumberFormat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getLocale"])(), {
            style: 'currency',
            currency: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getCurrencyCode"])(),
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(0);
    }
    return new Intl.NumberFormat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getLocale"])(), {
        style: 'currency',
        currency: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getCurrencyCode"])(),
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(safeAmount);
}
function formatNumber(value) {
    const safeValue = value ?? 0;
    if (isNaN(safeValue) || !isFinite(safeValue)) {
        return new Intl.NumberFormat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getLocale"])(), {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(0);
    }
    return new Intl.NumberFormat((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2f$calculation$2e$config$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getLocale"])(), {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(safeValue);
}
}),
"[project]/src/app/api/sevkiyatlar/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/cache.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/database/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2f$schemas$2f$sevkiyat$2d$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/validation/schemas/sevkiyat-schema.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$sozlesme$2d$calculation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils/sozlesme-calculation.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
const DEFAULT_PAGE_SIZE = 10;
const MAX_PAGE_SIZE = 100;
async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2f$schemas$2f$sevkiyat$2d$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["sevkiyatFilterSchema"].safeParse({
            page: searchParams.get("page") ?? undefined,
            pageSize: searchParams.get("pageSize") ?? undefined,
            search: searchParams.get("search") ?? undefined,
            firmaId: searchParams.get("firmaId") ?? undefined,
            sozlesmeId: searchParams.get("sozlesmeId") ?? undefined,
            tur: searchParams.get("tur") ?? undefined,
            durum: searchParams.get("durum") ?? undefined
        });
        const page = parsed.success ? parsed.data.page : 1;
        const pageSize = parsed.success ? Math.min(MAX_PAGE_SIZE, parsed.data.pageSize) : DEFAULT_PAGE_SIZE;
        const search = parsed.success ? parsed.data.search?.trim() : undefined;
        const firmaId = parsed.success ? parsed.data.firmaId : undefined;
        const sozlesmeId = parsed.success ? parsed.data.sozlesmeId : undefined;
        const tur = parsed.success ? parsed.data.tur : undefined;
        const durum = parsed.success ? parsed.data.durum : undefined;
        const where = {
            deletedAt: null
        };
        if (search && search.length > 0) {
            where.OR = [
                {
                    id: {
                        contains: search
                    }
                }
            ];
        }
        if (firmaId != null) where.firmaId = firmaId;
        if (sozlesmeId != null) where.sozlesmeId = sozlesmeId;
        if (tur) where.tur = tur;
        if (durum) where.durum = durum;
        const [rows, total] = await Promise.all([
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].sevkiyat.findMany({
                where,
                include: {
                    firma: {
                        select: {
                            id: true,
                            unvan: true
                        }
                    },
                    sozlesme: {
                        select: {
                            id: true,
                            baslagicTarihi: true,
                            bitisTarihi: true
                        }
                    },
                    urunleri: {
                        include: {
                            urun: {
                                select: {
                                    id: true,
                                    ad: true
                                }
                            }
                        }
                    }
                },
                orderBy: [
                    {
                        firmaId: "asc"
                    },
                    {
                        siraNo: "desc"
                    }
                ],
                skip: (page - 1) * pageSize,
                take: pageSize
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].sevkiyat.count({
                where
            })
        ]);
        const data = rows.map((s)=>{
            let hesap = undefined;
            try {
                const adapted = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$sozlesme$2d$calculation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["adaptPrismaSevkiyatForCalculation"])(s);
                hesap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$sozlesme$2d$calculation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateSevkiyatTotals"])(adapted);
            } catch (error) {
                console.error("Sevkiyat hesaplama hatası:", error);
            }
            return {
                ...s,
                tarihi: s.tarihi.toISOString(),
                createdAt: s.createdAt.toISOString(),
                updatedAt: s.updatedAt.toISOString(),
                urunleri: s.urunleri.map((u)=>({
                        ...u,
                        createdAt: u.createdAt.toISOString(),
                        updatedAt: u.updatedAt.toISOString()
                    })),
                toplamMiktar: hesap?.toplamMiktar ?? 0,
                tutar: hesap?.tutar ?? 0
            };
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            data,
            total,
            page,
            pageSize
        });
    } catch (error) {
        console.error("Sevkiyatlar getirme hatası:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Sevkiyatlar getirilemedi"
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        const body = await request.json();
        const firmaId = Number(body.firmaId);
        if (!Number.isInteger(firmaId) || firmaId < 1) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Geçerli firma ID gerekli"
            }, {
                status: 400
            });
        }
        const firma = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].firma.findFirst({
            where: {
                id: firmaId,
                deletedAt: null
            }
        });
        if (!firma) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Firma bulunamadı"
        }, {
            status: 404
        });
        const sozlesmeId = body.sozlesmeId ?? null;
        const maxSira = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].sevkiyat.aggregate({
            where: {
                firmaId,
                sozlesmeId
            },
            _max: {
                siraNo: true
            }
        });
        const siraNo = (maxSira._max?.siraNo ?? 0) + 1;
        const id = sozlesmeId ? `${sozlesmeId}.${siraNo}` : `${firmaId}.S.${siraNo}`;
        const tarihi = body.tarihi ? new Date(body.tarihi) : new Date();
        const sevkiyat = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].sevkiyat.create({
            data: {
                id,
                firmaId,
                sozlesmeId: sozlesmeId ?? null,
                siraNo,
                tur: body.tur ?? "SEVK",
                durum: body.durum ?? "TASLAK",
                tarihi,
                notu: body.notu?.trim() || null,
                soforAdi: body.soforAdi?.trim() || null,
                soforSoyadi: body.soforSoyadi?.trim() || null,
                soforTelefon: body.soforTelefon?.trim() || null,
                soforTCKN: body.soforTCKN?.trim() || null,
                plaka: body.plaka?.trim() || null,
                sehir: body.sehir?.trim() || null,
                ilce: body.ilce?.trim() || null,
                adres: body.adres?.trim() || null,
                postaKodu: body.postaKodu?.trim() || null
            },
            include: {
                firma: {
                    select: {
                        id: true,
                        unvan: true
                    }
                },
                urunleri: true
            }
        });
        const urunleri = Array.isArray(body.urunleri) ? body.urunleri : [];
        for (const row of urunleri){
            const urunId = Number(row.urunId);
            const miktar = Number(row.miktar) || 0;
            if (!Number.isInteger(urunId) || urunId < 1) continue;
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].sevkiyatUrun.create({
                data: {
                    sevkiyatId: sevkiyat.id,
                    urunId,
                    miktar,
                    durum: row.durum ?? "",
                    iscilikUygula: row.iscilikUygula ?? false
                }
            });
        }
        const withUrunleri = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].sevkiyat.findUnique({
            where: {
                id: sevkiyat.id
            },
            include: {
                firma: {
                    select: {
                        id: true,
                        unvan: true
                    }
                },
                sozlesme: {
                    select: {
                        id: true,
                        baslagicTarihi: true,
                        bitisTarihi: true
                    }
                },
                urunleri: {
                    include: {
                        urun: {
                            select: {
                                id: true,
                                ad: true
                            }
                        }
                    }
                }
            }
        });
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["revalidatePath"])("/dashboard");
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["revalidatePath"])("/sozlesmeler");
        const payload = withUrunleri ? {
            ...withUrunleri,
            tarihi: withUrunleri.tarihi.toISOString(),
            createdAt: withUrunleri.createdAt.toISOString(),
            updatedAt: withUrunleri.updatedAt.toISOString(),
            urunleri: withUrunleri.urunleri.map((u)=>({
                    ...u,
                    createdAt: u.createdAt.toISOString(),
                    updatedAt: u.updatedAt.toISOString()
                }))
        } : sevkiyat;
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(payload, {
            status: 201
        });
    } catch (error) {
        console.error("Sevkiyat oluşturma hatası:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Sevkiyat oluşturulamadı"
        }, {
            status: 500
        });
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__07236009._.js.map