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
 */

import { Page } from 'puppeteer'
import Handlebars from 'handlebars'
import { BrowserPool } from './browser-pool'
import { templateCache } from './template-cache'
import { assetCache } from './asset-cache'
import { pdfQueue } from './pdf-queue'
import { handlebarsHelpers } from './template'

export interface PDFOptions {
  format?: 'A4' | 'Letter' | 'Legal'
  landscape?: boolean
  margins?: {
    top?: string
    bottom?: string
    left?: string
    right?: string
  }
  timeout?: number
  priority?: number
}

export interface PDFResult {
  success: boolean
  data?: Buffer
  fileName?: string
  mimeType?: string
  error?: string
  metadata?: {
    generationTime: number
    fileSize: number
  }
}

export abstract class BasePDFService {
  private isHandlebarsInitialized = false

  constructor() {
    this.initializeHandlebars()
  }

  /**
   * Handlebars helper'larını kaydet (bir kere)
   */
  private initializeHandlebars(): void {
    if (this.isHandlebarsInitialized) return

    Object.entries(handlebarsHelpers).forEach(([name, helper]) => {
      Handlebars.registerHelper(name, helper)
    })

    this.isHandlebarsInitialized = true
  }

  /**
   * Template'i yükle ve compile et (cached)
   */
  protected getCompiledTemplate(templatePath: string): HandlebarsTemplateDelegate {
    return templateCache.getTemplate(templatePath)
  }

  /**
   * Logo'yu al (cached)
   */
  protected getLogoBase64(logoPath: string = 'templates/logo.png'): string {
    try {
      return assetCache.getLogoBase64(logoPath)
    } catch (error) {
      console.warn('[BasePDFService] Logo yüklenemedi:', error)
      return ''
    }
  }

  /**
   * HTML'den PDF oluştur (queue ile)
   */
  protected async generatePDFFromHTML(
    html: string,
    taskId: string,
    options: PDFOptions = {}
  ): Promise<PDFResult> {
    const startTime = Date.now()

    try {
      // Queue'ya ekle (concurrency control)
      const pdfBuffer = await pdfQueue.add(
        taskId,
        () => this.renderPDF(html, options),
        {
          timeout: options.timeout || 60000,
          priority: options.priority || 0
        }
      )

      const generationTime = Date.now() - startTime

      return {
        success: true,
        data: pdfBuffer,
        mimeType: 'application/pdf',
        metadata: {
          generationTime,
          fileSize: pdfBuffer.length
        }
      }
    } catch (error) {
      console.error('[BasePDFService] PDF oluşturma hatası:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'PDF oluşturulamadı'
      }
    }
  }

  /**
   * PDF'i render et (browser pool kullanarak)
   */
  private async renderPDF(
    html: string,
    options: PDFOptions
  ): Promise<Buffer> {
    let page: Page | null = null
    let browser = null

    try {
      // Browser pool'dan browser al
      browser = await BrowserPool.getBrowser()
      
      // Browser bağlantısını kontrol et
      if (!browser || !browser.connected) {
        throw new Error('Browser bağlantısı kopmuş')
      }

      // Yeni sayfa oluştur
      page = await browser.newPage()
      
      // Sayfa optimizasyonları
      await page.setViewport({ width: 1920, height: 1080 })
      
      // Gereksiz kaynakları engelle (performance)
      await page.setRequestInterception(true)
      page.on('request', (request) => {
        const resourceType = request.resourceType()
        // Sadece document ve stylesheet'lere izin ver
        if (['document', 'stylesheet', 'font', 'image'].includes(resourceType)) {
          request.continue()
        } else {
          request.abort()
        }
      })

      // HTML içeriğini yükle
      await page.setContent(html, {
        waitUntil: ['networkidle0', 'domcontentloaded'],
        timeout: options.timeout || 30000
      })

      // PDF seçenekleri
      const pdfOptions = {
        format: options.format || 'A4' as const,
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
      }

      // Browser bağlantısını tekrar kontrol et
      if (!browser.connected) {
        throw new Error('Browser bağlantısı PDF oluşturma sırasında koptu')
      }

      // PDF oluştur
      const pdfBuffer = await page.pdf(pdfOptions)

      return Buffer.from(pdfBuffer)
    } catch (error) {
      // Browser bağlantısı koptuysa, pool'u temizle ve yeniden dene
      if (error instanceof Error && (
        error.message.includes('Connection closed') || 
        error.message.includes('Target closed') ||
        error.message.includes('Protocol error')
      )) {
        console.warn('[BasePDFService] Browser bağlantısı koptu, pool temizleniyor...')
        try {
          await BrowserPool.close()
        } catch (closeError) {
          // Browser zaten kapanmış olabilir
        }
        // İlk denemede başarısız olursa tekrar dene
        throw new Error(`PDF oluşturma başarısız: ${error.message}`)
      }
      throw error
    } finally {
      // Memory leak önleme - page'i kapat
      if (page) {
        try {
          // Page'in hala açık olduğunu kontrol et
          if (!page.isClosed()) {
            await page.close()
          }
        } catch (error) {
          // Page zaten kapanmış olabilir, bu normal - sessizce geç
        }
      }
    }
  }

  /**
   * Health check - tüm bileşenleri kontrol et
   */
  async healthCheck(): Promise<{
    status: 'ok' | 'warning' | 'error'
    components: {
      browser: 'OK' | 'ERROR'
      templateCache: 'OK' | 'ERROR'
      assetCache: 'OK' | 'ERROR'
      queue: 'OK' | 'WARNING' | 'ERROR'
    }
    details: {
      browserStatus: any
      templateCacheStats: any
      assetCacheStats: any
      queueStats: any
    }
  }> {
    const components = {
      browser: 'OK' as 'OK' | 'ERROR',
      templateCache: 'OK' as 'OK' | 'ERROR',
      assetCache: 'OK' as 'OK' | 'ERROR',
      queue: 'OK' as 'OK' | 'WARNING' | 'ERROR'
    }

    const details: any = {}

    // Browser durumu
    try {
      const browserStatus = await BrowserPool.healthCheck()
      details.browserStatus = browserStatus
      if (browserStatus.status !== 'ok') {
        components.browser = 'ERROR'
      }
    } catch (error) {
      components.browser = 'ERROR'
      details.browserStatus = { error: 'Browser health check başarısız' }
    }

    // Template cache durumu
    try {
      details.templateCacheStats = templateCache.getStats()
    } catch (error) {
      components.templateCache = 'ERROR'
      details.templateCacheStats = { error: 'Template cache erişilemedi' }
    }

    // Asset cache durumu
    try {
      details.assetCacheStats = assetCache.getStats()
    } catch (error) {
      components.assetCache = 'ERROR'
      details.assetCacheStats = { error: 'Asset cache erişilemedi' }
    }

    // Queue durumu
    try {
      const queueHealth = pdfQueue.healthCheck()
      details.queueStats = queueHealth.stats
      components.queue = queueHealth.status === 'ok' ? 'OK' 
        : queueHealth.status === 'warning' ? 'WARNING' 
        : 'ERROR'
    } catch (error) {
      components.queue = 'ERROR'
      details.queueStats = { error: 'Queue erişilemedi' }
    }

    // Genel durum
    const hasError = Object.values(components).includes('ERROR')
    const hasWarning = Object.values(components).includes('WARNING')
    const status = hasError ? 'error' : hasWarning ? 'warning' : 'ok'

    return {
      status,
      components,
      details
    }
  }

  /**
   * Cleanup - cache'leri temizle
   */
  async cleanup(): Promise<void> {
    console.log('[BasePDFService] Cleanup başlatılıyor...')
    
    try {
      templateCache.clearAll()
      assetCache.clearAll()
      pdfQueue.clear()
      await BrowserPool.close()
      
      console.log('[BasePDFService] Cleanup tamamlandı')
    } catch (error) {
      console.error('[BasePDFService] Cleanup hatası:', error)
    }
  }
}
