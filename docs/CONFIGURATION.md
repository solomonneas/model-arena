# Model Arena Configuration Guide

## Customization Overview

Model Arena is a single HTML file with all data and styles embedded. Customization requires editing the `<style>` and `<script>` sections of `index.html`. No build step is needed.

## Adding Models

### Model Data Structure

Open `index.html` and locate the `MODELS` array in the `<script>` section. Add new models following this structure:

```javascript
{
  id: 'unique-model-id',
  name: 'Model Display Name',
  provider: 'OpenAI',
  contextWindow: 128000,
  inputPrice: 0.01,           // USD per 1M tokens
  outputPrice: 0.03,          // USD per 1M tokens
  latency: 1200,              // milliseconds
  throughput: 150,            // tokens/second
  capabilities: [
    'vision',
    'function-calling',
    'json-mode'
  ],
  trainingDate: '2024-04-09',
  releaseDate: '2024-03-01',
  status: 'active',           // 'active', 'beta', 'deprecated'
  multimodal: true,
  finetunable: false,
  maxBatchSize: 10000,
  costReduction: 0            // percentage
}
```

### Provider Setup

Ensure providers are defined in the `PROVIDERS` constant:

```javascript
const PROVIDERS = {
  'OpenAI': '#FF6B6B',
  'Anthropic': '#4ECDC4',
  'Google': '#45B7D1',
  'Meta': '#096DDB',
  'Mistral': '#FFB84D',
  'Cohere': '#7C3AED',
  'Together': '#F97316'
};
```

### Updating Prices

Modify the `inputPrice` and `outputPrice` fields in the MODELS array:

```javascript
{
  id: 'gpt-4-turbo',
  inputPrice: 0.01,      // Update this
  outputPrice: 0.03,     // And this
  // ... rest of model
}
```

To apply a cost reduction tier:

```javascript
{
  // ... model data
  costReduction: 20      // 20% discount applied
}
```

## Benchmark Data

### Latency Benchmarks

Update the `latency` field (in milliseconds) for each model. Lower is better.

```javascript
{
  // ... model data
  latency: 1200  // 1.2 seconds average
}
```

### Throughput Benchmarks

Update the `throughput` field (tokens per second):

```javascript
{
  // ... model data
  throughput: 150  // 150 tokens/second
}
```

### Custom Benchmark Data

Create a `BENCHMARKS` object for time-series data:

```javascript
const BENCHMARKS = {
  'gpt-4-turbo': {
    latency: [1150, 1200, 1180, 1220, 1190],  // Last 5 runs
    throughput: [148, 150, 149, 151, 150],
    accuracy: [94.5, 94.2, 94.8, 94.5, 94.6]
  }
};
```

## Theme Configuration

### Switching Themes

Themes are applied via CSS custom properties. Edit the `<style>` section:

```css
:root {
  --primary-color: #ffffff;
  --secondary-color: #f8f8f8;
  --accent-color: #0066cc;
  --text-dark: #1a1a1a;
  --text-light: #666666;
  --border-color: #e0e0e0;
  --success: #22c55e;
  --warning: #f59e0b;
  --danger: #ef4444;
}
```

### Available Themes

1. **Editorial**
   - Professional serif typography
   - High contrast for readability
   - Print-friendly palette

2. **Botanical**
   - Green and earth tones
   - Natural, organic feel
   - Primary: `#2d5016`
   - Accent: `#7fb069`

3. **Dark Minimal**
   - Reduced visual noise
   - Dark background
   - Minimal accent colors
   - Primary: `#1a1a1a`
   - Accent: `#ffffff`

4. **Cyberpunk**
   - Bold neon colors
   - High contrast
   - Futuristic feel
   - Primary: `#0d0221`
   - Accent: `#ff006e`

5. **Classic**
   - Traditional interface style
   - Balanced typography
   - Neutral palette

### Applying Themes

Add theme class to body:

```html
<body class="theme-botanical">
  <!-- content -->
</body>
```

Define theme-specific CSS:

```css
.theme-botanical :root {
  --primary-color: #2d5016;
  --accent-color: #7fb069;
  --text-dark: #1a3a1a;
}
```

Or switch at runtime:

```javascript
function setTheme(themeName) {
  document.body.className = `theme-${themeName}`;
  localStorage.setItem('model-arena-theme', themeName);
}

// Load saved theme
const savedTheme = localStorage.getItem('model-arena-theme') || 'default';
setTheme(savedTheme);
```

### Custom Color Schemes

Define new color properties:

```css
.theme-custom :root {
  --primary-color: #custom-primary;
  --secondary-color: #custom-secondary;
  --accent-color: #custom-accent;
  --text-dark: #custom-text-dark;
  --text-light: #custom-text-light;
  --border-color: #custom-border;
  --success: #custom-success;
  --warning: #custom-warning;
  --danger: #custom-danger;
  --provider-color: #custom-provider;
}
```

## Capability Tags

Add or modify capability classifications:

```javascript
const CAPABILITIES = {
  'vision': { label: 'Vision', icon: '👁️', color: '#FF6B6B' },
  'function-calling': { label: 'Function Calling', icon: '⚙️', color: '#4ECDC4' },
  'json-mode': { label: 'JSON Mode', icon: '{}', color: '#45B7D1' },
  'vision-url': { label: 'Vision from URL', icon: '🔗', color: '#FFB84D' },
  'audio': { label: 'Audio', icon: '🔊', color: '#7C3AED' },
  'custom': { label: 'Custom', icon: '✨', color: '#F97316' }
};
```

## Cost Calculator Configuration

### Currency Settings

Modify the `CURRENCY` object:

```javascript
const CURRENCY = {
  symbol: '$',
  code: 'USD',
  exchangeRate: 1.0,
  precision: 4  // decimal places
};
```

### Batch Discount Calculation

Customize bulk pricing logic:

```javascript
function applyBatchDiscount(cost, tokens) {
  if (tokens > 1000000) return cost * 0.95;    // 5% discount
  if (tokens > 10000000) return cost * 0.90;   // 10% discount
  if (tokens > 100000000) return cost * 0.85;  // 15% discount
  return cost;
}
```

## Table Columns

### Show/Hide Columns

Define visible columns in the comparison table:

```javascript
const TABLE_COLUMNS = [
  { field: 'name', label: 'Model', visible: true },
  { field: 'provider', label: 'Provider', visible: true },
  { field: 'contextWindow', label: 'Context', visible: true },
  { field: 'inputPrice', label: 'Input Cost', visible: true },
  { field: 'outputPrice', label: 'Output Cost', visible: true },
  { field: 'latency', label: 'Latency', visible: true },
  { field: 'throughput', label: 'Throughput', visible: true },
  { field: 'capabilities', label: 'Features', visible: true },
  { field: 'trainingDate', label: 'Training', visible: false },
  { field: 'status', label: 'Status', visible: false },
  { field: 'costReduction', label: 'Discount', visible: false }
];
```

### Column Sorting

Control which columns are sortable:

```javascript
const SORTABLE_FIELDS = [
  'name',
  'contextWindow',
  'inputPrice',
  'outputPrice',
  'latency',
  'throughput'
];
```

## Filter Presets

Create saved filter configurations:

```javascript
const FILTER_PRESETS = {
  'budget': {
    name: 'Budget Models',
    filters: { maxPrice: 0.001, minContext: 4000 }
  },
  'premium': {
    name: 'Premium Models',
    filters: { minContext: 100000, capabilities: ['vision'] }
  },
  'fastest': {
    name: 'Fastest Models',
    sortBy: 'latency',
    sortOrder: 'asc',
    limit: 10
  },
  'latest': {
    name: 'Latest Models',
    sortBy: 'releaseDate',
    sortOrder: 'desc',
    limit: 10
  }
};
```

## API Integration

### Enable Live Testing

Add API endpoints for actual model testing:

```javascript
const API_ENDPOINTS = {
  'gpt-4-turbo': 'https://api.openai.com/v1/chat/completions',
  'claude-3-opus': 'https://api.anthropic.com/v1/messages',
  'gemini-pro': 'https://generativelanguage.googleapis.com/v1/models'
};

const API_KEYS = {
  'OpenAI': process.env.OPENAI_API_KEY,
  'Anthropic': process.env.ANTHROPIC_API_KEY,
  'Google': process.env.GOOGLE_API_KEY
};
```

## Deployment Options

### Option 1: Direct File Access
```bash
open index.html
```

### Option 2: Python HTTP Server
```bash
python3 -m http.server 5174
# Access at http://localhost:5174
```

### Option 3: Node.js http-server
```bash
npm install -g http-server
http-server -p 5174
```

### Option 4: Docker
```dockerfile
FROM nginx:alpine
COPY index.html /usr/share/nginx/html/
EXPOSE 80
```

```bash
docker build -t model-arena .
docker run -p 5174:80 model-arena
```

## Performance Tuning

### Table Pagination

Large model lists may benefit from pagination:

```javascript
const PAGE_SIZE = 20;

function paginate(models, page) {
  const start = (page - 1) * PAGE_SIZE;
  return models.slice(start, start + PAGE_SIZE);
}
```

### Debounce Search

Prevent excessive filtering:

```javascript
function debounce(func, delay) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

const debouncedSearch = debounce((query) => {
  filterAndDisplay(query);
}, 300);
```

### Chart Optimization

For many models, use canvas rendering:

```javascript
const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  animation: {
    duration: 0  // Disable for performance
  }
};
```

## Troubleshooting

### Models Not Appearing
- Check model `id` field is unique
- Verify `provider` matches a defined provider in PROVIDERS
- Ensure all required fields are present

### Prices Not Calculating
- Confirm `inputPrice` and `outputPrice` are numbers
- Check price format (should be per 1M tokens)
- Verify token inputs are positive numbers

### Theme Not Applying
- Clear browser cache and localStorage
- Verify theme class name matches CSS definition
- Check for CSS specificity conflicts
- Reload page after theme change

### Charts Not Rendering
- Verify benchmark data exists for selected models
- Check for JavaScript errors in console
- Ensure latency and throughput values are numbers
- Verify Canvas is supported in browser
