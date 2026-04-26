/**
 * Slack Integration for Clara Ad Generator
 * Handles interactive button workflows and natural language processing
 */

const ClaraAdGenerator = require('./clara-ad-generator');

class SlackClaraIntegration {
  constructor(options = {}) {
    this.generator = new ClaraAdGenerator(options);
    this.userSessions = new Map();
    
    // Auto-cleanup sessions every 10 minutes
    setInterval(() => this.cleanupExpiredSessions(), 10 * 60 * 1000);
  }

  /**
   * Handle Slack message for ad generation
   */
  async handleMessage(messageText, userId, channelId) {
    try {
      if (!this.isAdRequest(messageText)) {
        return null; // Not an ad request
      }

      // Auto-detect parameters from message
      const detected = this.detectParameters(messageText);
      
      // Create or update user session
      const session = this.getOrCreateSession(userId, channelId);
      Object.assign(session, detected);
      
      // Determine what parameters are still missing
      const missing = this.getMissingParameters(session);
      
      if (missing.length === 0) {
        // All parameters detected - generate immediately
        return await this.generateAd(session);
      } else {
        // Show interactive buttons for first missing parameter
        return this.createButtonMessage(missing[0], session);
      }
      
    } catch (error) {
      console.error('Slack message handling error:', error);
      return {
        error: true,
        message: `❌ Error: ${error.message}. Please try again.`
      };
    }
  }

  /**
   * Handle button callback from Slack
   */
  async handleButtonCallback(callbackData, userId, channelId) {
    try {
      const session = this.getSession(userId, channelId);
      if (!session) {
        return {
          error: true,
          message: "⏰ Session expired. Please start over with a new ad request."
        };
      }

      // Parse callback data (e.g., "format:emergency_response")
      const [type, value] = callbackData.split(':');
      session[type] = value;
      session.timestamp = Date.now();

      // Check if we have all required parameters
      const missing = this.getMissingParameters(session);
      
      if (missing.length === 0) {
        // All parameters collected - generate the ad
        return await this.generateAd(session);
      } else {
        // Show next set of buttons
        return this.createButtonMessage(missing[0], session);
      }
      
    } catch (error) {
      console.error('Button callback error:', error);
      return {
        error: true,
        message: `❌ Error processing selection: ${error.message}`
      };
    }
  }

  /**
   * Check if message is an ad generation request
   */
  isAdRequest(messageText) {
    const adTriggers = [
      'create ad', 'generate ad', 'make ad', 'create clara',
      'clara ad', 'clara creative', 'clara image', 'generate clara'
    ];
    
    const text = messageText.toLowerCase();
    return adTriggers.some(trigger => text.includes(trigger));
  }

  /**
   * Auto-detect parameters from natural language
   */
  detectParameters(messageText) {
    const detected = {};
    const text = messageText.toLowerCase();
    
    // Always Clara for this skill
    detected.product = 'clara';
    
    // Format detection
    if (text.includes('emergency')) {
      detected.format = 'emergency_response';
    } else if (text.includes('missed call') || text.includes('never miss')) {
      detected.format = 'missed_calls';
    } else if (text.includes('professional') || text.includes('service')) {
      detected.format = 'professional_service';
    } else if (text.includes('roi') || text.includes('growth') || text.includes('success')) {
      detected.format = 'roi_growth';
    }
    
    // Platform detection
    if (text.includes('facebook') || text.includes('meta feed')) {
      detected.platform = 'meta_feed';
    } else if (text.includes('instagram story') || text.includes('story')) {
      detected.platform = 'meta_story';
    } else if (text.includes('google')) {
      detected.platform = 'google_search';
    } else if (text.includes('linkedin')) {
      detected.platform = 'linkedin';
    } else if (text.includes('tiktok')) {
      detected.platform = 'tiktok';
    }
    
    // Audience detection
    if (text.includes('contractor') || text.includes('plumber') || text.includes('electrician')) {
      detected.audience = 'contractors';
    } else if (text.includes('restaurant')) {
      detected.audience = 'restaurants';
    } else if (text.includes('small business') || text.includes('smb')) {
      detected.audience = 'smb';
    } else if (text.includes('professional')) {
      detected.audience = 'professional';
    }
    
    return detected;
  }

  /**
   * Create interactive button message
   */
  createButtonMessage(type, session) {
    const buttons = this.getButtonsForType(type, session);
    const message = this.getMessageForType(type, session);
    
    return {
      interactive: true,
      message: message,
      buttons: buttons
    };
  }

  /**
   * Get button configuration for each parameter type
   */
  getButtonsForType(type, session) {
    switch (type) {
      case 'format':
        return [
          [
            {text: "Emergency Response", callback_data: "format:emergency_response", style: "primary"},
            {text: "Never Miss Calls", callback_data: "format:missed_calls", style: "primary"}
          ],
          [
            {text: "Professional Service", callback_data: "format:professional_service"},
            {text: "ROI/Business Growth", callback_data: "format:roi_growth"}
          ]
        ];
        
      case 'platform':
        return [
          [
            {text: "Meta Feed (4:5)", callback_data: "platform:meta_feed", style: "primary"},
            {text: "Meta Story (9:16)", callback_data: "platform:meta_story", style: "primary"}
          ],
          [
            {text: "Google Search (1:1)", callback_data: "platform:google_search"},
            {text: "LinkedIn (1.91:1)", callback_data: "platform:linkedin"}
          ],
          [
            {text: "TikTok (9:16)", callback_data: "platform:tiktok"}
          ]
        ];
        
      case 'audience':
        return [
          [
            {text: "Contractors/Trades", callback_data: "audience:contractors", style: "primary"},
            {text: "Small Business Owners", callback_data: "audience:smb", style: "primary"}
          ],
          [
            {text: "Restaurants", callback_data: "audience:restaurants"},
            {text: "Professional Services", callback_data: "audience:professional"}
          ]
        ];
        
      default:
        return [];
    }
  }

  /**
   * Get contextual message for each parameter type
   */
  getMessageForType(type, session) {
    switch (type) {
      case 'format':
        return "What type of Clara ad would you like?";
      case 'platform':
        return `Platform and size for Clara ${session.format || 'ad'}:`;
      case 'audience':
        return `Target audience for Clara ${session.format || 'ad'}:`;
      default:
        return "Please select an option:";
    }
  }

  /**
   * Check which parameters are still missing
   */
  getMissingParameters(session) {
    const required = ['format', 'platform', 'audience'];
    return required.filter(param => !session[param]);
  }

  /**
   * Generate the final ad using ClaraAdGenerator
   */
  async generateAd(session) {
    try {
      const result = await this.generator.generateAd({
        format: session.format,
        platform: session.platform,
        audience: session.audience,
        prompt: session.customPrompt
      });

      // Clean up session after successful generation
      this.cleanupSession(session.userId, session.channelId);

      if (result.success) {
        return {
          generate: true,
          result: result,
          message: `✅ **Clara ${session.format} ad generated!**\n\n**Specs:** ${session.format} | ${session.platform} | ${session.audience}\n\n**Brand Compliance:** ${result.metadata.brandCompliance.score.toFixed(1)}/10\n\n**Ready for campaign use!**`,
          imagePath: result.imagePath
        };
      } else {
        return {
          error: true,
          message: `❌ Generation failed: ${result.error}. Please try again.`
        };
      }

    } catch (error) {
      console.error('Ad generation error:', error);
      return {
        error: true,
        message: `❌ Generation error: ${error.message}`
      };
    }
  }

  /**
   * Session management
   */
  getOrCreateSession(userId, channelId) {
    const key = `${userId}:${channelId}`;
    if (!this.userSessions.has(key)) {
      this.userSessions.set(key, {
        userId,
        channelId,
        timestamp: Date.now(),
        product: 'clara' // Always Clara for this skill
      });
    }
    return this.userSessions.get(key);
  }

  getSession(userId, channelId) {
    const key = `${userId}:${channelId}`;
    return this.userSessions.get(key);
  }

  cleanupSession(userId, channelId) {
    const key = `${userId}:${channelId}`;
    this.userSessions.delete(key);
  }

  cleanupExpiredSessions() {
    const now = Date.now();
    const timeout = 10 * 60 * 1000; // 10 minutes
    
    for (const [key, session] of this.userSessions.entries()) {
      if (now - session.timestamp > timeout) {
        this.userSessions.delete(key);
      }
    }
  }
}

module.exports = SlackClaraIntegration;