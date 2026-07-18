# InstitutionalAnalyzer

Plugin package for StrategyQuant X 136 and 143.

## Contents

- `module.js`: SQX navigation registration.
- `index.html`: institutional hub.
- `strategy_analyzer.html`: installed copy of the Strategy Analyzer.
- `databank_analyzer.html`: installed copy of the Databank Analyzer.
- `vendor/`: local JavaScript dependencies.
- `manifest.json`: package metadata.
- `checksums.sha256`: integrity snapshot generated during installation.

## Institutional changes

- External CDN dependencies were replaced with local files under `vendor/`.
- The two standalone analyzer HTML files were installed as a normal SQX plugin.
- Navigation entries were added for the hub, strategy analyzer and databank analyzer.
- Strategy Analyzer supports an OOS window with `desde` and `hasta`, so OOS can be at the beginning, middle, or end of the trade list.
- Strategy Analyzer accepts multiple OHLC CSV files in one load for multi-timeframe analysis; the finest timeframe is used for the main chart and ATR matching checks all loaded timeframes.
- The original files in `C:\Users\carlo\Downloads` were not modified.
- The plugin is scoped to `user\extend\Plugins\InstitutionalAnalyzer`.

## Recovery

If an earlier plugin folder existed, it was backed up before replacement under:

`user\extend\Plugins\_codex_plugin_backups`

## Notes

SQX normally loads plugin navigation during startup. Restart SQX if the new menu entries do not appear immediately.
