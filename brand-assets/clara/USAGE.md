# Clara Brand Assets - Usage Guide

## 🚀 Quick Start for Marketing Asset Generation

### 1. img2img Workflow with GPT Image 2.0

```bash
# Use existing Clara assets as base images
image_generate(
    prompt="Professional [TRADE] contractor with Clara AI interface, Clara green #85F37F branding, [CONTEXT]",
    model="openai/gpt-image-2",
    image="brand-assets/clara/screenshots/clara-main-carousel.png",
    aspectRatio="1:1"
)
```

### 2. Brand-Consistent Prompts

#### Base Template
```
"Professional [TRADE] contractor [CONTEXT], Clara AI receptionist branding, Clara green #85F37F primary color, professional contractor aesthetic, high quality photography style, bright lighting, [ENVIRONMENT] background"
```

#### Variables to Replace
- **[TRADE]**: electrician, plumber, HVAC technician, general contractor
- **[CONTEXT]**: looking at smartphone, handling calls, busy workday, after hours
- **[ENVIRONMENT]**: construction site, workshop, service truck, customer home

### 3. Trade-Specific Examples

#### Electrician
```
"Professional electrician in work clothes looking at smartphone showing Clara AI interface, electrical tools visible, Clara green #85F37F accents, bright workshop lighting, electrical contractor branding"
```

#### Plumber
```
"Professional plumber with Clara AI dashboard on tablet, plumbing tools and pipes in background, Clara green #85F37F primary color, clean modern interface design, service vehicle setting"
```

#### HVAC
```
"HVAC technician checking Clara AI call log on phone, air conditioning units in background, Clara green #85F37F branding, professional contractor aesthetic, residential setting"
```

## 🎨 Color Integration

### Primary Colors (Always Include)
- **Clara Green**: `#85F37F` - Must be prominently featured
- **Background Dark**: `#021c18` - For app interface elements
- **Accent Colors**: Use sparingly for highlights

### CSS Integration
```css
/* Import Clara colors */
@import url('brand-assets/clara/colors/clara-colors.css');

/* Use in marketing materials */
.cta-button { background-color: var(--clara-green); }
.app-interface { background-color: var(--clara-bg-dark); }
```

## 📱 Output Specifications

### Meta Ads Formats
- **Feed Square**: 1:1 (1200x1200px)
- **Feed Portrait**: 4:5 (1080x1350px)
- **Stories**: 9:16 (1080x1920px)
- **Google Search**: 1.91:1 (1200x628px)

### Quality Requirements
- **Score**: 7/10+ required for all generated assets
- **Contrast**: High contrast for mobile readability
- **Brand Compliance**: Clara green prominently featured
- **Authenticity**: Real contractor scenarios, no fake interfaces

## 🔄 Workflow Integration

### Step 1: Base Asset Selection
```bash
# For logo-centric designs
base_image="brand-assets/clara/logos/clara-icon.svg"

# For interface designs
base_image="brand-assets/clara/screenshots/clara-main-carousel.png"

# For new concepts
base_image="brand-assets/clara/screenshots/clara-electrician-test-gpt2.jpg"
```

### Step 2: Prompt Construction
```bash
# Combine base prompt + trade + context + brand colors
prompt = f"{base_template} + Clara green #85F37F + {trade_context} + {scenario}"
```

### Step 3: Generation & Quality Check
```bash
# Generate with img2img
result = image_generate(prompt=prompt, image=base_image, model="openai/gpt-image-2")

# Verify Clara green is prominently featured
# Check contractor authenticity
# Ensure high contrast and readability
```

### Step 4: Variations
```bash
# Generate multiple aspects for different platforms
for aspect in ["1:1", "4:5", "9:16", "1.91:1"]:
    generate_variation(prompt, base_image, aspect)
```

## 📋 Brand Compliance Checklist

### ✅ Required Elements
- [ ] Clara Green `#85F37F` prominently featured
- [ ] Professional contractor context
- [ ] High contrast and readability
- [ ] Authentic trade scenarios
- [ ] Clara branding visible but not overwhelming

### ❌ Avoid These
- [ ] Fake app screenshots or interfaces
- [ ] Distorted Clara logos
- [ ] Off-brand color combinations
- [ ] Generic stock photo aesthetics
- [ ] Text overlays (use caption fields instead)

## 🎯 Campaign-Specific Applications

### Lead Generation Campaign
```bash
prompt="Busy contractor missing phone calls, Clara AI answering interface visible, Clara green #85F37F primary color, missed opportunity vs Clara solution split screen, professional contractor aesthetic"
```

### Feature Highlight Campaign
```bash
prompt="Clara AI dashboard showing call analytics and lead tracking, modern clean interface design, Clara green #85F37F accents, professional contractor looking at results, success metrics visible"
```

### Social Proof Campaign
```bash
prompt="Happy contractor with Clara AI interface showing successful calls handled, testimonial style, Clara green #85F37F branding, professional contractor environment, positive results visible"
```

## 🔧 Technical Integration

### With nano-banana-pro (Gemini)
```bash
# Use Clara assets as reference
python3 ~/.openclaw/workspace/skills/nano-banana-pro/generate.py \
  --prompt "Clara contractor branding..." \
  --reference "brand-assets/clara/logos/clara-icon.svg" \
  --style "professional contractor"
```

### With Meta Ads Manager
```bash
# Upload to Meta with proper display links
# Clara: heyitsclara.com
# Ensure creative_id includes brand compliance
```

## 📞 Support & Questions
- **Brand Guidelines**: `brand-assets/clara/guidelines/clara-brand-guidelines.md`
- **Color Specs**: `brand-assets/clara/colors/clara-color-palette.md`
- **Templates**: `brand-assets/clara/templates/marketing-template-guide.md`

---

**Pro Tips**:
1. Always test generated images on mobile devices for readability
2. Use base images for consistency across campaign variations  
3. Include specific trade context for better targeting
4. Maintain 7/10+ quality score for all final assets
5. Keep Clara green as the dominant brand color in all materials