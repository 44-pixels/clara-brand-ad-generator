# OpenClaw Integration Guide

## Installing in OpenClaw

### 1. Clone the Skill
```bash
cd ~/.openclaw/workspace/skills/
git clone https://github.com/44-pixels/clara-brand-ad-generator.git
cd clara-brand-ad-generator
npm install
```

### 2. Add to TOOLS.md
```markdown
## Clara Brand Ad Generator
- **Skill**: `skills/clara-brand-ad-generator/` — AI-powered Clara ad generation
- **Triggers**: "create Clara ad", "generate Clara creative"
- **Features**: Brand asset integration, multi-platform optimization
- **Brand assets**: Auto-loads Clara Green #85F37F, logos, UX screenshots
```

### 3. Load in Agent Session
```javascript
// In agent code
const ClaraAdGenerator = require('./skills/clara-brand-ad-generator/src/clara-ad-generator');
const generator = new ClaraAdGenerator({
  brandAssetsPath: './skills/clara-brand-ad-generator/brand-assets/clara'
});

// Generate ad
const result = await generator.generateAd({
  format: 'emergency_response',
  platform: 'meta_feed', 
  audience: 'contractors'
});
```

## Slack Integration

### 1. Enable Interactive Buttons
```javascript
// In Slack message handler
const SlackClaraIntegration = require('./skills/clara-brand-ad-generator/src/slack-integration');
const slackClara = new SlackClaraIntegration();

// Handle messages
if (message.includes('create clara') || message.includes('clara ad')) {
  const response = await slackClara.handleMessage(message.text, user.id, channel.id);
  
  if (response?.interactive) {
    await sendSlackMessage({
      channel: channel.id,
      text: response.message,
      blocks: convertButtonsToSlackBlocks(response.buttons)
    });
  }
}

// Handle button callbacks
if (payload.callback_data?.startsWith('format:') || 
    payload.callback_data?.startsWith('platform:') || 
    payload.callback_data?.startsWith('audience:')) {
  
  const response = await slackClara.handleButtonCallback(
    payload.callback_data,
    payload.user.id, 
    payload.channel.id
  );
  
  if (response?.generate) {
    // Generate and send the ad
    await sendSlackFile({
      channel: payload.channel.id,
      file: response.imagePath,
      initial_comment: response.message
    });
  }
}
```

### 2. Convert Buttons to Slack Format
```javascript
function convertButtonsToSlackBlocks(buttons) {
  return [
    {
      type: "actions",
      elements: buttons.flat().map(button => ({
        type: "button",
        text: {
          type: "plain_text",
          text: button.text
        },
        value: button.callback_data,
        action_id: button.callback_data,
        style: button.style === 'primary' ? 'primary' : undefined
      }))
    }
  ];
}
```

## Tool Integration

### 1. Register as OpenClaw Tool
```javascript
// In tool registry
const claraAdTool = {
  name: 'clara-ad-generator',
  description: 'Generate Clara-branded ads with authentic UX assets',
  parameters: {
    format: { type: 'string', enum: ['emergency_response', 'missed_calls', 'professional_service', 'roi_growth'] },
    platform: { type: 'string', enum: ['meta_feed', 'meta_story', 'google_search', 'linkedin', 'tiktok'] },
    audience: { type: 'string', enum: ['contractors', 'restaurants', 'smb', 'professional'] },
    prompt: { type: 'string', optional: true }
  },
  async execute(params) {
    const generator = new ClaraAdGenerator();
    return await generator.generateAd(params);
  }
};
```

### 2. Use in Agent Code
```javascript
// Direct tool call
const result = await callTool('clara-ad-generator', {
  format: 'emergency_response',
  platform: 'meta_feed',
  audience: 'contractors',
  prompt: 'Plumber responding to burst pipe emergency'
});

if (result.success) {
  return `Generated Clara ad: ${result.imagePath}`;
} else {
  return `Failed to generate ad: ${result.error}`;
}
```

## Image Generation Integration

### 1. Connect to OpenClaw Image Generate
```javascript
// In clara-ad-generator.js, replace mock callImageGeneration
async callImageGeneration(options) {
  const { prompt, images, aspectRatio, platform } = options;
  
  // Call OpenClaw's image_generate tool
  const result = await globalThis.callTool('image_generate', {
    prompt: prompt,
    images: images,
    aspectRatio: aspectRatio,
    model: 'openai/gpt-image-2',
    count: 1
  });
  
  if (result && !result.error) {
    return {
      success: true,
      path: result.path || result.media,
      metadata: { prompt, images, aspectRatio }
    };
  } else {
    throw new Error(result.error || 'Image generation failed');
  }
}
```

### 2. Handle Image Paths
```javascript
// Ensure images are in allowed directories
async prepareImagePaths(images) {
  const allowedImages = [];
  
  for (const imagePath of images) {
    if (imagePath.startsWith('/Users/noammini/.openclaw/workspace/')) {
      // Copy to media directory for OpenClaw access
      const filename = path.basename(imagePath);
      const mediaPath = `/Users/noammini/.openclaw/media/brand-assets/${filename}`;
      
      await fs.copyFile(imagePath, mediaPath);
      allowedImages.push(mediaPath);
    } else {
      allowedImages.push(imagePath);
    }
  }
  
  return allowedImages;
}
```

## Brand Asset Management

### 1. Auto-Update Brand Assets
```javascript
// Sync latest brand assets from design team
async syncBrandAssets() {
  // Pull latest from Figma or design repository
  // Update brand-assets/clara/ directory
  // Validate asset integrity
  
  const assets = await this.getAvailableAssets();
  console.log(`Synced ${assets.logos.length} logos, ${assets.uxScreenshots.length} UX screenshots`);
}
```

### 2. Brand Asset Validation
```javascript
// Validate brand assets on startup
async validateBrandAssets() {
  const required = [
    'logos/clara-logo-horizontal.png',
    'ux-screenshots/inbox.png',
    'ux-screenshots/inquiries/inquiry.png'
  ];
  
  for (const asset of required) {
    const assetPath = path.join(this.brandAssetsPath, asset);
    try {
      await fs.access(assetPath);
    } catch (error) {
      console.warn(`Missing required brand asset: ${asset}`);
    }
  }
}
```

## Platform Compliance

### 1. Google Search Validation
```javascript
// Validate Google Search compliance before generation
validateGoogleCompliance(options) {
  if (options.platform === 'google_search') {
    // Ensure no text overlays will be generated
    // Verify photography-only mode
    // Check account age requirements
    
    return {
      valid: true,
      warnings: [],
      requirements: [
        'NO text overlays',
        'Professional photography only', 
        'Single subject focus',
        'Account 60+ days old'
      ]
    };
  }
}
```

### 2. Meta Platform Optimization
```javascript
// Optimize for Meta platforms
optimizeForMeta(options) {
  if (options.platform.startsWith('meta_')) {
    return {
      allowTextOverlays: true,
      mobileOptimized: true,
      highContrast: true,
      aspectRatio: options.platform === 'meta_feed' ? '4:5' : '9:16'
    };
  }
}
```

## Monitoring & Analytics

### 1. Quality Scoring
```javascript
// Track generation quality over time
async trackQualityMetrics(result) {
  const metrics = {
    timestamp: new Date(),
    format: result.metadata.format,
    platform: result.metadata.platform,
    brandCompliance: result.metadata.brandCompliance.score,
    success: result.success
  };
  
  // Log to analytics system
  console.log('Quality metrics:', metrics);
}
```

### 2. Usage Analytics
```javascript
// Track usage patterns
async trackUsage(userId, channelId, format, platform) {
  const usage = {
    userId,
    channelId, 
    format,
    platform,
    timestamp: new Date()
  };
  
  // Store for analysis
  console.log('Usage tracked:', usage);
}
```

## Troubleshooting

### Common Issues

1. **Brand assets not loading**
   - Check paths in `brandAssetsPath` configuration
   - Verify file permissions
   - Ensure assets are in OpenClaw-accessible directories

2. **Image generation failing**
   - Verify OpenClaw `image_generate` tool is available
   - Check image paths are in allowed directories
   - Validate prompt length and content

3. **Slack buttons not appearing**
   - Verify Slack app permissions
   - Check button format conversion
   - Ensure callback handling is registered

4. **Brand compliance issues**
   - Update brand asset validation rules
   - Check quality scoring thresholds
   - Verify prompt templates include brand requirements