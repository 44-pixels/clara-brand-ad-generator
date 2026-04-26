/**
 * Demo script showing Clara Brand Ad Generator usage
 */

const ClaraAdGenerator = require('../src/clara-ad-generator');
const SlackClaraIntegration = require('../src/slack-integration');

async function runDemo() {
  console.log('🎬 Clara Brand Ad Generator Demo\n');

  // 1. Basic Generation Demo
  console.log('📋 Demo 1: Basic Ad Generation');
  
  const generator = new ClaraAdGenerator({
    brandAssetsPath: '../brand-assets/clara',
    qualityThreshold: 8.0
  });

  try {
    const result = await generator.generateAd({
      format: 'emergency_response',
      platform: 'meta_feed',
      audience: 'contractors',
      prompt: 'Professional plumber with emergency water leak scenario'
    });

    console.log('Generation Result:');
    console.log('  Success:', result.success);
    console.log('  Image Path:', result.imagePath);
    console.log('  Brand Compliance:', result.metadata?.brandCompliance?.score);
    console.log('  Prompt:', result.metadata?.prompt?.substring(0, 100) + '...');
    console.log();

  } catch (error) {
    console.log('  ❌ Error:', error.message);
  }

  // 2. Different Platform Demo
  console.log('📋 Demo 2: Google Search Compliance');

  try {
    const googleResult = await generator.generateAd({
      format: 'professional_service',
      platform: 'google_search',
      audience: 'smb'
    });

    console.log('Google Search Result:');
    console.log('  Success:', googleResult.success);
    console.log('  Compliance Mode: NO text overlays, photography only');
    console.log('  Aspect Ratio: 1:1');
    console.log();

  } catch (error) {
    console.log('  ❌ Error:', error.message);
  }

  // 3. Slack Integration Demo
  console.log('📋 Demo 3: Slack Interactive Workflow');

  const slack = new SlackClaraIntegration({
    brandAssetsPath: '../brand-assets/clara'
  });

  const userId = 'U123DEMO';
  const channelId = 'C456DEMO';

  try {
    // Step 1: Ambiguous request
    console.log('👤 User: "create Clara emergency ad"');
    const response1 = await slack.handleMessage('create Clara emergency ad', userId, channelId);
    
    if (response1?.interactive) {
      console.log('🤖 Bot: Shows interactive buttons');
      console.log(`  Message: "${response1.message}"`);
      console.log(`  Buttons: ${response1.buttons[0].map(b => `[${b.text}]`).join(' ')}`);
    }

    // Step 2: Platform selection
    console.log('👆 User: clicks [Meta Feed (4:5)]');
    const response2 = await slack.handleButtonCallback('platform:meta_feed', userId, channelId);
    
    if (response2?.interactive) {
      console.log('🤖 Bot: Shows audience selection');
      console.log(`  Message: "${response2.message}"`);
      console.log(`  Buttons: ${response2.buttons[0].map(b => `[${b.text}]`).join(' ')}`);
    }

    // Step 3: Final generation
    console.log('👆 User: clicks [Contractors/Trades]');
    const response3 = await slack.handleButtonCallback('audience:contractors', userId, channelId);
    
    if (response3?.generate) {
      console.log('🤖 Bot: Generates final ad');
      console.log(`  Message: "${response3.message}"`);
      console.log(`  Image: ${response3.imagePath}`);
    }

  } catch (error) {
    console.log('  ❌ Slack Demo Error:', error.message);
  }

  // 4. Brand Assets Demo
  console.log('\n📋 Demo 4: Available Brand Assets');

  try {
    const assets = await generator.getAvailableAssets();
    console.log('Available Assets:');
    console.log('  Logos:', assets.logos.length, 'files');
    console.log('  UX Screenshots:', assets.uxScreenshots.length, 'files');
    console.log('  Clara Green:', assets.colors.clara_green);
    console.log();

  } catch (error) {
    console.log('  ⚠️  Brand assets not found - check brand-assets/clara/ directory');
  }

  console.log('✅ Demo complete!\n');
  console.log('🎯 Next Steps:');
  console.log('  1. Add your Clara brand assets to brand-assets/clara/');
  console.log('  2. Configure OpenClaw integration');
  console.log('  3. Test with real Slack workspace');
  console.log('  4. Monitor brand compliance scores');
}

// Run demo if called directly
if (require.main === module) {
  runDemo().catch(console.error);
}

module.exports = { runDemo };