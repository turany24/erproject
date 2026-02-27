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
 */

import puppeteer, { Browser, Page } from 'puppeteer'

export class BrowserPool {
  private static instance: Browser | null = null
  private static isInitializing = false
  private static initPromise: Promise<Browser> | null = null
  private static lastUsed: number = Date.now()
  private static readonly IDLE_TIMEOUT = 5 * 60 * 1000 // 5 dakika
  private static idleCheckInterval: NodeJS.Timeout | null = null

  /**
   * Browser instance'ını al (lazy initialization)
   */
  static async getBrowser(): Promise<Browser> {
    // Eğer browser varsa ve bağlantı açıksa, direkt döndür
    if (this.instance) {
      try {
        // Browser'ın hala bağlı olduğunu kontrol et
        if (this.instance.connected) {
          this.lastUsed = Date.now()
          return this.instance
        } else {
          // Bağlantı kopmuş, temizle ve yeniden başlat
          console.log('[BrowserPool] Browser bağlantısı kopmuş, temizleniyor...')
          this.instance = null
        }
      } catch (error) {
        // Browser instance geçersiz, temizle
        console.log('[BrowserPool] Browser instance geçersiz, temizleniyor...')
        this.instance = null
      }
    }

    // Eğer başka bir thread initialize ediyorsa, onu bekle
    if (this.isInitializing && this.initPromise) {
      return this.initPromise
    }

    // Yeni browser başlat
    this.isInitializing = true
    this.initPromise = this.initializeBrowser()

    try {
      this.instance = await this.initPromise
      this.lastUsed = Date.now()
      this.startIdleCheck()
      return this.instance
    } finally {
      this.isInitializing = false
      this.initPromise = null
    }
  }

  /**
   * Browser'ı initialize et
   */
  private static async initializeBrowser(): Promise<Browser> {
    console.log('[BrowserPool] Yeni browser instance başlatılıyor...')
    
    try {
      const browser = await puppeteer.launch({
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
          '--mute-audio',
        ],
        // Production ortamında timeout ayarları
        timeout: 30000,
        protocolTimeout: 120000, // PDF oluşturma için daha uzun timeout (2 dakika)
      })

      // Browser kapanırsa instance'ı temizle
      browser.on('disconnected', () => {
        console.log('[BrowserPool] Browser bağlantısı koptu')
        // Sadece bu browser instance'ıysa temizle
        if (this.instance === browser) {
          this.instance = null
          this.stopIdleCheck()
        }
      })

      // Browser hata durumlarını yakala
      browser.on('error', (error) => {
        console.error('[BrowserPool] Browser hatası:', error)
        if (this.instance === browser) {
          this.instance = null
          this.stopIdleCheck()
        }
      })

      console.log('[BrowserPool] Browser başarıyla başlatıldı')
      return browser
    } catch (error) {
      console.error('[BrowserPool] Browser başlatma hatası:', error)
      throw error
    }
  }

  /**
   * Browser instance'ını kontrol et ve gerekirse yeniden başlat
   */
  static async ensureBrowser(): Promise<Browser> {
    if (!this.instance || !this.instance.connected) {
      console.log('[BrowserPool] Browser bağlantısı kopmuş, yeniden başlatılıyor...')
      if (this.instance) {
        try {
          await this.instance.close()
        } catch (error) {
          // Browser zaten kapanmış olabilir
        }
      }
      this.instance = null
      return await this.getBrowser()
    }
    return this.instance
  }

  /**
   * Browser'ı kapat
   */
  static async close(): Promise<void> {
    if (this.instance) {
      console.log('[BrowserPool] Browser kapatılıyor...')
      await this.instance.close()
      this.instance = null
      this.stopIdleCheck()
    }
  }

  /**
   * Idle check başlat (otomatik kapanma)
   */
  private static startIdleCheck(): void {
    if (this.idleCheckInterval) return

    this.idleCheckInterval = setInterval(() => {
      const idleTime = Date.now() - this.lastUsed
      
      if (idleTime > this.IDLE_TIMEOUT && this.instance) {
        console.log('[BrowserPool] Browser 5 dakikadır kullanılmıyor, kapatılıyor...')
        this.close().catch(console.error)
      }
    }, 60000) // Her dakika kontrol et
  }

  /**
   * Idle check'i durdur
   */
  private static stopIdleCheck(): void {
    if (this.idleCheckInterval) {
      clearInterval(this.idleCheckInterval)
      this.idleCheckInterval = null
    }
  }

  /**
   * Browser durumunu kontrol et
   */
  static async healthCheck(): Promise<{
    status: 'ok' | 'error'
    connected: boolean
    lastUsed: number
    idleTime: number
  }> {
    try {
      const connected = this.instance?.connected ?? false
      const idleTime = Date.now() - this.lastUsed

      return {
        status: connected ? 'ok' : 'error',
        connected,
        lastUsed: this.lastUsed,
        idleTime
      }
    } catch (error) {
      return {
        status: 'error',
        connected: false,
        lastUsed: this.lastUsed,
        idleTime: Date.now() - this.lastUsed
      }
    }
  }
}

// Graceful shutdown - process sonlandığında browser'ı kapat
process.on('SIGINT', async () => {
  console.log('[BrowserPool] SIGINT alındı, browser kapatılıyor...')
  await BrowserPool.close()
  process.exit(0)
})

process.on('SIGTERM', async () => {
  console.log('[BrowserPool] SIGTERM alındı, browser kapatılıyor...')
  await BrowserPool.close()
  process.exit(0)
})
