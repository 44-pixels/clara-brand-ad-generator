# Clara Brand Ad Generator

🎨 AI-powered ad generation with authentic Clara branding, real UX integration, and multi-platform optimization.

## Features

- **🎯 Authentic Clara Branding** - Uses real Clara UX screenshots and brand assets
- **📱 Multi-Platform Support** - Meta, Google Search, LinkedIn, TikTok optimized
- **🤖 GPT Image 2.0 Integration** - High-quality AI image generation
- **💬 Slack Integration** - Interactive button workflows for teams
- **🔧 Brand Compliance** - Automatic quality scoring and validation

## Quick Start

### Installation
```bash
git clone https://github.com/44-pixels/clara-brand-ad-generator.git
cd clara-brand-ad-generator
npm install
```

### Basic Usage
```javascript
const ClaraAdGenerator = require('./src/clara-ad-generator');

const generator = new ClaraAdGenerator();

const result = await generator.generateAd({
  format: 'emergency_response',
  platform: 'meta_feed', 
  audience: 'contractors'
});

console.log('Generated:', result.imagePath);
```

### Slack Integration
```javascript
const SlackClaraIntegration = require('./src/slack-integration');

const slack = new SlackClaraIntegration();

// Handle Slack messages
const response = await slack.handleMessage(
  '@bot create Clara emergency ad for Meta',
  userId,
  channelId
);
```

## Brand Assets Structure

The skill requires Clara brand assets organized as follows:

```
brand-assets/clara/
├── logos/
│   ├── clara-logo-horizontal.png     # Primary horizontal logo
│   ├── clara-logo-vertical.png       # Vertical logo variant
│   └── clara-app-icon.png           # App icon
├── ux-screenshots/
│   ├── inbox.png                     # Customer inbox (missed calls)
│   ├── inquiries/
│   │   ├── inquiry.png              # Emergency inquiry
│   │   └── emergency.png            # Emergency response
│   └── job-setup/
│       └── job-creation.png         # Professional workflow
├── colors/
│   └── clara-brand-colors.json      # Brand color definitions
└── guidelines/
    └── brand-guidelines.md          # Usage guidelines
```

### Adding Brand Assets

1. **Logo Assets**: Export from Figma as high-res PNGs
2. **UX Screenshots**: Capture real Clara app interfaces (1572x3416)
3. **Color Definitions**: Update `clara-brand-colors.json`

## Platform Support

### Meta (Facebook/Instagram)
- **Feed**: 4:5 aspect ratio, marketing optimized
- **Story**: 9:16 aspect ratio, mobile-first
- **Features**: Text overlays allowed, Clara UI visible

### Google Search 
- **Format**: 1:1 aspect ratio, square format
- **Compliance**: NO text overlays, NO app screenshots
- **Style**: Professional photography only

### LinkedIn
- **Format**: 1.91:1 landscape format
- **Style**: Professional B2B context
- **Audience**: Business-focused messaging

### TikTok
- **Format**: 9:16 vertical format  
- **Style**: Mobile-native, engaging content

## Ad Formats

### Emergency Response
```javascript
{
  format: 'emergency_response',
  description: 'Urgent contractor scenarios (water leaks, emergencies)',
  baseImage: 'ux-screenshots/inquiries/inquiry.png',
  messaging: 'Fast response, reliable service'
}
```

### Never Miss Calls
```javascript
{
  format: 'missed_calls', 
  description: 'Missed call pain points and solutions',
  baseImage: 'ux-screenshots/inbox.png',
  messaging: 'Capture every lead, never miss business'
}
```

### Professional Service
```javascript
{
  format: 'professional_service',
  description: 'Organized business workflows', 
  baseImage: 'ux-screenshots/job-setup/job-creation.png',
  messaging: 'Professional service delivery'
}
```

### ROI/Business Growth
```javascript
{
  format: 'roi_growth',
  description: 'Success stories and business growth',
  baseImage: 'ux-screenshots/inbox.png', 
  messaging: 'Grow your business with Clara'
}
```

## API Reference

### ClaraAdGenerator

#### generateAd(options)

Generate a Clara-branded ad with the specified parameters.

**Parameters:**
- `format` (string): Ad format type
- `platform` (string): Target platform 
- `audience` (string): Target audience
- `prompt` (string, optional): Custom prompt additions
- `baseImages` (array, optional): Override base images
- `outputPath` (string, optional): Custom output path

**Returns:**
```javascript
{
  success: boolean,
  imagePath: string,
  metadata: {
    format: string,
    platform: string, 
    audience: string,
    aspectRatio: string,
    prompt: string,
    baseImages: array,
    brandCompliance: object
  }
}
```

### SlackClaraIntegration

#### handleMessage(messageText, userId, channelId)

Process Slack message for ad generation requests.

#### handleButtonCallback(callbackData, userId, channelId)

Handle interactive button responses from Slack.

## Examples

### Emergency Response for Meta Feed
```javascript
const result = await generator.generateAd({
  format: 'emergency_response',
  platform: 'meta_feed',
  audience: 'contractors',
  prompt: 'Plumber responding to burst pipe emergency'
});
```

### Professional Service for Google Search
```javascript
const result = await generator.generateAd({
  format: 'professional_service',
  platform: 'google_search', 
  audience: 'smb',
  // Note: Google compliant - no app screenshots
});
```

### Interactive Slack Workflow
```
User: @bot create Clara emergency ad for contractors
Bot: [Meta Feed] [Meta Story] [Google Search] [LinkedIn]
User: *clicks Meta Feed*  
Bot: ✅ Generating Clara emergency response ad for Meta Feed...
```

## Brand Compliance

The generator automatically validates:

- ✅ **Clara Green #85F37F** prominently featured
- ✅ **Clara logo** visible and properly sized
- ✅ **Authentic UX** screenshots as base images
- ✅ **Platform compliance** (Google restrictions, etc.)
- ✅ **Quality scoring** 8.0+ threshold

### Compliance Scoring
```javascript
{
  brandConsistency: 8.5,    // Clara colors and logos
  authenticity: 9.0,        // Real UX vs fake mockups  
  platformFit: 8.8,         // Platform optimization
  audienceRelevance: 9.2,   // Target audience fit
  technicalQuality: 8.7,    // Resolution and composition
  score: 8.84               // Overall average
}
```

## Testing

```bash
# Run basic tests
npm test

# Run demo generation
npm run demo

# Check code quality  
npm run lint
```

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/new-format`)
3. Add brand assets and test cases
4. Update documentation
5. Submit pull request

### Adding New Ad Formats

1. Update format validation in `clara-ad-generator.js`
2. Add prompt templates for the new format
3. Include appropriate UX screenshots
4. Add Slack button options
5. Test with multiple platforms and audiences

### Adding New Platforms

1. Add platform specs to `platformSpecs` object
2. Update prompt generation logic
3. Add Slack integration buttons
4. Test compliance requirements

## License

MIT License - See LICENSE file for details.

## Support

- **Issues**: [GitHub Issues](https://github.com/44-pixels/clara-brand-ad-generator/issues)
- **Documentation**: This README and inline code comments
- **Brand Assets**: Contact 44pixels design team for additional Clara assets

---

**Version**: 1.0.0  
**Compatible with**: OpenClaw 2026.4+, GPT Image 2.0  
**Maintained by**: 44pixels team