/**
 * ============================================================================
 * ASSET CACHE MANAGER
 * ============================================================================
 * 
 * Logo ve diğer static asset'leri cache'ler.
 * Her PDF oluşturmada logo dosyasını okumak yerine memory'de tutar.
 * 
 * @module AssetCacheManager
 */

import * as fs from 'fs'
import * as path from 'path'

export interface CachedAsset {
  data: string | Buffer
  mimeType: string
  lastModified: number
  size: number
}

export class AssetCacheManager {
  private static instance: AssetCacheManager | null = null
  private cache: Map<string, CachedAsset> = new Map()

  private constructor() {
    console.log('[AssetCache] Asset cache manager başlatıldı')
  }

  /**
   * Singleton instance
   */
  static getInstance(): AssetCacheManager {
    if (!this.instance) {
      this.instance = new AssetCacheManager()
    }
    return this.instance
  }

  /**
   * Asset'i al (cache'den veya yükle)
   */
  getAsset(assetPath: string, encoding: 'base64' | 'buffer' = 'base64'): string | Buffer {
    const absolutePath = path.resolve(assetPath)
    const cacheKey = `${absolutePath}:${encoding}`

    // Cache'de var mı kontrol et
    const cached = this.cache.get(cacheKey)
    
    if (cached) {
      return cached.data
    }

    // Cache'de yok, yükle
    return this.loadAndCacheAsset(absolutePath, encoding)
  }

  /**
   * Asset'i yükle ve cache'le
   */
  private loadAndCacheAsset(absolutePath: string, encoding: 'base64' | 'buffer'): string | Buffer {
    if (!fs.existsSync(absolutePath)) {
      throw new Error(`Asset dosyası bulunamadı: ${absolutePath}`)
    }

    const stats = fs.statSync(absolutePath)
    const buffer = fs.readFileSync(absolutePath)
    
    const data = encoding === 'base64' 
      ? buffer.toString('base64')
      : buffer

    const mimeType = this.getMimeType(absolutePath)

    const cached: CachedAsset = {
      data,
      mimeType,
      lastModified: stats.mtimeMs,
      size: stats.size
    }

    const cacheKey = `${absolutePath}:${encoding}`
    this.cache.set(cacheKey, cached)
    
    console.log(`[AssetCache] Asset cache'lendi: ${path.basename(absolutePath)} (${this.formatBytes(stats.size)})`)

    return data
  }

  /**
   * Logo'yu base64 olarak al (sadece base64 string, prefix yok)
   */
  getLogoBase64(logoPath: string = 'templates/logo.png'): string {
    const data = this.getAsset(logoPath, 'base64')
    // Template'de zaten data:image/png;base64, prefix'i var
    // Sadece base64 string'i döndür
    return data as string
  }

  /**
   * MIME type'ı belirle
   */
  private getMimeType(filePath: string): string {
    const ext = path.extname(filePath).toLowerCase()
    const mimeTypes: Record<string, string> = {
      '.png': 'image/png',
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.gif': 'image/gif',
      '.svg': 'image/svg+xml',
      '.webp': 'image/webp',
      '.pdf': 'application/pdf',
      '.css': 'text/css',
      '.js': 'application/javascript'
    }
    return mimeTypes[ext] || 'application/octet-stream'
  }

  /**
   * Byte'ları formatla
   */
  private formatBytes(bytes: number): string {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
  }

  /**
   * Cache'i temizle
   */
  clearAll(): void {
    this.cache.clear()
    console.log('[AssetCache] Tüm cache temizlendi')
  }

  /**
   * Cache istatistikleri
   */
  getStats(): {
    size: number
    assets: string[]
    totalMemory: number
  } {
    const assets: string[] = []
    let totalMemory = 0

    this.cache.forEach((cached, key) => {
      assets.push(key)
      totalMemory += cached.size
    })

    return {
      size: this.cache.size,
      assets,
      totalMemory
    }
  }

  /**
   * Preload - Asset'leri önceden yükle
   */
  async preloadAssets(assetPaths: string[]): Promise<void> {
    console.log(`[AssetCache] ${assetPaths.length} asset preload ediliyor...`)
    
    for (const assetPath of assetPaths) {
      try {
        this.getAsset(assetPath, 'base64')
      } catch (error) {
        console.error(`[AssetCache] Preload hatası: ${assetPath}`, error)
      }
    }
    
    console.log('[AssetCache] Preload tamamlandı')
  }
}

// Singleton export
export const assetCache = AssetCacheManager.getInstance()
