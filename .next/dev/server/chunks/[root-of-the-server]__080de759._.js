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
"[project]/src/lib/utils.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn,
    "normalizeTurkish",
    ()=>normalizeTurkish,
    "turkishToLowerCase",
    ()=>turkishToLowerCase,
    "turkishToUpperCase",
    ()=>turkishToUpperCase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-route] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
function turkishToLowerCase(str) {
    if (typeof str !== "string") return "";
    return str.toLocaleLowerCase("tr-TR");
}
function turkishToUpperCase(str) {
    if (typeof str !== "string") return "";
    return str.toLocaleUpperCase("tr-TR");
}
/** Türkçe karakterleri arama için normalize eder: küçük harf + diakritik eşleştirme */ const TURKISH_NORMALIZE_MAP = [
    [
        "İ",
        "i"
    ],
    [
        "I",
        "ı"
    ],
    [
        "Ş",
        "s"
    ],
    [
        "ş",
        "s"
    ],
    [
        "Ğ",
        "g"
    ],
    [
        "ğ",
        "g"
    ],
    [
        "Ü",
        "u"
    ],
    [
        "ü",
        "u"
    ],
    [
        "Ö",
        "o"
    ],
    [
        "ö",
        "o"
    ],
    [
        "Ç",
        "c"
    ],
    [
        "ç",
        "c"
    ]
];
function normalizeTurkish(str) {
    if (typeof str !== "string" || str.length === 0) return "";
    let s = turkishToLowerCase(str);
    for (const [from, to] of TURKISH_NORMALIZE_MAP){
        s = s.split(from).join(to);
    }
    return s;
}
}),
"[project]/src/lib/validation/schemas/teklif-schema.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "teklifCreateSchema",
    ()=>teklifCreateSchema,
    "teklifDurumEnum",
    ()=>teklifDurumEnum,
    "teklifFilterSchema",
    ()=>teklifFilterSchema,
    "teklifTurEnum",
    ()=>teklifTurEnum,
    "teklifUpdateSchema",
    ()=>teklifUpdateSchema,
    "teklifUrunItemSchema",
    ()=>teklifUrunItemSchema
]);
/**
 * Teklif Validation Schema
 * Zod ile teklif form ve API validasyonu.
 * Prisma Teklif ve TeklifUrun modellerine uyumludur.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z>");
;
const optionalString = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].preprocess((val)=>val === null || val === undefined ? "" : String(val), __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional());
const optionalNumber = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].preprocess((val)=>{
    if (val === null || val === undefined || val === "") return undefined;
    const n = Number(val);
    return Number.isNaN(n) ? undefined : n;
}, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().optional().nullable());
const teklifTurEnum = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
    "KIRALAMA",
    "SATIS",
    "GERI_ALISLI_SATIS"
]);
const teklifDurumEnum = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].enum([
    "TASLAK",
    "GONDERILDI",
    "ONAYLANDI",
    "REDDEDILDI"
]);
const teklifUrunItemSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    urunId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().int().refine((v)=>v > 0, {
        message: ""
    }),
    miktar: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().int().min(1, ""),
    aylikKiraUcreti: optionalNumber,
    satisBirimUcreti: optionalNumber,
    iscilikBirimUcreti: optionalNumber,
    geriAlisBedeli: optionalNumber
});
const teklifCreateSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    firmaId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].number().int().refine((v)=>v > 0, {
        message: ""
    }),
    tur: teklifTurEnum,
    durum: teklifDurumEnum,
    tarihi: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.date(),
    gecerlilikTarihi: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.date(),
    teklifSuresi: optionalNumber,
    hasarliUrunBedeli: optionalNumber,
    teminatBedeli: optionalNumber,
    nakitYuzdesi: optionalNumber,
    cekVadeleri: optionalString,
    teklifNotu: optionalString,
    urunleri: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(teklifUrunItemSchema).min(1, "").optional().default([])
}).refine((data)=>{
    // Nakit yüzdesi 100 ise çek vadeleri boş olmalı
    if (data.nakitYuzdesi === 100) {
        return !data.cekVadeleri || data.cekVadeleri.trim() === "";
    }
    return true;
}, {
    message: "",
    path: [
        "cekVadeleri"
    ]
}).superRefine((data, ctx)=>{
    const tur = data.tur;
    if (tur === "KIRALAMA") {
        const val = data.teklifSuresi;
        const invalid = val === undefined || val === null || typeof val === "number" && (Number.isNaN(val) || val < 1);
        if (invalid) {
            ctx.addIssue({
                code: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].ZodIssueCode.custom,
                message: " ",
                path: [
                    "teklifSuresi"
                ]
            });
        }
    }
    const urunleri = data.urunleri ?? [];
    urunleri.forEach((urun, index)=>{
        if (tur === "KIRALAMA") {
            const val = urun.aylikKiraUcreti;
            if (val === undefined || val === null || typeof val === "number" && Number.isNaN(val)) {
                ctx.addIssue({
                    code: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].ZodIssueCode.custom,
                    message: " ",
                    path: [
                        "urunleri",
                        index,
                        "aylikKiraUcreti"
                    ]
                });
            } else if (typeof val === "number" && val < 0) {
                ctx.addIssue({
                    code: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].ZodIssueCode.custom,
                    message: " ",
                    path: [
                        "urunleri",
                        index,
                        "aylikKiraUcreti"
                    ]
                });
            }
        }
        if (tur === "SATIS") {
            const val = urun.satisBirimUcreti;
            if (val === undefined || val === null || typeof val === "number" && Number.isNaN(val)) {
                ctx.addIssue({
                    code: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].ZodIssueCode.custom,
                    message: " ",
                    path: [
                        "urunleri",
                        index,
                        "satisBirimUcreti"
                    ]
                });
            } else if (typeof val === "number" && val < 0) {
                ctx.addIssue({
                    code: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].ZodIssueCode.custom,
                    message: " ",
                    path: [
                        "urunleri",
                        index,
                        "satisBirimUcreti"
                    ]
                });
            }
        }
        if (tur === "GERI_ALISLI_SATIS") {
            const kira = urun.aylikKiraUcreti;
            const satis = urun.satisBirimUcreti;
            const geri = urun.geriAlisBedeli;
            const isNum = (v)=>typeof v === "number" && !Number.isNaN(v);
            if (kira === undefined || kira === null || !isNum(kira) || kira < 0) {
                ctx.addIssue({
                    code: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].ZodIssueCode.custom,
                    message: " ",
                    path: [
                        "urunleri",
                        index,
                        "aylikKiraUcreti"
                    ]
                });
            }
            if (satis === undefined || satis === null || !isNum(satis) || satis < 0) {
                ctx.addIssue({
                    code: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].ZodIssueCode.custom,
                    message: " ",
                    path: [
                        "urunleri",
                        index,
                        "satisBirimUcreti"
                    ]
                });
            }
            if (geri === undefined || geri === null || !isNum(geri) || geri < 0) {
                ctx.addIssue({
                    code: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].ZodIssueCode.custom,
                    message: " ",
                    path: [
                        "urunleri",
                        index,
                        "geriAlisBedeli"
                    ]
                });
            }
        }
    });
});
const teklifUpdateSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    tur: teklifTurEnum.optional(),
    durum: teklifDurumEnum.optional(),
    tarihi: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.date().optional(),
    gecerlilikTarihi: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.date().optional(),
    teklifSuresi: optionalNumber,
    hasarliUrunBedeli: optionalNumber,
    teminatBedeli: optionalNumber,
    nakitYuzdesi: optionalNumber,
    cekVadeleri: optionalString,
    teklifNotu: optionalString,
    urunleri: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].array(teklifUrunItemSchema).optional()
}).superRefine((data, ctx)=>{
    if (data.tur === "KIRALAMA") {
        const val = data.teklifSuresi;
        const invalid = val === undefined || val === null || typeof val === "number" && (Number.isNaN(val) || val < 1);
        if (invalid) {
            ctx.addIssue({
                code: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].ZodIssueCode.custom,
                message: " ",
                path: [
                    "teklifSuresi"
                ]
            });
        }
    }
});
const teklifFilterSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].object({
    page: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.number().int().min(1).optional().default(1),
    pageSize: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.number().int().min(1).max(100).optional().default(10),
    search: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].string().optional(),
    firmaId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z$3e$__["z"].coerce.number().int().optional(),
    tur: teklifTurEnum.optional(),
    durum: teklifDurumEnum.optional()
});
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
"[project]/src/app/api/teklifler/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2f$schemas$2f$teklif$2d$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/validation/schemas/teklif-schema.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$teklif$2d$calculation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils/teklif-calculation.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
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
        const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validation$2f$schemas$2f$teklif$2d$schema$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["teklifFilterSchema"].safeParse({
            page: searchParams.get("page") ?? undefined,
            pageSize: searchParams.get("pageSize") ?? undefined,
            search: searchParams.get("search") ?? undefined,
            firmaId: searchParams.get("firmaId") ?? undefined,
            tur: searchParams.get("tur") ?? undefined,
            durum: searchParams.get("durum") ?? undefined
        });
        const page = parsed.success ? parsed.data.page : 1;
        const pageSize = parsed.success ? Math.min(MAX_PAGE_SIZE, parsed.data.pageSize) : DEFAULT_PAGE_SIZE;
        const search = parsed.success ? parsed.data.search?.trim() : undefined;
        const firmaId = parsed.success ? parsed.data.firmaId : undefined;
        const tur = parsed.success ? parsed.data.tur : undefined;
        const durum = parsed.success ? parsed.data.durum : undefined;
        const where = {
            deletedAt: null
        };
        if (search && search.length > 0) {
            const normalized = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["normalizeTurkish"])(search);
            const upper = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["turkishToUpperCase"])(normalized);
            const orTerms = [
                {
                    id: {
                        contains: normalized
                    }
                },
                {
                    id: {
                        contains: upper
                    }
                },
                {
                    id: {
                        contains: search
                    }
                },
                {
                    firma: {
                        unvan: {
                            contains: normalized
                        }
                    }
                },
                {
                    firma: {
                        unvan: {
                            contains: upper
                        }
                    }
                }
            ];
            if (search !== normalized) {
                orTerms.push({
                    firma: {
                        unvan: {
                            contains: search
                        }
                    }
                });
            }
            where.OR = orTerms;
        }
        if (firmaId != null) where.firmaId = firmaId;
        if (tur) where.tur = tur;
        if (durum) where.durum = durum;
        const [teklifler, total] = await Promise.all([
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teklif.findMany({
                where,
                include: {
                    firma: {
                        select: {
                            id: true,
                            unvan: true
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
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teklif.count({
                where
            })
        ]);
        const data = teklifler.map((t)=>{
            // Genel Toplam (KDV'siz ara toplam) hesaplama - backend'de SSOT
            let genelToplam = undefined;
            if (t.urunleri && t.urunleri.length > 0) {
                try {
                    const teklifForCalc = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$teklif$2d$calculation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["adaptPrismaTeklifForCalculation"])({
                        id: t.id,
                        tur: t.tur,
                        teklifSuresi: t.teklifSuresi,
                        urunleri: t.urunleri.map((u)=>({
                                id: u.id,
                                miktar: u.miktar,
                                aylikKiraUcreti: u.aylikKiraUcreti,
                                satisBirimUcreti: u.satisBirimUcreti,
                                iscilikBirimUcreti: u.iscilikBirimUcreti,
                                geriAlisBedeli: u.geriAlisBedeli
                            }))
                    });
                    genelToplam = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2f$teklif$2d$calculation$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["calculateTeklifAraToplam"])(teklifForCalc); // KDV'siz
                } catch (error) {
                    console.error(`Teklif ${t.id} için hesaplama hatası:`, error);
                    genelToplam = undefined;
                }
            }
            return {
                ...t,
                tarihi: t.tarihi.toISOString(),
                gecerlilikTarihi: t.gecerlilikTarihi.toISOString(),
                createdAt: t.createdAt.toISOString(),
                updatedAt: t.updatedAt.toISOString(),
                genelToplam,
                urunleri: t.urunleri.map((u)=>({
                        ...u,
                        createdAt: u.createdAt.toISOString(),
                        updatedAt: u.updatedAt.toISOString()
                    }))
            };
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            data,
            total,
            page,
            pageSize
        });
    } catch (error) {
        console.error("Teklifler getirme hatası:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Teklifler getirilemedi"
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
        if (!firma) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Firma bulunamadı"
            }, {
                status: 404
            });
        }
        const maxSira = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teklif.aggregate({
            where: {
                firmaId,
                deletedAt: null
            },
            _max: {
                siraNo: true
            }
        });
        const siraNo = (maxSira._max?.siraNo ?? 0) + 1;
        const id = `T${firmaId}.${siraNo}`;
        const tarihi = body.tarihi ? new Date(body.tarihi) : new Date();
        const gecerlilikTarihi = body.gecerlilikTarihi ? new Date(body.gecerlilikTarihi) : new Date();
        const teklif = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teklif.create({
            data: {
                id,
                firmaId,
                siraNo,
                tur: body.tur ?? "KIRALAMA",
                durum: body.durum ?? "TASLAK",
                tarihi,
                gecerlilikTarihi,
                teklifSuresi: body.teklifSuresi ?? null,
                hasarliUrunBedeli: body.hasarliUrunBedeli ?? null,
                teminatBedeli: body.teminatBedeli ?? null,
                nakitYuzdesi: body.nakitYuzdesi ?? null,
                cekVadeleri: body.cekVadeleri?.trim() || null,
                teklifNotu: body.teklifNotu?.trim() || null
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
            const miktar = Number(row.miktar) || 1;
            if (!Number.isInteger(urunId) || urunId < 1) continue;
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teklifUrun.create({
                data: {
                    teklifId: teklif.id,
                    urunId,
                    miktar,
                    aylikKiraUcreti: row.aylikKiraUcreti ?? null,
                    satisBirimUcreti: row.satisBirimUcreti ?? null,
                    iscilikBirimUcreti: row.iscilikBirimUcreti ?? null,
                    geriAlisBedeli: row.geriAlisBedeli ?? null
                }
            });
        }
        const withUrunleri = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$database$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].teklif.findUnique({
            where: {
                id: teklif.id
            },
            include: {
                firma: {
                    select: {
                        id: true,
                        unvan: true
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
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["revalidatePath"])("/teklifler");
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$cache$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["revalidatePath"])("/dashboard");
        const payload = withUrunleri ? {
            ...withUrunleri,
            tarihi: withUrunleri.tarihi.toISOString(),
            gecerlilikTarihi: withUrunleri.gecerlilikTarihi.toISOString(),
            createdAt: withUrunleri.createdAt.toISOString(),
            updatedAt: withUrunleri.updatedAt.toISOString(),
            urunleri: withUrunleri.urunleri.map((u)=>({
                    ...u,
                    createdAt: u.createdAt.toISOString(),
                    updatedAt: u.updatedAt.toISOString()
                }))
        } : teklif;
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(payload, {
            status: 201
        });
    } catch (error) {
        console.error("Teklif oluşturma hatası:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Teklif oluşturulamadı"
        }, {
            status: 500
        });
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__080de759._.js.map