/**
 * İl ve ilçe verisi: il.json (iller) ve ilce.json (ilçeler) kullanır.
 * PHPMyAdmin export formatı: [ header, database, { type, name, data: [...] } ]
 * Formlar şehir/ilçe adı (string) ile çalışır.
 */

interface IlRow {
  id: string
  name: string
}

interface IlceRow {
  id: string
  il_id: string
  name: string
}

function extractTableData<T>(arr: unknown[], tableName: string): T[] {
  if (!Array.isArray(arr)) return []
  const table = arr.find(
    (x): x is { type: string; name: string; data: unknown[] } =>
      typeof x === "object" &&
      x !== null &&
      "type" in x &&
      (x as { type: string }).type === "table" &&
      "name" in x &&
      (x as { name: string }).name === tableName &&
      "data" in x &&
      Array.isArray((x as { data: unknown[] }).data)
  )
  return (table && Array.isArray(table.data) ? table.data : []) as T[]
}

// src/data/ il ve ilce JSON dosyaları (PHPMyAdmin export)
const ilRaw = require("../../data/il.json") as unknown[]
const ilceRaw = require("../../data/ilce.json") as unknown[]

const ilData = extractTableData<IlRow>(ilRaw, "il")
const ilceData = extractTableData<IlceRow>(ilceRaw, "ilce")

/** İl isim → id (büyük/küçük harf duyarsız arama için) */
const ilIdByName = new Map<string, string>()
/** İl id → ilçe isimleri listesi */
const ilceByIlId = new Map<string, string[]>()

for (const row of ilData) {
  const id = String(row?.id ?? "").trim()
  const name = String(row?.name ?? "").trim()
  if (id && name) ilIdByName.set(name.toUpperCase(), id)
}

for (const row of ilceData) {
  const ilId = String(row?.il_id ?? "").trim()
  const name = String(row?.name ?? "").trim()
  if (ilId && name) {
    const list = ilceByIlId.get(ilId) ?? []
    if (!list.includes(name)) list.push(name)
    ilceByIlId.set(ilId, list)
  }
}

/** Benzersiz il isimleri, Türkçe alfabetik */
export const cityList: string[] = ilData
  .map((r) => (r?.name ?? "").trim())
  .filter(Boolean)
  .sort((a, b) => a.localeCompare(b, "tr"))

/** Verilen il adına ait ilçe isimleri, Türkçe alfabetik. İl adı büyük/küçük harf duyarsız eşlenir. */
export function getDistrictsByCity(cityName: string): string[] {
  const key = cityName?.trim()
  if (!key) return []
  const ilId = ilIdByName.get(key.toUpperCase())
  if (!ilId) return []
  const list = ilceByIlId.get(ilId) ?? []
  return [...list].sort((a, b) => a.localeCompare(b, "tr"))
}
