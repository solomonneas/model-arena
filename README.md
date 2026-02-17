<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/D3.js-7-F9A03C?style=flat-square&logo=d3.js&logoColor=white" alt="D3.js" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="MIT License" />
</p>

# 🏟️ Solomon's Model Arena

**LLM benchmark visualizer with interactive D3.js charts across 43+ models.**

Model Arena loads a curated dataset of large language models and renders their benchmark scores, pricing, and capabilities through five interactive visualization types. Compare models side by side, plot benchmarks on radar charts, or track performance trends over time. Five visual themes included.

![Model Arena](docs/screenshots/dashboard.png)

---

## Features

- **43+ Models** - Claude, GPT, Gemini, Llama, Mistral, and more with benchmark data
- **Comparison Table** - Sortable, filterable table with search across all model properties
- **Radar Chart** - Multi-axis benchmark comparison (MMLU, HumanEval, MATH, GSM8K, GPQA, HellaSwag, ARC, TruthfulQA)
- **Scatter Plot** - Plot any two benchmarks against each other with provider color coding
- **Bar Chart** - Ranked benchmark scores with provider grouping
- **Timeline View** - Model releases over time with capability progression
- **Provider Filtering** - Filter by OpenAI, Anthropic, Google, Meta, Mistral, and others
- **Pricing Data** - Input/output token costs per million for cost comparison
- **5 Visual Variants** - Each with its own layout, colors, and typography
- **Offline Dataset** - All model data bundled in `data/models.json`

---

## Quick Start

```bash
git clone https://github.com/solomonneas/model-arena.git
cd model-arena
npm install
npm run dev
```

Open **http://localhost:5173**

---

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Framework** | React 18 | Component UI |
| **Language** | TypeScript 5 | Type safety |
| **Charts** | D3.js 7 | Interactive visualizations |
| **Styling** | Tailwind CSS 3 | Utility-first CSS |
| **Routing** | React Router 6 | Client-side navigation |
| **Bundler** | Vite 7 | Dev server and build |

---

## Benchmark Coverage

Each model includes scores for eight standardized benchmarks:

| Benchmark | Measures |
|-----------|----------|
| **MMLU** | Broad knowledge across 57 subjects |
| **HumanEval** | Python code generation |
| **MATH** | Mathematical problem solving |
| **GSM8K** | Grade school math reasoning |
| **GPQA** | Graduate-level science questions |
| **HellaSwag** | Common sense reasoning |
| **ARC** | Science exam questions |
| **TruthfulQA** | Factual accuracy |

---

## Visualizations

| View | Description |
|------|-------------|
| **Comparison** | Interactive table with sorting, search, and detail expansion |
| **Radar** | Overlay multiple models on a single radar chart |
| **Scatter** | X/Y plot of any two benchmarks with trend lines |
| **Bar Chart** | Ranked horizontal bars for a single benchmark |
| **Timeline** | Chronological release timeline with capability indicators |

---

## 5 Variants

Each variant wraps the same visualization pages in a unique visual identity:

| Variant | Theme |
|---------|-------|
| **v1** | Editorial, clean typography |
| **v2** | Botanical, natural green tones |
| **v3** | Dark minimal, reduced visual noise |
| **v4** | Cyberpunk, bold accent colors |
| **v5** | Classic, traditional interface |

---

## Project Structure

```text
model-arena/
├── data/
│   └── models.json            # 43+ models with benchmarks and pricing
├── src/
│   ├── data/
│   │   └── constants.ts       # Benchmark field definitions
│   ├── types/
│   │   ├── model.ts           # Model, Pricing, Benchmark types
│   │   └── theme.ts           # Theme type definitions
│   ├── pages/
│   │   ├── Home.tsx           # Landing with visualization cards
│   │   ├── ComparisonView.tsx # Sortable comparison table
│   │   ├── RadarView.tsx      # Radar chart overlay
│   │   ├── ScatterView.tsx    # X/Y scatter plot
│   │   ├── BarChartView.tsx   # Ranked bar chart
│   │   ├── TimelineView.tsx   # Release timeline
│   │   ├── VariantPicker.tsx  # Theme selector
│   │   └── DocsPage.tsx       # In-app documentation
│   ├── styles/
│   │   └── index.css          # Global styles
│   └── variants/
│       ├── v1/ through v5/    # Each with App.tsx, theme.ts, styles.css,
│       │                      #   and per-page overrides
├── docs/
│   ├── ARCHITECTURE.md
│   └── CONFIGURATION.md
├── vite.config.ts
├── tailwind.config.js
└── package.json
```

---

## Documentation

| Document | Purpose |
|----------|---------|
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | System design, data model, visualization engine |
| [CONFIGURATION.md](docs/CONFIGURATION.md) | Adding models, benchmark data format, theme customization |

---

## License

MIT. See [LICENSE](LICENSE) for details.
