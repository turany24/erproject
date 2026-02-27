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
 */

export interface QueueTask<T> {
  id: string
  execute: () => Promise<T>
  timeout: number
  priority: number
  addedAt: number
}

export interface QueueStats {
  pending: number
  active: number
  completed: number
  failed: number
  totalProcessed: number
  averageWaitTime: number
  averageProcessTime: number
}

export class PDFQueueManager {
  private static instance: PDFQueueManager | null = null
  private queue: QueueTask<any>[] = []
  private activeCount = 0
  private maxConcurrency: number
  private stats = {
    completed: 0,
    failed: 0,
    totalWaitTime: 0,
    totalProcessTime: 0
  }

  private constructor(maxConcurrency: number = 3) {
    this.maxConcurrency = maxConcurrency
    console.log(`[PDFQueue] Queue manager başlatıldı (max concurrency: ${maxConcurrency})`)
  }

  /**
   * Singleton instance
   */
  static getInstance(maxConcurrency?: number): PDFQueueManager {
    if (!this.instance) {
      this.instance = new PDFQueueManager(maxConcurrency)
    }
    return this.instance
  }

  /**
   * Task'ı queue'ya ekle ve çalıştır
   */
  async add<T>(
    taskId: string,
    execute: () => Promise<T>,
    options: {
      timeout?: number
      priority?: number
    } = {}
  ): Promise<T> {
    const task: QueueTask<T> = {
      id: taskId,
      execute,
      timeout: options.timeout || 60000, // Default 60 saniye
      priority: options.priority || 0,
      addedAt: Date.now()
    }

    return new Promise((resolve, reject) => {
      // Task wrapper - timeout ve error handling ile
      const wrappedExecute = async () => {
        const startTime = Date.now()
        const waitTime = startTime - task.addedAt

        try {
          console.log(`[PDFQueue] Task başlatılıyor: ${taskId} (bekleme: ${waitTime}ms)`)

          // Timeout promise
          const timeoutPromise = new Promise<never>((_, reject) => {
            setTimeout(() => {
              reject(new Error(`PDF oluşturma timeout (${task.timeout}ms)`))
            }, task.timeout)
          })

          // Race between execution and timeout
          const result = await Promise.race([
            execute(),
            timeoutPromise
          ])

          const processTime = Date.now() - startTime
          this.stats.completed++
          this.stats.totalWaitTime += waitTime
          this.stats.totalProcessTime += processTime

          console.log(`[PDFQueue] Task tamamlandı: ${taskId} (süre: ${processTime}ms)`)
          resolve(result)
        } catch (error) {
          this.stats.failed++
          console.error(`[PDFQueue] Task başarısız: ${taskId}`, error)
          reject(error)
        } finally {
          this.activeCount--
          this.processNext()
        }
      }

      // Queue'ya ekle (priority'ye göre sırala)
      this.queue.push({ ...task, execute: wrappedExecute })
      this.queue.sort((a, b) => b.priority - a.priority)

      // İşlemeyi başlat
      this.processNext()
    })
  }

  /**
   * Sıradaki task'ı işle
   */
  private processNext(): void {
    // Concurrency limiti doluysa bekle
    if (this.activeCount >= this.maxConcurrency) {
      return
    }

    // Queue boşsa çık
    if (this.queue.length === 0) {
      return
    }

    // Sıradaki task'ı al
    const task = this.queue.shift()
    if (!task) return

    this.activeCount++
    task.execute().catch(console.error)

    // Başka task varsa devam et
    if (this.queue.length > 0 && this.activeCount < this.maxConcurrency) {
      this.processNext()
    }
  }

  /**
   * Queue istatistikleri
   */
  getStats(): QueueStats {
    const totalProcessed = this.stats.completed + this.stats.failed

    return {
      pending: this.queue.length,
      active: this.activeCount,
      completed: this.stats.completed,
      failed: this.stats.failed,
      totalProcessed,
      averageWaitTime: totalProcessed > 0 
        ? Math.round(this.stats.totalWaitTime / totalProcessed)
        : 0,
      averageProcessTime: this.stats.completed > 0
        ? Math.round(this.stats.totalProcessTime / this.stats.completed)
        : 0
    }
  }

  /**
   * Queue'yu temizle
   */
  clear(): void {
    this.queue = []
    console.log('[PDFQueue] Queue temizlendi')
  }

  /**
   * Concurrency limitini değiştir
   */
  setMaxConcurrency(max: number): void {
    console.log(`[PDFQueue] Max concurrency değiştirildi: ${this.maxConcurrency} → ${max}`)
    this.maxConcurrency = max
    
    // Yeni limit daha yüksekse, bekleyen task'ları başlat
    if (max > this.activeCount) {
      this.processNext()
    }
  }

  /**
   * Health check
   */
  healthCheck(): {
    status: 'ok' | 'warning' | 'error'
    message: string
    stats: QueueStats
  } {
    const stats = this.getStats()
    
    // Queue çok doluysa warning
    if (stats.pending > 10) {
      return {
        status: 'warning',
        message: `Queue dolmaya başladı (${stats.pending} bekleyen)`,
        stats
      }
    }

    // Başarısızlık oranı yüksekse error
    const failureRate = stats.totalProcessed > 0
      ? stats.failed / stats.totalProcessed
      : 0

    if (failureRate > 0.5) {
      return {
        status: 'error',
        message: `Yüksek başarısızlık oranı (${Math.round(failureRate * 100)}%)`,
        stats
      }
    }

    return {
      status: 'ok',
      message: 'Queue sağlıklı çalışıyor',
      stats
    }
  }
}

// Singleton export
export const pdfQueue = PDFQueueManager.getInstance(3) // Max 3 concurrent PDF
