# MYTHOS 2 — AI-generated tabletop cinema
No campaign worlds, scripted story fallbacks, character sprites or genre templates. AI is required to generate original world lore, characters, consequences, vector geometry and motion tracks every turn. The renderer accepts bounded data, not executable AI code.

## Free AI
- WebLLM Qwen2.5 7B, loaded on demand in a WebGPU browser with requested 8K context. Multi-GB first download, GPU and storage required. No API fees. Model speed and quality vary.
- OpenRouter free router: requires a personal API key; quotas apply. Campaign context is sent to the provider.
- Custom chat completions server with JSON mode, CORS and sufficient output length. For Ollama set OLLAMA_ORIGINS=https://bryonhigbee.github.io. Browser local-network restrictions may require serving site locally.
- Generation failure preserves last scene; no templates. One schema correction retry.
## Discord
Audience window follows the host via BroadcastChannel in the same browser profile. Share that window in Discord. No automatic call transcription or remote multiplayer. Browser narration and optional sound effects.
## Scope
AI-authored vector cinema, not photorealistic text-to-video or full 3D. AI generates a scene description before its live animation plays. No speed or art fidelity guarantees. Old saves remain but are incompatible with v2. Keys are in session memory. Node tests: node test.js.
