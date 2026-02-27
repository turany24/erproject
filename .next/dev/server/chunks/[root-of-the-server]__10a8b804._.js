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
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/src/lib/pdf/template.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getTemplatePath",
    ()=>getTemplatePath,
    "handlebarsHelpers",
    ()=>handlebarsHelpers,
    "selectTemplate",
    ()=>selectTemplate,
    "validateTemplateData",
    ()=>validateTemplateData
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
;
function selectTemplate(teklifTuru) {
    const templateMap = {
        'KIRALAMA': 'teklif-sablonu-kiralama.hbs',
        'SATIS': 'teklif-sablonu-satis.hbs',
        'GERI_ALISLI_SATIS': 'teklif-sablonu-geri-alisli-satis.hbs'
    };
    return templateMap[teklifTuru] || 'teklif-sablonu-kiralama.hbs';
}
function getTemplatePath(templateName) {
    return __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), 'templates', templateName);
}
const handlebarsHelpers = {
    // Eşitlik kontrolü
    eq: (a, b)=>a === b,
    // Değilse kontrolü
    ne: (a, b)=>a !== b,
    // Büyük mü kontrolü
    gt: (a, b)=>a > b,
    // Küçük mü kontrolü
    lt: (a, b)=>a < b,
    // Ve operatörü
    and: (a, b)=>a && b,
    // Veya operatörü
    or: (a, b)=>a || b,
    // Değil operatörü
    not: (a)=>!a,
    // Toplama
    add: (a, b)=>a + b,
    // Çıkarma
    subtract: (a, b)=>a - b,
    // Çarpma
    multiply: (a, b)=>a * b,
    // Bölme
    divide: (a, b)=>b !== 0 ? a / b : 0,
    // Index için +1
    inc: (index)=>index + 1,
    // Para formatlaması
    currency: (amount)=>{
        return new Intl.NumberFormat('tr-TR', {
            style: 'currency',
            currency: 'TRY',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount || 0);
    },
    // Sayı formatlaması
    number: (value)=>{
        return new Intl.NumberFormat('tr-TR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(value || 0);
    },
    // Tarih formatlaması
    date: (dateStr)=>{
        if (!dateStr) return '';
        const date = new Date(dateStr);
        return new Intl.DateTimeFormat('tr-TR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        }).format(date);
    },
    // JSON stringify (debug için)
    json: (obj)=>JSON.stringify(obj, null, 2),
    // Büyük harf
    uppercase: (str)=>(str || '').toString().toUpperCase(),
    // Küçük harf
    lowercase: (str)=>(str || '').toString().toLowerCase(),
    // İlk harfi büyük
    capitalize: (str)=>{
        const s = (str || '').toString();
        return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
    },
    // Truncate
    truncate: (str, length)=>{
        const s = (str || '').toString();
        return s.length > length ? s.substring(0, length) + '...' : s;
    },
    // Default value
    default: (value, defaultValue)=>{
        return value || defaultValue;
    },
    // Length
    length: (arr)=>{
        if (Array.isArray(arr)) return arr.length;
        if (typeof arr === 'string') return arr.length;
        return 0;
    },
    // Round
    round: (num, decimals = 2)=>{
        return Number(Math.round(Number(num + 'e' + decimals)) + 'e-' + decimals);
    }
};
function validateTemplateData(data) {
    const errors = [];
    // Teklif validation
    if (data.teklifNo) {
        if (!data.firmaUnvan) errors.push('Firma unvanı eksik');
        if (!data.teklifTarihi) errors.push('Teklif tarihi eksik');
        if (!data.gecerlilikTarihi) errors.push('Geçerlilik tarihi eksik');
        if (!data.teklifTuru) errors.push('Teklif türü eksik');
        // Ürün listesi kontrolü
        if (!Array.isArray(data.urunler) || data.urunler.length === 0) {
            errors.push('Ürün listesi eksik veya boş');
        }
    } else {
        errors.push('Geçersiz template verisi');
    }
    return {
        isValid: errors.length === 0,
        errors
    };
}
}),
"[project]/src/lib/utils/format.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
}),
"[project]/src/lib/utils/teklif-calculation.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * ============================================================================
 * MERKEZI TEKLİF HESAPLAMA MODÜLÜ
 * ============================================================================
 */ __turbopack_context__.s([
    "adaptPrismaTeklifForCalculation",
    ()=>adaptPrismaTeklifForCalculation,
    "calculateIscilikTutari",
    ()=>calculateIscilikTutari,
    "calculateKiraTutari",
    ()=>calculateKiraTutari,
    "calculateTeklifAraToplam",
    ()=>calculateTeklifAraToplam,
    "calculateTeklifGenelToplam",
    ()=>calculateTeklifGenelToplam,
    "calculateTeklifHesaplama",
    ()=>calculateTeklifHesaplama,
    "calculateTeklifKDV",
    ()=>calculateTeklifKDV,
    "calculateTeklifUrunTutar",
    ()=>calculateTeklifUrunTutar,
    "formatCurrency",
    ()=>formatCurrency,
    "getTeklifTuruDisplay",
    ()=>getTeklifTuruDisplay
]);
function safeNumber(value) {
    if (value === null || value === undefined) return 0;
    if (typeof value === "object" && "toNumber" in value && typeof value.toNumber === "function") {
        return value.toNumber();
    }
    return typeof value === "number" ? value : 0;
}
function calculateTeklifUrunTutar(urun, teklifTuru, teklifSuresi) {
    const miktar = urun.miktar || 0;
    switch(teklifTuru){
        case "KIRALAMA":
            {
                const aylikKira = safeNumber(urun.aylikKiraUcreti);
                const iscilik = safeNumber(urun.iscilikBirimUcreti);
                const sure = teklifSuresi || 30;
                const kiraTutar = miktar * aylikKira * (sure / 30);
                const iscilikTutar = miktar * iscilik;
                return kiraTutar + iscilikTutar;
            }
        case "SATIS":
            {
                const satisFiyat = safeNumber(urun.satisBirimUcreti);
                return miktar * satisFiyat;
            }
        case "GERI_ALISLI_SATIS":
            {
                const satisFiyat = safeNumber(urun.satisBirimUcreti);
                return miktar * satisFiyat;
            }
        default:
            return 0;
    }
}
function calculateKiraTutari(urun, teklifSuresi) {
    const miktar = urun.miktar || 0;
    const aylikKira = safeNumber(urun.aylikKiraUcreti);
    const sure = teklifSuresi || 30;
    return miktar * aylikKira * (sure / 30);
}
function calculateIscilikTutari(urun) {
    const miktar = urun.miktar || 0;
    const iscilik = safeNumber(urun.iscilikBirimUcreti);
    return miktar * iscilik;
}
function calculateTeklifAraToplam(teklif) {
    return teklif.urunleri.reduce((toplam, urun)=>{
        return toplam + calculateTeklifUrunTutar(urun, teklif.tur, teklif.teklifSuresi);
    }, 0);
}
function calculateTeklifKDV(araToplam, kdvOrani = 0.2) {
    return araToplam * kdvOrani;
}
function calculateTeklifGenelToplam(araToplam, kdvOrani = 0.2) {
    const kdv = calculateTeklifKDV(araToplam, kdvOrani);
    return araToplam + kdv;
}
function calculateTeklifHesaplama(teklif, options = {}) {
    const { kdvOrani = 0.2 } = options;
    let toplamKiraTutari = 0;
    let toplamIscilikTutari = 0;
    let toplamUrunTutari = 0;
    const toplamMiktar = teklif.urunleri.reduce((sum, urun)=>sum + urun.miktar, 0);
    if (teklif.tur === "KIRALAMA") {
        teklif.urunleri.forEach((urun)=>{
            toplamKiraTutari += calculateKiraTutari(urun, teklif.teklifSuresi);
            toplamIscilikTutari += calculateIscilikTutari(urun);
        });
        toplamUrunTutari = toplamKiraTutari + toplamIscilikTutari;
    } else {
        toplamUrunTutari = teklif.urunleri.reduce((sum, urun)=>{
            return sum + calculateTeklifUrunTutar(urun, teklif.tur, teklif.teklifSuresi);
        }, 0);
    }
    const araToplam = toplamUrunTutari;
    const kdv = calculateTeklifKDV(araToplam, kdvOrani);
    const genelToplam = araToplam + kdv;
    return {
        araToplam,
        kdv,
        genelToplam,
        araHesaplamalar: {
            toplamKiraTutari,
            toplamIscilikTutari,
            toplamUrunTutari,
            toplamMiktar
        }
    };
}
function adaptPrismaTeklifForCalculation(prismaTeklif) {
    return {
        id: prismaTeklif.id,
        tur: prismaTeklif.tur,
        teklifSuresi: prismaTeklif.teklifSuresi,
        urunleri: prismaTeklif.urunleri.map((urun)=>({
                id: urun.id,
                miktar: urun.miktar,
                aylikKiraUcreti: safeNumber(urun.aylikKiraUcreti),
                satisBirimUcreti: safeNumber(urun.satisBirimUcreti),
                iscilikBirimUcreti: safeNumber(urun.iscilikBirimUcreti),
                geriAlisBedeli: safeNumber(urun.geriAlisBedeli)
            }))
    };
}
function getTeklifTuruDisplay(tur) {
    const displayMap = {
        KIRALAMA: "Kiralama",
        SATIS: "Satış",
        GERI_ALISLI_SATIS: "Geri Alışlı Satış"
    };
    return displayMap[tur] || tur;
}
function formatCurrency(amount) {
    return new Intl.NumberFormat("tr-TR", {
        style: "currency",
        currency: "TRY",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(amount || 0);
}
}),
"[project]/src/lib/utils/transform.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "transformTeklifData",
    ()=>transformTeklifData,
    "validateTeklifCalculations",
    ()=>validateTeklifCalculations
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils/format.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$teklif$2d$calculation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils/teklif-calculation.ts [app-route] (ecmascript)");
;
;
function transformTeklifData(teklif) {
    // Template kontrol flags
    const isKiralama = teklif.tur === 'KIRALAMA';
    const isSatis = teklif.tur === 'SATIS';
    const isGeriAlisli = teklif.tur === 'GERI_ALISLI_SATIS';
    // Ürünleri transform et
    const transformedUrunler = transformUrunlerData(teklif.urunleri, teklif.tur, teklif.teklifSuresi ?? null);
    // Toplamları hesapla
    const toplamMiktar = transformedUrunler.reduce((sum, urun)=>sum + urun.miktar, 0);
    // Merkezi hesaplama modülünü kullan
    const adaptedTeklif = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$teklif$2d$calculation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["adaptPrismaTeklifForCalculation"])({
        id: teklif.id,
        tur: teklif.tur,
        teklifSuresi: teklif.teklifSuresi ?? null,
        urunleri: teklif.urunleri.map((u)=>({
                id: u.id,
                miktar: u.miktar,
                aylikKiraUcreti: u.aylikKiraUcreti ?? null,
                satisBirimUcreti: u.satisBirimUcreti ?? null,
                iscilikBirimUcreti: u.iscilikBirimUcreti ?? null,
                geriAlisBedeli: u.geriAlisBedeli ?? null
            }))
    });
    const hesaplama = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$teklif$2d$calculation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateTeklifHesaplama"])(adaptedTeklif, {
        kdvDahil: true
    });
    const toplamKiraTutari = hesaplama.araHesaplamalar.toplamKiraTutari;
    const toplamIscilikTutari = hesaplama.araHesaplamalar.toplamIscilikTutari;
    const toplamTutarNumber = hesaplama.araToplam;
    return {
        // Teklif Genel Bilgileri
        teklifNo: teklif.id,
        teklifTarihi: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatDate"])(teklif.tarihi),
        gecerlilikTarihi: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatDate"])(teklif.gecerlilikTarihi),
        teklifTuru: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getTeklifTuruDisplay"])(teklif.tur),
        teklifSuresi: teklif.teklifSuresi ?? undefined,
        teklifNotu: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["safeString"])(teklif.teklifNotu),
        // Firma Bilgileri
        firmaUnvan: teklif.firma.unvan,
        firmaVergiNo: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["safeString"])(teklif.firma.vergiNumarasi),
        firmaAdres: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatFirmaAdres"])(teklif.firma),
        firmaIletisim: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatFirmaIletisim"])(teklif.firma),
        firmaYetkililer: teklif.firma.musterileri ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatYetkilileri"])(teklif.firma.musterileri) : undefined,
        // Teklif Özel Alanları
        hasarliUrunBedeli: teklif.hasarliUrunBedeli ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatCurrencyNumber"])(teklif.hasarliUrunBedeli) : undefined,
        teminatBedeli: teklif.teminatBedeli ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatCurrencyNumber"])(teklif.teminatBedeli) : undefined,
        kiraUcreti: isKiralama && teklif.urunleri.length > 0 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatCurrencyNumber"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["safeParseFloat"])(teklif.urunleri[0]?.aylikKiraUcreti)) : undefined,
        geriAlisTutari: isGeriAlisli && teklif.urunleri.length > 0 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatCurrencyNumber"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["safeParseFloat"])(teklif.urunleri[0]?.geriAlisBedeli)) : undefined,
        // Ödeme Bilgileri
        nakitOdemeYuzdesi: teklif.nakitYuzdesi ?? undefined,
        cekVadeleri: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["safeString"])(teklif.cekVadeleri),
        // Ürün Listesi
        urunler: transformedUrunler,
        // Hesaplanmış Toplamlar
        toplamMiktar,
        toplamTutar: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatCurrencyNumber"])(toplamTutarNumber),
        // Kiralama için ayrı toplamlar
        toplamKiraTutari: isKiralama ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatCurrencyNumber"])(toplamKiraTutari) : undefined,
        toplamIscilikTutari: isKiralama ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatCurrencyNumber"])(toplamIscilikTutari) : undefined,
        genelToplam: isKiralama ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatCurrencyNumber"])(toplamKiraTutari + toplamIscilikTutari) : (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatCurrencyNumber"])(toplamTutarNumber),
        // Template Kontrol Flags
        isKiralama,
        isSatis,
        isGeriAlisli,
        // Logo (PDF servisinde eklenecek)
        logoBase64: undefined
    };
}
/**
 * Ürün listesini transform eder
 */ function transformUrunlerData(urunler, teklifTuru, teklifSuresi) {
    return urunler.map((urun, index)=>{
        const miktar = urun.miktar;
        let birimUcreti = 0;
        let toplam = 0;
        // Teklif türüne göre hesaplama
        switch(teklifTuru){
            case 'KIRALAMA':
                birimUcreti = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["safeParseFloat"])(urun.aylikKiraUcreti);
                const iscilikUcreti = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["safeParseFloat"])(urun.iscilikBirimUcreti);
                const kiraSuresi = teklifSuresi || 30;
                // Kiralama: Sadece kira tutarını göster (işçilik ayrı satırda)
                const kiraToplamı = miktar * birimUcreti * (kiraSuresi / 30);
                toplam = kiraToplamı;
                break;
            case 'SATIS':
                birimUcreti = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["safeParseFloat"])(urun.satisBirimUcreti);
                toplam = miktar * birimUcreti;
                break;
            case 'GERI_ALISLI_SATIS':
                birimUcreti = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["safeParseFloat"])(urun.satisBirimUcreti);
                toplam = miktar * birimUcreti;
                break;
        }
        return {
            urunAdi: urun.urun.ad,
            miktar,
            birimUcreti: teklifTuru === 'KIRALAMA' || teklifTuru === 'GERI_ALISLI_SATIS' ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatCurrencyNumber"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["safeParseFloat"])(urun.aylikKiraUcreti)) : undefined,
            satisUcreti: teklifTuru === 'SATIS' || teklifTuru === 'GERI_ALISLI_SATIS' ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatCurrencyNumber"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["safeParseFloat"])(urun.satisBirimUcreti)) : undefined,
            iscilikUcreti: teklifTuru === 'KIRALAMA' ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatCurrencyNumber"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["safeParseFloat"])(urun.iscilikBirimUcreti)) : undefined,
            teklifSuresiGun: teklifSuresi ?? undefined,
            geriAlisTutari: teklifTuru === 'GERI_ALISLI_SATIS' ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatCurrencyNumber"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["safeParseFloat"])(urun.geriAlisBedeli)) : undefined,
            toplam: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$format$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatCurrencyNumber"])(toplam)
        };
    });
}
function validateTeklifCalculations(teklif) {
    const errors = [];
    const warnings = [];
    // Ürün kontrolü
    if (!teklif.urunleri || teklif.urunleri.length === 0) {
        errors.push('Teklif ürün listesi boş');
        return {
            isValid: false,
            errors,
            warnings
        };
    }
    // Tür bazlı kontroller
    teklif.urunleri.forEach((urun, index)=>{
        const urunNo = index + 1;
        switch(teklif.tur){
            case 'KIRALAMA':
                if (!urun.aylikKiraUcreti || urun.aylikKiraUcreti <= 0) {
                    errors.push(`${urunNo}. ürün için aylık kira ücreti eksik`);
                }
                if (!urun.iscilikBirimUcreti || urun.iscilikBirimUcreti < 0) {
                    warnings.push(`${urunNo}. ürün için işçilik ücreti tanımlı değil`);
                }
                break;
            case 'SATIS':
                if (!urun.satisBirimUcreti || urun.satisBirimUcreti <= 0) {
                    errors.push(`${urunNo}. ürün için satış ücreti eksik`);
                }
                break;
            case 'GERI_ALISLI_SATIS':
                if (!urun.satisBirimUcreti || urun.satisBirimUcreti <= 0) {
                    errors.push(`${urunNo}. ürün için satış ücreti eksik`);
                }
                if (!urun.geriAlisBedeli || urun.geriAlisBedeli < 0) {
                    warnings.push(`${urunNo}. ürün için geri alış bedeli tanımlı değil`);
                }
                break;
        }
        if (!urun.miktar || urun.miktar <= 0) {
            errors.push(`${urunNo}. ürün miktarı geçersiz`);
        }
    });
    // Tarih kontrolleri
    const teklifTarihi = new Date(teklif.tarihi);
    const gecerlilikTarihi = new Date(teklif.gecerlilikTarihi);
    if (gecerlilikTarihi <= teklifTarihi) {
        warnings.push('Geçerlilik tarihi teklif tarihinden sonra olmalı');
    }
    // Kiralama özel kontrolleri
    if (teklif.tur === 'KIRALAMA') {
        if (!teklif.teklifSuresi || teklif.teklifSuresi <= 0) {
            warnings.push('Kiralama süresi tanımlı değil');
        }
        if (teklif.teklifSuresi && teklif.teklifSuresi > 365) {
            warnings.push('Kiralama süresi 1 yıldan fazla');
        }
    }
    return {
        isValid: errors.length === 0,
        errors,
        warnings
    };
}
}),
"[project]/src/lib/pdf/browser-pool.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "BrowserPool",
    ()=>BrowserPool
]);
/**
 * ============================================================================
 * BROWSER POOL - Singleton Pattern
 * ============================================================================
 * 
 * Puppeteer browser instance'ını yöneten singleton class.
 * Her PDF oluşturmada yeni browser açmak yerine mevcut instance'ı kullanır.
 * 
 * Avantajlar:
 * - 3-5 saniye browser başlatma süresinden kurtulur
 * - Memory kullanımını optimize eder
 * - Connection pooling sağlar
 * 
 * @module BrowserPool
 */ var __TURBOPACK__imported__module__$5b$externals$5d2f$puppeteer__$5b$external$5d$__$28$puppeteer$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$puppeteer$29$__ = __turbopack_context__.i("[externals]/puppeteer [external] (puppeteer, esm_import, [project]/node_modules/puppeteer)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$puppeteer__$5b$external$5d$__$28$puppeteer$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$puppeteer$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$puppeteer__$5b$external$5d$__$28$puppeteer$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$puppeteer$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
class BrowserPool {
    static instance = null;
    static isInitializing = false;
    static initPromise = null;
    static lastUsed = Date.now();
    static IDLE_TIMEOUT = 5 * 60 * 1000 // 5 dakika
    ;
    static idleCheckInterval = null;
    /**
   * Browser instance'ını al (lazy initialization)
   */ static async getBrowser() {
        // Eğer browser varsa ve bağlantı açıksa, direkt döndür
        if (this.instance) {
            try {
                // Browser'ın hala bağlı olduğunu kontrol et
                if (this.instance.connected) {
                    this.lastUsed = Date.now();
                    return this.instance;
                } else {
                    // Bağlantı kopmuş, temizle ve yeniden başlat
                    console.log('[BrowserPool] Browser bağlantısı kopmuş, temizleniyor...');
                    this.instance = null;
                }
            } catch (error) {
                // Browser instance geçersiz, temizle
                console.log('[BrowserPool] Browser instance geçersiz, temizleniyor...');
                this.instance = null;
            }
        }
        // Eğer başka bir thread initialize ediyorsa, onu bekle
        if (this.isInitializing && this.initPromise) {
            return this.initPromise;
        }
        // Yeni browser başlat
        this.isInitializing = true;
        this.initPromise = this.initializeBrowser();
        try {
            this.instance = await this.initPromise;
            this.lastUsed = Date.now();
            this.startIdleCheck();
            return this.instance;
        } finally{
            this.isInitializing = false;
            this.initPromise = null;
        }
    }
    /**
   * Browser'ı initialize et
   */ static async initializeBrowser() {
        console.log('[BrowserPool] Yeni browser instance başlatılıyor...');
        try {
            const browser = await __TURBOPACK__imported__module__$5b$externals$5d2f$puppeteer__$5b$external$5d$__$28$puppeteer$2c$__esm_import$2c$__$5b$project$5d2f$node_modules$2f$puppeteer$29$__["default"].launch({
                headless: true,
                args: [
                    '--no-sandbox',
                    '--disable-setuid-sandbox',
                    '--disable-dev-shm-usage',
                    '--disable-gpu',
                    '--disable-software-rasterizer',
                    '--disable-extensions',
                    '--no-first-run',
                    '--disable-background-networking',
                    '--disable-background-timer-throttling',
                    '--disable-backgrounding-occluded-windows',
                    '--disable-breakpad',
                    '--disable-component-extensions-with-background-pages',
                    '--disable-features=TranslateUI,BlinkGenPropertyTrees',
                    '--disable-ipc-flooding-protection',
                    '--disable-renderer-backgrounding',
                    '--enable-features=NetworkService,NetworkServiceInProcess',
                    '--force-color-profile=srgb',
                    '--hide-scrollbars',
                    '--metrics-recording-only',
                    '--mute-audio'
                ],
                // Production ortamında timeout ayarları
                timeout: 30000,
                protocolTimeout: 120000
            });
            // Browser kapanırsa instance'ı temizle
            browser.on('disconnected', ()=>{
                console.log('[BrowserPool] Browser bağlantısı koptu');
                // Sadece bu browser instance'ıysa temizle
                if (this.instance === browser) {
                    this.instance = null;
                    this.stopIdleCheck();
                }
            });
            // Browser hata durumlarını yakala
            browser.on('error', (error)=>{
                console.error('[BrowserPool] Browser hatası:', error);
                if (this.instance === browser) {
                    this.instance = null;
                    this.stopIdleCheck();
                }
            });
            console.log('[BrowserPool] Browser başarıyla başlatıldı');
            return browser;
        } catch (error) {
            console.error('[BrowserPool] Browser başlatma hatası:', error);
            throw error;
        }
    }
    /**
   * Browser instance'ını kontrol et ve gerekirse yeniden başlat
   */ static async ensureBrowser() {
        if (!this.instance || !this.instance.connected) {
            console.log('[BrowserPool] Browser bağlantısı kopmuş, yeniden başlatılıyor...');
            if (this.instance) {
                try {
                    await this.instance.close();
                } catch (error) {
                // Browser zaten kapanmış olabilir
                }
            }
            this.instance = null;
            return await this.getBrowser();
        }
        return this.instance;
    }
    /**
   * Browser'ı kapat
   */ static async close() {
        if (this.instance) {
            console.log('[BrowserPool] Browser kapatılıyor...');
            await this.instance.close();
            this.instance = null;
            this.stopIdleCheck();
        }
    }
    /**
   * Idle check başlat (otomatik kapanma)
   */ static startIdleCheck() {
        if (this.idleCheckInterval) return;
        this.idleCheckInterval = setInterval(()=>{
            const idleTime = Date.now() - this.lastUsed;
            if (idleTime > this.IDLE_TIMEOUT && this.instance) {
                console.log('[BrowserPool] Browser 5 dakikadır kullanılmıyor, kapatılıyor...');
                this.close().catch(console.error);
            }
        }, 60000); // Her dakika kontrol et
    }
    /**
   * Idle check'i durdur
   */ static stopIdleCheck() {
        if (this.idleCheckInterval) {
            clearInterval(this.idleCheckInterval);
            this.idleCheckInterval = null;
        }
    }
    /**
   * Browser durumunu kontrol et
   */ static async healthCheck() {
        try {
            const connected = this.instance?.connected ?? false;
            const idleTime = Date.now() - this.lastUsed;
            return {
                status: connected ? 'ok' : 'error',
                connected,
                lastUsed: this.lastUsed,
                idleTime
            };
        } catch (error) {
            return {
                status: 'error',
                connected: false,
                lastUsed: this.lastUsed,
                idleTime: Date.now() - this.lastUsed
            };
        }
    }
}
// Graceful shutdown - process sonlandığında browser'ı kapat
process.on('SIGINT', async ()=>{
    console.log('[BrowserPool] SIGINT alındı, browser kapatılıyor...');
    await BrowserPool.close();
    process.exit(0);
});
process.on('SIGTERM', async ()=>{
    console.log('[BrowserPool] SIGTERM alındı, browser kapatılıyor...');
    await BrowserPool.close();
    process.exit(0);
});
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/pdf/template-cache.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TemplateCacheManager",
    ()=>TemplateCacheManager,
    "templateCache",
    ()=>templateCache
]);
/**
 * ============================================================================
 * TEMPLATE CACHE MANAGER
 * ============================================================================
 * 
 * Handlebars template'lerini cache'leyerek performansı artırır.
 * Her PDF oluşturmada template dosyasını okumak ve compile etmek yerine,
 * compiled template'leri memory'de tutar.
 * 
 * Avantajlar:
 * - Disk I/O'dan kurtulur
 * - Template compile süresinden kurtulur
 * - Hot reload desteği (development)
 * 
 * @module TemplateCacheManager
 */ var __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs [external] (fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$handlebars$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/handlebars/lib/index.js [app-route] (ecmascript)");
;
;
;
class TemplateCacheManager {
    static instance = null;
    cache = new Map();
    isDevelopment = ("TURBOPACK compile-time value", "development") === 'development';
    watchIntervals = new Map();
    constructor(){
        console.log('[TemplateCache] Template cache manager başlatıldı');
    }
    /**
   * Singleton instance
   */ static getInstance() {
        if (!this.instance) {
            this.instance = new TemplateCacheManager();
        }
        return this.instance;
    }
    /**
   * Template'i al (cache'den veya yükle)
   */ getTemplate(templatePath) {
        const absolutePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["resolve"](templatePath);
        // Cache'de var mı kontrol et
        const cached = this.cache.get(absolutePath);
        if (cached) {
            // Development'ta dosya değişmiş mi kontrol et
            if (this.isDevelopment) {
                const stats = __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["statSync"](absolutePath);
                if (stats.mtimeMs > cached.lastModified) {
                    console.log(`[TemplateCache] Template değişmiş, yeniden yükleniyor: ${__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["basename"](absolutePath)}`);
                    return this.loadAndCacheTemplate(absolutePath);
                }
            }
            return cached.compiled;
        }
        // Cache'de yok, yükle
        return this.loadAndCacheTemplate(absolutePath);
    }
    /**
   * Template'i yükle ve cache'le
   */ loadAndCacheTemplate(absolutePath) {
        if (!__TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["existsSync"](absolutePath)) {
            throw new Error(`Template dosyası bulunamadı: ${absolutePath}`);
        }
        const stats = __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["statSync"](absolutePath);
        const source = __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["readFileSync"](absolutePath, 'utf-8');
        const compiled = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$handlebars$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].compile(source);
        const cached = {
            compiled,
            source,
            lastModified: stats.mtimeMs,
            path: absolutePath
        };
        this.cache.set(absolutePath, cached);
        console.log(`[TemplateCache] Template cache'lendi: ${__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["basename"](absolutePath)}`);
        // Development'ta file watching başlat
        if (this.isDevelopment) {
            this.startWatching(absolutePath);
        }
        return compiled;
    }
    /**
   * Template dosyasını izle (development)
   */ startWatching(absolutePath) {
        // Zaten izleniyorsa skip
        if (this.watchIntervals.has(absolutePath)) return;
        // Her 2 saniyede bir dosyayı kontrol et
        const interval = setInterval(()=>{
            try {
                const stats = __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["statSync"](absolutePath);
                const cached = this.cache.get(absolutePath);
                if (cached && stats.mtimeMs > cached.lastModified) {
                    console.log(`[TemplateCache] Template değişikliği tespit edildi: ${__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["basename"](absolutePath)}`);
                    this.invalidate(absolutePath);
                }
            } catch (error) {
                // Dosya silinmiş olabilir
                console.error(`[TemplateCache] Watch error: ${absolutePath}`, error);
                this.stopWatching(absolutePath);
            }
        }, 2000);
        this.watchIntervals.set(absolutePath, interval);
    }
    /**
   * Watching'i durdur
   */ stopWatching(absolutePath) {
        const interval = this.watchIntervals.get(absolutePath);
        if (interval) {
            clearInterval(interval);
            this.watchIntervals.delete(absolutePath);
        }
    }
    /**
   * Belirli bir template'i cache'den sil
   */ invalidate(templatePath) {
        const absolutePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["resolve"](templatePath);
        this.cache.delete(absolutePath);
        console.log(`[TemplateCache] Template cache'den silindi: ${__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["basename"](absolutePath)}`);
    }
    /**
   * Tüm cache'i temizle
   */ clearAll() {
        this.cache.clear();
        // Tüm watching'leri durdur
        this.watchIntervals.forEach((interval)=>clearInterval(interval));
        this.watchIntervals.clear();
        console.log('[TemplateCache] Tüm cache temizlendi');
    }
    /**
   * Cache istatistikleri
   */ getStats() {
        const templates = [];
        let totalMemory = 0;
        this.cache.forEach((cached, path)=>{
            templates.push(path);
            // Yaklaşık memory kullanımı (source string length)
            totalMemory += cached.source.length;
        });
        return {
            size: this.cache.size,
            templates,
            totalMemory
        };
    }
    /**
   * Preload - Tüm template'leri önceden yükle
   */ async preloadTemplates(templatePaths) {
        console.log(`[TemplateCache] ${templatePaths.length} template preload ediliyor...`);
        for (const templatePath of templatePaths){
            try {
                this.getTemplate(templatePath);
            } catch (error) {
                console.error(`[TemplateCache] Preload hatası: ${templatePath}`, error);
            }
        }
        console.log('[TemplateCache] Preload tamamlandı');
    }
}
const templateCache = TemplateCacheManager.getInstance();
}),
"[project]/src/lib/pdf/asset-cache.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AssetCacheManager",
    ()=>AssetCacheManager,
    "assetCache",
    ()=>assetCache
]);
/**
 * ============================================================================
 * ASSET CACHE MANAGER
 * ============================================================================
 * 
 * Logo ve diğer static asset'leri cache'ler.
 * Her PDF oluşturmada logo dosyasını okumak yerine memory'de tutar.
 * 
 * @module AssetCacheManager
 */ var __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs [external] (fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
;
;
class AssetCacheManager {
    static instance = null;
    cache = new Map();
    constructor(){
        console.log('[AssetCache] Asset cache manager başlatıldı');
    }
    /**
   * Singleton instance
   */ static getInstance() {
        if (!this.instance) {
            this.instance = new AssetCacheManager();
        }
        return this.instance;
    }
    /**
   * Asset'i al (cache'den veya yükle)
   */ getAsset(assetPath, encoding = 'base64') {
        const absolutePath = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["resolve"](assetPath);
        const cacheKey = `${absolutePath}:${encoding}`;
        // Cache'de var mı kontrol et
        const cached = this.cache.get(cacheKey);
        if (cached) {
            return cached.data;
        }
        // Cache'de yok, yükle
        return this.loadAndCacheAsset(absolutePath, encoding);
    }
    /**
   * Asset'i yükle ve cache'le
   */ loadAndCacheAsset(absolutePath, encoding) {
        if (!__TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["existsSync"](absolutePath)) {
            throw new Error(`Asset dosyası bulunamadı: ${absolutePath}`);
        }
        const stats = __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["statSync"](absolutePath);
        const buffer = __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["readFileSync"](absolutePath);
        const data = encoding === 'base64' ? buffer.toString('base64') : buffer;
        const mimeType = this.getMimeType(absolutePath);
        const cached = {
            data,
            mimeType,
            lastModified: stats.mtimeMs,
            size: stats.size
        };
        const cacheKey = `${absolutePath}:${encoding}`;
        this.cache.set(cacheKey, cached);
        console.log(`[AssetCache] Asset cache'lendi: ${__TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["basename"](absolutePath)} (${this.formatBytes(stats.size)})`);
        return data;
    }
    /**
   * Logo'yu base64 olarak al (sadece base64 string, prefix yok)
   */ getLogoBase64(logoPath = 'templates/logo.png') {
        const data = this.getAsset(logoPath, 'base64');
        // Template'de zaten data:image/png;base64, prefix'i var
        // Sadece base64 string'i döndür
        return data;
    }
    /**
   * MIME type'ı belirle
   */ getMimeType(filePath) {
        const ext = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["extname"](filePath).toLowerCase();
        const mimeTypes = {
            '.png': 'image/png',
            '.jpg': 'image/jpeg',
            '.jpeg': 'image/jpeg',
            '.gif': 'image/gif',
            '.svg': 'image/svg+xml',
            '.webp': 'image/webp',
            '.pdf': 'application/pdf',
            '.css': 'text/css',
            '.js': 'application/javascript'
        };
        return mimeTypes[ext] || 'application/octet-stream';
    }
    /**
   * Byte'ları formatla
   */ formatBytes(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = [
            'Bytes',
            'KB',
            'MB'
        ];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    }
    /**
   * Cache'i temizle
   */ clearAll() {
        this.cache.clear();
        console.log('[AssetCache] Tüm cache temizlendi');
    }
    /**
   * Cache istatistikleri
   */ getStats() {
        const assets = [];
        let totalMemory = 0;
        this.cache.forEach((cached, key)=>{
            assets.push(key);
            totalMemory += cached.size;
        });
        return {
            size: this.cache.size,
            assets,
            totalMemory
        };
    }
    /**
   * Preload - Asset'leri önceden yükle
   */ async preloadAssets(assetPaths) {
        console.log(`[AssetCache] ${assetPaths.length} asset preload ediliyor...`);
        for (const assetPath of assetPaths){
            try {
                this.getAsset(assetPath, 'base64');
            } catch (error) {
                console.error(`[AssetCache] Preload hatası: ${assetPath}`, error);
            }
        }
        console.log('[AssetCache] Preload tamamlandı');
    }
}
const assetCache = AssetCacheManager.getInstance();
}),
"[project]/src/lib/pdf/pdf-queue.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * ============================================================================
 * PDF QUEUE MANAGER
 * ============================================================================
 * 
 * PDF oluşturma isteklerini queue'ya alarak concurrency'yi kontrol eder.
 * Aynı anda maksimum N adet PDF oluşturulmasına izin verir.
 * 
 * Avantajlar:
 * - Server overload'ı önler
 * - Memory kullanımını kontrol eder
 * - Fair scheduling (FIFO)
 * - Timeout desteği
 * 
 * @module PDFQueueManager
 */ __turbopack_context__.s([
    "PDFQueueManager",
    ()=>PDFQueueManager,
    "pdfQueue",
    ()=>pdfQueue
]);
class PDFQueueManager {
    static instance = null;
    queue = [];
    activeCount = 0;
    maxConcurrency;
    stats = {
        completed: 0,
        failed: 0,
        totalWaitTime: 0,
        totalProcessTime: 0
    };
    constructor(maxConcurrency = 3){
        this.maxConcurrency = maxConcurrency;
        console.log(`[PDFQueue] Queue manager başlatıldı (max concurrency: ${maxConcurrency})`);
    }
    /**
   * Singleton instance
   */ static getInstance(maxConcurrency) {
        if (!this.instance) {
            this.instance = new PDFQueueManager(maxConcurrency);
        }
        return this.instance;
    }
    /**
   * Task'ı queue'ya ekle ve çalıştır
   */ async add(taskId, execute, options = {}) {
        const task = {
            id: taskId,
            execute,
            timeout: options.timeout || 60000,
            priority: options.priority || 0,
            addedAt: Date.now()
        };
        return new Promise((resolve, reject)=>{
            // Task wrapper - timeout ve error handling ile
            const wrappedExecute = async ()=>{
                const startTime = Date.now();
                const waitTime = startTime - task.addedAt;
                try {
                    console.log(`[PDFQueue] Task başlatılıyor: ${taskId} (bekleme: ${waitTime}ms)`);
                    // Timeout promise
                    const timeoutPromise = new Promise((_, reject)=>{
                        setTimeout(()=>{
                            reject(new Error(`PDF oluşturma timeout (${task.timeout}ms)`));
                        }, task.timeout);
                    });
                    // Race between execution and timeout
                    const result = await Promise.race([
                        execute(),
                        timeoutPromise
                    ]);
                    const processTime = Date.now() - startTime;
                    this.stats.completed++;
                    this.stats.totalWaitTime += waitTime;
                    this.stats.totalProcessTime += processTime;
                    console.log(`[PDFQueue] Task tamamlandı: ${taskId} (süre: ${processTime}ms)`);
                    resolve(result);
                } catch (error) {
                    this.stats.failed++;
                    console.error(`[PDFQueue] Task başarısız: ${taskId}`, error);
                    reject(error);
                } finally{
                    this.activeCount--;
                    this.processNext();
                }
            };
            // Queue'ya ekle (priority'ye göre sırala)
            this.queue.push({
                ...task,
                execute: wrappedExecute
            });
            this.queue.sort((a, b)=>b.priority - a.priority);
            // İşlemeyi başlat
            this.processNext();
        });
    }
    /**
   * Sıradaki task'ı işle
   */ processNext() {
        // Concurrency limiti doluysa bekle
        if (this.activeCount >= this.maxConcurrency) {
            return;
        }
        // Queue boşsa çık
        if (this.queue.length === 0) {
            return;
        }
        // Sıradaki task'ı al
        const task = this.queue.shift();
        if (!task) return;
        this.activeCount++;
        task.execute().catch(console.error);
        // Başka task varsa devam et
        if (this.queue.length > 0 && this.activeCount < this.maxConcurrency) {
            this.processNext();
        }
    }
    /**
   * Queue istatistikleri
   */ getStats() {
        const totalProcessed = this.stats.completed + this.stats.failed;
        return {
            pending: this.queue.length,
            active: this.activeCount,
            completed: this.stats.completed,
            failed: this.stats.failed,
            totalProcessed,
            averageWaitTime: totalProcessed > 0 ? Math.round(this.stats.totalWaitTime / totalProcessed) : 0,
            averageProcessTime: this.stats.completed > 0 ? Math.round(this.stats.totalProcessTime / this.stats.completed) : 0
        };
    }
    /**
   * Queue'yu temizle
   */ clear() {
        this.queue = [];
        console.log('[PDFQueue] Queue temizlendi');
    }
    /**
   * Concurrency limitini değiştir
   */ setMaxConcurrency(max) {
        console.log(`[PDFQueue] Max concurrency değiştirildi: ${this.maxConcurrency} → ${max}`);
        this.maxConcurrency = max;
        // Yeni limit daha yüksekse, bekleyen task'ları başlat
        if (max > this.activeCount) {
            this.processNext();
        }
    }
    /**
   * Health check
   */ healthCheck() {
        const stats = this.getStats();
        // Queue çok doluysa warning
        if (stats.pending > 10) {
            return {
                status: 'warning',
                message: `Queue dolmaya başladı (${stats.pending} bekleyen)`,
                stats
            };
        }
        // Başarısızlık oranı yüksekse error
        const failureRate = stats.totalProcessed > 0 ? stats.failed / stats.totalProcessed : 0;
        if (failureRate > 0.5) {
            return {
                status: 'error',
                message: `Yüksek başarısızlık oranı (${Math.round(failureRate * 100)}%)`,
                stats
            };
        }
        return {
            status: 'ok',
            message: 'Queue sağlıklı çalışıyor',
            stats
        };
    }
}
const pdfQueue = PDFQueueManager.getInstance(3) // Max 3 concurrent PDF
;
}),
"[project]/src/lib/pdf/base-pdf-service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

/**
 * ============================================================================
 * BASE PDF SERVICE
 * ============================================================================
 * 
 * Tüm PDF servislerinin extend edeceği base class.
 * Ortak fonksiyonaliteyi sağlar (DRY principle).
 * 
 * Özellikler:
 * - Browser pool kullanımı
 * - Template caching
 * - Asset caching
 * - Queue management
 * - Timeout handling
 * - Memory leak prevention
 * 
 * @module BasePDFService
 */ __turbopack_context__.s([
    "BasePDFService",
    ()=>BasePDFService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$handlebars$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/handlebars/lib/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$browser$2d$pool$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/pdf/browser-pool.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$template$2d$cache$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/pdf/template-cache.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$asset$2d$cache$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/pdf/asset-cache.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$pdf$2d$queue$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/pdf/pdf-queue.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$template$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/pdf/template.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$browser$2d$pool$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$browser$2d$pool$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
class BasePDFService {
    isHandlebarsInitialized = false;
    constructor(){
        this.initializeHandlebars();
    }
    /**
   * Handlebars helper'larını kaydet (bir kere)
   */ initializeHandlebars() {
        if (this.isHandlebarsInitialized) return;
        Object.entries(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$template$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["handlebarsHelpers"]).forEach(([name, helper])=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$handlebars$2f$lib$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].registerHelper(name, helper);
        });
        this.isHandlebarsInitialized = true;
    }
    /**
   * Template'i yükle ve compile et (cached)
   */ getCompiledTemplate(templatePath) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$template$2d$cache$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["templateCache"].getTemplate(templatePath);
    }
    /**
   * Logo'yu al (cached)
   */ getLogoBase64(logoPath = 'templates/logo.png') {
        try {
            return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$asset$2d$cache$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["assetCache"].getLogoBase64(logoPath);
        } catch (error) {
            console.warn('[BasePDFService] Logo yüklenemedi:', error);
            return '';
        }
    }
    /**
   * HTML'den PDF oluştur (queue ile)
   */ async generatePDFFromHTML(html, taskId, options = {}) {
        const startTime = Date.now();
        try {
            // Queue'ya ekle (concurrency control)
            const pdfBuffer = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$pdf$2d$queue$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pdfQueue"].add(taskId, ()=>this.renderPDF(html, options), {
                timeout: options.timeout || 60000,
                priority: options.priority || 0
            });
            const generationTime = Date.now() - startTime;
            return {
                success: true,
                data: pdfBuffer,
                mimeType: 'application/pdf',
                metadata: {
                    generationTime,
                    fileSize: pdfBuffer.length
                }
            };
        } catch (error) {
            console.error('[BasePDFService] PDF oluşturma hatası:', error);
            return {
                success: false,
                error: error instanceof Error ? error.message : 'PDF oluşturulamadı'
            };
        }
    }
    /**
   * PDF'i render et (browser pool kullanarak)
   */ async renderPDF(html, options) {
        let page = null;
        let browser = null;
        try {
            // Browser pool'dan browser al
            browser = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$browser$2d$pool$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BrowserPool"].getBrowser();
            // Browser bağlantısını kontrol et
            if (!browser || !browser.connected) {
                throw new Error('Browser bağlantısı kopmuş');
            }
            // Yeni sayfa oluştur
            page = await browser.newPage();
            // Sayfa optimizasyonları
            await page.setViewport({
                width: 1920,
                height: 1080
            });
            // Gereksiz kaynakları engelle (performance)
            await page.setRequestInterception(true);
            page.on('request', (request)=>{
                const resourceType = request.resourceType();
                // Sadece document ve stylesheet'lere izin ver
                if ([
                    'document',
                    'stylesheet',
                    'font',
                    'image'
                ].includes(resourceType)) {
                    request.continue();
                } else {
                    request.abort();
                }
            });
            // HTML içeriğini yükle
            await page.setContent(html, {
                waitUntil: [
                    'networkidle0',
                    'domcontentloaded'
                ],
                timeout: options.timeout || 30000
            });
            // PDF seçenekleri
            const pdfOptions = {
                format: options.format || 'A4',
                landscape: options.landscape || false,
                margin: options.margins || {
                    top: '20px',
                    bottom: '20px',
                    left: '20px',
                    right: '20px'
                },
                printBackground: true,
                preferCSSPageSize: false,
                displayHeaderFooter: false,
                timeout: options.timeout || 30000
            };
            // Browser bağlantısını tekrar kontrol et
            if (!browser.connected) {
                throw new Error('Browser bağlantısı PDF oluşturma sırasında koptu');
            }
            // PDF oluştur
            const pdfBuffer = await page.pdf(pdfOptions);
            return Buffer.from(pdfBuffer);
        } catch (error) {
            // Browser bağlantısı koptuysa, pool'u temizle ve yeniden dene
            if (error instanceof Error && (error.message.includes('Connection closed') || error.message.includes('Target closed') || error.message.includes('Protocol error'))) {
                console.warn('[BasePDFService] Browser bağlantısı koptu, pool temizleniyor...');
                try {
                    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$browser$2d$pool$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BrowserPool"].close();
                } catch (closeError) {
                // Browser zaten kapanmış olabilir
                }
                // İlk denemede başarısız olursa tekrar dene
                throw new Error(`PDF oluşturma başarısız: ${error.message}`);
            }
            throw error;
        } finally{
            // Memory leak önleme - page'i kapat
            if (page) {
                try {
                    // Page'in hala açık olduğunu kontrol et
                    if (!page.isClosed()) {
                        await page.close();
                    }
                } catch (error) {
                // Page zaten kapanmış olabilir, bu normal - sessizce geç
                }
            }
        }
    }
    /**
   * Health check - tüm bileşenleri kontrol et
   */ async healthCheck() {
        const components = {
            browser: 'OK',
            templateCache: 'OK',
            assetCache: 'OK',
            queue: 'OK'
        };
        const details = {};
        // Browser durumu
        try {
            const browserStatus = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$browser$2d$pool$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BrowserPool"].healthCheck();
            details.browserStatus = browserStatus;
            if (browserStatus.status !== 'ok') {
                components.browser = 'ERROR';
            }
        } catch (error) {
            components.browser = 'ERROR';
            details.browserStatus = {
                error: 'Browser health check başarısız'
            };
        }
        // Template cache durumu
        try {
            details.templateCacheStats = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$template$2d$cache$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["templateCache"].getStats();
        } catch (error) {
            components.templateCache = 'ERROR';
            details.templateCacheStats = {
                error: 'Template cache erişilemedi'
            };
        }
        // Asset cache durumu
        try {
            details.assetCacheStats = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$asset$2d$cache$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["assetCache"].getStats();
        } catch (error) {
            components.assetCache = 'ERROR';
            details.assetCacheStats = {
                error: 'Asset cache erişilemedi'
            };
        }
        // Queue durumu
        try {
            const queueHealth = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$pdf$2d$queue$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pdfQueue"].healthCheck();
            details.queueStats = queueHealth.stats;
            components.queue = queueHealth.status === 'ok' ? 'OK' : queueHealth.status === 'warning' ? 'WARNING' : 'ERROR';
        } catch (error) {
            components.queue = 'ERROR';
            details.queueStats = {
                error: 'Queue erişilemedi'
            };
        }
        // Genel durum
        const hasError = Object.values(components).includes('ERROR');
        const hasWarning = Object.values(components).includes('WARNING');
        const status = hasError ? 'error' : hasWarning ? 'warning' : 'ok';
        return {
            status,
            components,
            details
        };
    }
    /**
   * Cleanup - cache'leri temizle
   */ async cleanup() {
        console.log('[BasePDFService] Cleanup başlatılıyor...');
        try {
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$template$2d$cache$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["templateCache"].clearAll();
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$asset$2d$cache$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["assetCache"].clearAll();
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$pdf$2d$queue$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pdfQueue"].clear();
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$browser$2d$pool$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BrowserPool"].close();
            console.log('[BasePDFService] Cleanup tamamlandı');
        } catch (error) {
            console.error('[BasePDFService] Cleanup hatası:', error);
        }
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/lib/pdf/service.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "TeklifPDFService",
    ()=>TeklifPDFService,
    "pdfService",
    ()=>pdfService
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs [external] (fs, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$template$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/pdf/template.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$transform$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils/transform.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$base$2d$pdf$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/pdf/base-pdf-service.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$base$2d$pdf$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$base$2d$pdf$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
class TeklifPDFService extends __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$base$2d$pdf$2d$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BasePDFService"] {
    constructor(){
        super();
    }
    /**
   * Teklif PDF'ini oluşturur (optimized with caching and queue)
   */ async generateTeklifPDF(teklif, options = {}) {
        try {
            // Validasyon
            const validation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$transform$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["validateTeklifCalculations"])(teklif);
            if (!validation.isValid) {
                return {
                    success: false,
                    error: `Teklif verileri geçersiz: ${validation.errors.join(', ')}`
                };
            }
            // Veriyi transform et
            const templateData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$transform$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["transformTeklifData"])(teklif);
            // Logo yükle (cached)
            const logoBase64 = this.getLogoBase64();
            if (logoBase64) {
                templateData.logoBase64 = logoBase64;
            }
            // Template validation
            const templateValidation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$template$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["validateTemplateData"])(templateData);
            if (!templateValidation.isValid) {
                return {
                    success: false,
                    error: `Template verisi geçersiz: ${templateValidation.errors.join(', ')}`
                };
            }
            // Template'i seç ve yükle (cached)
            const templateName = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$template$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["selectTemplate"])(teklif.tur);
            const templatePath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$template$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getTemplatePath"])(templateName);
            if (!__TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["existsSync"](templatePath)) {
                return {
                    success: false,
                    error: `Template dosyası bulunamadı: ${templateName}`
                };
            }
            // Template'i compile et (cached)
            const template = this.getCompiledTemplate(templatePath);
            const html = template(templateData);
            // PDF oluştur (queue ile, timeout ile, browser pool ile)
            const taskId = `teklif-${teklif.id}-${Date.now()}`;
            const result = await this.generatePDFFromHTML(html, taskId, {
                format: options.format,
                landscape: options.landscape,
                margins: options.margins,
                timeout: options.timeout || 60000,
                priority: options.priority || 0
            });
            if (!result.success) {
                return {
                    success: false,
                    error: result.error
                };
            }
            const fileName = `Teklif_${teklif.id}_${new Date().toISOString().split('T')[0]}.pdf`;
            return {
                success: true,
                data: result.data,
                fileName,
                mimeType: 'application/pdf'
            };
        } catch (error) {
            console.error('PDF oluşturma hatası:', error);
            return {
                success: false,
                error: error instanceof Error ? error.message : 'Bilinmeyen PDF oluşturma hatası'
            };
        }
    }
}
const pdfService = new TeklifPDFService();
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/src/app/api/teklifler/[id]/pdf/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/database/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/pdf/service.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
async function GET(_request, context) {
    try {
        const { id } = await context.params;
        if (!id || id.trim() === '') {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Geçersiz teklif ID'
            }, {
                status: 400
            });
        }
        // Teklif'i veritabanından al (silinmemiş, tüm ilişkilerle)
        const teklif = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teklif.findFirst({
            where: {
                id: id.trim(),
                deletedAt: null
            },
            include: {
                firma: {
                    include: {
                        musterileri: true
                    }
                },
                urunleri: {
                    include: {
                        urun: true
                    }
                }
            }
        });
        if (!teklif) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Teklif bulunamadı'
            }, {
                status: 404
            });
        }
        // Prisma verisini TeklifWithRelations formatına dönüştür
        const teklifData = {
            id: teklif.id,
            tur: teklif.tur,
            durum: teklif.durum,
            tarihi: teklif.tarihi,
            gecerlilikTarihi: teklif.gecerlilikTarihi,
            teklifSuresi: teklif.teklifSuresi,
            teklifNotu: teklif.teklifNotu,
            hasarliUrunBedeli: teklif.hasarliUrunBedeli,
            teminatBedeli: teklif.teminatBedeli,
            nakitYuzdesi: teklif.nakitYuzdesi,
            cekVadeleri: teklif.cekVadeleri,
            firma: {
                id: teklif.firma.id,
                unvan: teklif.firma.unvan,
                vergiNumarasi: teklif.firma.vergiNumarasi,
                telefon: teklif.firma.telefon,
                email: teklif.firma.email,
                sehir: teklif.firma.sehir,
                ilce: teklif.firma.ilce,
                adres: teklif.firma.adres,
                postaKodu: teklif.firma.postaKodu,
                musterileri: teklif.firma.musterileri.map((m)=>({
                        adSoyad: m.adSoyad,
                        telefon: m.telefon,
                        email: m.email,
                        gorev: m.gorev
                    }))
            },
            urunleri: teklif.urunleri.map((u)=>({
                    id: u.id,
                    miktar: u.miktar,
                    aylikKiraUcreti: u.aylikKiraUcreti,
                    satisBirimUcreti: u.satisBirimUcreti,
                    iscilikBirimUcreti: u.iscilikBirimUcreti,
                    geriAlisBedeli: u.geriAlisBedeli,
                    urun: {
                        id: u.urun.id,
                        ad: u.urun.ad,
                        genislik: u.urun.genislik,
                        yukseklik: u.urun.yukseklik,
                        derinlik: u.urun.derinlik
                    }
                }))
        };
        // PDF oluştur
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$pdf$2f$service$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["pdfService"].generateTeklifPDF(teklifData);
        if (!result.success || !result.data) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: result.error || 'PDF oluşturulamadı'
            }, {
                status: 500
            });
        }
        // PDF'i response olarak döndür
        const fileName = result.fileName || `Teklif_${id}.pdf`;
        return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"](result.data, {
            status: 200,
            headers: {
                'Content-Type': 'application/pdf',
                'Content-Disposition': `attachment; filename="${fileName}"`,
                'Content-Length': result.data.length.toString()
            }
        });
    } catch (error) {
        console.error('PDF oluşturma hatası:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'PDF oluşturulurken bir hata oluştu'
        }, {
            status: 500
        });
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__10a8b804._.js.map