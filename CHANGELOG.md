# CHANGELOG — InstitutionalAnalyzer

## v2026.05.26 — Métricas institucionales rigurosas

### Añadido
- **Nuevo tab "Institucional"** en `strategy_analyzer.html`:
  - Sharpe Ratio (per trade)
  - Sortino Ratio (per trade, MAR=0)
  - PSR — Probabilistic Sharpe Ratio (Bailey & López de Prado 2012)
  - DSR — Deflated Sharpe Ratio (Bailey & López de Prado 2014, default 1 trial)
  - Profit Factor
  - Expectancy
  - Win Rate / Loss Rate / Risk-Reward Ratio
  - Skewness (Fisher-Pearson adjusted)
  - Excess Kurtosis
  - Max Drawdown ($)
  - Recovery Factor
  - Ulcer Index (en %)
  - Pain Index (en %)
  - K-Ratio (Kestner)
  - Equity R² (linear regression)
  - Stagnation (longest no-new-high, en trades)
  - Bootstrap 95% Confidence Interval del Sharpe (1000 resamples)
  - Verdict automático contra 5 checks institucionales

- **Nuevo tab "Institucional"** en `databank_analyzer.html`:
  - Population summary: medianas de Sharpe, PF, PSR, Recovery, R²
  - Avg Correlation entre equity returns de las estrategias
  - Diversification Score (1 - avg correlation)
  - PBO simplificado (Bailey 2017) por splits IS/OOS
  - Ranking de TODAS las estrategias por PSR
  - Tabla con 13 columnas por estrategia
  - Verdict de población contra 5 checks

### Cambios técnicos
- HTMLs modificados solo **additivamente** (cero líneas existentes cambiadas)
- Nuevo módulo JS `window.InstitutionalMetrics` con API pública `compute()`, `computePopulation()` y `render()`
- IIFE wrapper para aislamiento de scope
- CSS aislado con prefijo `inst-*`
- Tab + panel inyectados via DOM API (no rompe HTML estático)
- Error handling try/catch en compute
- Polling cada 1s en Strategy Analyzer para auto-enable/disable tab según presencia de trades

### Tamaños
- `strategy_analyzer.html`: 147,292 → 163,307 bytes (+16,015 bytes)
- `databank_analyzer.html`: 187,605 → 204,686 bytes (+17,081 bytes)
- Plugin total: 2.5 MB (sin cambios estructurales)

### SHA256 nuevos
- `strategy_analyzer.html`: `f7ac0abc747c9d088ef5333972c15d84d6080bc241e6bd97942c8ab96e031913`
- `databank_analyzer.html`: `3d45e8ceec18f1f03309b0c64cf14ccde17473f21dd5fe7bdfda116f298be394`

### Compatibilidad
- SQX 136 ✅ confirmado
- SQX 143 ✅ confirmado
- SQX 130-135 ⚠️ probable, no testeado
- Modo standalone (Chrome/Edge sin SQX) ✅ funciona

### Fundamentos académicos aplicados
- Bailey & López de Prado (2012, 2014, 2017) — PSR, DSR, PBO
- Sortino & Van der Meer (1991) — Sortino Ratio
- Kestner — K-Ratio
- Martin — Ulcer Index, Pain Index
- Efron (1979) — Bootstrap CI
- Fisher-Pearson adjusted moments — skew, kurt

---

## v2026.05.21 — Empaquetado inicial (build previo)
- Conversión de HTML standalone a plugin SQX
- CDN externos reemplazados por vendors locales
- 3 entradas de navegación SQX (Hub, Strategy, Databank)
- Checksums SHA256 para integridad
- Manifest con targets SQX_136 y SQX_143
