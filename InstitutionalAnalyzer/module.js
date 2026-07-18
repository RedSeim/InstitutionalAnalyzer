//product:SQUANT
angular.module('app.institutionalanalyzer', ['sqplugin']).config(function (sqPluginProvider) {
    sqPluginProvider.plugin("NavigationPlugin", 49, {
        title: Ltsq('Institutional Analyzer'),
        appCode: 'INSTITUTIONAL_ANALYZER',
        url: '../institutionalanalyzer/index.html',
        iconClass: 'fa-university',
        section: 0,
        iframeId: 'institutional-analyzer-frame',
        linkId: 'institutional-analyzer-link',
        onlyInPro: true
    });

    sqPluginProvider.plugin("NavigationPlugin", 50, {
        title: Ltsq('Strategy Analyzer'),
        appCode: 'INSTITUTIONAL_STRATEGY_ANALYZER',
        url: '../institutionalanalyzer/strategy_analyzer.html',
        iconClass: 'fa-line-chart',
        section: 0,
        iframeId: 'institutional-strategy-analyzer-frame',
        linkId: 'institutional-strategy-analyzer-link',
        onlyInPro: true
    });

    sqPluginProvider.plugin("NavigationPlugin", 51, {
        title: Ltsq('Databank Analyzer'),
        appCode: 'INSTITUTIONAL_DATABANK_ANALYZER',
        url: '../institutionalanalyzer/databank_analyzer.html',
        iconClass: 'fa-database',
        section: 0,
        iframeId: 'institutional-databank-analyzer-frame',
        linkId: 'institutional-databank-analyzer-link',
        onlyInPro: true
    });
});
