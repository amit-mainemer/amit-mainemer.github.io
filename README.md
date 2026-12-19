# Deep Stack

Hands-on roadmaps from the kernel to AI agents: the landing page for my free, self-paced courses.

**Live:** https://amit-mainemer.github.io/

| Layer | Roadmap | What it covers |
|---|---|---|
| L3 · Agents | [Agentic AI](https://amit-mainemer.github.io/nvidia-aai-certificate-training/) | NVIDIA NCP-AAI: agent architectures, tools, memory, RAG, evaluation, guardrails |
| L2 · Models | [Train your own LLM](https://amit-mainemer.github.io/nvidia-ncp-genl-llm-training/) | NVIDIA NCP-GENL: from a training loop to LoRA, DPO, distributed training and serving |
| L1 · Infra | [AI Infrastructure](https://amit-mainemer.github.io/nvidia-infra-aii-certificate-training/) | NVIDIA NCP-AII: GPU server bring-up, DPUs, networking, cluster validation |
| Every layer | [Security Academy](https://amit-mainemer.github.io/cybersec-academy/) | Offensive security with in-browser labs: Linux, web, auth, privesc, CVEs, kernel |

## How it works

A static page: `index.html`, `styles.css`, `app.js`, self-hosted fonts. No build step, no dependencies,
no tracking. GitHub Pages serves this repository at the root of `amit-mainemer.github.io`, above the
course sites.

Because every course is on the same origin, `app.js` reads each course's saved progress from
`localStorage` (read-only) and shows it on its box, which then links straight back to the last lesson.

## Adding a roadmap

1. Copy an `<a class="card">` box in `index.html` and change its `data-key`, link, colour (`--c`) and text. The icon is loaded from the roadmap itself (`<roadmap>/favicon.svg`), so it always matches.
2. Add its storage key and lesson total to `ROADMAPS` in `app.js`.
3. Update the "4 free roadmaps" pill.

The page is designed to fit on one screen: four boxes in a row on desktop, compact rows on phones.

To preview locally: `python3 -m http.server 5200` in this folder.

Not affiliated with NVIDIA.
