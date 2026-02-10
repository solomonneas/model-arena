# Solomon's Model Arena

![MIT License](https://img.shields.io/badge/license-MIT-green) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)

> LLM comparison and evaluation platform with side-by-side model testing, benchmark tracking, and cost analysis.

![Model Arena Hero](./docs/hero-placeholder.png)

## Quick Start

```bash
git clone https://github.com/solomonneas/model-arena.git
cd model-arena
python3 -m http.server 5174
```

Then open `http://localhost:5174` in your browser.

## Features

- **43 Model Comparison Table**: Side-by-side specifications, capabilities, and pricing for major LLM providers
- **Side-by-Side Testing Interface**: Query multiple models simultaneously and compare responses
- **Cost Calculator**: Real-time pricing analysis based on token usage
- **Benchmark Visualization**: Latency, throughput, and accuracy metrics across model families
- **Provider Grouping**: Filter by OpenAI, Anthropic, Google, Meta, Mistral, and others
- **5 Theme Variants**: Editorial, botanical, dark minimal, and more
- **Zero Build Step**: Single HTML file with vanilla JavaScript

## Tech Stack

- Vanilla JavaScript (ES6+)
- CSS3 with Grid and Flexbox
- Chart.js for benchmark visualization
- No external dependencies

## Documentation

| Document | Purpose |
|----------|---------|
| [ARCHITECTURE.md](./docs/ARCHITECTURE.md) | System design, model data structure, comparison engine |
| [CONFIGURATION.md](./docs/CONFIGURATION.md) | Model customization, benchmark data, theme variants |

## Model Coverage

### OpenAI
- GPT-4 series (Turbo, Vision, 32K)
- GPT-3.5 Turbo
- GPT-3 variants

### Anthropic
- Claude 3 family (Opus, Sonnet, Haiku)
- Claude 2.1

### Google
- Gemini Pro
- PaLM 2

### Meta
- Llama 2
- Llama 2 Chat

### Mistral
- Mistral 7B
- Mixtral 8x7B

### And more...

## Key Metrics

- **Context Window**: Maximum token capacity
- **Pricing**: Input and output token costs
- **Latency**: Average response time
- **Throughput**: Tokens per second
- **Training Date**: Knowledge cutoff date
- **Multimodal**: Vision/audio capability support

## Themes

- **Editorial**: News-style typography
- **Botanical**: Natural green tones
- **Dark Minimal**: Reduced visual noise
- **Cyberpunk**: Bold accent colors
- **Classic**: Traditional interface style

## License

MIT. See [LICENSE](./LICENSE) for details.
