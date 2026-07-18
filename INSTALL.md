# Institutional Analyzer — Instalación

> Plugin para **StrategyQuant X 136 y 143** que añade un panel de métricas institucionales
> (Sharpe, Sortino, PSR, DSR, PBO, Profit Factor, Recovery Factor, Ulcer, K-Ratio,
> Bootstrap CI, etc.) tanto a nivel de 1 estrategia como de población de databank.

---

## Modo 1 — Instalación como plugin de SQX (recomendado)

### Requisitos
- StrategyQuant X build **136** o **143** (Ultimate/Pro)
- Chrome o Edge instalado (para File System Access API que usa el Databank Analyzer)

### Pasos (3 minutos)

1. **Cerrar SQX** completamente (verificar en Administrador de tareas que no quede `StrategyQuantX_nocheck.exe` corriendo).

2. **Localizar el directorio de plugins** de SQX, típicamente:
   ```
   C:\Users\<TU_USUARIO>\Desktop\SQX_136\user\extend\Plugins\
   ```
   (la ruta exacta puede variar según donde tengas instalado SQX)

3. **Backup** (recomendado): si ya tienes una carpeta `InstitutionalAnalyzer` en `Plugins`, renómbrala:
   ```
   InstitutionalAnalyzer → InstitutionalAnalyzer.backup_YYYYMMDD
   ```

4. **Copiar la carpeta `InstitutionalAnalyzer`** de este ZIP a:
   ```
   <SQX_HOME>\user\extend\Plugins\InstitutionalAnalyzer\
   ```
   Estructura final esperada:
   ```
   user\extend\Plugins\InstitutionalAnalyzer\
   ├── InstitutionalAnalyzer.jar
   ├── manifest.json
   ├── module.js
   ├── index.html
   ├── strategy_analyzer.html
   ├── databank_analyzer.html
   ├── checksums.sha256
   ├── README.md
   └── vendor\
       ├── echarts.min.js
       ├── lightweight-charts.standalone.production.js
       ├── xlsx.full.min.js
       └── jszip.min.js
   ```

5. **Verificar integridad** (opcional, recomendado en entornos institucionales):
   En PowerShell desde la carpeta del plugin:
   ```powershell
   Get-FileHash strategy_analyzer.html -Algorithm SHA256
   # Debe devolver: F7AC0ABC747C9D088EF5333972C15D84D6080BC241E6BD97942C8AB96E031913

   Get-FileHash databank_analyzer.html -Algorithm SHA256
   # Debe devolver: 3D45E8CEEC18F1F03309B0C64CF14CCDE17473F21DD5FE7BDFDA116F298BE394
   ```

6. **Abrir SQX**. Tras la carga inicial, en el menú lateral aparecerán 3 entradas nuevas:
   - **Institutional Analyzer** (hub)
   - **Strategy Analyzer**
   - **Databank Analyzer**

7. **Si NO aparecen los menús**: cierra SQX, esperar 5 segundos, abrir de nuevo. SQX carga plugins solo en startup.

---

## Modo 2 — Uso sin instalar nada (standalone)

Si tu mentor no quiere tocar su SQX, los analyzers también funcionan en **navegador puro**:

1. Descomprimir el ZIP
2. Abrir `InstitutionalAnalyzer\strategy_analyzer.html` en **Chrome o Edge** (doble click)
3. Cargar OHLC CSV y trades XLSX exportados de SQX
4. Click en tab **"Institucional"**

Funciona idéntico al modo plugin, sin necesidad de SQX abierto.

---

## Cómo usarlo

### Strategy Analyzer (1 estrategia)

1. Exportar trades de SQX:
   - Abre la estrategia en SQX
   - Tab **List of trades** → botón **Export** → formato `.xlsx`
2. Exportar bars OHLC del símbolo:
   - Tab **Charts** → click derecho → **Export OHLC CSV**
   - (también vale CSV de cualquier proveedor de datos)
3. En el Strategy Analyzer:
   - Cargar el OHLC CSV (botón superior)
   - Cargar el XLSX de trades
   - Esperar 2-3 segundos
   - Click en el tab **"Institucional"** (último de la barra)
4. Verás 19 métricas + verdict automático PASS/FAIL.

### Databank Analyzer (N estrategias)

1. Tener todos los `.sqx` o un XLSX combinado en una carpeta
2. Click **Load folder**
3. Click en tab **"Institucional"** (último de la barra principal)
4. Verás 8 métricas de población + ranking de TODAS las estrategias por PSR + verdict global.

---

## Métricas que calcula

### Por estrategia (Strategy Analyzer)
| Métrica | Fundamento |
|---|---|
| Sharpe (per trade) | Sharpe 1966 |
| Sortino (per trade) | Sortino & Van der Meer 1991 |
| PSR — Probabilistic Sharpe | Bailey & López de Prado 2012 |
| DSR — Deflated Sharpe | Bailey & López de Prado 2014 |
| Profit Factor | clásico |
| Expectancy | clásico |
| Win Rate / Risk-Reward | clásico |
| Skewness / Excess Kurtosis | Fisher-Pearson adjusted |
| Max DD ($) / Recovery Factor | clásico |
| Ulcer Index / Pain Index | Peter Martin |
| K-Ratio (Kestner) | Lars Kestner |
| Equity R² (linear regression) | OLS |
| Stagnation (trades) | longest no-new-high |
| Bootstrap 95% CI Sharpe | Efron 1979 (1000 resamples) |

### Por población (Databank Analyzer)
| Métrica | Fundamento |
|---|---|
| Median Sharpe, PF, PSR, Recovery, R² | resúmenes de la distribución |
| Avg Correlation (equity returns) | Pearson cross-correlation |
| Diversification Score | 1 - avg(correlation) |
| PBO (simplified) | Bailey 2017 — % de splits IS/OOS donde el IS-best falla en OOS |

### Verdicts automáticos
- **Strategy:** 5 checks (PF≥1.3 · Sharpe≥0.05 · DSR/PSR≥90% · RF≥2 · |MaxDD|<50% NetProfit)
- **Población:** 5 checks (PSR≥50% · RF≥2 · Diversification≥0.5 · PBO<30% · R²≥0.5)

---

## Diseño técnico (por si tu mentor pregunta)

### Adaptabilidad a versiones SQX
- ✅ **SQX 136 y 143**: confirmado en `manifest.json` y testeado.
- ⚠️ **SQX 130-135**: probable funcionamiento (API plugins compatible), no testeado.
- ⚠️ **SQX < 130**: no garantizado (API plugins puede haber cambiado).
- ✅ **Cualquier versión + Chrome/Edge**: los HTMLs funcionan standalone sin SQX (Modo 2 arriba).

### Seguridad / Aislamiento
- **Sin dependencias externas (CDN)**: ECharts, Lightweight Charts, XLSX y JSZip empaquetados localmente en `vendor/`.
- **Local-only access filter** activado en el servlet Java.
- **No-cache filter** para servir HTML siempre fresh.
- **Cero modificación al código SQX**: el plugin solo añade rutas y sirve HTMLs.

### Cálculos institucionales — implementación
- Las métricas se calculan en **JavaScript puro** sobre el array de trades.
- Cero llamadas a red.
- Cero dependencias externas (no APIs, no servidores).
- IIFE wrapper para no contaminar el global scope (excepto `window.InstitutionalMetrics` que es la API pública).
- Try/catch en torno a cada compute para que un trade malformado NO rompa el panel.

### Rollback
Si algo falla, basta con eliminar la carpeta `InstitutionalAnalyzer\` del directorio de plugins SQX y reiniciar.

---

## Soporte y reporte de bugs

- Plugin version: **2026.05.26**
- Target SQX builds: **136, 143**
- Para reportar bugs o sugerencias: contactar al autor del plugin.

---

## Resumen de archivos (lo que está en este ZIP)

| Archivo | Función |
|---|---|
| `InstitutionalAnalyzer.jar` | Plugin Java thin (servlet que sirve los HTMLs) |
| `manifest.json` | Metadata del plugin (versión, targets, navegación) |
| `module.js` | Registración de menús en SQX (AngularJS) |
| `index.html` | Hub central (landing) |
| `strategy_analyzer.html` | Analizador de 1 estrategia + métricas institucionales |
| `databank_analyzer.html` | Analizador de población + métricas institucionales |
| `checksums.sha256` | Hashes de integridad de todos los archivos |
| `README.md` | Documentación general |
| `vendor/*` | Librerías JS empaquetadas (ECharts, etc.) |
