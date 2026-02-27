import * as fs from 'fs'
import * as path from 'path'
import { 
  TeklifTemplateData, 
  TeklifPDFOptions, 
  PDFGenerationResult,
  TeklifWithRelations 
} from '@/types/pdf-template.types'
import { 
  selectTemplate, 
  getTemplatePath,
  validateTemplateData 
} from './template'
import { transformTeklifData, validateTeklifCalculations } from '@/lib/utils/transform'
import { BasePDFService, PDFResult } from './base-pdf-service'

/**
 * Teklif PDF oluşturma servisi
 * Base PDF Service'i extend eder (DRY principle)
 */
export class TeklifPDFService extends BasePDFService {
  constructor() {
    super()
  }

  /**
   * Teklif PDF'ini oluşturur (optimized with caching and queue)
   */
  async generateTeklifPDF(
    teklif: TeklifWithRelations,
    options: Partial<TeklifPDFOptions> = {}
  ): Promise<PDFGenerationResult> {
    try {
      // Validasyon
      const validation = validateTeklifCalculations(teklif)
      if (!validation.isValid) {
        return {
          success: false,
          error: `Teklif verileri geçersiz: ${validation.errors.join(', ')}`
        }
      }

      // Veriyi transform et
      const templateData = transformTeklifData(teklif)

      // Logo yükle (cached)
      const logoBase64 = this.getLogoBase64()
      if (logoBase64) {
        templateData.logoBase64 = logoBase64
      }

      // Template validation
      const templateValidation = validateTemplateData(templateData)
      if (!templateValidation.isValid) {
        return {
          success: false,
          error: `Template verisi geçersiz: ${templateValidation.errors.join(', ')}`
        }
      }

      // Template'i seç ve yükle (cached)
      const templateName = selectTemplate(teklif.tur)
      const templatePath = getTemplatePath(templateName)

      if (!fs.existsSync(templatePath)) {
        return {
          success: false,
          error: `Template dosyası bulunamadı: ${templateName}`
        }
      }

      // Template'i compile et (cached)
      const template = this.getCompiledTemplate(templatePath)
      const html = template(templateData)

      // PDF oluştur (queue ile, timeout ile, browser pool ile)
      const taskId = `teklif-${teklif.id}-${Date.now()}`
      const result = await this.generatePDFFromHTML(html, taskId, {
        format: options.format,
        landscape: options.landscape,
        margins: options.margins,
        timeout: options.timeout || 60000,
        priority: options.priority || 0
      })

      if (!result.success) {
        return {
          success: false,
          error: result.error
        }
      }

      const fileName = `Teklif_${teklif.id}_${new Date().toISOString().split('T')[0]}.pdf`

      return {
        success: true,
        data: result.data!,
        fileName,
        mimeType: 'application/pdf'
      }

    } catch (error) {
      console.error('PDF oluşturma hatası:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Bilinmeyen PDF oluşturma hatası'
      }
    }
  }
}

/**
 * Singleton PDF servis instance
 */
export const pdfService = new TeklifPDFService()
