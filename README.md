# NCM Research Lab — v0.2

An experimental no-LLM knowledge system with instant record acquisition, exact Q/A recall, extractive retrieval, arithmetic and bounded is-a deductions. This is **not** a trained general chat NCM, AGI or human-level model. No cloud model or automatic LLM fallback is used. The new optional local LLM baseline is disabled by default. Upstream Next-Concept Modeling is a neural language model; its released XSum checkpoint only summarizes.

## Use now

GitHub Pages serves a small browser-only demo at https://bryonhigbee.github.io/ if Pages is enabled for main/root. Data stays in browser local storage (1 MB cap); browser demo is not meant for private sensitive data or 200 GB imports. Clear site data to reset stored knowledge. Demo notes are illustrative. Exact Q/A matches are stored answers, not novel reasoning.

## Local runtime (Node.js 22.13+ with SQLite)

```
git clone https://github.com/BryonHigbee/BryonHigbee.github.io.git
cd BryonHigbee.github.io
node test.mjs
node server.mjs ingest sample.jsonl
node server.mjs serve
```

Open http://127.0.0.1:8765. For 200 GB, run `node server.mjs ingest "D:\\datasets"` (or your folder) before/during server use. Set NCM_DB to a database on your large SSD. Use only authorized data and never commit it. The index uses SQLite FTS5/BM25 with SHA-256 normalized exact chunk deduplication, batched transactions, WAL and streaming file iteration. Existing imports can be re-run; this is deduplication, not a file-offset resume. Supported files: TXT, Markdown and JSONL with text/content, question/answer or instruction/input/output fields. Parquet, PDFs, compressed files, fuzzy deduplication, multilingual semantic embeddings and arbitrary reasoning are not implemented. Long individual input lines can use more memory. Source locations are local paths; keep the server on loopback. Database can exceed source size; provision ample SSD space and benchmark a representative subset first.

## Real NCM adapter (optional, CUDA required)

Install upstream in a separate directory using the inspected revision:
```
git clone https://github.com/HazyResearch/ncm.git
cd ncm
git checkout af2cf6f63d4b4a1f8b0906a16388d6753f240992
python -m pip install -r requirements.txt
hf download hazyresearch/ncm-checkpoints --include "xsum/*" --local-dir artifacts
```
Set NCM_ROOT to the absolute upstream checkout directory, NCM_PYTHON to that environment's Python executable if needed, then start the local runtime. Enter /summarize followed by text in the chat. A persistent subprocess runs the upstream Generator on actual XSum checkpoints; defaults BF16, optional NCM_PRECISION=fp32. XSum uses a 512-token input and 48-token output architecture. Long input is truncated. This adapter is experimental and has not been GPU-tested. No arbitrary chat instruction-following is claimed. Source: https://github.com/HazyResearch/ncm and https://arxiv.org/abs/2610.14162.

## Four-day experiment

Day 1: validate data licensing, convert to supported records, measure SSD/index throughput and start ingestion. Day 2: measure retrieval and held-out Q/A, add a semantic index if needed. Day 3: explore frozen NCM codec + retrieved concept memory, train a small conditional adapter on a strictly separated subset if feasible. Day 4: evaluate unseen reasoning, long-form generation, latency and memory; compare to a local LLM baseline with identical prompts and no benchmark leakage. Do not equate retrieval speed with training speed. No human-level claim unless independent evaluations justify it.

Current checks: nine core assertions cover arithmetic, safe parser, Q/A, retrieval, deduction, abstention and immediate updates. No 200 GB dataset, CUDA benchmark or human-level evaluation has been run. The static web interface cannot run the Python model on GitHub Pages.


## Chat interface v0.2
Chat history is stored on the device, with new conversations, export, delete, regeneration, text/code rendering, text attachments, and stop control. Research mode is explicitly limited and uses contextual retrieval for simple follow-ups, not open-ended reasoning. GitHub Pages is static; it cannot run the local model or server.

To use genuine open-ended conversation today, **optionally** install Ollama locally and download a chat model that fits your hardware, e.g.:
```powershell
ollama pull qwen2.5:3b
$env:NCM_CHAT_MODEL = "qwen2.5:3b"
node server.mjs serve
```
Then open http://127.0.0.1:8765 and select Local chat. This is an explicitly labeled local LLM baseline, not NCM and not the final architecture. The browser sends conversation context to the loopback runtime, which retrieves relevant indexed records and streams Ollama output. No remote endpoint or automatic fallback. The existing no-LLM engine remains the default. An actual conversational NCM checkpoint is still missing; XSum is not one.
Run `node test.mjs` and `node test_chat.mjs`. GPU, Ollama, browser and full server integration require local verification.
