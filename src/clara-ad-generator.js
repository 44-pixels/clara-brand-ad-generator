/**
 * Clara Brand Ad Generator
 * Generates brand-consistent ads using Clara UX assets and GPT Image 2.0
 */

const path = require('path');
const fs = require('fs').promises;

class ClaraAdGenerator {
  constructor(options = {}) {
    this.brandAssetsPath = options.brandAssetsPath || './brand-assets/clara';
    this.qualityThreshold = options.qualityThreshold || 8.0;
    this.brandColors = {
      clara_green: '#85F37F',
      bg_dark: '#021c18',
      accent_magenta: '#ff33f1',
      text_alert: '#ff2a33'
    };
    
    this.platformSpecs = {
      meta_feed: { aspectRatio: '4:5', allowText: true },
      meta_story: { aspectRatio: '9:16', allowText: true },
      google_search: { aspectRatio: '1:1', allowText: false },
      linkedin: { aspectRatio: '1.91:1', allowText: true },
      tiktok: { aspectRatio: '9:16', allowText: true }
    };
  }

  /**
   * Generate a Clara-branded ad
   */
  async generateAd(options) {
    const {
      format,
      platform,
      audience,
      customPrompt,
      baseImages,
      outputPath
    } = this.validateOptions(options);

    try {
      // 1. Prepare base images
      const images = await this.prepareBaseImages(format, baseImages);
      
      // 2. Build generation prompt
      const prompt = this.buildPrompt(format, platform, audience, customPrompt);
      
      // 3. Get platform specifications
      const specs = this.platformSpecs[platform];
      
      // 4. Generate image
      const result = await this.callImageGeneration({
        prompt,
        images,
        aspectRatio: specs.aspectRatio,
        platform
      });
      
      // 5. Validate brand compliance
      const compliance = await this.validateBrandCompliance(result);
      
      if (compliance.score < this.qualityThreshold) {
        throw new Error(`Brand compliance score ${compliance.score} below threshold ${this.qualityThreshold}`);
      }
      
      // 6. Save result
      const finalPath = await this.saveResult(result, outputPath, {
        format,
        platform,
        audience,
        compliance
      });
      
      return {
        success: true,
        imagePath: finalPath,
        metadata: {
          format,
          platform,
          audience,
          aspectRatio: specs.aspectRatio,
          prompt,
          baseImages: images,
          brandCompliance: compliance
        }
      };
      
    } catch (error) {
      console.error('Clara ad generation failed:', error);
      return {
        success: false,
        error: error.message,
        metadata: { format, platform, audience }
      };
    }
  }

  /**
   * Validate and normalize options
   */
  validateOptions(options) {
    const { format, platform, audience } = options;
    
    // Validate required parameters
    if (!format) throw new Error('Format is required');
    if (!platform) throw new Error('Platform is required');
    if (!audience) throw new Error('Audience is required');
    
    // Validate format
    const validFormats = ['emergency_response', 'missed_calls', 'professional_service', 'roi_growth'];
    if (!validFormats.includes(format)) {
      throw new Error(`Invalid format: ${format}. Valid: ${validFormats.join(', ')}`);
    }
    
    // Validate platform
    if (!this.platformSpecs[platform]) {
      throw new Error(`Invalid platform: ${platform}. Valid: ${Object.keys(this.platformSpecs).join(', ')}`);
    }
    
    // Validate audience
    const validAudiences = ['contractors', 'restaurants', 'smb', 'professional'];
    if (!validAudiences.includes(audience)) {
      throw new Error(`Invalid audience: ${audience}. Valid: ${validAudiences.join(', ')}`);
    }
    
    return {
      format,
      platform, 
      audience,
      customPrompt: options.prompt,
      baseImages: options.baseImages,
      outputPath: options.outputPath
    };
  }

  /**
   * Prepare base images for img2img generation
   */
  async prepareBaseImages(format, customImages) {
    const baseImages = [];
    
    try {
      // Always include Clara logo
      const logoPath = path.join(this.brandAssetsPath, 'logos/clara-logo-horizontal.png');
      await fs.access(logoPath);
      baseImages.push(logoPath);
    } catch (error) {
      console.warn('Clara logo not found, generation may lack branding');
    }
    
    // Add format-specific UX screenshots
    try {
      let uxScreenshot;
      switch (format) {
        case 'emergency_response':
          uxScreenshot = 'ux-screenshots/inquiries/inquiry.png';
          break;
        case 'missed_calls':
          uxScreenshot = 'ux-screenshots/inbox.png';
          break;
        case 'professional_service':
          uxScreenshot = 'ux-screenshots/job-setup/job-creation.png';
          break;
        case 'roi_growth':
          uxScreenshot = 'ux-screenshots/inbox.png';
          break;
      }
      
      if (uxScreenshot) {
        const uxPath = path.join(this.brandAssetsPath, uxScreenshot);
        await fs.access(uxPath);
        baseImages.push(uxPath);
      }
    } catch (error) {
      console.warn(`UX screenshot not found for format ${format}`);
    }
    
    // Add custom images if provided
    if (customImages && Array.isArray(customImages)) {
      baseImages.push(...customImages);
    }
    
    return baseImages;
  }

  /**
   * Build generation prompt
   */
  buildPrompt(format, platform, audience, customPrompt) {
    let basePrompt = '';
    
    // Format-specific prompts
    switch (format) {
      case 'emergency_response':
        basePrompt = 'Professional contractor responding to emergency water leak using Clara app interface, urgent response scenario, Clara interface visible on phone';
        break;
      case 'missed_calls':
        basePrompt = 'Professional contractor with phone showing Clara app with multiple missed customer inquiries, frustrated expression about lost business';
        break;
      case 'professional_service':
        basePrompt = 'Professional contractor in clean work environment with Clara interface showing organized customer management, successful business operation';
        break;
      case 'roi_growth':
        basePrompt = 'Successful contractor business owner showing growth metrics and Clara interface, business success theme, professional achievement';
        break;
    }
    
    // Add Clara brand requirements
    basePrompt += `, Clara green ${this.brandColors.clara_green} prominent, Clara logo visible`;
    
    // Add audience context
    switch (audience) {
      case 'contractors':
        basePrompt += ', authentic construction/trade environment, professional contractor in work clothes';
        break;
      case 'restaurants':
        basePrompt += ', restaurant/hospitality environment, professional service context';
        break;
      case 'smb':
        basePrompt += ', small business environment, professional business owner';
        break;
      case 'professional':
        basePrompt += ', professional service environment, business professional setting';
        break;
    }
    
    // Add platform-specific requirements
    const specs = this.platformSpecs[platform];
    if (platform === 'google_search') {
      basePrompt += ', NO text overlays, NO app screenshots, professional photography style only, single clear subject';
    } else {
      basePrompt += ', marketing photography style, mobile-first composition';
      if (specs.allowText) {
        basePrompt += ', clear mobile interface visible';
      }
    }
    
    // Add custom prompt if provided
    if (customPrompt) {
      basePrompt += `, ${customPrompt}`;
    }
    
    return basePrompt;
  }

  /**
   * Call image generation service
   */
  async callImageGeneration(options) {
    const { prompt, images, aspectRatio, platform } = options;
    
    // This would integrate with OpenClaw's image_generate tool
    // For now, return mock result
    const generationParams = {
      prompt,
      images: images.length > 0 ? images : undefined,
      aspectRatio,
      model: 'openai/gpt-image-2',
      count: 1
    };
    
    console.log('Generating image with params:', generationParams);
    
    // Mock result - in real implementation, call actual image generation
    return {
      success: true,
      path: `/tmp/generated-clara-${platform}-${Date.now()}.jpg`,
      metadata: generationParams
    };
  }

  /**
   * Validate brand compliance of generated image
   */
  async validateBrandCompliance(result) {
    // In a real implementation, this would:
    // 1. Analyze the generated image for Clara branding
    // 2. Check color usage
    // 3. Verify logo placement
    // 4. Validate platform compliance
    
    // Mock compliance scoring
    const compliance = {
      brandConsistency: 8.5,    // Clara colors and logos present
      authenticity: 9.0,        // Real UX vs fake mockups  
      platformFit: 8.8,         // Optimized for target platform
      audienceRelevance: 9.2,   // Relevant to target audience
      technicalQuality: 8.7,    // Resolution and composition
    };
    
    compliance.score = Object.values(compliance).reduce((a, b) => a + b) / Object.keys(compliance).length;
    
    return compliance;
  }

  /**
   * Save generated result with metadata
   */
  async saveResult(result, outputPath, metadata) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `clara-${metadata.format}-${metadata.platform}-${timestamp}.jpg`;
    const finalPath = outputPath || `/tmp/${filename}`;
    
    // In real implementation, copy/move the generated file
    console.log(`Saving result to: ${finalPath}`);
    
    // Save metadata alongside image
    const metadataPath = finalPath.replace('.jpg', '.json');
    await fs.writeFile(metadataPath, JSON.stringify(metadata, null, 2));
    
    return finalPath;
  }

  /**
   * Get available brand assets
   */
  async getAvailableAssets() {
    const assets = {
      logos: [],
      uxScreenshots: [],
      colors: this.brandColors
    };
    
    try {
      const logosPath = path.join(this.brandAssetsPath, 'logos');
      const logoFiles = await fs.readdir(logosPath);
      assets.logos = logoFiles.filter(f => f.endsWith('.png') || f.endsWith('.jpg'));
    } catch (error) {
      console.warn('Logos directory not found');
    }
    
    try {
      const uxPath = path.join(this.brandAssetsPath, 'ux-screenshots');
      const uxFiles = await fs.readdir(uxPath, { recursive: true });
      assets.uxScreenshots = uxFiles.filter(f => f.endsWith('.png') || f.endsWith('.jpg'));
    } catch (error) {
      console.warn('UX screenshots directory not found');
    }
    
    return assets;
  }
}

module.exports = ClaraAdGenerator;