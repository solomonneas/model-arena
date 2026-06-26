import { useState, useEffect, useRef, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Model } from '@/types/model'
import { formatPrice, calculateAverageBenchmark } from '@/utils/formatters'
import modelsData from '../../../../data/models.json'

const models: Model[] = modelsData.models

const providers = [...new Set(models.map(m => m.provider))]
const topModels = [...models].sort((a, b) => calculateAverageBenchmark(b.benchmarks) - calculateAverageBenchmark(a.benchmarks))
const topModel = topModels[0]
const avgScore = (models.reduce((s, m) => s + calculateAverageBenchmark(m.benchmarks), 0) / models.length)
const latestModels = [...models].sort((a, b) => new Date(b.release_date).getTime() - new Date(a.release_date).getTime()).slice(0, 5)
const freeModels = models.filter(m => m.pricing.input === 0)

const providerColors: Record<string, string> = {
  'OpenAI': '#2D5016',
  'Anthropic': '#C4623D',
  'Google': '#7EB8DA',
  'Meta': '#6B8F4E',
  'Mistral AI': '#D4A574',
  'DeepSeek': '#8B6F47',
  'Alibaba': '#A67B5B',
  'Moonshot': '#B8860B',
}

function getScoreTier(score: number): string {
  if (score >= 90) return 'v5-score-excellent'
  if (score >= 80) return 'v5-score-good'
  if (score >= 60) return 'v5-score-moderate'
  return 'v5-score-low'
}

// Animated counter
function useAnimatedCounter(target: number, duration: number = 1000, decimals: number = 0) {
  const [value, setValue] = useState(0)
  const ref = useRef<number | null>(null)

  useEffect(() => {
    const start = Date.now()
    const tick = () => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      // spring-like ease
      const eased = 1 - Math.pow(1 - progress, 4)
      setValue(eased * target)
      if (progress < 1) {
        ref.current = requestAnimationFrame(tick)
      }
    }
    ref.current = requestAnimationFrame(tick)
    return () => { if (ref.current) cancelAnimationFrame(ref.current) }
  }, [target, duration])

  return decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString()
}

// Provider ecosystem chart — cleaner bar chart view
function EcosystemView() {
  const providerStats = useMemo(() => {
    return providers
      .map(provider => {
        const providerModels = models.filter(m => m.provider === provider)
        const count = providerModels.length
        const avgScore = providerModels.reduce((sum, m) => sum + calculateAverageBenchmark(m.benchmarks), 0) / count
        const topModel = providerModels.reduce((best, m) => calculateAverageBenchmark(m.benchmarks) > calculateAverageBenchmark(best.benchmarks) ? m : best)
        
        return {
          provider,
          count,
          avgScore,
          topModel,
          color: providerColors[provider] || '#8B7355',
          pct: (count / models.length) * 100
        }
      })
      .sort((a, b) => b.count - a.count)
  }, [])

  const maxCount = Math.max(...providerStats.map(p => p.count))

  return (
    <div
      className="w-full v5-bloom-in space-y-4"
      style={{ padding: '1rem' }}
    >
      <div style={{ fontSize: '0.85rem', color: '#8B7355', marginBottom: '1.5rem' }}>
        Provider distribution across {models.length} models, ranked by ecosystem size and performance
      </div>

      <div className="space-y-3">
        {providerStats.map((stat) => (
          <div key={stat.provider} className="space-y-1.5">
            {/* Provider header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span 
                  className="inline-block w-3 h-3 rounded-full flex-shrink-0" 
                  style={{ background: stat.color }}
                />
                <span style={{ 
                  fontFamily: "'Fraunces', serif", 
                  fontWeight: 700, 
                  fontSize: '0.9rem', 
                  color: '#3E2723',
                  minWidth: '95px'
                }}>
                  {stat.provider}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: '0.75rem', color: '#8B7355' }}>
                    models
                  </div>
                  <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: '1.1rem', color: stat.color }}>
                    {stat.count}
                  </div>
                </div>
                <div style={{ textAlign: 'center', minWidth: '50px' }}>
                  <div style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: '0.75rem', color: '#8B7355' }}>
                    avg score
                  </div>
                  <div className={getScoreTier(stat.avgScore)} style={{ fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: '1.1rem' }}>
                    {stat.avgScore.toFixed(1)}
                  </div>
                </div>
              </div>
            </div>

            {/* Bar chart */}
            <div className="flex items-center gap-3">
              <div style={{ flex: 1 }}>
                <div style={{
                  height: '28px',
                  background: stat.color,
                  opacity: 0.25,
                  borderRadius: '4px',
                  width: `${(stat.count / maxCount) * 100}%`,
                  borderLeft: `3px solid ${stat.color}`,
                  transition: 'all 0.3s ease'
                }} />
              </div>
              <div style={{ minWidth: '50px', textAlign: 'right' }}>
                <span style={{ fontFamily: "'Caveat', cursive", fontSize: '0.85rem', color: '#8B7355' }}>
                  {stat.pct.toFixed(0)}%
                </span>
              </div>
            </div>

            {/* Top model info */}
            <div style={{ paddingLeft: '1.5rem', borderLeft: `2px solid ${stat.color}`, opacity: 0.8 }}>
              <div style={{ fontFamily: "'Caveat', cursive", fontSize: '0.8rem', color: '#8B7355' }}>
                best: <span style={{ color: stat.color, fontWeight: 700 }}>{stat.topModel.name}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Home() {
  const modelCount = useAnimatedCounter(models.length, 800)
  const providerCount = useAnimatedCounter(providers.length, 800)
  const avgScoreDisplay = useAnimatedCounter(avgScore, 1000, 1)

  return (
    <div className="space-y-8">
      {/* ====== HERO ====== */}
      <div className="text-center v5-float-up" style={{ marginTop: '0.5rem' }}>
        <h1 className="v5-heading v5-heading-lg" style={{ marginBottom: '0.25rem' }}>
          The AI Ecosystem
        </h1>
        <p className="v5-annotation" style={{ fontSize: '1.2rem' }}>
          a living garden of language models, growing & evolving ✿
        </p>
      </div>

      {/* ====== STATS ROW ====== */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 v5-float-up-d1">
        {[
          { value: modelCount, label: 'models in the garden', color: '#2D5016' },
          { value: providerCount, label: 'provider species', color: '#C4623D' },
          { value: `${avgScoreDisplay}%`, label: 'average bloom score', color: '#6B8F4E' },
          { value: `${freeModels.length}`, label: 'open-source wildflowers', color: '#7EB8DA' },
        ].map((stat, i) => (
          <div key={i} className="v5-card">
            <div className="v5-stat">
              <div className="v5-stat-value" style={{ color: stat.color }}>{stat.value}</div>
              <div className="v5-stat-label">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ====== ECOSYSTEM VIEW ====== */}
      <div className="v5-card v5-float-up-d2" style={{ padding: '1rem', overflow: 'hidden' }}>
        <div className="flex items-center justify-between mb-3">
          <div className="v5-section-title" style={{ marginBottom: 0 }}>
            <span className="icon">🌍</span>
            Model Ecosystem
          </div>
          <span className="v5-annotation" style={{ fontSize: '0.9rem' }}>
            hover to explore — bigger = stronger ✦
          </span>
        </div>
        <EcosystemView />
      </div>

      {/* ====== TOP PERFORMERS + SIDEBAR ====== */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 v5-float-up-d3">
        {/* LEFT: Top performers table */}
        <div className="lg:col-span-2 v5-card v5-card-accent" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="px-5 pt-4 pb-3 border-b" style={{ borderColor: 'rgba(212, 196, 168, 0.35)' }}>
            <div className="flex items-center justify-between">
              <div className="v5-section-title" style={{ marginBottom: 0 }}>
                <span className="icon">🌲</span>
                Tallest Trees
              </div>
              <span className="v5-badge v5-badge-green">Top 10</span>
            </div>
            <p className="v5-annotation" style={{ fontSize: '0.85rem', marginTop: '0.15rem' }}>
              the highest-performing models by aggregate score
            </p>
          </div>
          <div className="overflow-x-auto" style={{ maxHeight: '380px' }}>
            <table className="v5-table">
              <thead>
                <tr>
                  <th style={{ width: '28px' }}>#</th>
                  <th>Model</th>
                  <th>Provider</th>
                  <th className="text-right">Avg</th>
                  <th className="text-right">MMLU</th>
                  <th className="text-right">Code</th>
                  <th className="text-right">Math</th>
                  <th className="text-right">GPQA</th>
                </tr>
              </thead>
              <tbody>
                {topModels.slice(0, 10).map((model, i) => {
                  const avg = calculateAverageBenchmark(model.benchmarks)
                  const color = providerColors[model.provider] || '#8B7355'
                  return (
                    <tr key={model.id} className={i < 3 ? 'v5-row-top' : ''}>
                      <td>
                        <span style={{
                          fontFamily: "'Caveat', cursive",
                          fontSize: '1rem',
                          color: i < 3 ? '#2D5016' : '#B8A88A',
                          fontWeight: i < 3 ? 700 : 400,
                        }}>
                          {i + 1}
                        </span>
                      </td>
                      <td>
                        <span style={{ fontWeight: 700, color: '#3E2723' }}>{model.name}</span>
                      </td>
                      <td>
                        <span
                          className="inline-block w-2 h-2 rounded-full mr-1.5"
                          style={{ background: color }}
                        />
                        <span style={{ color: '#8B7355', fontSize: '0.75rem' }}>{model.provider}</span>
                      </td>
                      <td className={`text-right font-bold ${getScoreTier(avg)}`}>{avg.toFixed(1)}</td>
                      <td className={`text-right ${getScoreTier(model.benchmarks.MMLU)}`}>{model.benchmarks.MMLU.toFixed(1)}</td>
                      <td className={`text-right ${getScoreTier(model.benchmarks.HumanEval)}`}>{model.benchmarks.HumanEval.toFixed(1)}</td>
                      <td className={`text-right ${getScoreTier(model.benchmarks.MATH)}`}>{model.benchmarks.MATH.toFixed(1)}</td>
                      <td className={`text-right ${getScoreTier(model.benchmarks.GPQA)}`}>{model.benchmarks.GPQA.toFixed(1)}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* RIGHT: Sidebar */}
        <div className="space-y-4">
          {/* Leading bloom */}
          <div className="v5-card v5-card-accent">
            <div className="flex items-center gap-2 mb-2">
              <span style={{ fontSize: '1.2rem' }}>🏆</span>
              <span className="v5-heading v5-heading-sm">Leading Bloom</span>
            </div>
            <div className="flex items-start justify-between mb-2">
              <div>
                <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: '1rem', color: '#3E2723' }}>
                  {topModel.name}
                </div>
                <div style={{ fontFamily: "'Caveat', cursive", fontSize: '0.9rem', color: '#8B7355' }}>
                  {topModel.provider} · {topModel.parameters}
                </div>
              </div>
              <div className="v5-stat-value" style={{ fontSize: '1.6rem', color: '#2D5016' }}>
                {calculateAverageBenchmark(topModel.benchmarks).toFixed(1)}
              </div>
            </div>
            <div className="space-y-1.5 mt-3">
              {(['MMLU', 'HumanEval', 'MATH', 'GSM8K', 'GPQA'] as const).map(key => (
                <div key={key} className="flex items-center gap-2">
                  <span style={{ fontFamily: "'Caveat', cursive", fontSize: '0.8rem', color: '#B8A88A', width: '65px', flexShrink: 0 }}>{key}</span>
                  <div className="flex-1 v5-minibar">
                    <div className="v5-minibar-fill" style={{
                      width: `${topModel.benchmarks[key]}%`,
                      background: topModel.benchmarks[key] >= 90 ? '#2D5016' : topModel.benchmarks[key] >= 80 ? '#6B8F4E' : '#C4623D',
                    }} />
                  </div>
                  <span className={getScoreTier(topModel.benchmarks[key])} style={{ fontSize: '0.75rem', width: '35px', textAlign: 'right' }}>
                    {topModel.benchmarks[key].toFixed(1)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent sprouts */}
          <div className="v5-card v5-card-sky">
            <div className="flex items-center gap-2 mb-2">
              <span style={{ fontSize: '1.1rem' }}>🌱</span>
              <span className="v5-heading v5-heading-sm">Recent Sprouts</span>
            </div>
            <div className="space-y-2">
              {latestModels.map((model) => (
                <div key={model.id} className="flex items-center justify-between">
                  <div>
                    <div style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: '0.78rem', fontWeight: 700, color: '#3E2723' }}>
                      {model.name}
                    </div>
                    <div style={{ fontFamily: "'Caveat', cursive", fontSize: '0.78rem', color: '#B8A88A' }}>
                      {model.provider}
                    </div>
                  </div>
                  <div style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: '0.68rem', color: '#8B7355' }}>
                    {model.release_date}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ====== PROVIDER MEADOW + QUICK LINKS ====== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 v5-float-up-d4">
        {/* Provider distribution */}
        <div className="v5-card">
          <div className="v5-section-title">
            <span className="icon">🌻</span>
            Provider Meadow
          </div>
          <div className="space-y-2.5">
            {providers.map(provider => {
              const count = models.filter(m => m.provider === provider).length
              const pct = (count / models.length) * 100
              const providerAvg = models.filter(m => m.provider === provider).reduce((s, m) => s + calculateAverageBenchmark(m.benchmarks), 0) / count
              const color = providerColors[provider] || '#8B7355'

              return (
                <div key={provider} className="flex items-center gap-2.5">
                  <span className="inline-block w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: color }} />
                  <span style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: '0.78rem', fontWeight: 600, color: '#5D4E37', width: '75px', flexShrink: 0 }}>
                    {provider}
                  </span>
                  <div className="flex-1 v5-minibar" style={{ height: '7px' }}>
                    <div className="v5-minibar-fill" style={{ width: `${pct}%`, background: color, opacity: 0.7 }} />
                  </div>
                  <span style={{ fontFamily: "'Caveat', cursive", fontSize: '0.85rem', color: '#8B7355', width: '20px', textAlign: 'right' }}>
                    {count}
                  </span>
                  <span className={getScoreTier(providerAvg)} style={{ fontFamily: "'Nunito Sans', sans-serif", fontSize: '0.72rem', width: '38px', textAlign: 'right' }}>
                    {providerAvg.toFixed(1)}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Quick navigation */}
        <div className="v5-card">
          <div className="v5-section-title">
            <span className="icon">🗺️</span>
            Explore the Garden
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { to: '/5/comparison', icon: '🌾', label: 'Compare', desc: 'Full model comparison field' },
              { to: '/5/radar', icon: '🌸', label: 'Radar', desc: 'Multi-axis capability petals' },
              { to: '/5/timeline', icon: '🌱', label: 'Timeline', desc: 'Growth over the seasons' },
              { to: '/5/scatter', icon: '🍃', label: 'Scatter', desc: 'Price vs performance landscape' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="v5-card group"
                style={{ padding: '1rem', borderRadius: '0.75rem' }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                  <span style={{
                    fontFamily: "'Fraunces', serif",
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    color: '#3E2723',
                  }}>
                    {item.label}
                  </span>
                </div>
                <div style={{ fontFamily: "'Caveat', cursive", fontSize: '0.85rem', color: '#8B7355' }}>
                  {item.desc}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
