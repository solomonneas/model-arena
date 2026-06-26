# Model Arena Architecture

## Overview

Model Arena is a single-page application that provides comprehensive LLM comparison and evaluation capabilities. It uses vanilla JavaScript to deliver an interactive model benchmark database with real-time cost calculations and side-by-side testing.

## File Structure

```
model-arena/
├── index.html          # Main entry point with embedded CSS and JS
├── README.md           # User-facing documentation
├── docs/
│   ├── ARCHITECTURE.md # This file
│   └── CONFIGURATION.md# Customization guide
└── LICENSE             # MIT license
```

## Core Components

### 1. Model Database
- **Format**: JavaScript array of model objects
- **Data structure**: Standardized fields across all models
- **Size**: 43+ models covering major providers
- **Updates**: Manual updates to index.html required

### 2. Comparison Table
- **Layout**: CSS Grid with horizontal scrolling
- **Filtering**: Filter by provider, capability, price range
- **Sorting**: Click column headers to sort by any metric
- **Visual indicators**: Color-coded capability badges and status

### 3. Side-by-Side Testing Interface
- **Query input**: Shared prompt textarea
- **Parallel execution**: Send query to multiple selected models
- **Response display**: Split-panel layout showing results
- **Response comparison**: Side-by-side text comparison

### 4. Cost Calculator
- **Input fields**: Token counts for input and output
- **Real-time calculation**: Updates totals as you type
- **Provider breakdown**: Shows cost by model and provider
- **Currency support**: Display in USD, EUR, GBP

### 5. Benchmark Visualization
- **Chart types**: Line graphs for latency, bar charts for throughput
- **Data source**: Stored in JavaScript objects
- **Interactivity**: Hover tooltips, legend filtering
- **Export**: Save chart as PNG

### 6. Provider Grouping
- **Categories**: OpenAI, Anthropic, Google, Meta, Mistral, Others
- **Visual grouping**: Color-coded provider badges
- **Filtering**: Select providers to show/hide models
- **Statistics**: Count and total cost per provider

## JavaScript Architecture

### Module Structure

```javascript
// Model data layer
const MODELS = [
  {
    id: 'gpt-4-turbo',
    name: 'GPT-4 Turbo',
    provider: 'OpenAI',
    contextWindow: 128000,
    inputPrice: 0.01,
    outputPrice: 0.03,
    latency: 1200,
    throughput: 150,
    capabilities: ['vision', 'function-calling', 'json-mode'],
    trainingDate: '2024-04-09'
  },
  // ... more models
];

// Comparison engine
class ComparisonEngine {
  filterModels(provider, capability, priceMax) { }
  sortModels(field, order) { }
  calculateMetrics(modelIds) { }
}

// Cost calculator
class CostCalculator {
  calculateCost(modelId, inputTokens, outputTokens) { }
  getTotalCost(selections) { }
  compareProviderCosts(selections) { }
}

// Testing interface
class TestingInterface {
  sendQuery(modelIds, prompt) { }
  compareResponses(responses) { }
  displayResults(results) { }
}

// Benchmark engine
class BenchmarkEngine {
  getLatencyData(modelIds) { }
  getThroughputData(modelIds) { }
  generateCharts(data) { }
}
```

### Data Flow

```
User Opens Page
    ↓
Load index.html (CSS + JS + Model data)
    ↓
Parse model database
    ↓
Render comparison table
    ↓
Initialize filter/sort handlers
    ↓
Attach event listeners
    ↓
User interacts (filter, sort, query, test)
    ↓
Update view (table, costs, results)
    ↓
Generate visualizations (charts, comparisons)
```

## Model Data Schema

```javascript
{
  id: string,                        // Unique identifier
  name: string,                      // Display name
  provider: string,                  // OpenAI, Anthropic, etc.
  contextWindow: number,             // Max tokens
  inputPrice: number,                // Per 1M tokens, USD
  outputPrice: number,               // Per 1M tokens, USD
  latency: number,                   // Milliseconds (average)
  throughput: number,                // Tokens per second
  capabilities: string[],            // ['vision', 'function-calling', etc.]
  trainingDate: string,              // ISO date string
  releaseDate: string,               // ISO date string
  status: string,                    // 'active', 'deprecated', 'beta'
  multimodal: boolean,               // Vision/audio support
  finetunable: boolean,              // Can be fine-tuned
  maxBatchSize: number,              // For batch processing
  costReduction: number              // % reduction from list price
}
```

## Styling Strategy

- **CSS Scope**: Single stylesheet with component-based classes
- **Theme Variables**: CSS custom properties for quick theme switching
- **Layout**: CSS Grid for table, Flexbox for panels
- **Responsive**: Mobile-first with breakpoints for tablet and desktop
- **Performance**: GPU-accelerated transitions using transform and opacity

## Feature Implementation Details

### Filtering Algorithm
```javascript
function filterModels(filters) {
  return MODELS.filter(model => {
    if (filters.provider && model.provider !== filters.provider) return false;
    if (filters.maxPrice && model.inputPrice > filters.maxPrice) return false;
    if (filters.minContext && model.contextWindow < filters.minContext) return false;
    if (filters.capability && !model.capabilities.includes(filters.capability)) return false;
    return true;
  });
}
```

### Cost Calculation
```javascript
function calculateCost(model, inputTokens, outputTokens) {
  const inputCost = (inputTokens / 1000000) * model.inputPrice;
  const outputCost = (outputTokens / 1000000) * model.outputPrice;
  return inputCost + outputCost;
}
```

### Comparison Score
```javascript
function getComparisonScore(model, weights = {}) {
  const score = 
    (weights.cost || 0.2) * (1 / (1 + model.inputPrice + model.outputPrice)) +
    (weights.speed || 0.2) * (1 / (1 + model.latency)) +
    (weights.context || 0.2) * (model.contextWindow / 200000) +
    (weights.capabilities || 0.2) * (model.capabilities.length / 10) +
    (weights.recency || 0.2) * (daysOld(model.trainingDate) / 1000);
  return score;
}
```

## Extension Points

1. **Adding new models**: Add object to MODELS array with full schema
2. **Custom themes**: Define new CSS variable sets
3. **Live pricing**: Implement API polling for real-time pricing
4. **API integration**: Connect to actual model endpoints for testing
5. **Benchmark data import**: Load metrics from external sources
6. **Export functionality**: Add CSV/JSON export of comparisons
7. **User accounts**: Track favorite models, saved comparisons

## Browser Compatibility

- Chrome/Edge: Full support (ES6+, CSS Grid)
- Firefox: Full support
- Safari: Full support (13+)
- IE 11: Not supported

## Performance Optimization

- **Lazy rendering**: Tables render visible rows first
- **Debounced filtering**: Wait 300ms after user stops typing
- **Memoization**: Cache filter results
- **Virtual scrolling**: Large lists use virtual scroll containers
- **Chart optimization**: Canvas rendering for large datasets

## Accessibility

- Semantic HTML table elements
- ARIA labels on filters and controls
- Keyboard navigation (arrow keys, Tab, Enter)
- Color contrast compliance (WCAG AA)
- Screen reader support for data tables
