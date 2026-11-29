# MYTHOS — The Living Tabletop

A browser-based, genre-adaptive tabletop game-master studio designed for Discord calls.

## Play
Visit https://bryonhigbee.github.io/ after GitHub Pages deploys. Enter any world premise and forge a world. Type each player's action into the director, or choose a suggested action. Roll dice with the built-in controls (the next action receives the latest d20 result). Open Audience window and share it in Discord, or use Theater mode / fullscreen. Escape exits theater mode. The audience window follows the host through BroadcastChannel in the same browser profile and origin. It is not remote multiplayer.

## AI
The built-in local story engine works offline after page load and uses deterministic templates and keyword classification, not an LLM. For richer open-ended narration, configure a compatible chat-completions URL and model. GitHub Pages hosts static files only: use a CORS-enabled HTTPS endpoint or a compatible localhost server. Browser security can block local/private-network access; use a trusted HTTPS proxy where necessary. Keys are session-memory-only and sent to the configured endpoint; never expose a shared production secret to a public client. AI errors visibly fall back to the local engine. No provider or model is bundled.

## Visuals
A real-time Canvas 2D cinematic engine uses deterministic layered environments, camera motion, animated characters, weather, lighting, particle effects, and event-driven action effects. It is procedural illustration, not neural text-to-video or a full 3D simulator. Ten environment families are supported; custom premises are interpreted by the director and mapped to those visual primitives. Browser-generated ambience and text-to-speech are optional; Discord audio capture depends on the platform.

## Data
Campaigns are kept in localStorage and can be exported/imported as JSON. Only the recent 10 events are sent to the configured AI per turn; the local journal retains 80. No backend, accounts, analytics, or Discord bot permissions. No build dependencies; serve the directory with a static HTTP server.
