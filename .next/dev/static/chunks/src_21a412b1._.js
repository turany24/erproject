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
(()=>{
    const e = new Error("Cannot find module './components/sevkiyat-table'");
    e.code = 'MODULE_NOT_FOUND';
    throw e;
})();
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SevkiyatTable, {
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

//# sourceMappingURL=src_21a412b1._.js.map