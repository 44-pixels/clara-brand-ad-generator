# Clara Brand Ad Generator

AI-powered ad generation with authentic Clara branding, UX integration, and multi-platform optimization.

## Overview

This skill generates high-quality, brand-consistent ads for Clara using GPT Image 2.0, real Clara UX screenshots as base images, and comprehensive brand asset integration. Supports multiple platforms (Meta, Google Search, LinkedIn) with proper aspect ratios and compliance.

## Features

### 🎨 **Brand Integration**
- **Authentic Clara UX**: Uses real Clara app screenshots as base images
- **Clara Green #85F37F**: Automatic brand color integration
- **Logo Integration**: Clara horizontal/vertical logos properly placed
- **Brand Consistency**: Ensures proper Clara visual identity

### 📱 **Platform Optimization**
- **Meta Feed**: 4:5 aspect ratio, marketing-focused
- **Meta Story**: 9:16 aspect ratio, mobile-first
- **Google Search**: 1:1 aspect ratio, NO text overlays (compliance)
- **LinkedIn**: 1.91:1 aspect ratio, professional context

### 🎯 **Audience Targeting**
- **Contractors/Trades**: Plumbers, electricians, HVAC
- **Restaurants**: Food service businesses
- **Small Business**: General SMB
- **Professional Services**: Service-based businesses

### 🔧 **Ad Formats**
- **Emergency Response**: Urgent contractor scenarios
- **Never Miss Calls**: Missed call pain points
- **Professional Service**: Organized business workflows
- **ROI/Business Growth**: Success and growth themes

## Installation

```bash
# Install in OpenClaw skills directory
git clone https://github.com/44-pixels/clara-brand-ad-generator.git
cd clara-brand-ad-generator
npm install
```

## Usage

### Basic Generation
```javascript
// Generate Clara emergency response ad
await generateClaraAd({
  format: 'emergency_response',
  platform: 'meta_feed',
  audience: 'contractors',
  prompt: 'Professional plumber responding to emergency water leak'
});
```

### Slack Integration
```
@SmigolAI create Clara emergency ad for Meta feed targeting contractors
```

### Direct Tool Call
```javascript
const result = await callTool('clara-ad-generator', {
  product: 'clara',
  format: 'missed_calls',
  platform: 'google_search',
  audience: 'restaurants'
});
```

## Configuration

### Brand Assets Structure
```
brand-assets/clara/
├── logos/
│   ├── clara-logo-horizontal.png
│   ├── clara-logo-vertical.png
│   └── clara-app-icon.png
├── ux-screenshots/
│   ├── inbox.png                 # Main customer inbox
│   ├── inquiries/
│   │   ├── inquiry.png          # Individual customer inquiry
│   │   └── emergency.png        # Emergency scenario
│   └── job-setup/
│       └── job-creation.png     # Job setup workflow
├── colors/
│   └── clara-brand-colors.json
└── guidelines/
    └── brand-guidelines.md
```

### Color Configuration
```json
{
  "clara_green": "#85F37F",
  "bg_dark": "#021c18", 
  "accent_magenta": "#ff33f1",
  "text_alert": "#ff2a33"
}
```

## API Reference

### generateClaraAd(options)

**Parameters:**
- `format` (string): Ad format ('emergency_response', 'missed_calls', 'professional_service', 'roi_growth')
- `platform` (string): Target platform ('meta_feed', 'meta_story', 'google_search', 'linkedin')
- `audience` (string): Target audience ('contractors', 'restaurants', 'smb', 'professional')
- `prompt` (string, optional): Additional prompt customization
- `baseImages` (array, optional): Override base images
- `aspectRatio` (string, optional): Override aspect ratio

**Returns:**
```javascript
{
  success: true,
  imagePath: '/path/to/generated/ad.jpg',
  metadata: {
    format: 'emergency_response',
    platform: 'meta_feed',
    audience: 'contractors',
    aspectRatio: '4:5',
    prompt: 'Generated prompt...',
    baseImages: ['logo.png', 'inbox.png'],
    brandCompliance: true
  }
}
```

### Prompt Templates

#### Emergency Response
```
Professional contractor responding to emergency water leak using Clara app interface, Clara green #85F37F prominent, authentic construction environment, urgent response scenario, mobile interface visible, professional contractor in work clothes
```

#### Never Miss Calls
```
Professional contractor with phone showing Clara app with multiple customer inquiries, Clara green #85F37F prominent, frustrated expression about missed business calls, authentic trade environment, Clara interface clearly visible
```

#### Professional Service
```
Professional contractor in clean work environment with Clara interface showing organized customer management, Clara green #85F37F prominent, successful business owner, professional service delivery
```

## Platform-Specific Guidelines

### Google Search Assets
- **STRICT**: NO text overlays allowed
- **STRICT**: NO app screenshots or UI mockups
- **Required**: Professional photography style only
- **Required**: Single clear subject focus
- **Compliance**: Account must be 60+ days old

### Meta Platforms
- **Allowed**: Text overlays and UI mockups
- **Recommended**: Mobile-first composition
- **Optimization**: High contrast for feed visibility

### LinkedIn
- **Style**: Professional business context
- **Aspect**: 1.91:1 landscape format
- **Content**: B2B focused messaging

## Brand Compliance

### Required Elements
- ✅ Clara Green #85F37F prominently featured
- ✅ Clara logo visible and properly sized
- ✅ Real Clara UX screenshots as base
- ✅ Authentic contractor/business environment
- ✅ Professional quality (8/10+ score)

### Quality Scoring
```javascript
{
  brandConsistency: 8.5/10,    // Clara colors and logos
  authenticity: 9.0/10,        // Real UX vs fake mockups
  platformFit: 8.8/10,         // Optimized for target platform
  audienceRelevance: 9.2/10,   // Relevant to target audience
  technicalQuality: 8.7/10     // Resolution and composition
}
```

## Examples

### Emergency Response - Meta Feed
- **Base Images**: Clara logo + emergency inquiry screenshot
- **Prompt**: Emergency plumber scenario with Clara interface
- **Output**: 4:5 ad showing contractor using Clara for urgent customer call
- **Brand Elements**: Clara green CTAs, logo placement, authentic UX

### Never Miss Calls - Google Search
- **Base Images**: Clara logo only (Google compliance)
- **Prompt**: Frustrated contractor, missed call context
- **Output**: 1:1 professional photo with Clara branding integrated naturally
- **Compliance**: NO text overlays, NO app screenshots

## Troubleshooting

### Brand Assets Not Loading
```bash
# Verify asset paths
ls brand-assets/clara/logos/
ls brand-assets/clara/ux-screenshots/

# Check permissions
chmod 755 brand-assets/clara/
```

### Generation Quality Issues
```javascript
// Increase quality threshold
const options = {
  qualityThreshold: 9.0,
  brandEnforcement: 'strict',
  retryCount: 3
};
```

### Platform Compliance Failures
```javascript
// Google Search specific
const googleOptions = {
  platform: 'google_search',
  textOverlays: false,
  screenshotMode: false,
  photographyOnly: true
};
```

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/new-ad-format`)
3. Add brand assets to appropriate directories
4. Update prompt templates in `src/prompts/`
5. Test with multiple platforms and audiences
6. Submit pull request

## License

MIT License - see LICENSE file for details

## Support

- **Issues**: GitHub Issues
- **Documentation**: README.md and inline comments
- **Brand Assets**: Contact design team for additional Clara assets
- **Platform Updates**: Monitor platform policy changes for compliance

---

**Version**: 1.0.0  
**Compatible with**: OpenClaw 2026.4+, GPT Image 2.0  
**Brand Assets**: Clara v2.0 (April 2026)