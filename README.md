# clara-brand-ad-generator — DEPRECATED

This repository is **archived and no longer maintained**.

## What replaced it

The functionality has been rebuilt as Claude Code plugins in the [`44-pixels/ccp`](https://github.com/44-pixels/ccp) marketplace:

- **[`brand-core`](https://github.com/44-pixels/ccp/tree/master/plugins/brand-core)** — loads brand assets per product from the central Reporter MCP.
- **[`content-core`](https://github.com/44-pixels/ccp/tree/master/plugins/content-core)** — image generation (multi-backend) and brand-voiced copywriting.
- **[`ad-creator`](https://github.com/44-pixels/ccp/tree/master/plugins/ad-creator)** — full ad workflow with platform compliance gates (Google Search, Meta, LinkedIn, TikTok).

## What changed in the architecture

This repo was a Node.js library with mocked image generation and Slack-specific integration code. Skills are now pure Claude Code skills (markdown + frontmatter), invocable from any chat host (Slack, 44px AI OS, Open Floor, local Claude Code) without custom integration code.

Brand assets — Clara's logos, voice, screenshots, marketing samples — have been migrated into the central [Reporter MCP](https://reporter-mcp.44pixels.ai) under the `clara` product. `brand-core:load` reads from there, so brand updates propagate instantly to every consumer.

## How to install the replacement

```
/plugin marketplace add 44-pixels/ccp
/plugin install brand-core@ccp
/plugin install content-core@ccp
/plugin install ad-creator@ccp
```

See [`44-pixels/ccp/README.md`](https://github.com/44-pixels/ccp#readme) for full documentation.

---

_Archived: 2026-04-26_
