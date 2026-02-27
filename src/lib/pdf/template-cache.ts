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
 */

import * as fs from 'fs'
import * as path from 'path'
import Handlebars from 'handlebars'

export interface CachedTemplate {
  compiled: HandlebarsTemplateDelegate
  source: string
  lastModified: number
  path: string
}

export class TemplateCacheManager {
  private static instance: TemplateCacheManager | null = null
  private cache: Map<string, CachedTemplate> = new Map()
  private readonly isDevelopment = process.env.NODE_ENV === 'development'
  private watchIntervals: Map<string, NodeJS.Timeout> = new Map()

  private constructor() {
    console.log('[TemplateCache] Template cache manager başlatıldı')
  }

  /**
   * Singleton instance
   */
  static getInstance(): TemplateCacheManager {
    if (!this.instance) {
      this.instance = new TemplateCacheManager()
    }
    return this.instance
  }

  /**
   * Template'i al (cache'den veya yükle)
   */
  getTemplate(templatePath: string): HandlebarsTemplateDelegate {
    const absolutePath = path.resolve(templatePath)

    // Cache'de var mı kontrol et
    const cached = this.cache.get(absolutePath)
    
    if (cached) {
      // Development'ta dosya değişmiş mi kontrol et
      if (this.isDevelopment) {
        const stats = fs.statSync(absolutePath)
        if (stats.mtimeMs > cached.lastModified) {
          console.log(`[TemplateCache] Template değişmiş, yeniden yükleniyor: ${path.basename(absolutePath)}`)
          return this.loadAndCacheTemplate(absolutePath)
        }
      }
      
      return cached.compiled
    }

    // Cache'de yok, yükle
    return this.loadAndCacheTemplate(absolutePath)
  }

  /**
   * Template'i yükle ve cache'le
   */
  private loadAndCacheTemplate(absolutePath: string): HandlebarsTemplateDelegate {
    if (!fs.existsSync(absolutePath)) {
      throw new Error(`Template dosyası bulunamadı: ${absolutePath}`)
    }

    const stats = fs.statSync(absolutePath)
    const source = fs.readFileSync(absolutePath, 'utf-8')
    const compiled = Handlebars.compile(source)

    const cached: CachedTemplate = {
      compiled,
      source,
      lastModified: stats.mtimeMs,
      path: absolutePath
    }

    this.cache.set(absolutePath, cached)
    console.log(`[TemplateCache] Template cache'lendi: ${path.basename(absolutePath)}`)

    // Development'ta file watching başlat
    if (this.isDevelopment) {
      this.startWatching(absolutePath)
    }

    return compiled
  }

  /**
   * Template dosyasını izle (development)
   */
  private startWatching(absolutePath: string): void {
    // Zaten izleniyorsa skip
    if (this.watchIntervals.has(absolutePath)) return

    // Her 2 saniyede bir dosyayı kontrol et
    const interval = setInterval(() => {
      try {
        const stats = fs.statSync(absolutePath)
        const cached = this.cache.get(absolutePath)
        
        if (cached && stats.mtimeMs > cached.lastModified) {
          console.log(`[TemplateCache] Template değişikliği tespit edildi: ${path.basename(absolutePath)}`)
          this.invalidate(absolutePath)
        }
      } catch (error) {
        // Dosya silinmiş olabilir
        console.error(`[TemplateCache] Watch error: ${absolutePath}`, error)
        this.stopWatching(absolutePath)
      }
    }, 2000)

    this.watchIntervals.set(absolutePath, interval)
  }

  /**
   * Watching'i durdur
   */
  private stopWatching(absolutePath: string): void {
    const interval = this.watchIntervals.get(absolutePath)
    if (interval) {
      clearInterval(interval)
      this.watchIntervals.delete(absolutePath)
    }
  }

  /**
   * Belirli bir template'i cache'den sil
   */
  invalidate(templatePath: string): void {
    const absolutePath = path.resolve(templatePath)
    this.cache.delete(absolutePath)
    console.log(`[TemplateCache] Template cache'den silindi: ${path.basename(absolutePath)}`)
  }

  /**
   * Tüm cache'i temizle
   */
  clearAll(): void {
    this.cache.clear()
    
    // Tüm watching'leri durdur
    this.watchIntervals.forEach((interval) => clearInterval(interval))
    this.watchIntervals.clear()
    
    console.log('[TemplateCache] Tüm cache temizlendi')
  }

  /**
   * Cache istatistikleri
   */
  getStats(): {
    size: number
    templates: string[]
    totalMemory: number
  } {
    const templates: string[] = []
    let totalMemory = 0

    this.cache.forEach((cached, path) => {
      templates.push(path)
      // Yaklaşık memory kullanımı (source string length)
      totalMemory += cached.source.length
    })

    return {
      size: this.cache.size,
      templates,
      totalMemory
    }
  }

  /**
   * Preload - Tüm template'leri önceden yükle
   */
  async preloadTemplates(templatePaths: string[]): Promise<void> {
    console.log(`[TemplateCache] ${templatePaths.length} template preload ediliyor...`)
    
    for (const templatePath of templatePaths) {
      try {
        this.getTemplate(templatePath)
      } catch (error) {
        console.error(`[TemplateCache] Preload hatası: ${templatePath}`, error)
      }
    }
    
    console.log('[TemplateCache] Preload tamamlandı')
  }
}

// Singleton export
export const templateCache = TemplateCacheManager.getInstance()
