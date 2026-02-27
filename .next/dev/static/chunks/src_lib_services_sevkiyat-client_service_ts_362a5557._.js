(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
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
        if (params?.tur != null) searchParams.set("tur", String(params.tur));
        const path = searchParams.toString() ? `${this.basePath}?${searchParams.toString()}` : this.basePath;
        return this.get(path);
    }
    /**
   * Sözleşme ID'ye göre sevkiyat listesi (sayfalı).
   * GET /api/sevkiyatlar?sozlesmeId=...&page=...&pageSize=...
   */ async getSevkiyatlarBySozlesmeId(sozlesmeId, params) {
        return this.getSevkiyatlar({
            sozlesmeId,
            page: params?.page ?? 1,
            pageSize: params?.pageSize ?? 10
        });
    }
    /**
   * Sözleşme ID'ye göre iade hareketleri listesi (tur=IADE, sayfalı).
   * GET /api/sevkiyatlar?sozlesmeId=...&tur=IADE&page=...&pageSize=...
   */ async getIadeHareketleriBySozlesmeId(sozlesmeId, params) {
        return this.getSevkiyatlar({
            sozlesmeId,
            tur: "IADE",
            page: params?.page ?? 1,
            pageSize: params?.pageSize ?? 10
        });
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
}
const sevkiyatClientService = new SevkiyatClientService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_lib_services_sevkiyat-client_service_ts_362a5557._.js.map